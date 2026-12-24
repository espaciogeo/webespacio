// Páginas legales como un contrato: una sola columna, sin barras a los costados (Pablo, 24/12/2026).
// Los textos se editan en content/legales/*.html. Van en negrita los títulos, los nombres y los datos de la empresa.
import { useEffect } from 'react';
import { scrollToId } from '../lib/scroll';
import { LEGALES } from '../content/legales';

export default function Legal({ path }: { path: string }) {
  const l = LEGALES[path];
  useEffect(() => { const id = location.hash.slice(1); if (id) window.setTimeout(() => scrollToId(id, 110), 400); }, []);
  return (
    <article className="wrap tope pb-[12svh]">
      <div className="mx-auto max-w-[880px]">
        <h1 className="font-display text-[clamp(28px,3.2vw,46px)] font-bold leading-[1.1] tracking-[-0.02em] text-ink">{l.titulo}</h1>
        <p className="mt-4 text-small text-ink-2">Última actualización: {l.fecha}</p>
        <div className="legal mt-8" dangerouslySetInnerHTML={{ __html: l.html }} />
      </div>
    </article>
  );
}
