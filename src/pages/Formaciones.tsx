// /formaciones/: rediseño 23/10/2026 con el modelo de Formación profesional (pedido de Pablo).
// Antes usaba la grilla genérica (Collection). Cursos online quedan fuera por ahora (off).
// Las fotos de los eventos son las mismas que usan los flyers de /formaciones/experiencias/.
import { ArrowDown, ArrowRight } from 'lucide-react';
import { MaskTitle } from '../components/site/Bits';
import { Img } from '../lib/Img';
import { CajaClase } from '../components/Propuestas';
import { Encuesta } from '../components/Encuesta';
import { EVENTOS, EventoBloque } from '../components/site/EventoBloque';
import { ENCUESTA } from '../content/encuesta';
import { h2 } from './FormacionProfesional';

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
    datos: [['Para quién', 'Para aplicar protocolos de Geometría Sagrada en tus terapias'], ['Duración', '9 meses · 7 módulos y un módulo final'], ['Ingreso', 'Entrevista de admisión']], cta: 'Ver la Especialización' },
  { path: '/formaciones/armonizacion-de-espacios/', kicker: 'Especialización', title: 'Especialización en Armonización de Espacios', img: 'construccion-manos',
    datos: [['Para quién', 'Para sumarlo a tu actividad, con un camino especial para arquitectos'], ['Duración', '9 meses · 7 módulos'], ['Ingreso', 'Entrevista de admisión']], cta: 'Elegí tu camino' },
];
const PROGRAMAS = [
  { path: '/workshop/los-3-campos/', kicker: 'Workshop online · Próxima edición', title: 'Los 3 Campos', x: 'Geometría Sagrada para terapeutas: 2 encuentros en vivo para ver cómo se aplica en una sesión real.', cta: 'Conocer el workshop', img: 'prog-camilla', pos: '50% 30%' },
  { path: '/formaciones/actualizate/', kicker: 'Programa', title: 'Actualiza tu "identidad" con Geometría Sagrada', x: 'Para vivir una vida más consciente, más plena y más evolucionada.', cta: 'Ver el programa', img: '/media/2024-12-cdv-actualizate-800.webp', pos: '80% 50%' },
  { path: '/formaciones/mentoria-emprendimientos/', kicker: 'Mentoría con Pablo', title: 'Transforma tu "Don" en un Servicio que Impacte (muchas) Vidas', x: 'Si sentís que tu servicio o terapia podría ayudar a más personas.', cta: 'Ver la mentoría', img: '/media/2024-12-pablo-800.webp', pos: '50% 22%' },
];
const ANTERIORES = [
  { path: '/formaciones/experiencias/workshop-julio-2025/', fecha: '26 de julio de 2025', title: 'Workshop Experiencias Geométricas', lugar: 'Presencial, Palermo, Buenos Aires' },
  { path: '/formaciones/seminario-emprendimiento/', fecha: '3 y 4 de febrero de 2024', title: 'Geometría Sagrada para Potenciar tu Emprendimiento', lugar: 'Online, sala de Zoom' },
  { path: '/formaciones/seminario-activando-tu-campo-de-potencial/', fecha: '1 y 2 de abril de 2023', title: 'Seminario Activando tu Campo de Potencial', lugar: 'Online, sala de Zoom' },
];

// La encuesta de la home. Mientras no esté activada (content/encuesta.ts → lista), online se ve la caja con la entrevista.
function PorDondeEmpezar() {
  if (ENCUESTA.lista || import.meta.env.DEV) return <Encuesta />;
  return (
    <div id="por-donde-empezar" className="rounded-[28px] p-7 shadow-[inset_0_0_0_2px_var(--ochre)] sm:p-9">
      <h2 className="font-display font-semibold tracking-[-0.03em]" style={{ fontSize: 'clamp(26px, 2.6vw, 42px)', lineHeight: 1.05 }}>¿No sabés por dónde empezar?</h2>
      <p className="mt-3 max-w-[64ch] text-[18px] leading-relaxed text-ink-2">Agendá una Entrevista Informativa de 30 minutos y resolvé todas tus consultas. También podés empezar por el libro o por los eBooks.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href="/formaciones/admision/" className="btn btn-primary">Agendar mi entrevista <ArrowRight size={18} aria-hidden /></a>
        <a href="/libro/" className="btn btn-ghost">El libro</a>
        <a href="/ebooks/" className="btn btn-ghost">eBooks</a>
      </div>
    </div>
  );
}

