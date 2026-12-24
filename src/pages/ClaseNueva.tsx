// Landing de la clase gratuita (/clase-gratuita/), nueva desde el 12/12/2026 (aprobada por Pablo).
// Arriba: título, fecha, cuenta regresiva, horarios por país y la inscripción (foto del mes a la derecha).
// Inscripción en 2 pasos: nombre + email ya la anota (Supabase, planilla, Kit, mail desde info@); después 2 preguntas
// y el WhatsApp para el grupo de avisos (opcional). Todo lo de la clase sale de PROXIMA_CLASE_GRATUITA (content/formularios.ts).
import { useEffect, useState } from 'react';
import { Check, PencilRuler, Ticket, Users, Video } from 'lucide-react';
import { Accordion } from '../components/site/Bits';
import { armarOrigen, enviarFormulario, useAntiSpam } from '../components/site/FormContacto';
import { Horarios, momento } from '../components/site/ProximaClase';
import { GRACIAS_CLASE, PROXIMA_CLASE_GRATUITA as C } from '../content/formularios';
import { leerPersona, olvidar, yaConocemos } from '../lib/persona';
import { scrollToId } from '../lib/scroll';
import { Telefono } from '../components/site/Telefono';
import { Img } from '../lib/Img';

const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.02 } as const;
const input = 'h-12 w-full rounded-[14px] border-0 bg-[var(--paper-2)] px-4 text-body text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[var(--ochre)]';

// Preguntas de la clase gratuita (las de la home hablan del libro y la Formación).
const PREGUNTAS_CLASE = [
  { title: '¿Tiene algún costo?', text: 'No. La clase es gratuita y abierta para todo el mundo.' },
  { title: '¿Necesito saber dibujar o tener experiencia?', text: 'No. Monique te guía paso a paso y el compás hace el círculo por vos.' },
  { title: '¿Qué materiales tengo que tener?', text: 'Hojas blancas, compás, regla y lápiz. Si querés, sumá lápices de colores.' },
  { title: '¿Cómo entro a la clase?', text: 'Dejanos tu nombre y tu email y te mandamos el link por mail.' },
  { title: '¿A qué hora es en mi país?', text: 'Arriba, al lado de la fecha, están los horarios de cada país.' },
  { title: '¿Y si no puedo ese día?', text: 'La clase queda grabada en nuestro canal de YouTube para que la traces cuando puedas.' },
  { title: 'Me gustó, ¿cómo sigo?', text: 'Todos los meses hay una clase gratuita nueva. Y si querés trazar todas las semanas, está el Club de Geómetras, en vivo con Monique.' },
];

// Dibujitos de "En esta clase vas a aprender", en el orden de PROXIMA_CLASE_GRATUITA.aprende.
export function Dibujito({ n }: { n: number }) {
  const v = { stroke: 'var(--ochre)' }, P = (k: number, r: number, c = 50) => [c + r * Math.cos((k * Math.PI) / 3 - Math.PI / 2), c + r * Math.sin((k * Math.PI) / 3 - Math.PI / 2)] as const;
  return (
    <svg viewBox="0 0 100 100" className="h-24 w-24" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {n === 0 && <><circle cx={50} cy={50} r={40} opacity={0.35} /><circle cx={50} cy={50} r={26} opacity={0.65} /><circle cx={50} cy={50} r={12} /><path d="M50 4v14M50 82v14M4 50h14M82 50h14" opacity={0.5} /><circle cx={50} cy={50} r={3.4} fill="var(--ochre)" stroke="none" /></>}
      {n === 1 && <><path d="M12 78a42 42 0 0 1 76 0" {...v} strokeDasharray="4 5" /><path d="M50 6v9M46 25 28 86M54 25l18 61M37 56h26" /><circle cx={50} cy={20} r={5.5} /><path d="m72 86 3 7" strokeWidth={3} /><circle cx={27} cy={89} r={2.6} fill="var(--ochre)" stroke="none" /></>}
      {n === 2 && <><circle cx={50} cy={50} r={42} opacity={0.35} />{[0, 1, 2, 3, 4, 5].map((k) => { const [x, y] = P(k, 21); return <circle key={k} cx={x} cy={y} r={21} />; })}<circle cx={50} cy={50} r={21} {...v} /></>}
      {n === 3 && <><path d="M14 48 50 16l36 32" /><path d="M24 42v42h52V42" /><path d={`M${[0, 2, 4].map((k) => P(k, 15, 0)).map(([x, y]) => `${50 + x} ${62 + y}`).join('L')}Z`} {...v} /><path d={`M${[1, 3, 5].map((k) => P(k, 15, 0)).map(([x, y]) => `${50 + x} ${62 + y}`).join('L')}Z`} {...v} /></>}
      {n === 4 && <>{[0, 1, 2, 3, 4, 5].map((k) => { const [x, y] = P(k, 36), [a, b] = P(k + 1, 36); return <g key={k}><path d={`M${x} ${y}L${a} ${b}M${x} ${y}L50 50`} opacity={0.45} /><circle cx={x} cy={y} r={7} fill="#094372" /></g>; })}<circle cx={50} cy={50} r={8} fill="var(--ochre)" stroke="none" /></>}
    </svg>
  );
}

