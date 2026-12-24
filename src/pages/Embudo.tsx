// Molde de los embudos (24/12/2026): venta, gracias con ficha y acceso. Los datos de cada uno: content/embudos.ts. El pago es el checkout propio.
// Sin menú, con un pie sin links de navegación (PieCarta). La página de acceso es un micrositio: EmbudoAcceso.tsx. En localhost, la barra azul de arriba muestra los estados y los pasos.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Award, CalendarDays, Check, Clock, Play, ShieldCheck, Video as VideoIcon } from 'lucide-react';
import { Accordion, Video } from '../components/site/Bits';
import { CajaOferta, SelectorPais } from '../components/site/CajaOferta';
import { armarOrigen, enviarFormulario, useAntiSpam } from '../components/site/FormContacto';
import { Carrusel } from '../components/site/Carrusel';
import { PieCarta } from '../components/site/PieCarta';
import { Horarios } from '../components/site/ProximaClase';
import { fechaDe, rutaDe, type Bono, type Dibujo, type Embudo as Datos, type Estado, type PasoEmbudo } from '../content/embudos';
import { MONEDA, PRODUCTOS, formatoPrecio, type Region } from '../content/productos';
import { Img } from '../lib/Img';
import { Libro, Tablet } from './Ebooks';
import EmbudoAcceso from './EmbudoAcceso';
import { Cita, VideoCaja, VIDEOS } from './FormacionProfesional';

const TZ = 'America/Argentina/Buenos_Aires';
const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.04 } as const;
const H2 = 'font-display font-medium tracking-[-0.03em] text-balance';
const input = 'h-14 w-full rounded-[16px] border-0 bg-[#f1f6fa] px-5 text-[17px] text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[var(--ochre)]';
const Rico = ({ t }: { t: string }) => <>{t.split(/(\*\*.+?\*\*)/g).map((x, i) => (x.startsWith('**') ? <b key={i}>{x.slice(2, -2)}</b> : x))}</>;
const dia = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString('es-AR', { timeZone: TZ, ...o });
const fechas = (e: Datos) => {
  const ds = e.encuentros.map(fechaDe);
  const mes = (d: Date) => dia(d, { month: 'long' });
  const juntos = ds.every((d) => mes(d) === mes(ds[0]));
  return ds.map((d, i) => `${dia(d, { day: 'numeric' })}${!juntos || i === ds.length - 1 ? ` de ${mes(d)}` : ''}`).join(' y ');
};

// Los 3 campos en secuencia, como en la figura 2 del libro: electromagnético, gravitacional y de potencial.
function TresCampos({ trazo }: { trazo: string }) {
  const v = { stroke: 'var(--ochre)' };
  const almendra = (cx: number, cy: number, w: number, h: number) => { const r = (w * w + h * h) / (2 * w); return `M${cx} ${cy - h}A${r} ${r} 0 0 1 ${cx} ${cy + h}A${r} ${r} 0 0 1 ${cx} ${cy - h}`; };
  const Persona = ({ x, y, e = 1 }: { x: number; y: number; e?: number }) => <g transform={`translate(${x} ${y}) scale(${e})`} strokeWidth={1.5 / e}><circle cy={-19.5} r={3.6} /><path d="M-8 3L-5.5-12Q0-15.5 5.5-12L8 3M-3.6-9V6L-4.4 24M3.6-9V6L4.4 24M0 7V10" /></g>;
  return (
    <svg viewBox="0 0 226 92" className="h-24 w-auto max-w-full" fill="none" stroke={trazo} strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={almendra(22, 46, 19, 36)} {...v} strokeWidth={2} /><Persona x={22} y={46} />
      {[17, 14, 11, 8, 5, 2].map((k) => <g key={k} opacity={0.75} strokeWidth={0.9}><circle cx={109 - k} cy={46} r={36} /><circle cx={109 + k} cy={46} r={36} /></g>)}
      <path d={almendra(109, 46, 19, 33)} {...v} strokeWidth={2} /><Persona x={109} y={46} e={0.9} />
      {[7, 5, 3, 1].map((k) => <g key={k} opacity={0.75} strokeWidth={0.9}><circle cx={200 - k} cy={46} r={15} /><circle cx={200 + k} cy={46} r={15} /></g>)}
      {[16, 46, 76].map((y) => <g key={y}><path d={almendra(200, y, 8, 15)} {...v} /><Persona x={200} y={y} e={0.42} /></g>)}
    </svg>
  );
}

