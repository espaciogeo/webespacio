// Crea el pago en Mercado Pago (pesos) o Stripe (dólares/euros) y devuelve la URL a la que va el comprador.
// Vercel la publica en /api/pagar. Claves en Vercel → Settings → Environment Variables:
//   MP_ACCESS_TOKEN   (Mercado Pago · credenciales de producción · Access Token)
//   STRIPE_SECRET_KEY (Stripe · Desarrolladores · Claves de API · clave secreta sk_live_…)
// El precio sale SIEMPRE del catálogo (src/content/productos.ts), nunca de lo que manda el navegador.
import { PRODUCTOS, MONEDA, bumpsDe, type Region } from '../src/content/productos';

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
const INTERVALO = { mes: 'month', año: 'year' } as const;

export async function POST(request: Request) {
  let body: { producto?: string; bumps?: string[]; email?: string; region?: Region };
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
  // Pesos con link fijo de Mercado Pago (suscripción o cuotas sin interés ya configuradas allá).
  if (region === 'ar' && p.linkAR) return json({ url: p.linkAR });
  if (region === 'ar' && base.cada) return json({ error: 'La suscripción en pesos todavía no está disponible acá' }, 400);
  const elegidos = bumpsDe(p, region).filter((b) => (body.bumps ?? []).includes(b.producto));
  const items = [
    { id: p.id, nombre: p.nombre, monto: base[moneda]!, cada: base.cada },
    ...elegidos.map((b) => ({ id: b.producto, nombre: b.nombre, monto: b.monto, cada: b.cada })),
  ];
  const conSuscripcion = items.some((i) => i.cada);

  const origin = new URL(request.url).origin;
  // Vuelta: la página del producto (con ?sumo= los bumps). Si el producto vuelve a un formulario externo (Club) pero
  // se sumó algo descargable (ebooks), vuelve a esa descarga con ?sumo=ID del producto, que muestra el botón al formulario.
  const externa = p.vuelta.startsWith('http');
  const descargable = elegidos.find((b) => !b.prod.vuelta.startsWith('http'));
  const vuelta = externa
    ? (descargable ? `${origin}${descargable.prod.vuelta}?sumo=${p.id}` : p.vuelta)
    : origin + p.vuelta + (elegidos.length ? `?sumo=${elegidos.map((b) => b.producto).join(',')}` : '');
  const volverAlCheckout = `${origin}/checkout/?p=${encodeURIComponent(p.id)}`;
  const referencia = `${p.id}|${items.map((i) => i.id).join('+')}|${Date.now()}`;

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
          auto_return: 'approved',
          external_reference: referencia,
          statement_descriptor: 'GEOMETRIA SAGRADA',
          ...(p.cuotas ? { payment_methods: { installments: p.cuotas } } : {}),
          metadata: { producto: p.id, bumps: elegidos.map((b) => b.producto).join(','), email },
        }),
      });
      const d = await r.json();
      if (!r.ok || !d.init_point) return json({ error: 'Mercado Pago no respondió. Probá de nuevo en un minuto.' }, 502);
      return json({ url: d.init_point });
    }

    const key = process.env.STRIPE_SECRET_KEY;
    if (!key) return json({ error: 'Falta configurar Stripe' }, 500);
    const f = new URLSearchParams({ mode: conSuscripcion ? 'subscription' : 'payment', success_url: vuelta, cancel_url: volverAlCheckout, customer_email: email, client_reference_id: referencia, locale: 'es', 'metadata[producto]': p.id, 'metadata[bumps]': elegidos.map((b) => b.producto).join(',') });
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
