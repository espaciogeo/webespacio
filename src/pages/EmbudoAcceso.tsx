// Bonos y acceso de un embudo, como micrositio (24/12/2026): menú a la izquierda y una sección por vez.
// El contenido está en content/embudos.ts → recursos. Cada sección tiene su dirección (#ebook-7-trazos) para mandarla por correo.
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, CalendarDays, Check, Download, FileText, Lock, MessageCircle, Video as VideoIcon } from 'lucide-react';
import { Video } from '../components/site/Bits';
import { Horarios } from '../components/site/ProximaClase';
import { fechaDe, type Bloque, type Embudo as Datos } from '../content/embudos';
import { Libro, Tablet } from './Ebooks';
import { SolidoGira } from './QuienesSomos';

const TZ = 'America/Argentina/Buenos_Aires';
const dia = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('es-AR', { timeZone: TZ, ...o });
const Rico = ({ t }: { t: string }) => <>{t.split(/(\*\*.+?\*\*)/g).map((x, i) => (x.startsWith('**') ? <b key={i}>{x.slice(2, -2)}</b> : x))}</>;
const h3 = 'font-display text-[21px] font-semibold leading-tight text-ink';
const aviso = 'rounded-[18px] bg-[#f1f6fa] p-5 text-[17px] leading-relaxed text-ink-2';

function Solidos({ items }: { items: Extract<Bloque, { t: 'solidos' }>['items'] }) {
  const [n, setN] = useState(0);
  const s = items[n];
  return (
    <div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 sm:gap-3" role="group" aria-label="Elegí un sólido">
        {items.map((x, i) => (
          <button key={x.n} type="button" aria-pressed={i === n} onClick={() => setN(i)} className={`flex flex-col items-center rounded-[18px] px-2 py-4 text-[16px] font-medium transition-colors ${i === n ? 'bg-[#094372] text-white' : 'bg-[#f1f6fa] text-ink hover:bg-[#e3edf4]'}`}><SolidoGira idx={x.idx} className="h-16 w-16" />{x.n}</button>
        ))}
      </div>
      <h3 className={`mt-7 ${h3}`}>{s.n}</h3>
      <div className="mt-3" key={s.v.id}><Video {...s.v} title={s.n} /></div>
      {s.descarga && <a href={s.descarga} target="_blank" rel="noopener" className="btn btn-primary mt-5 inline-flex"><Download size={18} aria-hidden /> Descargar el audio</a>}
    </div>
  );
}

