// Checkout propio (/checkout/?p=ID), 12/12/2026. Izquierda: producto + order bumps. Derecha: email, dónde paga y botón.
// El nombre NO se pide acá: lo carga una sola vez en Mercado Pago o Stripe (como titular de la tarjeta).
// El email sí: viaja precargado al medio de pago, así no lo escribe dos veces.
import { TIPO_ENVIO, servidor } from '../lib/micrositio';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Check, Lock } from 'lucide-react';
import { esBonoFundador, useBonosClub } from '../lib/bonosClub';
import { avisarCheckout, datosMedicion } from '../lib/medicion';
import { PROVINCIAS, costoEnvio, type ModoEnvio } from '../content/envios';
import { PRODUCTOS, TRANSFERENCIA, MONEDA, regiones, bumpsDe, formatoPrecio, type Region } from '../content/productos';

// Resaltados del catálogo: **negrita** · __negrita cursiva__ · [[negrita cursiva azul]]
function Rico({ t }: { t: string }) {
  return <>{t.split(/(\*\*.+?\*\*|__.+?__|\[\[.+?\]\])/g).map((x, i) =>
    x.startsWith('**') ? <b key={i} className="font-bold text-[#111]">{x.slice(2, -2)}</b>
    : x.startsWith('__') ? <b key={i} className="font-bold italic text-[#111]">{x.slice(2, -2)}</b>
    : x.startsWith('[[') ? <b key={i} className="font-bold italic text-[#094372]">{x.slice(2, -2)}</b>
    : x)}</>;
}

const ETIQUETA: Record<Region, { t: string; x: string }> = {
  ar: { t: 'Argentina', x: 'Pesos · Mercado Pago (tarjeta, débito, cuotas, dinero en cuenta)' },
  usd: { t: 'Otro país', x: 'Dólares · tarjeta internacional' },
  eur: { t: 'España / Europa', x: 'Euros · tarjeta' },
};

// En localhost no se cobra: /api/pagar devuelve esto en vez del link de pago, para poder recorrer todo el camino.
type Prueba = { prueba: true; medio: string; vuelta: string; pendiente: string; rechazado: string; link?: string };

