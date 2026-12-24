// Checkout abierto → InitiateCheckout desde el servidor (23/12/2026). El navegador manda el mismo aviso con el mismo número.
// El producto, el precio y la moneda salen del catálogo, nunca de lo que manda el navegador. Solo si aceptó las cookies.
import { conversionDeCheckout } from '../src/content/conversiones.js';
import type { Region } from '../src/content/productos.js';
import { avisarAMeta, leerMedicion } from './_meta.js';
import { conPermiso, origenPermitido } from './_origen.js';

const json = (status: number, ok: boolean) => new Response(JSON.stringify({ ok }), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function atender(req: Request): Promise<Response> {
  let b: { producto?: unknown; region?: unknown; medicion?: unknown };
  try {
    const crudo = await req.text();
    if (crudo.length > 4000) return json(413, false);
    b = (JSON.parse(crudo) ?? {}) as typeof b;
  } catch { return json(400, false); }
  const origen = req.headers.get('origin') ?? '';
  const host = req.headers.get('x-forwarded-host') ?? req.headers.get('host') ?? '';
  if (!origenPermitido(req) && (!host || !/^https?:\/\//.test(origen) || origen.replace(/^https?:\/\//, '') !== host)) return json(403, false);
  const region = String(b.region ?? '');
  const conversion = ['ar', 'usd', 'eur'].includes(region) ? conversionDeCheckout(String(b.producto ?? ''), region as Region) : null;
  if (!conversion) return json(400, false);
  const medicion = leerMedicion(b.medicion);
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0].trim();
  await avisarAMeta({ conversion, id: medicion.id, medicion, ip, ua: req.headers.get('user-agent') ?? '', pagina: `${origen}/checkout/` });
  return json(200, true);
}

export const POST = conPermiso(atender);

export function GET(): Response { return json(405, false); }
