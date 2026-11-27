// /formaciones/: rediseño 23/10/2026 con el modelo de Formación profesional (pedido de Pablo).
// Antes usaba la grilla genérica (Collection). Cursos online quedan fuera por ahora (off).
// Las fotos de los eventos son las mismas que usan los flyers de /formaciones/experiencias/.
import { ArrowRight } from 'lucide-react';
import { MaskTitle } from '../components/site/Bits';
import { Img } from '../lib/Img';
import { IMG, experienciasEventos } from '../content/formaciones';
import { FlorFondo, h2 } from './FormacionProfesional';

function Pic({ src, alt, sizes, eager }: { src: string; alt: string; sizes: string; eager?: boolean }) {
  return src.startsWith('http') || src.startsWith('/')
    ? <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
    : <Img name={src} alt={alt} eager={eager} sizes={sizes} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />;
}

type Dato = [string, string];
const FORMACIONES: { path: string; kicker: string; title: string; img: string; datos: Dato[]; cta: string }[] = [
  { path: '/formaciones/formacion-profesional/', kicker: 'Formación Profesional', title: 'Formación Profesional en Geometría Sagrada', img: 'fp-la-formacion',
    datos: [['Para quién', 'Tu camino hacia la maestría personal y profesional'], ['Duración', 'Geómetra Iniciado: 9 meses · Geómetra Avanzado: 12 meses · Formador Geómetra: 24 meses'], ['Ingreso', 'Entrevista de admisión']], cta: 'Conocé la Formación' },
  { path: '/formaciones/especializacion-en-terapias/', kicker: 'Especialización', title: 'Especialización en Terapias con Geometría Sagrada', img: 'monique-taller',
    datos: [['Para quién', 'Para aplicar protocolos de Geometría Sagrada en tus terapias'], ['Duración', '9 meses · 7 módulos y un curso final'], ['Ingreso', 'Entrevista de admisión']], cta: 'Ver la Especialización' },
  { path: '/formaciones/armonizacion-de-espacios/', kicker: 'Especialización', title: 'Especialización en Armonización de Espacios', img: 'construccion-manos',
    datos: [['Para quién', 'Para sumarlo a tu actividad, con un camino especial para arquitectos'], ['Duración', '9 meses · 7 módulos'], ['Ingreso', 'Entrevista de admisión']], cta: 'Elegí tu camino' },
];
// Misma imagen en esta página y en el flyer de Experiencias
export const FOTO_EVENTO: Record<string, string> = {
  '/formaciones/experiencias/buenos-aires-28-de-noviembre/': IMG.entrada,
  '/formaciones/experiencias/retiro-maldonado-uruguay/': IMG.uruguay[0],
};
const COMUNIDAD = [
  { path: '/clase-gratuita/', kicker: 'Gratis · un sábado al mes', title: 'Clase gratuita mensual', x: 'Una clase en vivo por mes para dar tus primeros pasos.', cta: 'Inscribite gratis' },
];
const PROGRAMAS = [
  { path: '/formaciones/actualizate/', kicker: 'Programa', title: 'Actualiza tu "identidad" con Geometría Sagrada', x: 'Para vivir una vida más consciente, más plena y más evolucionada.' },
  { path: '/formaciones/mentoria-emprendimientos/', kicker: 'Mentoría con Pablo', title: 'Transforma tu "Don" en un Servicio que Impacte (muchas) Vidas', x: 'Si sentís que tu servicio o terapia podría ayudar a más personas.' },
];
const ANTERIORES = [
  { path: '/formaciones/experiencias/workshop-julio-2025/', fecha: '26 de julio de 2025', title: 'Workshop Experiencias Geométricas', lugar: 'Presencial, Palermo, Buenos Aires' },
  { path: '/formaciones/seminario-emprendimiento/', fecha: '3 y 4 de febrero de 2024', title: 'Geometría Sagrada para Potenciar tu Emprendimiento', lugar: 'Online, sala de Zoom' },
  { path: '/formaciones/seminario-activando-tu-campo-de-potencial/', fecha: '1 y 2 de abril de 2023', title: 'Seminario Activando tu Campo de Potencial', lugar: 'Online, sala de Zoom' },
];

