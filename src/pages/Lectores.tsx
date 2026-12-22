// Micrositio para lectores del libro: /lectores/ (entrada con palabra clave), /lectores/bienvenida/ y un capítulo por página.
// Contenido: content/lectores.ts. La palabra clave es una puerta sencilla, igual que la del sitio anterior: no protege los videos.
import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Check, Download, Play } from 'lucide-react';
import { Video } from '../components/site/Bits';
import { enviarFormulario, useAntiSpam } from '../components/site/FormContacto';
import { BIENVENIDA, CAPITULOS, EQUIPO_LIBRO, PALABRA_CLAVE, PALABRAS, type Capitulo, type Recurso, type VideoLector } from '../content/lectores';
import { Img } from '../lib/Img';

const CLAVE = 'egs-lectores';
const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.04 } as const;
const llano = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const leer = () => { try { return localStorage.getItem(CLAVE) === '1'; } catch { return false; } };
const guardar = () => { try { localStorage.setItem(CLAVE, '1'); } catch { /* sin almacenamiento: entra igual, solo por esta visita */ } };
// Dentro del subdominio del libro, los enlaces al resto de la web llevan el dominio completo.
const afuera = (href: string) => (typeof location !== 'undefined' && location.hostname.startsWith('libro.') ? `https://espaciodegeometriasagrada.com${href}` : href);
const ver = (v: VideoLector) => <Video key={v.id} provider={v.provider} id={v.id} title={v.titulo} />;

function Marco({ actual, abierto, children }: { actual?: string; abierto: boolean; children: ReactNode }) {
  return (
    <>
      <header className="sticky top-0 z-40 border-b hairline bg-paper/95 backdrop-blur">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3">
          <a href={abierto ? '/lectores/bienvenida/' : '/lectores/'} className="flex items-center gap-4" aria-label="Zona de lectores">
            <img src="/img/logo.webp" alt="Espacio de Geometría Sagrada" width={220} height={68} className="h-9 w-auto" />
            <span className="hidden border-l hairline pl-4 text-[15px] text-ink-2 sm:block">Zona de lectores</span>
          </a>
          {abierto && (
            <nav aria-label="Capítulos del libro" className="-mx-[var(--gutter)] w-[calc(100%+2*var(--gutter))] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] lg:mx-0 lg:w-auto lg:px-0">
              <ul className="flex gap-1">
                {CAPITULOS.map((c) => <li key={c.id} className="flex-none"><a href={`/lectores/${c.id}/`} aria-current={actual === c.id ? 'page' : undefined} className={`inline-flex min-h-[44px] items-center rounded-full px-4 text-[16px] font-medium ${actual === c.id ? 'bg-[#094372] text-white' : 'text-ink-2 hover:bg-ink/5 hover:text-ink'}`}>{c.t}</a></li>)}
              </ul>
            </nav>
          )}
        </div>
      </header>
      {children}
      <footer className="bg-[#094372] py-10 text-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-4 text-[15px]">
          <p className="text-white/80">Recursos del libro Geometría Sagrada, de Monique Dumoulin con la colaboración de Pablo Pettinaroli.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[['Ir a la web', '/'], ['Contacto', '/contacto/?asunto=Zona%20de%20lectores'], ['Política de privacidad', '/politica-de-privacidad/']].map(([t, h]) => <li key={t}><a href={h} onClick={(e) => { e.currentTarget.href = afuera(h); }} className="inline-flex min-h-[44px] items-center underline underline-offset-4">{t}</a></li>)}
          </ul>
        </div>
      </footer>
    </>
  );
}

