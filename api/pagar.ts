// Crea el pago en Mercado Pago (pesos) o Stripe (dólares/euros) y devuelve la URL a la que va el comprador.
// Vercel la publica en /api/pagar. Claves en Vercel → Settings → Environment Variables:
//   MP_ACCESS_TOKEN   (Mercado Pago · credenciales de producción · Access Token)
//   STRIPE_SECRET_KEY (Stripe · Desarrolladores · Claves de API · clave secreta sk_live_…)
// El precio sale SIEMPRE del catálogo (src/content/productos.ts), nunca de lo que manda el navegador.
// La extensión .js es obligatoria: en Vercel, sin ella, la función se cae (FUNCTION_INVOCATION_FAILED). 21/12/2026
import { costoEnvio, type Envio } from '../src/content/envios.js';
import { PRODUCTOS, MONEDA, bumpsDe, type Region } from '../src/content/productos.js';
import { leerMedicion } from './_meta.js';
import { conPermiso, origenPermitido } from './_origen.js';

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
const INTERVALO = { mes: 'month', año: 'year' } as const;

async function atender(request: Request) {
  let body: { producto?: string; bumps?: string[]; email?: string; region?: Region; envio?: Partial<Envio>; medicion?: unknown };
  try { body = await request.json(); } catch { return json({ error: 'Pedido inválido' }, 400); }

  const p = body.producto ? PRODUCTOS[body.producto] : undefined;
  const region = body.region;
  const email = String(body.email ?? '').trim().toLowerCase();
  if (!p) return json({ error: 'Producto inexistente' }, 400);
  if (!region || !['ar', 'usd', 'eur'].includes(region)) return json({ error: 'Elegí dónde vas a pagar' }, 400);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Revisá tu email' }, 400);

  const moneda = MONEDA[region];
  const base = p.precios.base;
  if (base[moneda] == null) return json({ error: 'Este producto no se vende en esa moneda' }, 400);
  // En localhost (npm run dev) sin claves cargadas: recorrido de prueba, sin cobrar. En Vercel CONTACTO_DEV no existe.
  const enPrueba = process.env.CONTACTO_DEV === '1' && !(region === 'ar' ? process.env.MP_ACCESS_TOKEN : process.env.STRIPE_SECRET_KEY);
  if (p.cerrado && !enPrueba) return json({ error: 'Las inscripciones están cerradas' }, 400);
  // Pesos con link fijo de Mercado Pago (suscripción o cuotas sin interés ya configuradas allá).
  if (region === 'ar' && p.linkAR && !enPrueba) return json({ url: p.linkAR });
  if (region === 'ar' && base.cada && !p.primerMesAR && !enPrueba) return json({ error: 'La suscripción en pesos todavía no está disponible acá' }, 400);
  const elegidos = bumpsDe(p, region).filter((b) => (body.bumps ?? []).includes(b.producto));
  const items = [
    { id: p.id, nombre: region === 'ar' && p.primerMesAR ? `${p.nombre.split(' · ')[0]} · primer mes` : p.nombre, monto: base[moneda]!, cada: region === 'ar' && p.primerMesAR ? undefined : base.cada },
    ...elegidos.map((b) => ({ id: b.producto, nombre: b.nombre, monto: b.monto, cada: b.cada })),
  ];
  // Producto físico: suma el envío, calculado acá con la tabla de tarifas.
  const provincia = String(body.envio?.provincia ?? ''), cp = String(body.envio?.cp ?? '').slice(0, 8), modo = body.envio?.modo;
  if (p.envio) {
    const costo = costoEnvio({ provincia, cp, modo });
    if (region !== 'ar' || costo === null) return json({ error: 'Revisá la provincia y el código postal del envío' }, 400);
    items.push({ id: 'envio', nombre: modo === 'sucursal' ? 'Envío a sucursal de Andreani' : 'Envío a domicilio por Andreani', monto: costo, cada: undefined });
  }
  const conSuscripcion = items.some((i) => i.cada);

  const servidor = new URL(request.url).origin;
  const origin = origenPermitido(request) || servidor; // adónde vuelve el comprador
  // Vuelta: la página del producto (con ?sumo= los bumps). Si el producto vuelve a un formulario de alta (Club) pero
  // se sumó algo descargable (ebooks), vuelve a esa descarga con ?sumo=ID del producto, que muestra el botón al formulario.
  const esAlta = (v: string) => v.startsWith('http') || v.startsWith('/club-de-geometras/bienvenida/');
  const externa = esAlta(p.vuelta);
  const afuera = region !== 'ar' && elegidos.some((b) => b.envioIncluido); // libro a otro país: la página de gracias pide la dirección completa
  const descargable = elegidos.find((b) => !esAlta(b.prod.vuelta));
  const vuelta = externa
    ? (descargable ? `${origin}${descargable.prod.vuelta}?sumo=${p.id}` : new URL(p.vuelta, origin).href)
    : origin + p.vuelta + (elegidos.length ? `?sumo=${elegidos.map((b) => b.producto).join(',')}${afuera ? '&envio=exterior' : ''}` : '');
  const volverAlCheckout = `${origin}/checkout/?p=${encodeURIComponent(p.id)}`;
  // Si aceptó las cookies, el pago lleva lo que hace falta para avisar la compra cuando se confirme (api/avisos-pago.ts).
  const m = leerMedicion(body.medicion);
  const ua = (request.headers.get('user-agent') ?? '').slice(0, 480); // Meta lo exige en las compras de una web
  const medir: Record<string, string> = m.acepta ? Object.fromEntries(Object.entries({ cookies: 'si', fbp: m.fbp, fbc: m.fbc, ga: m.ga, gs: m.gs, ua }).filter(([, v]) => v)) : {};
  const referencia = `${p.id}|${items.map((i) => i.id).join('+')}|${Date.now()}`;

  if (enPrueba) return json({ prueba: true, medio: region === 'ar' ? 'Mercado Pago' : 'Stripe', vuelta, pendiente: `${origin}/pago-pendiente/`, rechazado: `${volverAlCheckout}&error=pago`, ...(region === 'ar' && p.linkAR ? { link: p.linkAR } : {}) });

  try {
    if (region === 'ar') {
      const token = process.env.MP_ACCESS_TOKEN;
      if (!token) return json({ error: 'Falta configurar Mercado Pago' }, 500);
      const r = await fetch('https://api.mercadopago.com/checkout/preferences', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'content-type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ id: i.id, title: i.nombre, quantity: 1, unit_price: i.monto, currency_id: 'ARS' })),
          payer: { email },                       // llega precargado: no lo vuelve a escribir
          back_urls: { success: vuelta, pending: `${origin}/pago-pendiente/`, failure: `${volverAlCheckout}&error=pago` },
          ...(origin.startsWith('https://') ? { auto_return: 'approved' } : {}), // Mercado Pago no lo acepta en localhost
          ...(servidor.startsWith('https://') ? { notification_url: `${servidor}/api/avisos-pago` } : {}), // confirma el pago solo (api/avisos-pago.ts)
          external_reference: referencia,
          statement_descriptor: 'GEOMETRIA SAGRADA',
          ...(p.cuotas ? { payment_methods: { installments: p.cuotas } } : {}),
          metadata: { producto: p.id, bumps: elegidos.map((b) => b.producto).join(','), email, ...(p.envio ? { envio: modo, provincia, cp } : elegidos.some((b) => b.envioIncluido) ? { envio: 'sucursal, incluido' } : {}), ...medir },
        }),
      });
      const d = await r.json();
      if (!r.ok || !d.init_point) return json({ error: 'Mercado Pago no respondió. Probá de nuevo en un minuto.' }, 502);
      return json({ url: d.init_point });
    }

    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) return json({ error: 'Falta configurar Stripe' }, 500);
    const f = new URLSearchParams({ mode: conSuscripcion ? 'subscription' : 'payment', success_url: vuelta, cancel_url: volverAlCheckout, customer_email: email, client_reference_id: referencia, locale: 'es', 'metadata[producto]': p.id, 'metadata[bumps]': elegidos.map((b) => b.producto).join(',') });
    if (afuera) f.set('metadata[envio]', 'exterior, incluido');
    for (const [k, v] of Object.entries(medir)) f.set(`metadata[${k}]`, v);
    items.forEach((i, n) => {
      f.set(`line_items[${n}][quantity]`, '1');
      f.set(`line_items[${n}][price_data][currency]`, moneda.toLowerCase());
      f.set(`line_items[${n}][price_data][unit_amount]`, String(Math.round(i.monto * 100)));
      f.set(`line_items[${n}][price_data][product_data][name]`, i.nombre);
      if (i.cada) f.set(`line_items[${n}][price_data][recurring][interval]`, INTERVALO[i.cada]);
    });
    const r = await fetch('https://api.stripe.com/v1/checkout/sessions', { method: 'POST', headers: { Authorization: `Bearer ${key}`, 'content-type': 'application/x-www-form-urlencoded' }, body: f });
    const d = await r.json();
    if (!r.ok || !d.url) return json({ error: 'Stripe no respondió. Probá de nuevo en un minuto.' }, 502);
    return json({ url: d.url });
  } catch {
    return json({ error: 'No pudimos conectar con el medio de pago. Probá de nuevo.' }, 502);
  }
}

export const POST = conPermiso(atender);