export default function Formaciones() {
  return (
    <>
      {/* Hero */}
      <section className="wrap pb-[6svh] pt-28 sm:pt-32 lg:pt-36">
        <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">Desde 2014</span></p>
        <MaskTitle text="Formaciones" className="display mt-6" style={{ fontSize: 'var(--fs-hero)', lineHeight: 0.98 }} />
        <p className="mt-6 max-w-[56ch] text-reading leading-relaxed text-ink-2">Elegí por dónde empezar. Cada propuesta te dice para quién es, cuánto dura y cómo se ingresa.</p>
        <nav aria-label="Secciones" className="mt-8 flex flex-wrap gap-3">
          {[['#formacion', 'Formación y especializaciones'], ['#presenciales', 'Presenciales'], ['#comunidad', 'Para empezar y comunidad'], ['#programas', 'Programas online']].map(([h, t]) => (
            <a key={h} href={h} className="inline-flex min-h-[44px] items-center rounded-full bg-[var(--paper-2)] px-5 text-[16px] font-medium text-[#094372] transition-colors hover:bg-[#094372] hover:text-white">{t}</a>
          ))}
        </nav>
      </section>

      {/* Formación y especializaciones */}
      <section id="formacion" className="wrap scroll-mt-24 pb-[var(--section-y)]">
        <div className="grid grid-cols-12 gap-x-6 gap-y-4" data-rv>
          <h2 className="col-span-12 font-display font-medium tracking-[-0.03em] lg:col-span-6" style={h2}>Formación y especializaciones</h2>
          <p className="col-span-12 text-reading text-ink-2 lg:col-span-5 lg:col-start-8 lg:self-end">Recorridos 100% online, con acompañamiento personalizado y entrevista de admisión.</p>
        </div>
        <ul className="mt-12 grid gap-6 lg:grid-cols-3">
          {FORMACIONES.map((f, i) => (
            <li key={f.path} data-rv className="rv" style={{ ['--d' as string]: `${i * 110}ms` }}>
              <a href={f.path} className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-paper shadow-[0_20px_44px_-34px_rgb(9_67_114/0.5),inset_0_0_0_1px_var(--line)]">
                <div className="aspect-[4/3] overflow-hidden"><Pic src={f.img} alt="" sizes="(min-width:1024px) 32vw, 100vw" eager={i === 0} /></div>
                <div className="flex flex-1 flex-col p-6 lg:p-7">
                  <p className="kicker">{f.kicker}</p>
                  <h3 className="mt-3 font-display text-[clamp(22px,2vw,28px)] font-medium leading-tight text-ink">{f.title}</h3>
                  <dl className="mt-5 grid gap-3">
                    {f.datos.map(([k, v]) => (
                      <div key={k} className="border-t border-[var(--line)] pt-3">
                        <dt className="mono text-[12px] uppercase tracking-[0.06em] text-ink-3">{k}</dt>
                        <dd className="mt-1 text-[16px] leading-snug text-ink-2">{v}</dd>
                      </div>
                    ))}
                  </dl>
                  <span className="btn btn-primary mt-auto inline-flex self-start !mt-7">{f.cta} <ArrowRight size={18} aria-hidden /></span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Presenciales, en azul */}
      <section id="presenciales" className="sec-azul relative scroll-mt-24 overflow-hidden py-[var(--section-y)]">
        <FlorFondo />
        <div className="wrap relative">
          <div className="grid grid-cols-12 gap-x-6 gap-y-4" data-rv>
            <h2 className="col-span-12 font-display font-medium tracking-[-0.03em] lg:col-span-6" style={h2}>Presenciales: Experiencias Geométricas</h2>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:self-end">
              <p className="text-reading text-ink-2">Workshops de un día, retiros intensivos y encuentros con la comunidad, en persona junto a Monique, Pablo y el equipo.</p>
              <a href="/formaciones/experiencias/" className="mt-5 inline-flex items-center gap-1 font-medium text-[#66cc99] underline underline-offset-4">Ver cómo son las Experiencias <ArrowRight size={16} aria-hidden /></a>
            </div>
          </div>
          <p className="kicker mt-12 !text-white/70">Próximas fechas</p>
          <ul className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {experienciasEventos.map((e, i) => (
              <li key={e.path} data-rv className="rv" style={{ ['--d' as string]: `${i * 110}ms` }}>
                <a href={e.path} className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-white text-[#094372]">
                  <div className="aspect-[4/3] overflow-hidden bg-[#eef4f9]"><Pic src={e.flyer || FOTO_EVENTO[e.path]} alt="" sizes="(min-width:1024px) 32vw, 100vw" /></div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="mono text-[13px] uppercase tracking-[0.06em] text-[#094372]/60">{e.fecha} · {e.lugar}</p>
                    <h3 className="mt-2 font-display text-[22px] font-medium leading-tight">{e.nombre}</h3>
                    <span className="mt-auto inline-flex items-center gap-1 pt-5 font-medium underline underline-offset-4">Ver detalles y entradas <ArrowRight size={16} aria-hidden /></span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Para empezar y comunidad */}
      <section id="comunidad" className="wrap scroll-mt-24 py-[var(--section-y)]" data-rv>
        <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>Para empezar y comunidad</h2>
        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {COMUNIDAD.map((c) => (
            <li key={c.path}>
              <a href={c.path} className="group flex h-full flex-col rounded-[22px] bg-[var(--paper-2)] p-7 transition-colors hover:bg-[#eef4f9]">
                <p className="kicker">{c.kicker}</p>
                <h3 className="mt-3 font-display text-[24px] font-medium leading-tight text-ink">{c.title}</h3>
                <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{c.x}</p>
                <span className="mt-auto inline-flex items-center gap-1 pt-6 font-medium text-[#094372] underline underline-offset-4">{c.cta} <ArrowRight size={16} aria-hidden /></span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      {/* Programas online */}
      <section id="programas" className="bg-[var(--paper-2)] scroll-mt-24 py-[var(--section-y)]">
        <div className="wrap" data-rv>
          <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>Programas online</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2">
            {PROGRAMAS.map((p) => (
              <li key={p.path}>
                <a href={p.path} className="group flex h-full flex-col rounded-[22px] bg-paper p-7 shadow-[0_20px_44px_-34px_rgb(9_67_114/0.5)]">
                  <p className="kicker">{p.kicker}</p>
                  <h3 className="mt-3 font-display text-[24px] font-medium leading-tight text-ink">{p.title}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{p.x}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-6 font-medium text-[#094372] underline underline-offset-4">Ver el programa <ArrowRight size={16} aria-hidden /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ¿No sabés por dónde empezar? */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-8" data-rv>
          <div className="col-span-12 lg:col-span-6">
            <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>¿No sabés por dónde empezar?</h2>
            <p className="mt-5 text-reading leading-relaxed text-ink-2">Agendá una Entrevista Informativa de 30 minutos y resolvé todas tus consultas. También podés empezar por el libro o por los eBooks.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="/libro/" className="btn btn-ghost inline-flex !border-white !text-white">El libro</a>
              <a href="/ebooks/" className="btn btn-ghost inline-flex !border-white !text-white">eBooks</a>
            </div>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="kicker !text-white/70">Ediciones anteriores</p>
            <ul className="mt-4 grid">
              {ANTERIORES.map((a) => (
                <li key={a.path} className="border-t border-white/20">
                  <a href={a.path} className="flex flex-col gap-1 py-4 hover:text-[#66cc99]">
                    <span className="mono text-[13px] text-white/60">{a.fecha} · {a.lugar}</span>
                    <span className="font-display text-[19px] font-medium leading-tight">{a.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
