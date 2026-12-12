// Experiencias Geométricas (/formaciones/experiencias/): rediseño 23/10/2026 con el modelo de Formación
// profesional. Video a la derecha, fotos arriba, lugar para los flyers de los próximos eventos y una oferta
// general armada con la información común de cada evento (workshop de Buenos Aires, presentación del libro y
// retiro en Uruguay). Sin precios: cada evento tiene su página con entradas.
import { ArrowRight } from 'lucide-react';
import type { PageData } from '../types';
import { MaskTitle, Video } from '../components/site/Bits';
import { experienciasEventos, IMG } from '../content/formaciones';
import { h2 } from './FormacionProfesional';
import { FOTO_EVENTO } from './Formaciones';
import { PanelesFotos, ChecklistAntes } from '../components/site/ExperienciasUx';

const FOTOS = [
  { src: IMG.talleres[0], titulo: 'Con Monique y Pablo', texto: 'La energía de nuestras clases en vivo, en persona.' },
  { src: IMG.talleres[2], titulo: 'Trazar', texto: 'Compás, lápiz y el primer símbolo del camino.' },
  { src: IMG.talleres[3], titulo: 'Construir', texto: 'Figuras geométricas armadas entre todos.' },
  { src: IMG.talleres[1], titulo: 'Compartir', texto: 'Una comunidad que se encuentra cara a cara.' },
  { src: IMG.talleres[4], titulo: 'Meditar', texto: 'Con las formas, más allá de los 5 sentidos.' },
  { src: IMG.talleres[5], titulo: 'Celebrar', texto: '12 años escribiendo una historia juntos.' },
];
// 11/12/2026: el Workshop Laberinto de Chartres (Vol. 3) ya no va; en esta página se muestra solo el retiro.
const EVENTOS = experienciasEventos.filter((e) => !e.path.includes('buenos-aires-28-de-noviembre'));

const ANTES = [
  { t: 'Ganas de aprender y vivir una experiencia única', tag: 'Sin experiencia previa' },
  { t: 'Venir solo, sola o con quien quieras', tag: 'Comunidad' },
  { t: 'Compás, lápiz negro, lápices de colores, boligoma y regla', tag: 'Materiales' },
  { t: 'Saber que es para disfrutar: no se entrega certificado', tag: 'Experiencia' },
  { t: 'Si no podés ir, cambiás tu entrada por un ebook o curso', tag: 'Tranquilidad' },
];