export default function Checkout() {
  const [id, setId] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [region, setRegion] = useState<Region>('ar');
  const [prueba, setPrueba] = useState<Prueba | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    setId(q.get('p'));
    const r = q.get('r'); // ?r=ar|usd|eur: llega con el país ya elegido en la página anterior
    if (r === 'ar' || r === 'usd' || r === 'eur') setRegion(r);
    if (q.get('error')) setError('El pago no se completó. Podés intentarlo de nuevo.');
  }, []);
  const p = id ? PRODUCTOS[id] : undefined;

  const { vencidos } = useBonosClub(false); // si a la persona se le vencieron los bonos del Club, tampoco se le prometen acá
  const [provincia, setProvincia] = useState('');
  const [cp, setCp] = useState('');
  const [modo, setModo] = useState<ModoEnvio>('domicilio');
  const [transf, setTransf] = useState(false);
  const [bumps, setBumps] = useState<string[]>([]);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);

  const opciones = useMemo(() => (p ? regiones(p) : []), [p]);
  useEffect(() => { if (opciones.length && !opciones.includes(region)) setRegion(opciones[0]); }, [opciones, region]);
  useEffect(() => { if (p && !p.cerrado && opciones.includes(region)) avisarCheckout(p.id, region); }, [p, opciones, region]);
  const moneda = MONEDA[region];
  const bumpsDisp = p ? bumpsDe(p, region) : [];
  const sel = bumpsDisp.filter((b) => bumps.includes(b.producto));
  const envio = p?.envio ? costoEnvio({ provincia, cp, modo }) : 0;
  const total = p ? (p.precios.base[moneda] ?? 0) + (envio ?? 0) + sel.reduce((s, b) => s + b.monto, 0) : 0;
  // Lo que se sigue cobrando después de hoy: el producto (si es suscripción y no va por link fijo) + bumps con suscripción.
  const baseCada = p && p.precios.base.cada && !(region === 'ar' && (p.linkAR || p.primerMesAR)) ? [{ producto: p.id, nombre: p.nombre, monto: p.precios.base[moneda] ?? 0, cada: p.precios.base.cada }] : [];
  const recurrentes = [...baseCada, ...sel.filter((b) => b.cada)];
  const datosTransf = region !== 'usd' ? TRANSFERENCIA[region] : undefined;

  if (id === null) return <section className="wrap min-h-[60svh] tope" />;
  if (!p) return (
    <section className="wrap min-h-[60svh] tope">
      <h1 className="display" style={{ fontSize: 'clamp(30px,3.4vw,48px)' }}>No encontramos ese producto</h1>
      <a href="/" className="btn btn-primary mt-8 inline-flex">Volver al inicio</a>
    </section>
  );

  if (p.cerrado && !import.meta.env.DEV) return (
    <section className="wrap min-h-[60svh] tope">
      <h1 className="display" style={{ fontSize: 'clamp(30px,3.4vw,48px)' }}>Las inscripciones están cerradas</h1>
      <p className="mt-5 text-reading text-ink-2">{p.nombre}</p>
      <a href="/formaciones/" className="btn btn-primary mt-8 inline-flex">Ver nuestras propuestas</a>
    </section>
  );

  const pagar = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setError('Revisá tu email: ahí te llega el comprobante.'); return; }
    if (envio === null) { setError('Completá la provincia y el código postal (4 números) para calcular el envío.'); return; }
    if (transf) return;
    setBusy(true);
    try {
      const r = await fetch(servidor('pagar'), { method: 'POST', headers: { 'content-type': TIPO_ENVIO }, body: JSON.stringify({ producto: p.id, bumps, email: email.trim(), region, medicion: datosMedicion(), ...(p.envio ? { envio: { provincia, cp: cp.trim(), modo } } : {}) }) });
      const d = await r.json().catch(() => ({}));
      if (d.prueba) { setPrueba(d as Prueba); setBusy(false); return; }
      if (!r.ok || !d.url) throw new Error(d.error || 'No pudimos iniciar el pago. Probá de nuevo.');
      location.href = d.url;
    } catch (err) { setError(err instanceof Error ? err.message : 'No pudimos iniciar el pago.'); setBusy(false); }
  };

  return (
    <section className="wrap grid grid-cols-12 items-start gap-x-6 gap-y-10 pb-[10svh] tope">
      {/* Izquierda: producto + order bumps */}
      <div className="col-span-12 lg:col-span-6">
        <p className="kicker">Estás comprando</p>
        <div className="mt-4 flex gap-5 rounded-[22px] border hairline p-5">
          <img src={p.img} alt="" className="aspect-square w-28 flex-none self-start rounded-[14px] object-cover shadow-[0_14px_24px_-14px_rgb(9_67_114/0.55)] sm:w-32" />
          <div className="min-w-0">
            <h1 className="font-display text-[clamp(20px,1.8vw,26px)] font-bold leading-tight text-ink">{p.nombre}</h1>
            <p className="mt-2 font-display text-[22px] font-bold text-[#094372]">{formatoPrecio(p.precios.base[moneda]!, moneda, p.precios.base.cada)}</p>
            {p.detalle && <p className="mt-1 text-small text-ink-2">{p.detalle}</p>}
            {p.primerMesAR && region === 'ar' && <p className="mt-1 text-small text-ink-2">Hoy pagás el primer mes. Después te escribimos para que sigas si querés.</p>}
          </div>
        </div>
        <ul className="mt-5 grid gap-2 text-body text-ink-2">
          {p.incluye.filter((x) => !(vencidos && p.id === 'club-anual' && esBonoFundador(x))).map((x) => <li key={x} className="flex gap-2"><Check size={18} aria-hidden className="mt-1 flex-none text-[#66CC99]" /><span><Rico t={x} /></span></li>)}
        </ul>
        {bumpsDisp.map((b) => (
          <label key={b.producto} className="mt-5 flex cursor-pointer items-start gap-3 rounded-[20px] border-2 border-[#66CC99] bg-[#eafff4] p-4">
            <input type="checkbox" className="mt-1 h-5 w-5 flex-none accent-[#094372]" checked={bumps.includes(b.producto)} onChange={(e) => setBumps((s) => e.target.checked ? [...s, b.producto] : s.filter((x) => x !== b.producto))} />
            {/* Fotito cuadrada a la izquierda del texto (si el producto tiene varias, van las tapas juntas) */}
            <span className="grid h-16 w-16 flex-none place-items-center overflow-hidden rounded-[12px] bg-[#094372] shadow-[0_8px_16px_-10px_rgb(9_67_114/0.6)]">
              {b.prod.imgs
                ? <span className="relative h-full w-full">{b.prod.imgs.slice(0, 3).map((src, i) => <img key={src} src={src} alt="" className="absolute top-1/2 w-[28px] -translate-y-1/2 rounded-[2px] shadow-[0_4px_8px_-3px_rgb(0_0_0/0.45)]" style={{ left: 5 + i * 13, zIndex: i, transform: `translateY(-50%) rotate(${(i - 1) * 7}deg)` }} />)}</span>
                : <img src={b.prod.img} alt="" className="h-full w-full object-cover" />}
            </span>
            <span className="min-w-0">
              <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#0f7a4f]">Sí, quiero sumarlo</span>
              <b className="mt-1 block text-ink">{b.nombre}: {b.normal != null && b.normal > b.monto && <s className="font-normal text-ink-3">{formatoPrecio(b.normal, moneda)}</s>} {formatoPrecio(b.monto, moneda, b.cada)}</b>
              {b.texto && <span className="mt-1 block text-small text-ink-2"><Rico t={b.texto} /></span>}
              {b.primerMes && <span className="mt-1 block text-small text-ink-2">Se cobra una sola vez, junto con tu compra. Después te escribimos para que sigas si querés.</span>}
            </span>
          </label>
        ))}
      </div>

      {/* Derecha: datos y pago */}
      <form onSubmit={pagar} noValidate className="col-span-12 rounded-[24px] bg-[var(--paper-2)] p-6 sm:p-8 lg:col-span-5 lg:col-start-8">
        <label className="grid gap-2">
          <span className="text-small font-medium text-ink-2">Tu email *</span>
          <input type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="nombre@correo.com"
            className="h-14 w-full rounded-[16px] border-0 bg-white px-5 text-body text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[#094372]" />
          <span className="text-[13px] text-ink-3">{region === 'ar' && p.linkAR ? 'Ahí te llega el comprobante. Usá este mismo email en Mercado Pago.' : 'Ahí te llega el comprobante. No lo vas a tener que escribir de nuevo.'}</span>
        </label>

        <fieldset className="mt-6">
          <legend className="text-small font-medium text-ink-2">¿Desde dónde pagás?</legend>
          <div className="mt-2 grid gap-2">
            {opciones.map((r) => (
              <label key={r} className={`flex cursor-pointer gap-3 rounded-[16px] bg-white p-4 ring-1 ${region === r ? 'ring-2 ring-[#094372]' : 'ring-[var(--hair)]'}`}>
                <input type="radio" name="region" className="mt-1 accent-[#094372]" checked={region === r} onChange={() => { setRegion(r); setTransf(false); }} />
                <span><b className="block text-ink">{ETIQUETA[r].t} · {formatoPrecio(p.precios.base[MONEDA[r]]!, MONEDA[r], p.precios.base.cada)}</b><span className="text-small text-ink-2">{ETIQUETA[r].x}</span></span>
              </label>
            ))}
          </div>
        </fieldset>

        {p.envio && (
          <fieldset className="mt-6">
            <legend className="text-small font-medium text-ink-2">Envío por Andreani</legend>
            <div className="mt-2 grid gap-2 sm:grid-cols-[1fr_130px]">
              <select aria-label="Provincia" value={provincia} onChange={(e) => setProvincia(e.target.value)} className="h-14 w-full min-w-0 rounded-[16px] border-0 bg-white px-4 text-body text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[#094372]"><option value="">Provincia *</option>{PROVINCIAS.map((x) => <option key={x}>{x}</option>)}</select>
              <input aria-label="Código postal" value={cp} onChange={(e) => setCp(e.target.value)} maxLength={8} autoComplete="postal-code" placeholder="C. postal *" className="h-14 w-full min-w-0 rounded-[16px] border-0 bg-white px-4 text-body text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[#094372]" />
            </div>
            <div className="mt-2 grid gap-2">
              {([['domicilio', 'A tu domicilio'], ['sucursal', 'Retirás en una sucursal de Andreani']] as const).map(([m, t]) => {
                const costo = costoEnvio({ provincia, cp, modo: m });
                return (
                  <label key={m} className={`flex cursor-pointer items-center gap-3 rounded-[16px] bg-white p-4 ring-1 ${modo === m ? 'ring-2 ring-[#094372]' : 'ring-[var(--hair)]'}`}>
                    <input type="radio" name="envio" className="accent-[#094372]" checked={modo === m} onChange={() => setModo(m)} />
                    <span className="flex-1 text-ink">{t}</span><b className="text-ink">{costo === null ? '' : formatoPrecio(costo, 'ARS')}</b>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {datosTransf && (
          <label className="mt-4 flex cursor-pointer items-center gap-3 text-small text-ink-2">
            <input type="checkbox" className="h-4 w-4 accent-[#094372]" checked={transf} onChange={(e) => setTransf(e.target.checked)} /> Prefiero pagar por transferencia bancaria
          </label>
        )}
        {transf && datosTransf && (
          <div className="mt-4 rounded-[16px] bg-white p-4 text-small text-ink-2 ring-1 ring-[var(--hair)]">
            <p><b className="text-ink">Titular:</b> {datosTransf.titular}</p>
            <p><b className="text-ink">Banco:</b> {datosTransf.banco}</p>
            <p><b className="text-ink">Cuenta:</b> {datosTransf.cuenta}</p>
            {datosTransf.alias && <p><b className="text-ink">Alias:</b> {datosTransf.alias}</p>}
            <p className="mt-3">Transferí {formatoPrecio(total, moneda)} y mandá el comprobante a <b className="text-ink">{datosTransf.comprobante}</b> con tu email. Te habilitamos la descarga apenas lo veamos.</p>
          </div>
        )}

        <div className="mt-6 flex items-baseline justify-between border-t hairline pt-5">
          <span className="text-body text-ink-2">{recurrentes.length ? 'Hoy pagás' : 'Total'}</span>
          <b className="font-display text-[28px] text-ink">{formatoPrecio(total, moneda)}</b>
        </div>
        {recurrentes.map((b) => <p key={b.producto} className="mt-1 text-right text-small text-ink-2">Después, {b.nombre}: {formatoPrecio(b.monto, moneda, b.cada)}. Cancelás cuando quieras.</p>)}
        {!transf && (
          <button type="submit" disabled={busy} className="btn btn-primary mt-5 w-full justify-center">
            {busy ? 'Abriendo el pago…' : <>Pagar {formatoPrecio(total, moneda)} <ArrowRight size={18} aria-hidden /></>}
          </button>
        )}
        {error && <p role="alert" className="mt-3 text-small text-error">{error}</p>}
        {prueba && (
          <div role="status" className="mt-5 rounded-[18px] bg-white p-5 ring-2 ring-[#66CC99]">
            <b className="block font-display text-[19px] text-ink">Prueba en tu compu: no se cobró nada</b>
            <p className="mt-2 text-small text-ink-2">En la web, acá se abre {prueba.medio} para pagar {formatoPrecio(total, moneda)}. Elegí qué querés ver:</p>
            <div className="mt-4 grid gap-2">
              <a href={prueba.vuelta} className="btn btn-primary justify-center">Si el pago sale bien</a>
              <a href={prueba.pendiente} className="btn btn-ghost justify-center">Si el pago queda pendiente</a>
              <a href={prueba.rechazado} className="btn btn-ghost justify-center">Si el pago se rechaza</a>
              {prueba.link && <a href={prueba.link} target="_blank" rel="noopener" className="py-2 text-center text-small text-ink-2 underline underline-offset-4">Ver el link real de Mercado Pago (este sí cobra)</a>}
            </div>
          </div>
        )}
        <p className="mt-4 flex items-center gap-2 text-[13px] text-ink-3"><Lock size={14} aria-hidden /> Pagás en la pantalla segura de {region === 'ar' ? 'Mercado Pago' : 'Stripe'} y volvés directo {p.id.startsWith('club-') ? 'a completar tu ingreso' : p.id.startsWith('workshop-') ? 'a completar tu ficha' : p.id === 'libro' ? 'a cargar tu dirección' : 'a tu descarga'}.{p.id === 'club-clase' || p.id === 'libro' || p.id.startsWith('workshop-') ? '' : ' 15 días de garantía.'}</p>
      </form>
    </section>
  );
}