function Figura({ d, clase = 'h-24 w-24', trazo = '#fff' }: { d: Dibujo; clase?: string; trazo?: string }) {
  const v = { stroke: 'var(--ochre)' };
  const P = (k: number, n: number, r: number, cx = 50, cy = 50) => { const a = (k / n) * 2 * Math.PI - Math.PI / 2; return `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`; };
  if (d === 'laberinto') return <img src="/img/icono-laberinto.webp" alt="" loading="lazy" className="h-24 w-auto" />; // laberinto cretense del ebook
  if (d === 'campos') return <TresCampos trazo={trazo} />;
  return (
    <svg viewBox="0 0 100 100" className={clase} fill="none" stroke={trazo} strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d === 'merkaba' && <><circle cx={50} cy={50} r={43} opacity={0.35} /><path d={`M${P(0, 3, 40)}L${P(1, 3, 40)}L${P(2, 3, 40)}Z`} /><path d={`M${P(0.5, 3, 40)}L${P(1.5, 3, 40)}L${P(2.5, 3, 40)}Z`} {...v} /><path d={`M${P(0, 3, 40)}L50 50M${P(1, 3, 40)}L50 50M${P(2, 3, 40)}L50 50`} opacity={0.5} /></>}
      {d === 'lectura' && <><circle cx={50} cy={50} r={41} /><path d="M36 11.5v77M64 11.5v77M11.5 36h77M11.5 64h77" opacity={0.45} />{[0, 1, 2, 3, 4, 5].map((k) => { const [x, y] = P(k, 6, 12).split(' '); return <circle key={k} cx={x} cy={y} r={12} {...v} />; })}</>}
      {d === 'solido' && <><path d={`M${[0, 1, 2, 3, 4, 5].map((k) => P(k, 6, 42)).join('L')}Z`} /><path d={`M${[0, 1, 2].map((k) => P(k, 3, 23)).join('L')}Z`} {...v} /><path d={[0, 1, 2].map((k) => `M${P(k, 3, 23)}L${P(k * 2, 6, 42)}M${P(k, 3, 23)}L${P(k * 2 + 1, 6, 42)}M${P(k, 3, 23)}L${P(k * 2 - 1, 6, 42)}`).join('')} opacity={0.6} /></>}
      {d === 'onda' && <>{[42, 33, 24, 15].map((r, i) => <path key={r} d={`M${Array.from({ length: 73 }, (_, k) => { const a = (k / 72) * 2 * Math.PI, q = r + (i % 2 ? 2.6 : -2.6) * Math.cos(8 * a); return `${(50 + q * Math.cos(a)).toFixed(1)} ${(50 + q * Math.sin(a)).toFixed(1)}`; }).join('L')}Z`} {...(i === 1 ? v : {})} opacity={1 - i * 0.15} />)}<circle cx={50} cy={50} r={4} fill="var(--ochre)" stroke="none" /></>}
    </svg>
  );
}

const numero = (v: string) => Number(v.replace(/\D/g, ''));
const conValor = (v: string) => /\d/.test(v);
function Tapa({ b }: { b: Bono }) {
  if (b.tipo === 'libro') return <Libro src={b.img} alt="" className="w-full" />;
  if (b.tipo === 'tablet') return <Tablet src={b.img} alt="" />;
  return <div className="relative w-full overflow-hidden rounded-[16px] bg-[#1c1f24] p-2 shadow-[0_34px_50px_-26px_rgb(9_67_114/0.6)]"><img src={b.img} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-[10px] object-cover" /><span aria-hidden className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#66CC99] text-[#094372]"><Play size={24} fill="currentColor" /></span></div>;
}

// ---------- Solo en localhost: ver cada estado y cada paso ----------
function Muestra({ e, paso, estado, setEstado, hecha, setHecha }: { e: Datos; paso: PasoEmbudo; estado: Estado; setEstado: (x: Estado) => void; hecha: boolean; setHecha: (x: boolean) => void }) {
  const b = (on: boolean) => `min-h-[36px] rounded-full px-3.5 ${on ? 'bg-[#66CC99] text-[#094372]' : 'bg-white/10 text-white'}`;
  return (
    <div className="relative z-20 bg-[#0b2f4e] text-[14px] text-white">
      <div className="wrap flex flex-wrap items-center gap-x-6 gap-y-2 py-2.5">
        <span className="opacity-70">Solo en tu compu</span>
        <span className="flex flex-wrap items-center gap-1.5">
          <a href={rutaDe(e, 'venta')} className={`${b(paso === 'venta')} inline-flex items-center`}>1. Venta</a>
          <a href={`/checkout/?p=${e.producto}`} className={`${b(false)} inline-flex items-center`}>2. Pago</a>
          <a href={rutaDe(e, 'gracias')} className={`${b(paso === 'gracias')} inline-flex items-center`}>3. Gracias</a>
          <a href={rutaDe(e, 'acceso')} className={`${b(paso === 'acceso')} inline-flex items-center`}>4. Bonos y acceso</a>
        </span>
        {paso === 'venta' && <span className="flex flex-wrap items-center gap-1.5"><span className="opacity-70">Estado:</span>{([['abierto', 'Abierto'], ['espera', 'Lista de espera'], ['terminado', 'Terminado']] as const).map(([k, t]) => <button key={k} type="button" className={b(estado === k)} onClick={() => setEstado(k)}>{t}</button>)}</span>}
        {paso === 'acceso' && <span className="flex flex-wrap items-center gap-1.5"><span className="opacity-70">Momento:</span><button type="button" className={b(!hecha)} onClick={() => setHecha(false)}>Antes del primer encuentro</button><button type="button" className={b(hecha)} onClick={() => setHecha(true)}>Después</button></span>}
      </div>
    </div>
  );
}

