// Postulá tu espacio (/formaciones/experiencias/postula-tu-espacio/), página propia 12/12/2026 (2ª versión).
// A la izquierda (mitad de la página): título en dos renglones, texto, las 4 propuestas en cajitas. A la derecha: el formulario.
import type { PageData } from '../types';
import { MaskTitle } from '../components/site/Bits';
import { FormContacto } from '../components/site/FormContacto';
import { FORM_POSTULA_ESPACIO } from '../content/formularios';

const PROPUESTAS = [
  { t: 'Presentación del libro', d: '90 minutos' },
  { t: 'Workshop', d: '1 día, de 10 a 17 h' },
  { t: 'Masterclass', d: 'De 90 a 120 minutos' },
  { t: 'Seminario de 2 días', d: 'De 9 a 19 h' },
];

export default function PostulaEspacio(_: { page: PageData }) {
  return (
    <section className="wrap grid grid-cols-12 items-start gap-x-10 gap-y-10 pb-[var(--section-y)] pt-32 sm:pt-36">
      <div className="col-span-12 lg:sticky lg:top-28 lg:col-span-6">
        <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">Experiencias · Postulá tu espacio</span></p>
        <MaskTitle text="¿Tenés un espacio para cursos y talleres?" lineas={['¿Tenés un espacio', 'para cursos y talleres?']} className="display mt-6" style={{ fontSize: 'clamp(34px, 3.6vw, 60px)', lineHeight: 1.02 }} />
        <p className="mt-6 max-w-[46ch] text-reading leading-relaxed text-ink-2">Contanos de él para que lo evaluemos.</p>
        <p className="mt-8 font-display text-[18px] font-medium leading-snug text-accent-ink">Espacio de Geometría Sagrada tiene diferentes propuestas posibles para realizar:</p>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PROPUESTAS.map((p) => (
            <div key={p.t} className="rounded-[14px] bg-[var(--paper-2)] p-3">
              <h2 className="font-display text-[15px] font-semibold leading-tight text-ink">{p.t}</h2>
              <p className="mt-1 text-[12px] leading-snug text-ink-2">{p.d}</p>
            </div>
          ))}
        </div>
      </div>
      <div id="formulario-postulacion" className="col-span-12 scroll-mt-24 lg:col-span-6">
        <div className="rounded-[24px] bg-paper p-6 ring-1 ring-[var(--hair)] sm:p-8">
          <h2 className="font-display text-[clamp(26px,2.4vw,36px)] font-medium tracking-[-0.02em] text-ink">Contanos de tu espacio</h2>
          <div className="mt-6"><FormContacto name="Postulá tu espacio" fields={FORM_POSTULA_ESPACIO} submit="Enviar postulación" tipo="postulacion-espacio" /></div>
        </div>
      </div>
    </section>
  );
}