// Bloque del evento: foto cuadrada a la izquierda, información y botón a la derecha
function EventoBloque({ e }: { e: (typeof experienciasEventos)[number] }) {
  const foto = e.flyer || FOTO_EVENTO[e.path];
  return (
    <div className="grid grid-cols-12 items-center gap-x-10 gap-y-8 overflow-hidden rounded-[28px] bg-paper p-5 shadow-[0_24px_50px_-34px_rgb(9_67_114/0.55)] sm:p-8">
      <a href={e.path} className="group col-span-12 block md:col-span-5">
        <div className="aspect-square overflow-hidden rounded-[20px] bg-[#094372]">
          {foto && <img src={foto} alt={`${e.nombre}, ${e.fecha}, ${e.lugar}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />}
        </div>
      </a>
      <div className="col-span-12 min-w-0 md:col-span-7">
        <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">{e.sub}</span></p>
        <h3 className="mt-6 font-display text-[clamp(28px,3vw,42px)] font-medium leading-tight tracking-[-0.02em] text-ink">{e.nombre}</h3>
        <dl className="mt-6 grid gap-3 text-[18px]">
          <div className="flex gap-3"><dt className="w-[70px] flex-none text-ink-2">Fecha</dt><dd className="font-medium text-ink">{e.fecha}</dd></div>
          <div className="flex gap-3"><dt className="w-[70px] flex-none text-ink-2">Lugar</dt><dd className="font-medium text-ink">{e.lugar}</dd></div>
        </dl>
        <p className="mt-6 max-w-[48ch] text-reading leading-relaxed text-ink-2">Una propuesta intensiva en el medio de la naturaleza: 2 noches y dos días con Monique, Pablo y equipo.</p>
        <a href={e.path} className="btn btn-primary mt-8 inline-flex">Ver detalles y entradas <ArrowRight size={18} aria-hidden /></a>
      </div>
    </div>
  );
}

export default function Experiencias(_: { page: PageData }) {
  return (
    <>
      {/* Hero: texto a la izquierda, video a la derecha */}
      <section className="wrap grid grid-cols-12 items-center gap-x-6 gap-y-10 pb-[6svh] pt-28 sm:pt-32 lg:min-h-[72svh] lg:pt-36">
        <div className="col-span-12 min-w-0 lg:col-span-5">
          <nav aria-label="Ruta" className="mb-5 text-small text-ink-2"><a href="/formaciones/" className="inline-flex min-h-[44px] items-center underline underline-offset-4">Formaciones</a> <span aria-hidden>/</span></nav>
          <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">Presenciales</span></p>
          <MaskTitle text="Experiencias Geométricas" className="display mt-6" style={{ fontSize: 'min(var(--fs-hero), clamp(40px, 4.4vw, 76px))', lineHeight: 0.98 }} />
          <p className="mt-6 max-w-[44ch] text-reading leading-relaxed text-ink-2">La energía de nuestras clases en vivo, en persona: eventos presenciales en tu ciudad junto a Monique, Pablo y todo el equipo.</p>
          <div className="flex flex-wrap gap-3">
            <a href="#fechas" className="btn btn-primary mt-8">Ver próximas fechas</a>
            <a href="#tu-ciudad" className="btn btn-ghost mt-8">Llevalas a tu ciudad</a>
          </div>
        </div>
        <div className="col-span-12 min-w-0 lg:col-span-7">
          <Video provider="vimeo" id="1021827689" title="Así se viven las Experiencias Geométricas" />
        </div>
      </section>

      {/* Fotos, arriba: paneles que se abren (Lucian #389) */}
      <section id="fechas" className="bg-[var(--paper-2)] scroll-mt-24 py-[var(--section-y)]">
        <div className="wrap">
          <div className="grid grid-cols-12 gap-x-6 gap-y-4" data-rv>
            <h2 className="col-span-12 font-display font-medium tracking-[-0.03em] lg:col-span-6" style={h2}>Próximas fechas</h2>
            <p className="col-span-12 text-reading text-ink-2 lg:col-span-5 lg:col-start-8 lg:self-end">Hacé clic en la fecha que te interesa para conocer todos los detalles. Muy pronto, nuevas fechas.</p>
          </div>
          <div className="mt-12 grid gap-8">
            {EVENTOS.map((e) => <div key={e.path} data-rv className="rv"><EventoBloque e={e} /></div>)}
          </div>
        </div>
      </section>

      {/* Oferta general, en azul */}
      <section className="wrap py-[var(--section-y)]" data-rv>
        <div className="grid grid-cols-12 gap-x-6 gap-y-4">
          <h2 className="col-span-12 font-display font-medium tracking-[-0.03em] lg:col-span-6" style={h2}>Lo que vas a vivir</h2>
          <p className="col-span-12 text-reading font-semibold text-ink lg:col-span-5 lg:col-start-8 lg:self-end">Cada evento es diferente, y en todos jugamos, construimos y meditamos con la Geometría Sagrada.</p>
        </div>
        <div className="mt-10"><PanelesFotos fotos={FOTOS} /></div>
      </section>

      {/* Antes de venir: checklist con anillo (Lucian #014) */}
      <section className="bg-[#094372] py-[var(--section-y)] text-white">
        <div className="wrap grid grid-cols-12 items-center gap-x-6 gap-y-8" data-rv>
        <div className="col-span-12 lg:col-span-5">
          <h2 className="font-display font-medium tracking-[-0.03em] text-white" style={h2}>Antes de venir</h2>
          <p className="mt-5 text-reading leading-relaxed text-white/80">Repasá tu lista y marcá lo que ya tenés. Si te queda alguna duda, escribinos y te ayudamos.</p>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <ChecklistAntes titulo="Tu lista" sub="Marcá lo que ya tenés" listo="¡Ya estás para vivirla!" items={ANTES} />
        </div>
        </div>
      </section>

      {/* Propuestas vigentes para anotarse */}
      <section id="anotate" className="wrap scroll-mt-24 py-[var(--section-y)]" data-rv>
        <div className="text-center">
          <a href="#vigentes" className="btn btn-primary inline-flex">Anotate en la próxima o volvé a repetir <ArrowRight size={18} aria-hidden /></a>
        </div>
        <div id="vigentes" className="mt-10 scroll-mt-28 rounded-[28px] bg-[var(--paper-2)] p-6 sm:p-10">
          <p className="kicker">Propuestas vigentes</p>
          <ul className="mt-6 grid gap-4">
            {EVENTOS.map((e) => (
              <li key={e.path}>
                <a href={e.path} className="group flex flex-col gap-3 rounded-[20px] bg-paper p-6 shadow-[0_20px_44px_-34px_rgb(9_67_114/0.5)] sm:flex-row sm:items-center sm:justify-between">
                  <span>
                    <b className="block font-display text-[22px] font-medium leading-tight text-ink">{e.nombre}</b>
                    <span className="mt-1 block text-[17px] text-ink-2">{e.fecha} · {e.lugar}</span>
                  </span>
                  <span className="btn btn-primary inline-flex flex-none self-start sm:self-auto">Anotarme <ArrowRight size={18} aria-hidden /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Llevalas a tu ciudad */}
      <section id="tu-ciudad" className="bg-[var(--paper-2)] scroll-mt-24 py-[var(--section-y)]">
        <div className="wrap" data-rv>
          <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>¿Querés que viajemos a tu ciudad?</h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {[
              { t: 'Postulá tu espacio', x: '¿Tenés un espacio y querés que viajemos a tu ciudad? Postulalo acá.', href: '/formaciones/experiencias/postula-tu-espacio/' },
              { t: 'Postulate como productor', x: '¿Sos productor o tenés una escuela y querés que viajemos a tu ciudad? Postulate acá.', href: '/formaciones/experiencias/productores/' },
            ].map((c) => (
              <li key={c.t}>
                <a href={c.href} className="group flex h-full flex-col rounded-[22px] bg-paper p-8 shadow-[0_20px_44px_-34px_rgb(9_67_114/0.5)]">
                  <h3 className="font-display text-[24px] font-medium leading-tight text-ink">{c.t}</h3>
                  <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{c.x}</p>
                  <span className="mt-6 inline-flex items-center gap-1 font-medium text-[#094372] underline underline-offset-4">Postularme <ArrowRight size={16} aria-hidden /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