function Entrada({ alEntrar }: { alEntrar: () => void }) {
  const [email, setEmail] = useState('');
  const [palabra, setPalabra] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const anti = useAntiSpam();
  const entrar = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trampa = String(new FormData(e.currentTarget).get('sitio_web') ?? '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { setError('Revisá tu email.'); return; }
    if (llano(palabra) !== PALABRA_CLAVE) { setError('Esa no es la palabra. Buscala en tu libro, debajo del código QR.'); return; }
    setBusy(true); setError('');
    // Si el registro falla, entra igual: quien tiene el libro no se queda afuera.
    await enviarFormulario({ tipo: 'lectores', formulario: 'Zona de lectores del libro', origen: 'Zona de lectores del libro', nombre: 'Lector del libro', email: email.trim(), sitio_web: trampa, t: Date.now() - anti.inicio.current, token: anti.token.current });
    guardar();
    alEntrar();
  };
  const input = 'h-14 w-full rounded-[16px] border-0 bg-[var(--paper-2)] px-5 text-body text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[#094372]';
  return (
    <section className="wrap grid min-h-[78svh] grid-cols-12 items-center gap-x-4 gap-y-10 py-[8svh]">
      <div className="col-span-12 lg:col-span-6">
        <p className="kicker">Recursos adicionales</p>
        <h1 className="display mt-5" style={{ fontSize: 'clamp(44px, 6vw, 100px)', lineHeight: 0.96 }}>Gracias por leer</h1>
        <p className="mt-6 max-w-[46ch] text-reading leading-relaxed text-ink-2">Preparamos un lugar solo para lectores del libro, con meditaciones, clases grabadas y plantillas para descargar. Dejanos tu email y la palabra clave para entrar.</p>
        <form onSubmit={entrar} noValidate className="relative mt-8 grid max-w-[520px] gap-4">
          <label className="grid gap-2"><span className="text-small font-medium text-ink-2">Tu email *</span><input type="email" autoComplete="email" required maxLength={160} value={email} onChange={(e) => setEmail(e.target.value)} className={input} /></label>
          <label className="grid gap-2"><span className="text-small font-medium text-ink-2">¿Cuál es la palabra clave? *</span>
            <select required value={palabra} onChange={(e) => setPalabra(e.target.value)} className={input}><option value="" disabled>Elegí una opción</option>{PALABRAS.map((p) => <option key={p}>{p}</option>)}</select>
            <span className="text-[14px] text-ink-3">Está en tu libro, debajo del código QR.</span></label>
          <anti.Trampa />
          <div ref={anti.caja} className="empty:hidden" />
          <button type="submit" disabled={busy} className="btn btn-primary justify-self-start">{busy ? 'Entrando…' : 'Entrar a los recursos'}</button>
          {error && <p role="alert" className="text-small text-error">{error}</p>}
          <p className="text-[14px] text-ink-3">Al entrar, aceptás recibir mails con información relacionada con el libro.</p>
        </form>
      </div>
      <div className="col-span-12 overflow-hidden lg:col-span-6"><Img name="libro-tapa" alt="Tapa del libro Geometría Sagrada" eager sizes="(min-width:1024px) 60vw, 130vw" className="relative left-1/2 w-[150%] max-w-none -translate-x-1/2" /></div>
    </section>
  );
}