function Pieza({ b, e, hecha }: { b: Bloque; e: Datos; hecha: boolean }) {
  switch (b.t) {
    case 'texto': return <p className="egs-neg text-reading leading-relaxed text-ink-2"><Rico t={b.x} /></p>;
    case 'video': return <Video {...b.v} title={b.titulo} />;
    case 'solidos': return <Solidos items={b.items} />;
    case 'boton': return <a href={b.href} className="btn btn-primary inline-flex justify-self-start">{b.x} <ArrowRight size={18} aria-hidden /></a>;
    case 'archivos': return (
      <ul className="grid gap-3 sm:grid-cols-2">{b.items.map((a) => <li key={a.t}><a href={a.href} target="_blank" rel="noopener" className="flex min-h-[72px] items-center gap-4 rounded-[18px] p-4 text-[17px] font-medium leading-snug text-ink ring-1 ring-[var(--hair)] transition-colors hover:bg-[#f1f6fa]"><span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-[#094372] text-white"><FileText size={20} aria-hidden /></span><span className="flex-1">{a.t}</span><Download size={18} aria-hidden className="flex-none" /></a></li>)}</ul>
    );
    case 'tapa': return (
      <div className="grid items-center gap-x-8 gap-y-6 rounded-[24px] bg-[#f1f6fa] p-6 sm:grid-cols-[190px_1fr] sm:p-8">
        {b.tipo === 'libro' ? <Libro src={b.img} alt="" className="mx-auto w-[170px] sm:w-full" /> : <Tablet src={b.img} alt="" />}
        <div><p className="text-reading leading-relaxed text-ink-2">{b.x}</p><a href={b.archivo} target="_blank" rel="noopener" className="btn btn-primary mt-5 inline-flex"><Download size={18} aria-hidden /> Descargar</a></div>
      </div>
    );
    case 'tarea': return (
      <div className="egs-neg rounded-[24px] p-6 ring-1 ring-[var(--hair)] sm:p-8">
        <h3 className={h3}>{b.titulo}</h3>
        <ol className="mt-5 grid gap-4">{b.pasos.map((p, i) => <li key={p} className="flex gap-4 text-[17px] leading-relaxed text-ink-2">{b.pasos.length > 1 && <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#094372] text-[15px] font-semibold text-white">{i + 1}</span>}<span className="pt-0.5"><Rico t={p} /></span></li>)}</ol>
        {b.preguntas.length > 0 && <div className="mt-6 rounded-[18px] bg-[#e6f6ee] p-5"><p className="font-semibold text-ink">Después, respondé en tu cuaderno:</p><ul className="mt-3 grid gap-2 text-[17px] leading-snug text-ink">{b.preguntas.map((q) => <li key={q}>{q}</li>)}</ul></div>}
      </div>
    );
    case 'columnas': return (
      <div className="egs-neg rounded-[24px] p-6 ring-1 ring-[var(--hair)] sm:p-8">
        <h3 className={h3}>{b.titulo}</h3>
        <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{b.intro}</p>
        {/* La hoja, dibujada: tres columnas con su figura, la pregunta y renglones para escribir */}
        <div className="mt-6 grid overflow-hidden rounded-[18px] bg-[#fbfcfd] shadow-[0_18px_36px_-22px_rgb(9_67_114/0.45),inset_0_0_0_1px_var(--line-2)] sm:grid-cols-3">
          {b.items.map((c, i) => (
            <div key={c.n} className={`flex flex-col items-center px-5 py-7 text-center ${i ? 'border-t-2 border-dashed border-[#66CC99] sm:border-l-2 sm:border-t-0' : ''}`}>
              <h4 className="font-display text-[20px] font-semibold text-ink">{c.n}</h4>
              <div className="mt-4 grid h-[130px] place-items-center">{c.dibujo === 'solido' ? <SolidoGira idx={3} className="solido-azul h-[130px] w-[130px]" /> : <img src={c.dibujo === 'laberinto' ? '/img/icono-laberinto.webp' : '/img/trazo-toroide-mini.webp'} alt="" loading="lazy" className={c.dibujo === 'laberinto' ? 'h-[112px] w-auto' : 'h-[130px] w-auto rounded-full'} />}</div>
              <p className="mt-5 text-[17px] font-medium leading-snug text-ink">{b.pregunta}</p>
              <div aria-hidden className="mt-3 grid w-full gap-6 pt-5">{[0, 1, 2].map((k) => <span key={k} className="block border-b border-[#094372]/25" />)}</div>
            </div>
          ))}
        </div>
        <p className="mt-6 rounded-[18px] bg-[#e6f6ee] p-5 text-center text-[18px] leading-relaxed text-ink"><Rico t={b.cierre} /></p>
      </div>
    );
    case 'libro': return (
      <div className="egs-neg grid items-center gap-x-10 gap-y-7 rounded-[24px] bg-[#f1f6fa] p-6 sm:grid-cols-[240px_1fr] sm:p-9">
        <img src="/img/libro-800.webp" alt="Tapa del libro Geometría Sagrada, de Monique Dumoulin" width={632} height={885} loading="lazy" className="mx-auto w-[200px] mix-blend-multiply sm:w-full" />
        <div>
          <p className="text-reading leading-relaxed text-ink-2"><b>12 años de enseñanza en 228 páginas.</b> Un libro escrito para todo el mundo: solo necesitás disposición a redescubrirte.</p>
          <ul className="mt-5 grid gap-2.5 text-[17px] text-ink">{['No necesitás conocimientos previos', 'No hace falta saber dibujar', 'Trae ejercicios y láminas', 'Incluye acceso a un micrositio con material complementario'].map((x) => <li key={x} className="flex gap-2.5"><Check size={20} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" />{x}</li>)}</ul>
          <a href="/libro/" target="_blank" rel="noopener" className="btn btn-primary mt-7 inline-flex">Conocer el libro <ArrowRight size={18} aria-hidden /></a>
        </div>
      </div>
    );
    case 'grabacion': {
      const g = e.grabacion[b.n - 1], d = e.encuentros[b.n - 1];
      if (g) return <div><Video provider={g.provider} id={g.id} title={`Encuentro ${b.n}`} /><p className="mt-3 text-[17px] text-ink-2">La ves hasta el {dia(new Date(`${g.hasta}T12:00:00-03:00`), { day: 'numeric', month: 'long' })}.</p></div>;
      return <p className={aviso}><b className="font-semibold text-ink">La grabación</b> aparece acá después del encuentro{d && !hecha ? `, el ${dia(fechaDe(d), { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '')}` : ''}. La tenés disponible 7 días.</p>;
    }
    case 'encuentros': return (
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-[24px] p-6 ring-1 ring-[var(--hair)]">
          <h3 className={h3}>Tus encuentros</h3>
          <ul className="mt-5 grid gap-4">{e.encuentros.map(fechaDe).map((d, i) => <li key={i} className="flex items-start gap-3 text-[17px] text-ink-2"><CalendarDays size={22} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" /><span><b className="block font-semibold text-ink first-letter:uppercase">{dia(d, { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '')}</b>{d.toLocaleTimeString('es-AR', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false })} h de Argentina · {e.duracion.replace(' cada uno', '')}</span></li>)}</ul>
          {e.zoom ? <a href={e.zoom} target="_blank" rel="noopener" className="btn btn-primary mt-6 inline-flex"><VideoIcon size={18} aria-hidden /> Entrar por Zoom</a> : <p className={`mt-6 ${aviso}`}>El link para entrar aparece acá y te llega por correo unos días antes.</p>}
        </div>
        <div className="rounded-[24px] p-6 ring-1 ring-[var(--hair)]"><h3 className={h3}>A qué hora es en tu país</h3><div className="mt-5">{e.encuentros[0] && <Horarios d={fechaDe(e.encuentros[0])} claro={false} />}</div></div>
        <div className="rounded-[24px] p-6 ring-1 ring-[var(--hair)] lg:col-span-2">
          <h3 className={h3}>Qué tener a mano</h3>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2 text-[17px] text-ink-2">{e.materiales.map((m) => <li key={m} className="flex gap-2"><Check size={20} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" />{m}</li>)}</ul>
          {e.whatsapp && <a href={e.whatsapp} target="_blank" rel="noopener" className="btn btn-ghost mt-6 inline-flex"><MessageCircle size={18} aria-hidden /> Sumarme al grupo de avisos</a>}
        </div>
      </div>
    );
  }
}

export default function EmbudoAcceso({ e, hecha, avance }: { e: Datos; hecha: boolean; avance: React.ReactNode }) {
  const R = e.recursos;
  const [n, setN] = useState(0);
  const [vistas, setVistas] = useState<string[]>([]);
  const caja = useRef<HTMLDivElement>(null);
  const clave = `egs-visto-${e.id}`;
  useEffect(() => {
    try { setVistas(JSON.parse(localStorage.getItem(clave) ?? '[]') as string[]); } catch { /* sin memoria del navegador */ }
    const leer = () => { const i = R.findIndex((x) => x.id === location.hash.slice(1)); if (i >= 0) setN(i); };
    leer();
    window.addEventListener('hashchange', leer);
    return () => window.removeEventListener('hashchange', leer);
  }, [clave, R]);
  const abierto = (i: number) => R[i].cuando === 'ya' || hecha;
  useEffect(() => {
    if (!abierto(n)) return;
    setVistas((v) => { if (v.includes(R[n].id)) return v; const x = [...v, R[n].id]; try { localStorage.setItem(clave, JSON.stringify(x)); } catch { /* sin memoria del navegador */ } return x; });
  }, [n, hecha]); // eslint-disable-line react-hooks/exhaustive-deps
  const ir = (i: number) => { setN(i); history.replaceState(null, '', `#${R[i].id}`); const c = caja.current; if (c && c.getBoundingClientRect().top < 0) window.scrollTo({ top: c.getBoundingClientRect().top + window.scrollY - 20 }); };
  const r = R[n];
  return (
    <>
      <section className="wrap pb-8 pt-8">
        {avance}
        <h1 className="display mt-6" style={{ fontSize: 'clamp(36px, 4.2vw, 70px)', lineHeight: 1 }}>{e.titulo}: tus recursos</h1>
        <p className="mt-4 max-w-[60ch] text-reading leading-relaxed text-ink-2">Todo tu workshop en un solo lugar. Guardá esta página en favoritos.</p>
      </section>
      <section ref={caja} className="wrap grid items-start gap-x-10 gap-y-6 pb-[var(--section-y)] lg:grid-cols-[320px_1fr]">
        {/* Menú: lista en compu, desplegable en el celular */}
        <nav aria-label="Recursos" className="hidden rounded-[24px] bg-[#094372] p-3 lg:sticky lg:top-5 lg:block">
          <ol className="grid gap-1">{R.map((x, i) => { const on = i === n, ab = abierto(i); return <li key={x.id}><button type="button" aria-current={on || undefined} onClick={() => ir(i)} className={`flex min-h-[46px] w-full items-center gap-3 rounded-[14px] px-3 text-left font-sans text-[16px] leading-snug transition-colors ${on ? 'bg-white font-medium text-[#094372]' : 'text-white hover:bg-white/10'}`}><span className={`grid h-7 w-7 flex-none place-items-center rounded-full text-[13px] font-semibold ${!ab ? 'bg-white/10 text-white/80' : vistas.includes(x.id) ? 'bg-[#66CC99] text-[#094372]' : on ? 'bg-[#094372] text-white' : 'bg-white/15'}`}>{!ab ? <Lock size={13} aria-label="Se habilita después del primer encuentro" /> : vistas.includes(x.id) ? <Check size={14} strokeWidth={3} aria-label="Visto" /> : i + 1}</span>{x.menu}</button></li>; })}</ol>
        </nav>
        <label className="grid gap-2 text-[15px] text-ink-2 lg:hidden">Elegí qué ver
          <select value={n} onChange={(ev) => ir(Number(ev.target.value))} className="h-14 w-full rounded-[16px] border-0 bg-[#094372] px-4 text-[17px] font-medium text-white">{R.map((x, i) => <option key={x.id} value={i}>{i + 1}. {x.menu}{abierto(i) ? '' : ' (todavía no)'}</option>)}</select>
        </label>

        <article className="min-w-0" key={r.id}>
          <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={{ fontSize: 'clamp(28px, 2.8vw, 46px)', lineHeight: 1.06 }}>{r.titulo}</h2>
          {r.bajada && <p className="mt-3 max-w-[62ch] text-reading leading-relaxed text-ink-2">{r.bajada}</p>}
          <div className="mt-7 grid gap-6">
            {abierto(n) ? r.bloques.map((b, i) => <Pieza key={i} b={b} e={e} hecha={hecha} />) : <p className={`flex items-center gap-3 ${aviso}`}><Lock size={20} aria-hidden className="flex-none" />Se habilita al terminar el primer encuentro.</p>}
          </div>
          <div className="mt-10 flex items-center justify-between gap-4 border-t hairline pt-6">
            {n > 0 ? <button type="button" onClick={() => ir(n - 1)} className="inline-flex min-h-[44px] items-center gap-2 text-[16px] font-medium text-ink-2 hover:text-ink"><ArrowLeft size={18} aria-hidden /> {R[n - 1].menu}</button> : <span />}
            {n < R.length - 1 && <button type="button" onClick={() => ir(n + 1)} className="btn btn-primary">{R[n + 1].menu} <ArrowRight size={18} aria-hidden /></button>}
          </div>
        </article>
      </section>
    </>
  );
}
