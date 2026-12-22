// Contacto (/contacto/), 21/12/2026: sin portada ni dibujo. Texto a la izquierda y formulario a la derecha (pedido de Pablo).
import type { Block, PageData } from '../types';
import { WpForm } from '../components/site/Bits';
import { redes } from '../content';

export default function Contacto({ page }: { page: PageData }) {
  const bloques = page.sections.flatMap((s) => s.blocks);
  const texto = bloques.find((b) => b.t === 'text') as Extract<Block, { t: 'text' }> | undefined;
  const form = bloques.find((b) => b.t === 'form') as Extract<Block, { t: 'form' }> | undefined;
  return (
    <section className="wrap grid grid-cols-12 items-start gap-x-4 gap-y-10 pb-[10svh] pt-32 lg:pt-40">
      <div className="col-span-12 lg:col-span-6">
        <h1 className="display" style={{ fontSize: 'clamp(40px, 5vw, 84px)', lineHeight: 0.98 }}>Contactanos</h1>
        {texto && <div className="prose-egs mt-8 max-w-[54ch]" dangerouslySetInnerHTML={{ __html: texto.html }} />}
        <ul className="mt-6 flex flex-wrap gap-2">
          {redes.map((r) => <li key={r.label}><a href={r.href} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center rounded-full px-5 text-[16px] font-medium text-ink shadow-[inset_0_0_0_1px_var(--line-2)] transition-colors hover:bg-ink hover:text-paper">{r.label}</a></li>)}
        </ul>
      </div>
      {form && <div className="col-span-12 rounded-[24px] bg-[var(--paper-2)] p-6 shadow-[inset_0_0_0_1px_var(--line-2)] sm:p-8 lg:col-span-5 lg:col-start-8"><WpForm {...form} /></div>}
    </section>
  );
}
