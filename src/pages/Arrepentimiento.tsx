// /arrepentimiento/ (23/12/2026): BOTÓN DE ARREPENTIMIENTO y BOTÓN DE BAJA DE SERVICIO (Disposición 954/2025, Argentina).
// Sin registro previo. El código lo crea el servidor (api/contacto.ts), queda en Supabase y se muestra en el momento.
import { useEffect, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { MaskTitle } from '../components/site/Bits';
import { enviarPedido, useAntiSpam } from '../components/site/FormContacto';
import { scrollToId } from '../lib/scroll';
import { CASOS, DIAS, PAISES, PASOS, PRODUCTOS_ARR, type Pais } from '../content/arrepentimiento';

const CORREO = 'info@espaciodegeometriasagrada.com';
const input = 'h-14 w-full rounded-[14px] border-0 bg-white px-5 text-reading text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[var(--ochre)]';
type Pedido = 'arrepentimiento' | 'baja';

// Tarjeta de país: se despliega al tocarla.
function TarjetaPais({ p }: { p: Pais }) {
  return (
    <details className="group self-start rounded-[20px] bg-white ring-1 ring-[var(--hair)] open:ring-2 open:ring-[#66CC99]">
      <summary className="flex min-h-[64px] cursor-pointer list-none items-center gap-3 px-5 [&::-webkit-details-marker]:hidden">
        <img src={`https://flagcdn.com/w40/${p.codigo}.png`} alt="" width={24} height={17} loading="lazy" className="h-[17px] w-[24px] flex-none rounded-[3px] object-cover" />
        <span className="flex-1 font-display text-[18px] font-bold text-ink">{p.pais}</span>
        <ChevronDown size={20} aria-hidden className="flex-none text-ink transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-5 text-[17px] leading-relaxed text-ink-2">
        {p.plazo && <p>La ley dice {p.plazo}.</p>}
        <p className="font-display text-[20px] font-bold leading-tight text-ink">{p.plazo ? 'Nosotros te damos' : 'Tenés'} {DIAS} días corridos</p>
        <p className="mt-2">Desde el momento en que te enviamos el acceso.</p>
        {p.ley && <p className="mt-3 text-[14px]">{p.ley}</p>}
      </div>
    </details>
  );
}

export default function Arrepentimiento() {
  const [pedido, setPedido] = useState<Pedido>('arrepentimiento');
  const [estado, setEstado] = useState<'idle' | 'busy' | 'error' | 'limite' | 'ok'>('idle');
  const [codigo, setCodigo] = useState('');
  const anti = useAntiSpam(false);
  useEffect(() => { if (new URLSearchParams(location.search).get('pedido') === 'baja') setPedido('baja'); }, []);

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (estado === 'busy') return;
    const fd = new FormData(e.currentTarget);
    const v = (k: string) => String(fd.get(k) ?? '').trim();
    setEstado('busy');
    const campos = [
      { etiqueta: 'Pedido', valor: pedido === 'baja' ? 'Baja de servicio' : 'Arrepentimiento de compra' },
      { etiqueta: 'País', valor: v('pais') }, { etiqueta: 'Qué compró', valor: v('producto') },
      { etiqueta: 'Fecha de compra', valor: v('fecha') }, { etiqueta: 'Comprobante', valor: v('comprobante') },
    ].filter((c) => c.valor);
    const r = await enviarPedido({
      tipo: 'arrepentimiento', formulario: pedido === 'baja' ? 'Baja de servicio' : 'Arrepentimiento', origen: pedido === 'baja' ? 'BAJA DE SERVICIO' : 'ARREPENTIMIENTO',
      nombre: v('name'), email: v('email'), mensaje: v('mensaje'), campos,
      sitio_web: v('sitio_web'), t: Date.now() - anti.inicio.current, token: anti.token.current,
    });
    anti.reiniciar();
    if (r.estado === 'ok' && r.codigo) { setCodigo(r.codigo); setEstado('ok'); } else setEstado(r.estado === 'limite' ? 'limite' : 'error');
  };

  const pestana = (p: Pedido, t: string) => (
    <button type="button" aria-pressed={pedido === p} onClick={() => setPedido(p)} className={`min-h-[52px] rounded-[14px] px-4 text-small font-bold transition-colors ${pedido === p ? 'bg-[#094372] text-white' : 'bg-white text-ink ring-1 ring-[var(--hair)]'}`}>{t}</button>
  );

  const bajar = (h: string) => (e: React.MouseEvent) => { e.preventDefault(); scrollToId(h.slice(1), 100); };

  return (
    <>
      <section className="wrap pb-[8svh] tope">
        <p className="kicker">Legales</p>
        <MaskTitle text="Botón de arrepentimiento" lineas={['Botón de arrepentimiento']} className="display mt-4" style={{ fontSize: 'min(var(--fs-hero), clamp(32px, 4.4vw, 76px))', lineHeight: 1 }} />
        <p className="egs-neg mt-6 max-w-[62ch] text-reading leading-relaxed text-ink-2">Si compraste y cambiaste de idea, <b>podés pedir la devolución desde acá</b>, siempre que estés dentro del plazo que corresponde a tu producto. También podés <b>dar de baja un servicio</b>, como el Club.</p>
        <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PASOS.map((p, i) => (
            <li key={p.t} className="flex flex-col rounded-[20px] bg-[#f1f6fa] p-6">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-[#094372] font-display text-[18px] font-bold text-white">{i + 1}</span>
              <b className="mt-4 font-display text-[19px] font-bold leading-tight text-ink">{p.href ? <a href={p.href} onClick={bajar(p.href)} className="underline underline-offset-4">{p.t}</a> : p.t}</b>
              <span className="mt-2 text-[17px] leading-relaxed text-ink-2">{p.x}</span>
            </li>
          ))}
        </ol>
      </section>

      <section id="paises" className="wrap pb-[8svh]" aria-labelledby="arr-paises">
        <h2 id="arr-paises" className="display text-[clamp(28px,3.2vw,52px)] leading-tight">Cuántos días tenés, según tu país</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{PAISES.map((p) => <TarjetaPais key={p.pais} p={p} />)}</div>
        <p className="egs-neg mt-6 max-w-[70ch] text-reading leading-relaxed text-ink-2">¿Tu país no está? Vale lo mismo: <b>{DIAS} días corridos desde que te enviamos el acceso</b>.</p>
      </section>

      <section className="wrap pb-[8svh]" aria-labelledby="arr-casos">
        <h2 id="arr-casos" className="display text-[clamp(28px,3.2vw,52px)] leading-tight">Cómo funciona con cada compra</h2>
        <dl className="mt-8 max-w-[980px]">
          {CASOS.map((c) => (
            <div key={c.que} className="grid gap-x-8 gap-y-2 border-t hairline py-6 md:grid-cols-[280px_1fr]">
              <dt className="font-display text-reading font-bold text-ink">{c.que}</dt>
              <dd className="text-reading leading-relaxed text-ink-2">{c.texto}{c.link && <> <a href={c.link.href} className="font-medium text-ink underline underline-offset-4">{c.link.t}</a>.</>}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 max-w-[70ch] text-reading leading-relaxed text-ink-2">¿Tenés dudas? <a href="/contacto/" className="font-medium text-ink underline underline-offset-4">Escribinos</a> y te ayudamos.</p>
      </section>

      <section id="formulario" className="wrap pb-[10svh]" aria-labelledby="arr-form">
        <div className="rounded-[28px] bg-[#f1f6fa] p-6 sm:p-10 lg:p-14">
          <div className="mx-auto max-w-[720px]">
            <h2 id="arr-form" className="display mb-7 text-[clamp(28px,3.2vw,48px)] leading-tight">Hacé tu pedido</h2>
          {estado === 'ok' ? (
            <div role="status" className="text-reading text-ink">
              <Check size={32} aria-hidden className="text-[#66CC99]" />
              <h2 className="mt-4 font-display text-[clamp(24px,2.4vw,34px)] font-bold leading-tight">Recibimos tu pedido</h2>
              <p className="mt-4 text-ink-2">Tu código es:</p>
              <p className="mt-2 select-all rounded-[14px] bg-white px-5 py-4 font-display text-[clamp(20px,2vw,28px)] font-bold tracking-[0.04em]">{codigo}</p>
              <p className="mt-4 leading-relaxed text-ink-2">Guardalo: es tu comprobante. Te escribimos a tu correo para seguir.</p>
            </div>
          ) : (
            <form onSubmit={enviar} className="relative grid gap-3" aria-label="Pedido de arrepentimiento o baja">
              <div className="mb-2 grid gap-3 min-[480px]:grid-cols-2" role="group" aria-label="Qué querés hacer">
                {pestana('arrepentimiento', 'Me arrepentí de una compra')}
                {pestana('baja', 'Quiero dar de baja un servicio')}
              </div>
              <input name="name" required autoComplete="name" placeholder="Nombre y apellido" aria-label="Nombre y apellido" maxLength={120} className={input} />
              <input name="email" type="email" required autoComplete="email" placeholder="El email con el que compraste" aria-label="El email con el que compraste" maxLength={160} className={input} />
              <select name="pais" required defaultValue="" aria-label="Tu país" className={input}>
                <option value="" disabled>Tu país</option>
                {PAISES.map((p) => <option key={p.pais}>{p.pais}</option>)}
                <option>Otro país</option>
              </select>
              <select name="producto" required defaultValue="" aria-label="Qué compraste" className={input}>
                <option value="" disabled>Qué compraste</option>
                {PRODUCTOS_ARR.map((p) => <option key={p}>{p}</option>)}
              </select>
              <label className="grid gap-1.5 text-small text-ink-2">Fecha de compra (si la recordás)
                <input name="fecha" type="date" className={input} />
              </label>
              <input name="comprobante" placeholder="Número de comprobante (opcional)" aria-label="Número de comprobante (opcional)" maxLength={120} className={input} />
              <textarea name="mensaje" rows={3} placeholder="Algo que quieras contarnos (opcional)" aria-label="Algo que quieras contarnos (opcional)" maxLength={2000} className={`${input} h-auto py-4`} />
              <anti.Trampa />
              <button type="submit" disabled={estado === 'busy'} className="btn btn-primary mt-2 justify-center">{estado === 'busy' ? 'Un momento…' : pedido === 'baja' ? 'Pedir la baja' : 'Enviar mi pedido'}</button>
              {estado === 'error' && <p role="alert" className="text-small text-error">No pudimos enviar tu pedido. Probá de nuevo o escribinos a <span className="break-all">{CORREO}</span>: vale igual.</p>}
              {estado === 'limite' && <p role="alert" className="text-small">Ya recibimos varios pedidos tuyos. Si te falta algo, escribinos a <span className="break-all">{CORREO}</span>.</p>}
              <div ref={anti.caja} className="empty:hidden" />
            </form>
          )}
          </div>
        </div>
        <p className="mt-8 max-w-[80ch] text-small leading-relaxed text-ink-2">Vende: <b className="text-ink">SHARE &amp; MULTIPLY LLC</b> (<b className="text-ink">Espacio de Geometría Sagrada</b>), 7901 4th St N STE 300, St. Petersburg, FL 33702, Estados Unidos. <span className="break-all">{CORREO}</span></p>
      </section>
    </>
  );
}