function Bienvenida() {
  return (
    <>
      <section className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-10 py-[8svh]">
        <div className="col-span-12 lg:col-span-5">
          <h1 className="display" style={{ fontSize: 'clamp(38px, 4.6vw, 78px)', lineHeight: 0.98 }}>¡Te damos la bienvenida!</h1>
          <p className="mt-6 text-reading leading-relaxed text-ink-2">Acá vas a encontrar meditaciones, clases grabadas y recursos para hacer trazos y construcciones, armonizar tu hogar y aplicarlo en tu bienestar.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2"><b className="text-ink">Un consejo:</b> no te adelantes. Seguí el ritmo de tu lectura y te va a resultar mucho más fácil.</p>
          <a href="/lectores/introduccion/" className="btn btn-primary mt-8 inline-flex">Comenzar acá <ArrowRight size={18} aria-hidden /></a>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7"><p className="mb-3 text-[16px] font-medium text-ink">¿Cómo usar esta sección?</p>{ver(BIENVENIDA)}</div>
      </section>

      <section className="bg-[var(--paper-2)] py-[var(--section-y)]">
        <div className="wrap">
          <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Elegí en qué capítulo estás</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {CAPITULOS.map((c) => (
              <a key={c.id} href={`/lectores/${c.id}/`} className="group flex flex-col overflow-hidden rounded-[22px] bg-paper shadow-[inset_0_0_0_1px_var(--line-2)]">
                <span className="relative block aspect-[4/3] overflow-hidden"><Img name={c.img} alt="" sizes="(min-width:1024px) 20vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></span>
                <span className="flex flex-1 flex-col p-5"><b className="font-display text-[21px] font-semibold leading-tight text-ink">{c.t}</b><span className="mt-2 flex-1 text-[15px] text-ink-2">{c.recursos.length} recursos</span><span className="link-arrow mt-4 self-start">Entrar <ArrowRight size={16} aria-hidden /></span></span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap py-[var(--section-y)]">
        <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>El equipo que lo hizo posible</h2>
        <p className="mt-5 max-w-[62ch] text-reading leading-relaxed text-ink-2">Este libro existe porque más de veinte personas pusieron su talento, su tiempo y su corazón. Los llamamos equipo. Los sentimos familia.</p>
        <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4">
          {EQUIPO_LIBRO.map((p) => <li key={p.n}><div className={`aspect-square overflow-hidden rounded-[20px] ${p.logo ? 'grid place-items-center p-6 shadow-[inset_0_0_0_1px_var(--line-2)]' : 'bg-[var(--paper-2)]'}`}><Img name={p.img} alt={p.n} sizes="(min-width:768px) 24vw, 48vw" className={p.logo ? 'h-auto w-full object-contain' : 'h-full w-full object-cover object-top'} /></div><b className="mt-3 block font-display text-[20px] font-semibold leading-tight text-ink">{p.n}</b><span className="mt-1 block text-[16px] text-ink-2">{p.r}</span></li>)}
        </ul>
        <div className="mt-12 grid grid-cols-12 items-center gap-x-4 gap-y-6 overflow-hidden rounded-[28px] bg-[#094372] text-white">
          <img src="/img/formadores-equipo.webp" alt="Formadoras y Formadores del Espacio" width={1200} height={675} loading="lazy" className="col-span-12 h-full w-full object-cover lg:col-span-6" />
          <div className="col-span-12 p-6 sm:p-10 lg:col-span-6"><h3 className="font-display text-[clamp(24px,2.4vw,38px)] font-semibold leading-tight text-white">Nuestro equipo de Formadoras y Formadores</h3><p className="mt-4 text-reading text-white/85">Empezaron como estudiantes. Hoy acompañan a otros estudiantes en su aprendizaje y en su práctica.</p><a href="/quienes-somos/" onClick={(e) => { e.currentTarget.href = afuera('/quienes-somos/'); }} className="btn btn-primary mt-6 inline-flex">Conocé a todos los formadores <ArrowRight size={18} aria-hidden /></a></div>
        </div>
      </section>

      {/* Texto del micrositio original */}
      <section className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-8 pb-[var(--section-y)]">
        <div className="col-span-12 overflow-hidden rounded-[24px] lg:col-span-6"><Img name="lectores-comunidad" alt="La comunidad del Espacio de Geometría Sagrada" sizes="(min-width:1024px) 48vw, 100vw" className="h-auto w-full" /></div>
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Una comunidad que crece año tras año</h2>
          <p className="mt-5 text-reading leading-relaxed text-ink-2">Desde 2014 construimos el <b className="text-ink">Espacio de Geometría Sagrada</b> con una certeza: este conocimiento ancestral tiene el poder de transformar vidas.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Hoy somos la <b className="text-ink">Formación Profesional en Geometría Sagrada</b> de referencia en habla hispana. Más de <b className="text-ink">10.000 estudiantes</b> de todo el mundo han recorrido este camino con nosotros a través de diferentes propuestas. Cientos ya son <b className="text-ink">Formadores Geómetras</b> certificados, multiplicando este conocimiento donde quiera que estén.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2"><b className="text-ink">Doce años compartiendo y multiplicando.</b> Y esto es solo el comienzo.</p>
        </div>
      </section>
    </>
  );
}

const ficha = (on: boolean) => `inline-flex min-h-[44px] items-center rounded-full px-5 text-[16px] font-medium transition-colors ${on ? 'bg-[#094372] text-white' : 'text-ink shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-ink/5'}`;

function Contenido({ r }: { r: Recurso }) {
  const [gr, setGr] = useState(0);
  const [op, setOp] = useState(0);
  const g = r.grupos?.[gr];
  return (
    <div>
      <h2 className="font-display text-[clamp(24px,2.4vw,38px)] font-semibold leading-tight tracking-[-0.02em] text-ink">{r.t}</h2>
      {r.x && <p className="mt-2 max-w-[62ch] text-[18px] leading-relaxed text-ink-2">{r.x}</p>}
      {g && (
        <>
          <div role="group" aria-label="Elegí el cuerpo energético" className="mt-5 grid gap-2 sm:grid-cols-3">
            {r.grupos!.map((o, i) => <button key={o.t} type="button" data-grupo aria-pressed={gr === i} onClick={() => { setGr(i); setOp(0); }} className={`min-h-[64px] rounded-[18px] px-4 text-center font-display text-[18px] font-semibold leading-tight transition-colors ${gr === i ? 'bg-[#66cc99] text-[#094372]' : 'text-ink shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-ink/5'}`}>{o.t}</button>)}
          </div>
          {g.opciones.length > 1 && (
            <>
              {g.nota && <p className="mt-5 text-[17px] text-ink-2">{g.nota}</p>}
              <div role="group" aria-label="Elegí una meditación" className="mt-3 flex flex-wrap gap-2">
                {g.opciones.map((o, i) => <button key={o.t} type="button" aria-pressed={op === i} onClick={() => setOp(i)} className={ficha(op === i)}>{o.t}{o.min && <span className="ml-2 text-[14px] opacity-70">{o.min} min</span>}</button>)}
              </div>
            </>
          )}
          <p className="mb-2 mt-5 text-[17px] font-medium text-ink">{g.opciones[op].video.titulo}</p>
          {ver(g.opciones[op].video)}
        </>
      )}
      {r.videos && <div className="mt-5 grid gap-6">{r.videos.map((v) => <div key={v.id}>{r.videos!.length > 1 && <p className="mb-2 text-[17px] font-medium text-ink">{v.titulo}</p>}{ver(v)}</div>)}</div>}
      {r.descarga && (
        <div className="mt-5">
          <div className="overflow-hidden rounded-[18px] bg-[#f3f7fa]"><Img name={r.descarga.img} alt="Plantillas del Tetraedro, el Octaedro y el Dodecaedro" sizes="(min-width:1024px) 60vw, 100vw" className="h-auto w-full" /></div>
          <a href={r.descarga.href} download className="btn btn-primary mt-5 inline-flex"><Download size={18} aria-hidden /> {r.descarga.texto}</a>
        </div>
      )}
      {r.boton && <a href={r.boton.href} onClick={(e) => { e.currentTarget.href = afuera(r.boton!.href); }} className="btn btn-primary mt-6 inline-flex">{r.boton.texto} <ArrowRight size={18} aria-hidden /></a>}
    </div>
  );
}

function CapituloVista({ c }: { c: Capitulo }) {
  const [i, setI] = useState(0);
  const n = CAPITULOS.indexOf(c);
  const antes = CAPITULOS[n - 1], sigue = CAPITULOS[n + 1];
  return (
    <>
      <section className="wrap pb-[8svh] pt-[6svh]">
        <h1 className="display" style={{ fontSize: 'clamp(38px, 4.6vw, 78px)', lineHeight: 0.98 }}>{c.t}</h1>
        <p className="mt-4 max-w-[70ch] text-reading leading-relaxed text-ink-2">{c.bajada}</p>
        <div className="mt-10 grid grid-cols-12 items-start gap-x-4 gap-y-8">
          <ul className="col-span-12 grid gap-2 lg:sticky lg:top-28 lg:col-span-4 lg:pr-8">
            {c.recursos.map((r, k) => (
              <li key={r.t}><button type="button" aria-pressed={i === k} onClick={() => { setI(k); if (window.innerWidth < 1024) document.getElementById('recurso')?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}
                className={`flex min-h-[60px] w-full items-center gap-3 rounded-[18px] px-4 py-3 text-left transition-colors ${i === k ? 'bg-[#094372] text-white' : 'text-ink shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-[var(--paper-2)]'}`}>
                <span className={`grid h-9 w-9 flex-none place-items-center rounded-full ${i === k ? 'bg-[#66cc99] text-[#094372]' : 'bg-[var(--paper-2)]'}`}>{r.descarga ? <Download size={16} aria-hidden /> : r.videos || r.grupos ? <Play size={15} className="ml-0.5 fill-current" aria-hidden /> : <Check size={16} aria-hidden />}</span>
                <span className="min-w-0 flex-1 text-[17px] font-medium leading-snug">{r.t}</span>
                {r.min && <span className={`flex-none text-[14px] ${i === k ? 'text-white/75' : 'text-ink-3'}`}>{r.min} min</span>}
              </button></li>
            ))}
          </ul>
          <div id="recurso" className="col-span-12 scroll-mt-32 lg:col-span-8"><Contenido key={i} r={c.recursos[i]} /></div>
        </div>
      </section>
      <nav aria-label="Capítulo anterior y siguiente" className="wrap flex flex-wrap justify-between gap-3 border-t hairline py-8">
        {antes ? <a href={`/lectores/${antes.id}/`} className="btn btn-ghost"><ArrowLeft size={18} aria-hidden /> {antes.t}</a> : <a href="/lectores/bienvenida/" className="btn btn-ghost"><ArrowLeft size={18} aria-hidden /> Inicio</a>}
        {sigue && <a href={`/lectores/${sigue.id}/`} className="btn btn-primary">{sigue.t} <ArrowRight size={18} aria-hidden /></a>}
      </nav>
    </>
  );
}

export default function Lectores({ path }: { path: string }) {
  const id = path.split('/')[2] ?? '';
  const [estado, setEstado] = useState<'mirando' | 'cerrado' | 'abierto'>('mirando');
  useEffect(() => {
    const ok = leer();
    if (ok && !id) { location.replace('/lectores/bienvenida/'); return; }
    setEstado(ok ? 'abierto' : 'cerrado');
  }, [id]);
  const alEntrar = () => { if (id) { setEstado('abierto'); window.scrollTo(0, 0); } else location.href = '/lectores/bienvenida/'; };
  const c = CAPITULOS.find((x) => x.id === id);
  return (
    <Marco actual={id} abierto={estado === 'abierto'}>
      {estado === 'mirando' ? <div className="min-h-[78svh]" /> : estado === 'cerrado' ? <Entrada alEntrar={alEntrar} /> : c ? <CapituloVista c={c} /> : <Bienvenida />}
    </Marco>
  );
}
