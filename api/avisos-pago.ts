// Avisos automáticos de Mercado Pago y Stripe (23/12/2026): cada pago confirmado queda en Supabase (eventos_pasarela)
// y llega a info@ y a la pestaña "Pagos" de la planilla. Vercel la publica en /api/avisos-pago.
//   Mercado Pago: la dirección viaja en cada pago (api/pagar.ts, notification_url). No hay que configurar nada allá.
//     El aviso trae solo un número: el pago se vuelve a leer en Mercado Pago con MP_ACCESS_TOKEN, así nadie puede inventar uno.
//   Stripe: Desarrolladores → Webhooks → https://DOMINIO/api/avisos-pago con los eventos checkout.session.completed,
//     checkout.session.async_payment_succeeded, invoice.paid y charge.refunded. Su clave va en STRIPE_WEBHOOK_SECRET.
// Si no se puede guardar, contesta error a propósito: Mercado Pago y Stripe lo vuelven a mandar.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { PRODUCTOS } from '../src/content/productos.js';
import { conversionDeCompra } from '../src/content/conversiones.js';
import { avisarAMeta, avisarCompraAAnalytics, enPruebaDeMeta, leerMedicion } from './_meta.js';

const env = (k: string) => (process.env[k] ?? '').trim();
const json = (status: number, body: Record<string, unknown>) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const TOLERANCIA_S = 300;
const VERSION_VENTAS = 5; // versión del Apps Script que conoce el tipo "venta"

export type Venta = { pasarela: 'mercadopago' | 'stripe'; evento: string; tipo: 'pago' | 'renovacion' | 'devolucion'; pago: string; producto: string; items: string; email: string; monto: number; moneda: string; referencia: string; prueba: boolean; medir?: Record<string, unknown> };

export function firmaStripeOk(cuerpo: string, firma: string, secreto: string, ahora = Date.now() / 1000): boolean {
  const partes = firma.split(',').map((x) => x.split('='));
  const t = partes.find(([k]) => k === 't')?.[1] ?? '';
  if (!/^\d+$/.test(t) || Math.abs(ahora - Number(t)) > TOLERANCIA_S) return false;
  const esperada = createHmac('sha256', secreto).update(`${t}.${cuerpo}`).digest();
  return partes.filter(([k]) => k === 'v1').some(([, v]) => { const b = Buffer.from(v ?? '', 'hex'); return b.length === esperada.length && timingSafeEqual(b, esperada); });
}

// Las monedas sin centavos de Stripe no se usan en el catálogo (solo USD y EUR).
type Obj = Record<string, any>;
function deStripe(ev: Obj): Venta | null {
  const o = (ev.data?.object ?? {}) as Obj;
  const base = { pasarela: 'stripe' as const, evento: String(ev.id), prueba: ev.livemode === false, moneda: String(o.currency ?? '').toUpperCase() };
  if (ev.type === 'checkout.session.completed' || ev.type === 'checkout.session.async_payment_succeeded') {
    if (o.payment_status !== 'paid' || !o.metadata?.producto) return null; // los links de pago viejos no traen producto
    return { ...base, tipo: 'pago', pago: String(o.payment_intent ?? o.subscription ?? o.id), producto: String(o.metadata.producto), items: String(o.client_reference_id ?? '').split('|')[1] ?? '', email: String(o.customer_details?.email ?? o.customer_email ?? ''), monto: Number(o.amount_total ?? 0) / 100, referencia: String(o.client_reference_id ?? ''), medir: o.metadata };
  }
  // Renovaciones de suscripciones (el primer mes ya entra por checkout.session.completed).
  if (ev.type === 'invoice.paid' && o.billing_reason === 'subscription_cycle')
    return { ...base, tipo: 'renovacion', pago: String(o.id), producto: '', items: String(o.lines?.data?.[0]?.description ?? ''), email: String(o.customer_email ?? ''), monto: Number(o.amount_paid ?? 0) / 100, referencia: '' };
  if (ev.type === 'charge.refunded')
    return { ...base, tipo: 'devolucion', pago: String(o.payment_intent ?? o.id), producto: '', items: '', email: String(o.billing_details?.email ?? o.receipt_email ?? ''), monto: Number(o.amount_refunded ?? 0) / 100, referencia: '' };
  return null;
}

