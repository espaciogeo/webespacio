// Avisos del servidor a Meta (API de conversiones) y a Analytics (23/12/2026). El guion bajo hace que Vercel no lo publique como dirección.
// Claves en Vercel → Settings → Environment Variables:
//   META_CAPI_TOKEN        lo crea Pablo en el Administrador de eventos. Sin esta clave no se manda nada y todo lo demás anda igual.
//   META_PIXEL_ID          759327272620345
//   META_TEST_EVENT_CODE   solo mientras se prueba con "Probar eventos". Borrarla al terminar.
//   GA4_API_SECRET         opcional: para que las compras confirmadas lleguen también a Analytics.
// Nada de acá puede frenar un formulario ni un pago: si Meta falla, se anota en el registro y sigue.
import { createHash } from 'node:crypto';
import { META_PIXEL, type Conversion } from '../src/content/conversiones.js';
import { PRODUCTOS } from '../src/content/productos.js';

const env = (k: string) => (process.env[k] ?? '').trim();
const VERSION = 'v25.0';
const GA_ID = 'G-QDRPYQ7L7G';
const ESPERA_MS = 2500;
export const enPruebaDeMeta = () => env('META_TEST_EVENT_CODE') !== '';

export type Medicion = { acepta: boolean; id: string; fbp: string; fbc: string; ga: string; gs: string };

// Lo que manda el navegador se revisa: solo pasan valores con la forma esperada, y nada si no aceptó las cookies.
export function leerMedicion(x: unknown): Medicion {
  const o = (x && typeof x === 'object' ? x : {}) as Record<string, unknown>;
  const acepta = o.acepta === true;
  const v = (k: string, re: RegExp) => (acepta && typeof o[k] === 'string' && re.test(o[k]) ? o[k] : '');
  return { acepta, id: v('id', /^[\w-]{8,64}$/), fbp: v('fbp', /^fb\.\d\.\d+\.\d+$/), fbc: v('fbc', /^fb\.\d\.\d+\.[\w.-]{1,450}$/), ga: v('ga', /^\d+\.\d+$/), gs: v('gs', /^\d+$/) };
}

const sha = (s: string) => createHash('sha256').update(s).digest('hex');
// Teléfono con código de país ("+54 11 2345 6789"). En Argentina los celulares llevan un 9 después del 54: se mandan las dos formas.
export function telefonos(t: string): string[] {
  if (!/^\s*\+\d/.test(t)) return [];
  const n = t.replace(/\D/g, '');
  if (n.length < 8 || n.length > 15) return [];
  return n.startsWith('54') && n[2] !== '9' ? [n, `549${n.slice(2)}`] : [n];
}

export async function avisarAMeta(d: { conversion: Conversion | null; id: string; medicion: Medicion; email?: string; telefono?: string; ip?: string; ua?: string; pagina: string }): Promise<void> {
  const token = env('META_CAPI_TOKEN');
  if (!d.conversion || !d.medicion.acepta || !d.id || !token || env('CONTACTO_DEV') === '1') return;
  try {
    const u = new URL(d.pagina);
    if (/^\/(academia|ingresar)(\/|$)/.test(u.pathname)) return;
    const email = (d.email ?? '').trim().toLowerCase(), tel = telefonos(d.telefono ?? '');
    const evento = {
      event_name: d.conversion.nombre, event_time: Math.floor(Date.now() / 1000), event_id: d.id, action_source: 'website',
      event_source_url: u.origin + u.pathname, // sin lo que va después del "?"
      user_data: {
        ...(email ? { em: [sha(email)] } : {}), ...(tel.length ? { ph: tel.map(sha) } : {}),
        ...(d.medicion.fbp ? { fbp: d.medicion.fbp } : {}), ...(d.medicion.fbc ? { fbc: d.medicion.fbc } : {}),
        ...(d.ip && d.ip !== 'sin-ip' ? { client_ip_address: d.ip } : {}), ...(d.ua ? { client_user_agent: d.ua } : {}),
      },
      custom_data: d.conversion.datos,
    };
    const r = await fetch(`https://graph.facebook.com/${VERSION}/${env('META_PIXEL_ID') || META_PIXEL}/events`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, signal: AbortSignal.timeout(ESPERA_MS),
      body: JSON.stringify({ data: [evento], access_token: token, ...(enPruebaDeMeta() ? { test_event_code: env('META_TEST_EVENT_CODE') } : {}) }),
    });
    if (!r.ok) { // solo el código del error: la respuesta no se copia al registro
      const e = ((await r.json().catch(() => null)) as { error?: { code?: number; error_subcode?: number } } | null)?.error;
      console.error('[meta] no aceptó el aviso', d.conversion.nombre, r.status, e?.code ?? '', e?.error_subcode ?? '');
    }
  } catch (err) {
    console.error('[meta] no se pudo avisar', d.conversion.nombre, err instanceof Error ? err.name : '');
  }
}

// Compra confirmada a Analytics. Sin aceptación de cookies va sin datos de la persona: solo la venta.
export async function avisarCompraAAnalytics(c: Conversion, pago: string, m: Medicion): Promise<void> {
  const secreto = env('GA4_API_SECRET');
  if (!secreto) return;
  try {
    const { content_ids, value, currency } = c.datos;
    const params = { transaction_id: pago, value, currency, items: (content_ids ?? []).map((item_id) => ({ item_id, item_name: PRODUCTOS[item_id]?.nombre ?? item_id, quantity: 1 })), ...(m.gs ? { session_id: m.gs } : {}), engagement_time_msec: 1 };
    await fetch(`https://www.google-analytics.com/mp/collect?measurement_id=${GA_ID}&api_secret=${encodeURIComponent(secreto)}`, {
      method: 'POST', signal: AbortSignal.timeout(ESPERA_MS), body: JSON.stringify({ client_id: m.ga || `pago.${pago}`, events: [{ name: c.analytics, params }] }),
    });
  } catch (err) {
    console.error('[analytics] no se pudo avisar la compra', err instanceof Error ? err.name : '');
  }
}