export function CuentaRegresiva({ claro = false }: { claro?: boolean }) {
  const d = momento();
  const [falta, setFalta] = useState<number | null>(null);
  useEffect(() => {
    if (!d) return;
    const tick = () => setFalta(Math.max(0, d.getTime() - Date.now()));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [d?.getTime()]); // eslint-disable-line react-hooks/exhaustive-deps
  if (falta === null) return <div className="h-[84px]" />;
  const s = Math.floor(falta / 1000);
  const partes: [number, string][] = [[Math.floor(s / 86400), 'días'], [Math.floor((s % 86400) / 3600), 'horas'], [Math.floor((s % 3600) / 60), 'min'], [s % 60, 'seg']];
  return (
    <div className="flex gap-2" aria-label="Falta para la clase">
      {partes.map(([n, l]) => (
        <div key={l} className={`w-[72px] rounded-[16px] px-2 py-3 text-center ${claro ? 'bg-white text-[#094372]' : 'bg-ink text-paper'}`}>
          <p className="font-display text-[30px] font-semibold leading-none" style={{ fontVariantNumeric: 'tabular-nums' }}>{String(n).padStart(2, '0')}</p>
          <p className="mt-1 text-[12px] uppercase tracking-[0.06em] opacity-70">{l}</p>
        </div>
      ))}
    </div>
  );
}

// Inscripción en dos pasos.
function Inscripcion({ id }: { id?: string }) {
  const [paso, setPaso] = useState<1 | 2>(1);
  const [estado, setEstado] = useState<'idle' | 'busy' | 'error' | 'limite'>('idle');
  const [whats, setWhats] = useState(false);
  const [persona, setPersona] = useState({ nombre: '', email: '' });
  const anti = useAntiSpam(false);
  // Solo en localhost: /clase-gratuita/?ver=paso2 muestra el segundo paso sin anotarse.
  // ?olvidar hace que este navegador vuelva a ser "nuevo", para probar.
  useEffect(() => {
    if (import.meta.env.DEV && location.search.includes('olvidar')) olvidar();
    if (import.meta.env.DEV && location.search.includes('ver=paso2')) setPaso(2);
    // Se anotó en otra página (home, artículos…): sigue acá con el paso 2.
    if (!id || new URLSearchParams(location.search).get('paso') !== '2') return;
    if (yaConocemos()) { location.replace(GRACIAS_CLASE); return; }
    const p = leerPersona();
    if (!p) return;
    setPersona(p); setPaso(2);
    const t = window.setTimeout(() => scrollToId(id, 100), 350);
    return () => window.clearTimeout(t);
  }, [id]);

  const anotar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nombre = String(fd.get('name') ?? '').trim();
    const email = String(fd.get('email') ?? '').trim();
    setEstado('busy');
    const r = await enviarFormulario({ tipo: 'clase', formulario: 'Clase gratuita', origen: armarOrigen('clase'), nombre, email, sitio_web: String(fd.get('sitio_web') ?? ''), t: Date.now() - anti.inicio.current, token: anti.token.current });
    anti.reiniciar();
    if (r === 'ok') { if (yaConocemos()) { location.href = GRACIAS_CLASE; return; } setPersona({ nombre, email }); setPaso(2); setEstado('idle'); return; }
    setEstado(r === 'limite' ? 'limite' : 'error');
  };

  const completar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const campos = [
      { etiqueta: '¿Es la primera vez que estudiás Geometría Sagrada?', valor: String(fd.get('primera') ?? '') },
      { etiqueta: '¿Cómo nos conociste?', valor: String(fd.get('conociste') ?? '') },
      { etiqueta: 'Quiere el grupo de WhatsApp', valor: whats ? 'Sí' : 'No' },
      { etiqueta: 'WhatsApp', valor: whats ? String(fd.get('whatsapp') ?? '') : '' },
    ].filter((c) => c.valor);
    setEstado('busy');
    // Si esto falla no importa: la persona ya quedó anotada en el paso 1.
    await enviarFormulario({ tipo: 'clase-perfil', formulario: 'Clase gratuita · perfil', origen: armarOrigen('clase'), nombre: persona.nombre, email: persona.email, campos, sitio_web: '', t: Date.now() - anti.inicio.current, token: anti.token.current });
    location.href = GRACIAS_CLASE;
  };

  const opcion = (name: string, valor: string) => (
    <label key={valor} className="flex items-center gap-2 text-body text-ink"><input type="radio" name={name} value={valor} required className="h-4 w-4 accent-[#094372]" />{valor}</label>
  );

  return (
    <div id={id} className="scroll-mt-28 rounded-[24px] bg-paper p-6 shadow-[0_24px_50px_-30px_rgb(9_67_114/0.55)] ring-1 ring-[var(--hair)] sm:p-7">
      {paso === 1 ? (
        <form onSubmit={anotar} className="relative grid gap-3" aria-label="Inscripción a la clase gratuita">
          <p className="font-display text-[22px] font-semibold text-ink">Reservá tu lugar gratis</p>
          <input name="name" required autoComplete="given-name" placeholder="Tu nombre" maxLength={120} className={input} />
          <input name="email" type="email" required autoComplete="email" placeholder="Tu email" maxLength={160} className={input} />
          <anti.Trampa />
          <button type="submit" disabled={estado === 'busy'} className="btn btn-primary mt-1 justify-center">{estado === 'busy' ? 'Anotándote…' : 'Reservá mi lugar'}</button>
          {estado === 'error' && <p role="alert" className="text-small text-error">No pudimos anotarte. Probá de nuevo en un momento.</p>}
          {estado === 'limite' && <p role="alert" className="text-small text-ink-2">Ya estás anotada/o. Te avisamos por mail.</p>}
          <p className="text-[12px] text-ink-3">Gratis. Te mandamos el link por mail. Nada de spam.</p>
        </form>
      ) : (
        <form onSubmit={completar} className="grid gap-4">
          <p className="flex items-center gap-2 font-display text-[20px] font-semibold text-ink"><Check size={20} className="text-accent-ink" aria-hidden /> ¡Ya estás anotada/o!</p>
          <p className="text-body text-ink-2">Contanos un poquito más de vos para personalizar tu experiencia.</p>
          <fieldset className="grid gap-1.5"><legend className="mb-1 text-small font-medium text-ink-2">¿Es la primera vez que estudiás Geometría Sagrada?</legend>{['Sí, es la primera vez', 'No, ya estudié'].map((v) => opcion('primera', v))}</fieldset>
          <fieldset className="grid gap-1.5"><legend className="mb-1 text-small font-medium text-ink-2">¿Cómo nos conociste?</legend>{['Es la primera vez que los conozco', 'Los conozco de las redes', 'Ya hice cosas con ustedes', 'Me lo recomendó alguien'].map((v) => opcion('conociste', v))}</fieldset>
          <label className="flex items-start gap-2 text-body text-ink"><input type="checkbox" checked={whats} onChange={(e) => setWhats(e.target.checked)} className="mt-1 h-4 w-4 accent-[#094372]" /><span>Quiero recibir los avisos por WhatsApp<span className="block text-small text-ink-2">Te sumamos a un grupo donde nunca mandamos spam. Te podés ir cuando quieras.</span></span></label>
          {whats && <Telefono name="whatsapp" className={input} />}
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={estado === 'busy'} className="btn btn-primary">{estado === 'busy' ? 'Guardando…' : 'Listo'}</button>
            <a href={GRACIAS_CLASE} className="text-small text-ink-2 underline underline-offset-4">Saltar</a>
          </div>
        </form>
      )}
      {/* Verificación anti-bots (casi siempre invisible), fuera de los dos pasos para que siga viva en el paso 2. */}
      <div ref={anti.caja} className="mt-3 empty:hidden" />
    </div>
  );
}

