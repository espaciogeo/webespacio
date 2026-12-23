// Lucian UX/UI Prompt #260 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#260
// Lucian UX/UI Prompt #392 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#392
// Párrafo que se llena de tinta con el scroll (#260) + subrayado a mano sobre la palabra clave (#392).
import { useEffect, useMemo, useRef } from 'react';
import { useScroll } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { links, manifiesto } from '../content';
import { Img } from '../lib/Img';
import { Sello } from './Sello';

const NS = 'http://www.w3.org/2000/svg';
const j = (n: number) => (Math.random() - 0.5) * 2 * n;

export function Manifiesto() {
  const wrap = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const words = useRef<HTMLSpanElement[]>([]);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start 0.85', 'end 0.75'] });

  const tokens = useMemo(() => {
    const out: { w: string; em: boolean }[] = [];
    manifiesto.texto.split('*').forEach((chunk, ci) => chunk.split(' ').forEach((w) => w && out.push({ w, em: ci % 2 === 1 })));
    return out;
  }, []);

  useEffect(() => {
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let drawn = false;
    const markIdx = tokens.findIndex((t) => t.w.replace(/[^\p{L}]/gu, '') === manifiesto.marcada);

    // #392: subrayado en dos pasadas, con temblor de mano
    const draw = (on: boolean) => {
      const s = svg.current, b = box.current, el = words.current[markIdx];
      if (!s || !b || !el) return;
      if (!on) { s.textContent = ''; return; }
      s.textContent = '';
      const br = b.getBoundingClientRect(), rs = el.getBoundingClientRect();
      const x = rs.left - br.left, y = rs.top - br.top + 4, w = rs.width, h = rs.height - 8;
      [0, 1].forEach((pass) => {
        const k = pass ? 1.6 : 1;
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('d', `M${x - 2} ${y + h - 1 + j(1.5)} Q${x + w / 2} ${y + h + 3 * k + 4 + j(2)} ${x + w + 3} ${y + h - 2 + j(1.5)}`);
        if (pass) p.setAttribute('class', 'b');
        s.appendChild(p);
        const len = p.getTotalLength();
        p.style.strokeDasharray = `${len} ${len}`;
        if (rm || !p.animate) { p.style.strokeDashoffset = '0'; return; }
        const a = p.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 380 + len * 1.4, delay: pass * 200, easing: 'cubic-bezier(.55,.1,.35,1)', fill: 'both' });
        a.onfinish = () => { p.style.strokeDashoffset = '0'; };
      });
    };

    const apply = (t: number) => {
      const n = words.current.length;
      const f = Math.min(1, t * 1.15) * n; // ritmo de #260
      words.current.forEach((w, i) => {
        const v = Math.max(0, Math.min(1, f - i));
        w.style.setProperty('--f', v.toFixed(2));
      });
      const on = f - markIdx >= 1;
      if (on !== drawn) { drawn = on; draw(on); }
    };
    apply(scrollYProgress.get());
    const off = scrollYProgress.on('change', apply);
    const ro = new ResizeObserver(() => drawn && draw(true));
    if (box.current) ro.observe(box.current);
    return () => { off(); ro.disconnect(); };
  }, [scrollYProgress, tokens]);

  return (
    <section ref={wrap} aria-label="Manifiesto" className="flor-tenue relative bg-paper">
      <div className="wrap grid grid-cols-12 items-center gap-x-8 gap-y-10 py-[9svh]">
        <div className="col-span-12 lg:col-span-7">
          <p className="kicker">{manifiesto.kicker}</p>
          <div ref={box} className="relative mt-5">
            <p className="m-0 font-display font-bold tracking-[-0.03em]" style={{ fontSize: 'clamp(30px, 4vw, 66px)', lineHeight: 1.1 }}>
              {tokens.map((t, i) => (
                <span key={i}>
                  {i > 0 && ' '}
                  <span ref={(el) => { if (el) words.current[i] = el; }} className={`u260-w${t.em ? ' em' : ''}`}>{t.w}</span>
                </span>
              ))}
            </p>
            <svg ref={svg} className="u392-svg" aria-hidden="true" />
          </div>
        </div>
        {/* El libro, con foto de la presentación (7/11/2026): lleva a /libro/ */}
        <div className="relative col-span-12 mx-auto w-full max-w-[430px] lg:col-span-4 lg:col-start-9">
          <a href={links.libro} className="group relative block aspect-[4/5] overflow-hidden rounded-[24px]" aria-label="Conocé el libro Geometría Sagrada">
            <Img name="libro-presentacion" alt="El libro Geometría Sagrada en la presentación, con Monique Dumoulin detrás" sizes="(min-width:1024px) 30vw, 90vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            <span className="btn btn-primary absolute bottom-5 right-5">Conocé el libro <ArrowRight size={18} aria-hidden /></span>
          </a>
          <Sello className="absolute -left-5 -top-6 w-[128px] sm:-left-12 sm:w-[150px]" />
        </div>
      </div>
    </section>
  );
}
