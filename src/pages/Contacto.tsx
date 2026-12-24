// Contacto (/contacto/), 21/12/2026: sin portada ni dibujo. Texto a la izquierda y formulario a la derecha (pedido de Pablo).
import type { Block, PageData } from '../types';
import { WpForm } from '../components/site/Bits';
import { redes } from '../content';
import { IconoRed, type Red } from '../components/site/IconoRed';

export default function Contacto({ page }: { page: PageData }) {
  const bloques = page.sections.flatMap((s) => s.blocks);
  const texto = bloques.find((b) => b.t === 'text') as Extract<Block, { t: 'text' }> | undefined;
  const form = bloques.find((b) => b.t === 'form') as Extract<Block, { t: 'form' }> | undefined;
  return (
    <section className="wrap grid grid-cols-12 items-start gap-x-4 gap-y-10 pb-[10svh] tope">
      <div className="col-span-12 lg:col-span-6">
        <h1 className="display" style={{ fontSize: 'clamp(40px, 5vw, 84px)', lineHeight: 0.98 }}>Contactanos</h1>
        {texto && <div className="prose-egs mt-8 max-w-[54ch] [&_strong]:!border-0 [&_strong]:!font-bold [&_strong]:!no-underline [&_strong]:![background:none] [&_strong]:![box-shadow:none] [&_em]:!font-bold [&_em]:!italic" dangerouslySetInnerHTML={{ __html: texto.html }} />}
        <ul className="mt-6 flex flex-wrap gap-3">
          {redes.map((r) => <li key={r.label}><a href={r.href} target="_blank" rel="noopener" aria-label={r.label} title={r.label} className="grid h-12 w-12 place-items-center rounded-full bg-[#094372] text-white transition-colors hover:bg-[var(--accent)] hover:text-[#094372]"><IconoRed red={r.label as Red} size={22} /></a></li>)}
        </ul>
      </div>
      {form && <div className="col-span-12 rounded-[24px] bg-[var(--paper-2)] p-6 shadow-[inset_0_0_0_1px_var(--line-2)] sm:p-8 lg:col-span-5 lg:col-start-8"><WpForm {...form} /></div>}
    </section>
  );
}