export default function ClaseNueva() {
  const d = momento();
  const tz = 'America/Argentina/Buenos_Aires';
  const fecha = d ? d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: tz }).replace(',', '') : '';
  return (
    <>
      {/* Portada */}
      <section className="wrap grid grid-cols-12 items-start gap-x-8 gap-y-10 pb-[var(--section-y)] tope">
        <div className="col-span-12 lg:col-span-6">
          <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">Clase gratuita · En vivo</span></p>
          <h1 className="display mt-6" style={{ fontSize: 'clamp(40px, 4.8vw, 80px)', lineHeight: 0.98 }}>{C.titulo}</h1>
          {C.subtitulo && <p className="mt-4 font-display text-[clamp(22px,2.2vw,32px)] font-medium leading-snug text-ink-2">{C.subtitulo}</p>}
          {fecha && <p className="mt-6 font-display text-[22px] font-semibold text-ink first-letter:uppercase">{fecha}</p>}
          <div className="mt-4"><CuentaRegresiva /></div>
          {d && <div id="horarios" className="mt-6 scroll-mt-28 rounded-[20px] bg-[var(--paper-2)] p-5"><Horarios d={d} claro={false} /></div>}
        </div>
        <div className="col-span-12 lg:col-span-6">
          <div className="aspect-[16/10] overflow-hidden rounded-[28px]"><Img name={C.foto} alt="Clase gratuita en vivo" eager className="h-full w-full object-cover" /></div>
          <div className="relative z-[1] mx-auto -mt-16 max-w-[440px] px-2"><Inscripcion id="inscripcion" /></div>
        </div>
      </section>

      {/* En esta clase vas a aprender: fondo azul, cajitas con dibujos */}
      <section id="aprender" className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <h2 className="font-display font-medium tracking-[-0.03em] text-paper" style={h2}>En esta clase vas a aprender</h2>
          <div className={`mt-10 grid gap-4 sm:grid-cols-2 ${C.aprende.length >= 5 ? 'lg:grid-cols-5' : C.aprende.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {C.aprende.map((a, i) => (
              <div key={a.t} className="flex flex-col items-center rounded-[22px] bg-paper/10 px-5 py-7 text-center ring-1 ring-paper/15">
                <Dibujito n={i} />
                <h3 className="mt-5 font-display text-[20px] font-semibold leading-tight text-paper">{a.t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-paper/80">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quién da la clase: las dos fotos juntas y, a la derecha, un texto debajo del otro */}
      <section className="wrap py-[var(--section-y)]">
        <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Quién da la clase</h2>
        <div className="mt-10 grid items-center gap-x-14 gap-y-8 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            {['equipo-monique', 'equipo-pablo'].map((n) => <div key={n} className="aspect-[4/5] overflow-hidden rounded-[24px]"><Img name={n} alt={n === 'equipo-monique' ? 'Monique Dumoulin' : 'Pablo Pettinaroli'} sizes="(min-width:1024px) 28vw, 48vw" className="h-full w-full object-cover" /></div>)}
          </div>
          <div className="grid gap-8 lg:col-span-5">
            <div><p className="font-display text-[clamp(26px,2.4vw,38px)] font-semibold leading-tight text-ink">Monique Dumoulin</p><p className="mt-2 text-reading text-ink-2">Fundadora del Espacio de Geometría Sagrada, arquitecta y Formadora Geómetra. Lleva más de 20 años compartiendo este conocimiento.</p></div>
            <div className="border-t hairline pt-8"><p className="font-display text-[clamp(26px,2.4vw,38px)] font-semibold leading-tight text-ink">Pablo Pettinaroli</p><p className="mt-2 text-reading text-ink-2">Director Ejecutivo del Espacio de Geometría Sagrada, diseñador multimedial y autor del podcast “Manual para Sobrevivientes”.</p></div>
          </div>
        </div>
      </section>

      {/* Cómo son nuestras clases */}
      <section id="clases" className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <h2 className="font-display font-medium tracking-[-0.03em] text-paper" style={h2}>Cómo son nuestras clases</h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {([
              [Ticket, 'Gratuitas', 'Para todo el mundo, un sábado al mes.'],
              [Video, 'En vivo', 'Y después quedan en nuestro canal de YouTube.'],
              [Users, 'Si querés más', 'Podés sumar el material de la clase y un encuentro por Zoom con el grupo.'],
              [PencilRuler, 'Qué necesitás', 'Hojas blancas, compás, regla y lápiz.'],
            ] as const).map(([Icono, t, x]) => (
              <div key={t} className="rounded-[20px] bg-paper/10 p-6"><span className="mb-5 grid h-14 w-14 place-items-center rounded-full bg-paper/10 text-[var(--ochre)] ring-1 ring-paper/20"><Icono size={26} strokeWidth={1.6} aria-hidden /></span><p className="font-display text-[22px] font-semibold text-paper">{t}</p><p className="mt-2 text-body text-paper/80">{x}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="wrap grid grid-cols-12 gap-x-4 gap-y-8 py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-4"><h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Preguntas frecuentes</h2></div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6"><Accordion items={PREGUNTAS_CLASE} pagina="clase" /></div>
      </section>

      {/* Inscripción al final */}
      <section className="relative overflow-hidden bg-ink py-[var(--section-y)]">
        <Img name="clase-cierre" alt="" sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgb(9 67 114 / 0.92) 0%, rgb(9 67 114 / 0.72) 45%, rgb(9 67 114 / 0.35) 100%)' }} aria-hidden="true" />
        <div className="wrap relative grid grid-cols-12 items-center gap-x-8 gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <h2 className="font-display font-medium tracking-[-0.03em] text-paper" style={h2}>Te esperamos el {fecha || 'próximo sábado'}</h2>
            <p className="mt-4 text-reading text-paper/85">{C.titulo}{C.subtitulo ? ` · ${C.subtitulo}` : ''}. En vivo y en directo.</p>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8"><Inscripcion /></div>
        </div>
      </section>
    </>
  );
}