async function deMercadoPago(id: string): Promise<Venta | null> {
  const r = await fetch(`https://api.mercadopago.com/v1/payments/${id}`, { headers: { Authorization: `Bearer ${env('MP_ACCESS_TOKEN')}` } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`mercado pago ${r.status}`);
  const p = (await r.json()) as Obj;
  const devuelto = p.status === 'refunded' || p.status === 'charged_back';
  if (p.status !== 'approved' && !devuelto) return null;
  const ref = String(p.external_reference ?? '');
  const producto = String(p.metadata?.producto ?? ref.split('|')[0] ?? '');
  if (!PRODUCTOS[producto]) return null; // solo ventas de nuestro checkout
  return { pasarela: 'mercadopago', evento: `pago-${id}-${p.status}`, tipo: devuelto ? 'devolucion' : 'pago', pago: id, producto, items: ref.split('|')[1] ?? '', email: String(p.metadata?.email ?? p.payer?.email ?? ''), monto: Number(devuelto ? p.transaction_amount_refunded : p.transaction_amount) || 0, moneda: String(p.currency_id ?? ''), referencia: ref, prueba: p.live_mode === false, medir: p.metadata };
}

// Devuelve true si es la primera vez que llega (las pasarelas repiten avisos).
async function guardar(v: Venta): Promise<boolean> {
  const url = (env('SUPABASE_URL') || env('VITE_SUPABASE_URL')).replace(/\/$/, ''), key = env('SUPABASE_SERVICE_ROLE_KEY');
  if (!url || !key) throw new Error('falta Supabase');
  const r = await fetch(`${url}/rest/v1/eventos_pasarela?on_conflict=pasarela,evento_id`, {
    method: 'POST',
    headers: { apikey: key, authorization: `Bearer ${key}`, 'content-type': 'application/json', prefer: 'resolution=ignore-duplicates,return=representation' },
    body: JSON.stringify({ pasarela: v.pasarela, evento_id: v.evento, tipo: v.tipo, payload: { ...v, medir: undefined } }),
  });
  if (!r.ok) throw new Error(`supabase ${r.status} ${await r.text()}`);
  return ((await r.json()) as unknown[]).length > 0;
}

async function avisar(v: Venta): Promise<void> {
  const url = env('APPS_SCRIPT_URL'), secreto = env('APPS_SCRIPT_SECRET');
  if (!url || !secreto) return;
  const post = (b: unknown) => fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(b), redirect: 'follow' }).then((r) => r.json() as Promise<{ ok?: boolean; version?: number }>);
  if (Number((await post({})).version ?? 0) < VERSION_VENTAS) { console.log('[avisos-pago] guardado en la base; falta la versión 5 del Apps Script para avisar a info@.'); return; }
  const que = { pago: 'Venta', renovacion: 'Renovación', devolucion: 'Devolución' }[v.tipo];
  const nombre = PRODUCTOS[v.producto]?.nombre ?? (v.items || 'Pago');
  await post({ secreto, fecha: new Date().toISOString(), tipo: 'venta', origen: `${v.prueba ? 'PRUEBA · ' : ''}${que} · ${nombre} · ${v.moneda} ${v.monto.toLocaleString('es-AR')}`, formulario: v.pasarela === 'stripe' ? 'Stripe' : 'Mercado Pago', nombre: '', email: v.email, mensaje: '', campos: [{ etiqueta: 'Incluye', valor: v.items }, { etiqueta: 'Número de pago', valor: v.pago }].filter((c) => c.valor), pagina: '' });
}

// Purchase a Meta y a Analytics. SOLO acá, con el pago confirmado, y una vez por pago (número de pago = event_id).
// Renovaciones y devoluciones no se avisan. Los pagos de prueba, solo mientras se usa "Probar eventos".
async function avisarCompra(v: Venta, origen: string): Promise<void> {
  if (v.tipo !== 'pago' || (v.prueba && !enPruebaDeMeta())) return;
  const conversion = conversionDeCompra(v.producto, v.items, v.monto, v.moneda);
  if (!conversion) return;
  const m = v.medir ?? {};
  const medicion = leerMedicion({ ...m, acepta: m.cookies === 'si' });
  await Promise.all([
    avisarAMeta({ conversion, id: v.pago, medicion, email: v.email, ua: String(m.ua ?? ''), pagina: `${origen}/checkout/` }),
    v.prueba ? undefined : avisarCompraAAnalytics(conversion, v.pago, medicion),
  ]);
}

export async function POST(req: Request): Promise<Response> {
  const cuerpo = await req.text();
  if (cuerpo.length > 500_000) return json(413, { ok: false });
  try {
    let v: Venta | null = null;
    const firma = req.headers.get('stripe-signature');
    if (firma) {
      const secreto = env('STRIPE_WEBHOOK_SECRET');
      if (!secreto) return json(500, { ok: false });
      if (!firmaStripeOk(cuerpo, firma, secreto)) return json(400, { ok: false });
      v = deStripe(JSON.parse(cuerpo) as Obj);
    } else {
      const q = new URL(req.url).searchParams;
      let b: Obj = {};
      try { b = JSON.parse(cuerpo || '{}') as Obj; } catch { /* aviso sin cuerpo */ }
      const tipo = String(b.type ?? q.get('type') ?? q.get('topic') ?? '');
      const id = String(b.data?.id ?? q.get('data.id') ?? q.get('id') ?? '');
      if (tipo !== 'payment' || !/^\d{1,20}$/.test(id)) return json(200, { ok: true });
      if (!env('MP_ACCESS_TOKEN')) return json(500, { ok: false });
      v = await deMercadoPago(id);
    }
    if (!v) return json(200, { ok: true });
    if (await guardar(v)) {
      await avisarCompra(v, new URL(req.url).origin);
      try { await avisar(v); } catch (err) { console.error('[avisos-pago] no se pudo avisar (quedó guardado)', err); }
    }
    return json(200, { ok: true });
  } catch (err) {
    console.error('[avisos-pago]', err);
    return json(500, { ok: false });
  }
}

export function GET(): Response { return json(405, { ok: false }); }
