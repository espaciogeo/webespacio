// Los 4 pilares en tarjetas, como las de Propuestas (21/12/2026; antes era un carrusel que se movía con el scroll).
import { ArrowRight } from 'lucide-react';
import { pilares, pilaresIntro } from '../content';
import { Img } from '../lib/Img';

export function Pilares() {
  return (
    <section aria-labelledby="pilares-title" className="wrap py-[10svh]">
      <p className="kicker">{pilaresIntro.kicker}</p>
      <h2 id="pilares-title" className="h-section mt-3 max-w-[20ch]" style={{ fontSize: 'clamp(32px, 4.6vw, 76px)', lineHeight: 1.02 }}>{pilaresIntro.titulo}</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pilares.map((p) => (
          <article key={p.n} className="group flex flex-col overflow-hidden rounded-[22px] bg-paper shadow-[inset_0_0_0_1px_var(--line-2)]">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Img name={p.img} alt="" sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${p.img === 'construccion-manos' ? 'object-[50%_30%]' : ''}`} />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display font-semibold leading-tight tracking-[-0.02em]" style={{ fontSize: 'clamp(22px, 1.8vw, 28px)' }}>{p.titulo}</h3>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{p.texto}</p>
              <p className="mono mt-auto pt-5 text-[13px] text-ink-3">{p.nota}</p>
              <a href={p.href} aria-label={`Leer sobre ${p.titulo}`} className="btn mt-4 self-center bg-[#094372] text-white hover:bg-[#0b5590]">
                Leer más <ArrowRight size={18} aria-hidden />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