function Cabecera({ children }: { children?: ReactNode }) {
  return <div className="wrap flex items-center justify-between gap-6 pt-5"><img src="/img/logo.webp" alt="Espacio de Geometría Sagrada" width={190} height={59} className="h-10 w-auto sm:h-11" />{children}</div>;
}
// ---------- Lista de espera ----------
function Espera({ e, oscuro = false }: { e: Datos; oscuro?: boolean }) {
  const [estado, setEstado] = useState<'idle' | 'busy' | 'error' | 'ok'>('idle');
  const anti = useAntiSpam(oscuro);
  const enviar = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (estado === 'busy') return;
    const fd = new FormData(ev.currentTarget);
    setEstado('busy');
    const r = await enviarFormulario({ tipo: 'lista-espera', formulario: `Lista de espera · ${e.titulo}`, origen: armarOrigen('lista-espera'), nombre: String(fd.get('name') ?? '').trim(), email: String(fd.get('email') ?? '').trim(), campos: [{ etiqueta: 'Embudo', valor: e.id }], sitio_web: String(fd.get('sitio_web') ?? ''), t: Date.now() - anti.inicio.current, token: anti.token.current });
    anti.reiniciar();
    setEstado(r === 'ok' || r === 'limite' ? 'ok' : 'error');
  };
  if (estado === 'ok') return <p role="status" className="flex max-w-[480px] items-start gap-3 rounded-[20px] bg-[#eaf7f1] p-6 text-reading text-ink"><Check size={24} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" />Listo. Te escribimos apenas haya fecha.</p>;
  return (
    <form onSubmit={enviar} className="relative grid max-w-[480px] gap-3" aria-label="Lista de espera">
      <input name="name" required autoComplete="given-name" placeholder="Tu nombre" aria-label="Tu nombre" maxLength={120} className={input} />
      <input name="email" type="email" required autoComplete="email" placeholder="Tu email" aria-label="Tu email" maxLength={160} className={input} />
      <anti.Trampa />
      <button type="submit" disabled={estado === 'busy'} className="btn btn-primary justify-center">{estado === 'busy' ? 'Un momento…' : 'Avisame cuando haya fecha'}</button>
      {estado === 'error' && <p role="alert" className={`text-small ${oscuro ? 'text-white' : 'text-error'}`}>No pudimos anotarte. Probá de nuevo en un momento.</p>}
      <div ref={anti.caja} className="empty:hidden" />
    </form>
  );
}