export default function Formaciones() {
  return (
    <>
      {/* Hero */}
      <section className="wrap pb-[6svh] tope">
        <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">Desde 2014</span></p>
        <MaskTitle text="Formaciones" className="display mt-6" style={{ fontSize: 'var(--fs-hero)', lineHeight: 0.98 }} />
        <p className="mt-6 max-w-[56ch] text-reading leading-relaxed text-ink-2">Elegí por dónde empezar. Cada propuesta te dice para quién es, cuánto dura y cómo se ingresa.</p>
        <nav aria-label="Secciones" className="mt-8 flex flex-wrap gap-3">
          {[['#formacion', 'Formación y especializaciones'], ['#presenciales', 'Presenciales'], ['#comunidad', 'Para empezar y comunidad'], ['#programas', 'Programas online']].map(([h, t]) => (
            <a key={h} href={h} className="btn bg-[#094372] !min-h-[48px] !px-6 !text-[16px] text-white hover:bg-[#0b5590]">{t} <ArrowDown size={16} aria-hidden /></a>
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

      {/* ¿No sabés por dónde empezar? Justo debajo de las formaciones (Pablo, 24/12/2026) */}
      <section className="wrap pb-[var(--section-y)] [&>div]:!mt-0"><PorDondeEmpezar /></section>

      {/* Presenciales: la misma caja que en /formaciones/experiencias/ */}
      <section id="presenciales" className="bg-[var(--paper-2)] scroll-mt-24 py-[var(--section-y)]">
        <div className="wrap">
          <div className="grid grid-cols-12 gap-x-6 gap-y-4" data-rv>
            <h2 className="col-span-12 font-display font-medium tracking-[-0.03em] lg:col-span-6" style={h2}>Experiencias presenciales</h2>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:self-end">
              <p className="text-reading text-ink-2">Workshops de un día, retiros intensivos y encuentros con la comunidad, en persona junto a Monique, Pablo y el equipo.</p>
              <a href="/formaciones/experiencias/" className="mt-4 inline-flex items-center gap-1 font-medium text-[#094372] underline underline-offset-4">Ver cómo son las Experiencias <ArrowRight size={16} aria-hidden /></a>
            </div>
          </div>
          <div className="mt-12 grid gap-8">
            {EVENTOS.map((e) => <div key={e.path} data-rv className="rv"><EventoBloque e={e} /></div>)}
          </div>
        </div>
      </section>

      {/* Para empezar y comunidad: la caja de la clase gratuita, igual a la de la home */}
      <section id="comunidad" className="wrap scroll-mt-24 py-[var(--section-y)]">
        <h2 className="mb-10 font-display font-medium tracking-[-0.03em]" style={h2}>Para empezar y comunidad</h2>
        <CajaClase />
      </section>

      {/* Programas online, con su miniatura */}
      <section id="programas" className="bg-[var(--paper-2)] scroll-mt-24 py-[var(--section-y)]">
        <div className="wrap" data-rv>
          <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>Programas online</h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROGRAMAS.map((p) => (
              <li key={p.path}>
                <a href={p.path} className="group flex h-full flex-col overflow-hidden rounded-[22px] bg-paper shadow-[0_20px_44px_-34px_rgb(9_67_114/0.5)]">
                  <div className="aspect-video overflow-hidden [&_img]:[object-position:var(--pos)]" style={{ ['--pos' as string]: p.pos }}><Pic src={p.img} alt="" sizes="(min-width:1024px) 32vw, 100vw" /></div>
                  <div className="flex flex-1 flex-col p-6 lg:p-7">
                    <p className="kicker">{p.kicker}</p>
                    <h3 className="mt-3 font-display text-[24px] font-medium leading-tight text-ink">{p.title}</h3>
                    <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{p.x}</p>
                    <span className="btn btn-primary mt-auto inline-flex self-start !mt-7">{p.cta} <ArrowRight size={18} aria-hidden /></span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Ediciones anteriores */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap grid grid-cols-12 gap-x-6 gap-y-8" data-rv>
          <h2 className="col-span-12 font-display font-medium tracking-[-0.03em] lg:col-span-5" style={h2}>Ediciones anteriores</h2>
          <ul className="col-span-12 grid lg:col-span-6 lg:col-start-7">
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
      </section>
    </>
  );
}