// ---------- 1 · Venta ----------
function Venta({ e, estado }: { e: Datos; estado: Estado }) {
  const abierto = estado === 'abierto';
  const [region, setRegion] = useState<Region>('ar');
  useEffect(() => { if (!/Argentina|Buenos_Aires/.test(Intl.DateTimeFormat().resolvedOptions().timeZone ?? '')) setRegion('usd'); }, []);
  const p = PRODUCTOS[e.producto], m = MONEDA[region];
  const precio = formatoPrecio(p.precios.base[m]!, m);
  const hasta = e.preventa?.hasta ? dia(new Date(`${e.preventa.hasta}T12:00:00-03:00`), { day: 'numeric', month: 'long' }) : '';
  const Boton = () => <a href={abierto ? '#reservar' : '#lista'} className="btn btn-primary">{abierto ? 'Quiero reservar mi lugar' : 'Quiero que me avisen'} <ArrowRight size={18} aria-hidden /></a>;
  return (
    <>
      <Cabecera />
      {/* Portada */}
      <section className="wrap grid grid-cols-12 items-start gap-x-10 gap-y-8 pb-[var(--section-y)] pt-8">
        <div className="col-span-12 lg:col-span-6">
          <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">{e.tipo} · {estado === 'terminado' ? 'Edición terminada' : estado === 'espera' ? 'Próxima edición' : 'En vivo'}</span></p>
          <h1 className="display mt-6" style={{ fontSize: 'clamp(46px, 5.6vw, 98px)', lineHeight: 0.96 }}>{e.titulo}</h1>
          <p className="mt-4 font-display text-[clamp(22px,2.3vw,36px)] font-medium leading-snug text-ink-2">{e.bajada}</p>
          <p className="egs-neg mt-6 max-w-[52ch] text-reading leading-relaxed text-ink-2"><Rico t={e.intro} /></p>
          {abierto ? (
            <>
              <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-3 text-[17px] text-ink">
                <li className="flex items-center gap-2"><CalendarDays size={20} aria-hidden className="text-[#66CC99]" />{e.dias}: {fechas(e)}</li>
                <li className="flex items-center gap-2"><Clock size={20} aria-hidden className="text-[#66CC99]" />{e.duracion}</li>
                <li className="flex items-center gap-2"><VideoIcon size={20} aria-hidden className="text-[#66CC99]" />Por Zoom, con grabación</li>
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4"><Boton /><p className="font-display leading-tight text-ink">{e.preventa && <span className="block text-[16px] font-medium text-ink-2">Preventa exclusiva{hasta && `, hasta el ${hasta}`}</span>}<span className="text-[26px] font-bold">Por solo {precio}</span></p></div>
            </>
          ) : (
            <div id="lista" className="mt-8 scroll-mt-8">
              <p className="mb-4 max-w-[46ch] text-reading leading-relaxed text-ink">{estado === 'terminado' ? 'Esta edición ya pasó. Dejanos tu correo y te avisamos cuando abramos la próxima.' : 'Todavía no hay fecha. Dejanos tu correo y te avisamos antes que a nadie.'}</p>
              <Espera e={e} />
            </div>
          )}
        </div>
        {/* Video de venta. Mientras no esté, va la foto en el mismo recuadro (en localhost, con un aviso). */}
        <div className="col-span-12 lg:col-span-6">
          {e.video ? <Video {...e.video} title={e.titulo} /> : <div className="relative aspect-video overflow-hidden rounded-[24px]"><Img name={e.foto} alt={e.fotoAlt} eager sizes="(min-width:1024px) 46vw, 92vw" className="h-full w-full object-cover object-[50%_35%]" />{import.meta.env.DEV && <span className="absolute inset-x-4 bottom-4 rounded-[14px] bg-[#0b2f4e]/90 px-4 py-3 text-center text-[15px] text-white">Acá va el video de venta. Online se ve solo la foto.</span>}</div>}
        </div>
      </section>

      {/* ¿Te suena? Fondo azul con cajas blancas */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <h2 className={`${H2} max-w-[24ch] text-paper`} style={h2}>{e.dolor.titulo}</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {e.dolor.items.map((x) => <article key={x.t} className="club-claro egs-neg rounded-[22px] bg-white p-7 sm:p-8"><h3 className="font-display text-[clamp(22px,1.8vw,28px)] font-semibold leading-tight text-ink">{x.t}</h3><p className="mt-4 text-reading leading-relaxed text-ink-2"><Rico t={x.x} /></p></article>)}
          </div>
        </div>
      </section>

      {/* Los campos: las tarjetas con foto y dibujo del Club */}
      <section className="wrap py-[var(--section-y)]">
        <div className="grid grid-cols-12 gap-x-6 gap-y-4">
          <h2 className={`${H2} col-span-12 text-ink lg:col-span-6`} style={h2}>{e.puente.titulo}</h2>
          <p className="egs-neg col-span-12 text-reading leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8 lg:self-end"><Rico t={e.puente.texto} /></p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {e.puente.columnas.map((c) => (
            <article key={c.t} className="overflow-hidden rounded-[22px] bg-paper shadow-[0_0_0_1px_var(--line-2)]">
              <div className="relative aspect-[4/3] border-b hairline bg-white">
                <Img name={c.img} alt={`${c.t}, figura del libro`} sizes="(min-width:768px) 32vw, 100vw" className="absolute inset-0 h-full w-full object-contain" />
                <span className="absolute -bottom-10 left-6 grid h-20 w-20 place-items-center rounded-full bg-paper shadow-[0_6px_20px_rgb(9_67_114/0.18)]"><Figura d={c.dibujo} clase="h-14 w-14" trazo="#094372" /></span>
              </div>
              <div className="p-6 pt-14"><h3 className="font-display text-[clamp(21px,1.7vw,26px)] font-semibold leading-tight text-ink">{c.t}</h3><p className="mt-3 text-[17px] leading-relaxed text-ink-2">{c.x}</p></div>
            </article>
          ))}
        </div>
      </section>

      {/* Qué vas a aprender */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <h2 className={`${H2} max-w-[22ch] text-paper`} style={h2}>{e.aprender.titulo}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {e.aprender.items.map((a) => <article key={a.t} className="flex flex-col items-center rounded-[24px] bg-paper/10 px-6 py-8 text-center ring-1 ring-paper/15"><Figura d={a.dibujo} /><h3 className="mt-5 font-display text-[22px] font-semibold leading-tight text-paper">{a.t}</h3><p className="mt-3 max-w-[32ch] text-[17px] leading-relaxed text-paper/85">{a.x}</p></article>)}
          </div>
          <p className="mt-8 text-[16px] text-paper/80">{e.aclaracion}</p>
        </div>
      </section>

      {/* Fechas: dos cajas chicas y la hora por país a la misma altura */}
      {abierto && (
        <section className="wrap py-[var(--section-y)]">
          <h2 className={`${H2} text-ink`} style={h2}>Dos encuentros en vivo para aprender y aplicar</h2>
          <div className="mt-10 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-[230px_230px_1fr]">
            {e.encuentros.map(fechaDe).map((d, i) => <div key={i} className="flex flex-col items-center justify-center rounded-[22px] bg-[#094372] px-5 py-7 text-center text-white"><p className="text-[15px] text-white/80">Encuentro {i + 1}</p><p className="mt-2 font-display text-[18px] font-medium capitalize">{dia(d, { weekday: 'long' })}</p><p className="font-display text-[52px] font-semibold leading-none">{dia(d, { day: 'numeric' })}</p><p className="mt-2 font-display text-[30px] font-semibold leading-none first-letter:uppercase">{dia(d, { month: 'long' })}</p></div>)}
            <div className="rounded-[22px] p-6 shadow-[inset_0_0_0_1px_var(--line-2)] sm:col-span-2 sm:px-8 lg:col-span-1"><p className="mb-4 font-display text-[20px] font-semibold text-ink">A qué hora es en tu país</p><Horarios d={fechaDe(e.encuentros[0])} claro={false} /></div>
          </div>
        </section>
      )}

      {/* Bonos: las mismas cajas que los regalos del eBook */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <h2 className={`${H2} text-paper`} style={h2}>{e.bonos.titulo}</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {e.bonos.items.map((b, i) => (
              <article key={b.t} className="club-claro egs-neg grid content-start gap-y-5 rounded-[22px] bg-white p-6 sm:p-7">
                <div className="mx-auto grid h-[230px] w-[170px] place-items-center"><Tapa b={b} /></div>
                <div>
                  <p className="w-fit rounded-full bg-[#66cc99] px-3 py-1 text-[13px] font-semibold text-[#094372]">Regalo {i + 1}</p>
                  <h3 className="mt-3 font-display text-[21px] font-bold leading-tight text-ink">{b.t}</h3>
                  <p className="mt-2 text-[17px] text-ink-2">{b.x}{conValor(b.valor) ? <> · Valor <s className="font-bold text-ink decoration-[#e4572e] decoration-2">{b.valor}</s></> : <> · Valor <b>{b.valor}</b></>}</p>
                  <ul className="mt-4 grid gap-2 text-[16px] leading-snug text-ink-2">{b.aprende.map((x) => <li key={x} className="flex gap-2"><Check size={17} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" /><span><Rico t={x} /></span></li>)}</ul>
                </div>
              </article>
            ))}
          </div>
          {e.certificado && (
            <div className="club-claro egs-neg mt-5 grid items-center gap-x-10 gap-y-6 rounded-[22px] bg-white p-6 sm:p-8 lg:grid-cols-[1fr_1.35fr]">
              <div className="flex items-center gap-5"><span className="grid h-20 w-20 flex-none place-items-center rounded-full bg-[#e6f6ee] text-[#094372]"><Award size={40} strokeWidth={1.5} aria-hidden /></span><div><p className="text-[16px] text-ink-2">Y además</p><h3 className="font-display text-[clamp(22px,1.9vw,30px)] font-bold leading-tight text-ink">Tu certificado de asistencia</h3></div></div>
              <ol className="grid gap-3 sm:grid-cols-3">{e.certificado.pasos.map((x, i) => <li key={x} className="flex gap-3 text-[16px] leading-snug text-ink-2"><span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-[#094372] text-[14px] font-semibold text-white">{i + 1}</span><span className="pt-0.5"><Rico t={x} /></span></li>)}</ol>
            </div>
          )}
        </div>
      </section>

      {/* Testimonios: el carrusel de tarjetas de la web, con citas y videos */}
      <section className="wrap overflow-hidden py-[var(--section-y)]">
        <h2 className={`${H2} text-ink`} style={h2}>Qué dicen quienes ya estudian con nosotros</h2>
        <div className="mt-10"><Carrusel nombre="Testimonios de estudiantes">{VIDEOS.flatMap((id, i) => [...(e.testimonios[i] ? [<Cita key={`c${i}`} t={e.testimonios[i]} />] : []), <VideoCaja key={id} id={id} />])}</Carrusel></div>
      </section>

      {/* Quiénes: fondo azul */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap grid items-center gap-x-14 gap-y-8 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">{(['equipo-monique', 'equipo-pablo'] as const).map((n) => <Img key={n} name={n} alt={n === 'equipo-monique' ? 'Monique Dumoulin' : 'Pablo Pettinaroli'} sizes="(min-width:1024px) 24vw, 46vw" className="aspect-[4/5] w-full rounded-[24px] object-cover" />)}</div>
          <div className="lg:col-span-6">
            <h2 className={`${H2} text-paper`} style={h2}>Quiénes te acompañan</h2>
            <div className="mt-7 grid gap-6 text-paper/85">
              <div><p className="font-display text-[24px] font-semibold text-paper">Monique Dumoulin</p><p className="mt-1 text-reading leading-relaxed">Fundadora del Espacio, arquitecta y Formadora Geómetra. Lleva más de 20 años compartiendo este conocimiento.</p></div>
              <div className="border-t border-white/20 pt-6"><p className="font-display text-[24px] font-semibold text-paper">Pablo Pettinaroli</p><p className="mt-1 text-reading leading-relaxed">Director Ejecutivo del Espacio y diseñador multimedial.</p></div>
              <p className="border-t border-white/20 pt-6 text-reading leading-relaxed text-paper">12 años enseñando, con más de 10.000 estudiantes en más de 30 países.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Precio (la misma caja que el eBook) o lista de espera */}
      <section id="reservar" className="wrap scroll-mt-4 pt-[var(--section-y)]">
        {abierto ? (
          <>
            <div className="mx-auto max-w-[760px] text-center">
              {e.preventa && <p className="mx-auto w-fit rounded-full bg-[#66cc99] px-4 py-1.5 text-[15px] font-semibold text-[#094372]">{e.preventa.nombre}{hasta && `, hasta el ${hasta}`}</p>}
              <h2 className={`${H2} mt-4 text-ink`} style={h2}>Reservá tu lugar</h2>
            </div>
            <img src={`/img/${e.pack}-1600.webp`} srcSet={`/img/${e.pack}-800.webp 800w, /img/${e.pack}-1600.webp 1600w`} sizes="(min-width:1100px) 1040px, 92vw" width={1600} height={680} loading="lazy" alt="El workshop, los 2 eBooks, los 6 audios y los sólidos platónicos" className="mx-auto mt-8 w-full max-w-[1040px]" />
            <div className="mt-8"><SelectorPais region={region} setRegion={setRegion} /></div>
            <div className="mt-8"><CajaOferta region={region} precio={precio} cta="Quiero mi lugar" href={`/checkout/?p=${e.producto}&r=${region}`} filas={[
              { t: `${e.tipo} ${e.titulo}`, x: e.resumen, img: `/img/${e.foto}-800.webp`, valor: numero(e.valor), etiqueta: 'Tu workshop' },
              ...e.bonos.items.map((b, i) => ({ t: b.t, x: b.tipo === 'video' ? `${b.x}, y material que usa nuestra Formación` : b.x, img: b.img, valor: conValor(b.valor) ? numero(b.valor) : 'incalculable' as const, etiqueta: `Regalo ${i + 1}` })),
              ...(e.certificado ? [{ t: e.certificado.t, x: e.certificado.x, img: '/img/taller-grupo-800.webp', etiqueta: 'Incluido' }] : []),
            ]} /></div>
            {e.garantia && <div className="mx-auto mt-6 flex max-w-[960px] gap-4 rounded-[22px] bg-[#e6f6ee] p-6 sm:px-8"><ShieldCheck size={34} strokeWidth={1.6} aria-hidden className="flex-none text-[#094372]" /><div><p className="font-display text-[20px] font-semibold text-ink">{e.garantia.t}</p><p className="mt-1.5 text-[17px] leading-relaxed text-ink-2">{e.garantia.x}</p></div></div>}
          </>
        ) : (
          <div className="sec-azul grid items-center gap-x-10 gap-y-8 rounded-[28px] px-5 py-12 sm:px-10 lg:grid-cols-12 lg:px-14 lg:py-16">
            <div className="lg:col-span-6">
              <h2 className={`${H2} text-paper`} style={h2}>{estado === 'terminado' ? 'No esperes a la próxima fecha' : 'Anotate y te avisamos'}</h2>
              <p className="mt-5 max-w-[46ch] text-reading leading-relaxed text-paper/90">{estado === 'terminado' ? 'Podés empezar ahora con el programa completo, o dejarnos tu correo para la próxima edición.' : 'Sos de las primeras personas en saber la fecha y el precio.'}</p>
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              {estado === 'terminado' ? <a href={e.despues.href} className="club-claro group block rounded-[28px] bg-white p-7 text-ink sm:p-9"><p className="font-display text-[clamp(24px,2.2vw,34px)] font-semibold leading-tight">{e.despues.t}</p><p className="mt-3 text-reading leading-relaxed text-ink-2">{e.despues.x}</p><span className="btn btn-primary mt-6 inline-flex">Conocer el programa <ArrowRight size={18} aria-hidden /></span></a> : <Boton />}
            </div>
          </div>
        )}
      </section>

      <section className="wrap mt-[var(--section-y)] grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-4"><h2 className={`${H2} text-ink`} style={h2}>Preguntas frecuentes</h2></div>
        <div className="col-span-12 lg:col-span-7 egs-neg lg:col-start-6"><Accordion items={e.preguntas.map((q) => ({ title: q.title, html: `<p>${q.text.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')}</p>` }))} /></div>
      </section>
      <PieCarta />
    </>
  );
}

// ---------- Avance después de pagar ----------
function Avance({ n }: { n: 1 | 2 }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[16px]">
      {['Tu pago', 'Tu ficha', 'Tus recursos'].map((t, i) => { const ok = i < n, on = i === n; return <li key={t} className={`flex items-center gap-2 ${ok || on ? 'text-ink' : 'text-ink-2'} ${on ? 'font-semibold' : ''}`}><span className={`grid h-7 w-7 place-items-center rounded-full text-[14px] ${ok ? 'bg-[#66CC99] text-[#094372]' : on ? 'bg-[#094372] text-white' : 'ring-1 ring-[var(--line-2)]'}`}>{ok ? <Check size={16} strokeWidth={3} aria-hidden /> : i + 1}</span>{t}</li>; })}
    </ol>
  );
}

const ENVIO: Record<'ar' | 'exterior', [string, string, string][]> = {
  ar: [['dni', 'DNI de quien recibe', 'text'], ['telefono', 'Teléfono', 'tel'], ['localidad', 'Localidad', 'text'], ['provincia', 'Provincia', 'text'], ['cp', 'Código postal', 'text'], ['sucursal', 'Sucursal o zona que te queda cerca', 'text']],
  exterior: [['documento', 'Documento de quien recibe', 'text'], ['telefono', 'Teléfono, con código de país', 'tel'], ['pais', 'País', 'text'], ['provincia', 'Provincia o estado', 'text'], ['localidad', 'Ciudad', 'text'], ['cp', 'Código postal', 'text'], ['direccion', 'Dirección completa', 'text']],
};

// ---------- 2 · Gracias + ficha, una pregunta por vez ----------
function Gracias({ e }: { e: Datos }) {
  const qs = e.ficha.preguntas, total = qs.length + 1;
  const [n, setN] = useState(0);
  const [r, setR] = useState<Record<string, string>>({});
  const [estado, setEstado] = useState<'idle' | 'busy' | 'error'>('idle');
  const [libro, setLibro] = useState<'ar' | 'exterior' | null>(null); // sumó el libro al pagar: se le pide a dónde mandarlo
  useEffect(() => { const q = new URLSearchParams(location.search); if ((q.get('sumo') ?? '').split(',').includes('libro')) setLibro(q.get('envio') === 'exterior' ? 'exterior' : 'ar'); }, []);
  const anti = useAntiSpam(false);
  const h = useRef<HTMLHeadingElement>(null);
  const movio = useRef(false);
  useEffect(() => { if (movio.current) h.current?.focus({ preventScroll: true }); }, [n]);
  const ir = (x: number) => { movio.current = true; setN(x); };
  const p = qs[n], val = p ? r[p.id] ?? '' : '';
  const enviar = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (estado === 'busy') return;
    const fd = new FormData(ev.currentTarget);
    setEstado('busy');
    const res = await enviarFormulario({ tipo: 'ficha', formulario: `Ficha · ${e.titulo}`, origen: armarOrigen('ficha'), nombre: String(fd.get('name') ?? '').trim(), email: String(fd.get('email') ?? '').trim(), campos: [{ etiqueta: 'Embudo', valor: e.id }, ...qs.map((q) => ({ etiqueta: q.q, valor: r[q.id] ?? '' })), ...(libro ? ENVIO[libro].map(([id, t]) => ({ etiqueta: `Libro · ${t}`, valor: String(fd.get(id) ?? '').trim() })) : [])], sitio_web: String(fd.get('sitio_web') ?? ''), t: Date.now() - anti.inicio.current, token: anti.token.current });
    if (res === 'ok' || res === 'limite') { location.href = rutaDe(e, 'acceso'); return; }
    anti.reiniciar();
    setEstado('error');
  };
  const titulo = 'font-display font-semibold leading-[1.15] tracking-[-0.02em] text-ink outline-none text-[clamp(24px,2.3vw,34px)]';
  return (
    <>
      <Cabecera />
      <section className="wrap grid grid-cols-12 items-start gap-x-10 gap-y-10 pb-[var(--section-y)] pt-8">
        <div className="col-span-12 lg:col-span-5">
          <Avance n={1} />
          <h1 className="display mt-8" style={{ fontSize: 'clamp(38px, 4.4vw, 74px)', lineHeight: 1 }}>¡Gracias! Tu lugar está reservado</h1>
          <Img name={e.ficha.foto} alt={e.ficha.fotoAlt} sizes="(min-width:1024px) 38vw, 92vw" className="mt-8 hidden aspect-[4/3] w-full rounded-[24px] object-cover object-[50%_20%] lg:block" />
        </div>
        <div className="col-span-12 lg:col-span-7">
          <div className="rounded-[28px] bg-white p-6 shadow-[inset_0_0_0_1px_var(--line-2)] sm:p-10">
            <div className="flex items-start justify-between gap-6"><div><p className="font-display text-[clamp(19px,1.5vw,23px)] font-bold leading-snug text-ink">{e.ficha.titulo}. {e.ficha.texto}</p><p className="mt-2 text-[16px] text-ink-2">Al finalizar entrás a tus recursos.</p></div><span className="flex-none pt-1 text-[15px] text-ink-2">Paso {n + 1} de {total}</span></div>
            <div className="mt-5 h-2 overflow-hidden rounded-full bg-[#e6eef4]" role="progressbar" aria-label="Avance" aria-valuemin={0} aria-valuemax={total} aria-valuenow={n + 1}><i className="block h-full rounded-full bg-[#66CC99] transition-[width] duration-500" style={{ width: `${((n + 1) / total) * 100}%` }} /></div>
            <div className="mt-8" key={n}>
              {p ? (
                <>
                  <h2 ref={h} tabIndex={-1} id="pregunta" className={titulo}>{p.q}</h2>
                  {p.ayuda && <p className="mt-3 text-[17px] text-ink-2">{p.ayuda}</p>}
                  {p.opciones ? (
                    <div className="mt-6 grid gap-3" role="radiogroup" aria-labelledby="pregunta">
                      {p.opciones.map((o) => { const on = val === o; return <button key={o} type="button" role="radio" aria-checked={on} onClick={() => { setR({ ...r, [p.id]: o }); window.setTimeout(() => ir(n + 1), 220); }} className={`flex min-h-[60px] w-full items-center gap-4 rounded-[18px] px-5 py-3.5 text-left text-[17px] leading-snug text-ink transition-colors ${on ? 'bg-[#eaf7f1] shadow-[inset_0_0_0_2px_#66CC99]' : 'shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-[#f1f6fa]'}`}><span aria-hidden className={`grid h-6 w-6 flex-none place-items-center rounded-full ${on ? 'bg-[#66CC99] text-[#094372]' : 'shadow-[inset_0_0_0_1.5px_var(--line-2)]'}`}>{on && <Check size={15} strokeWidth={3} />}</span>{o}</button>; })}
                    </div>
                  ) : <textarea rows={5} maxLength={600} value={val} onChange={(x) => setR({ ...r, [p.id]: x.target.value })} aria-labelledby="pregunta" placeholder="Escribí acá" className="mt-6 w-full rounded-[18px] border-0 bg-[#f1f6fa] p-5 text-[17px] leading-relaxed text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[var(--ochre)]" />}
                </>
              ) : (
                <>
                  <h2 ref={h} tabIndex={-1} className={titulo}>Por último, tus datos</h2>
                  <form onSubmit={enviar} className="relative mt-6 grid gap-3" aria-label="Tus datos">
                    <input name="name" required autoComplete="name" maxLength={120} placeholder="Nombre completo" aria-label="Nombre completo" className={input} />
                    <input name="email" type="email" required autoComplete="email" maxLength={160} placeholder="El email con el que pagaste" aria-label="El email con el que pagaste" className={input} />
                    {libro && <fieldset className="mt-4 grid gap-3 rounded-[20px] bg-[#e6f6ee] p-5"><legend className="float-left font-display text-[20px] font-semibold text-ink">¿A dónde te mandamos el libro?</legend><p className="clear-both text-[16px] text-ink-2">{libro === 'ar' ? 'Va por Andreani, a la sucursal que te quede más cerca.' : 'Lo despachamos en 15 a 25 días.'}</p><div className="grid gap-3 sm:grid-cols-2">{ENVIO[libro].map(([id, t, tipo]) => <input key={id} name={id} type={tipo} required maxLength={120} placeholder={t} aria-label={t} className={`${input} !bg-white`} />)}</div></fieldset>}
                    <anti.Trampa />
                    <button className="btn btn-primary mt-2 justify-self-start" disabled={estado === 'busy'}>{estado === 'busy' ? 'Un momento…' : <>Ver mis recursos <ArrowRight size={18} aria-hidden /></>}</button>
                    {estado === 'error' && <p role="alert" className="text-small text-error">No pudimos guardar tu ficha. Probá de nuevo o <a href={rutaDe(e, 'acceso')} className="underline underline-offset-4">seguí a tus recursos</a>.</p>}
                  </form>
                </>
              )}
            </div>
            <div ref={anti.caja} className="mt-3 empty:hidden" />
            {n > 0 && <div className="mt-7 flex items-center justify-between gap-4"><button type="button" onClick={() => ir(n - 1)} className="inline-flex min-h-[44px] items-center gap-2 text-[16px] font-medium text-ink-2 hover:text-ink"><ArrowLeft size={18} aria-hidden /> Volver</button>{p && !p.opciones && <button type="button" disabled={!val.trim() && !p.opcional} onClick={() => ir(n + 1)} className="btn btn-primary disabled:opacity-40">Siguiente <ArrowRight size={18} aria-hidden /></button>}</div>}
          </div>
        </div>
      </section>
      <PieCarta />
    </>
  );
}

export default function Embudo({ e, paso }: { e: Datos; paso: PasoEmbudo }) {
  const [estado, setEstado] = useState<Estado>(e.estado);
  const [hecha, setHecha] = useState(false);
  useEffect(() => {
    if (import.meta.env.DEV) { const q = new URLSearchParams(location.search).get('ver'); setEstado(q === 'espera' || q === 'terminado' ? q : 'abierto'); return; }
    const primero = e.encuentros[0];
    if (primero) setHecha(Date.now() > fechaDe(primero).getTime() + 2 * 3600e3); // el primer encuentro dura 2 h
  }, [e]);
  return (
    <>
      {import.meta.env.DEV && <Muestra e={e} paso={paso} estado={estado} setEstado={setEstado} hecha={hecha} setHecha={setHecha} />}
      {paso === 'venta' ? <Venta e={e} estado={estado} /> : paso === 'gracias' ? <Gracias e={e} /> : <><Cabecera /><EmbudoAcceso e={e} hecha={hecha} avance={<Avance n={2} />} /><PieCarta /></>}
    </>
  );
}
