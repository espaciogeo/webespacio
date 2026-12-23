// Carrusel que pasa solo cada unos segundos (Pablo, 22/12/2026). Se frena con el mouse encima, con el teclado o al tocar algo
// (por ejemplo, un video), y no pasa solo si la persona pidió menos movimiento en su equipo.
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function Carrusel({ children, nombre, cada = 4200 }: { children: ReactNode[]; nombre: string; cada?: number }) {
  const pista = useRef<HTMLUListElement>(null);
  const encima = useRef(false), usado = useRef(false), aLaVista = useRef(false);
  const [avance, setAvance] = useState({ desde: 0, ancho: 0.3 });

  const mover = useCallback((sentido: 1 | -1) => {
    const p = pista.current;
    if (!p || p.children.length < 2) return;
    const paso = (p.children[1] as HTMLElement).offsetLeft - (p.children[0] as HTMLElement).offsetLeft;
    const fin = p.scrollWidth - p.clientWidth;
    const a = sentido === 1 ? (p.scrollLeft >= fin - 4 ? 0 : p.scrollLeft + paso) : p.scrollLeft <= 4 ? fin : p.scrollLeft - paso;
    p.scrollTo({ left: a, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }, []);

  useEffect(() => {
    const p = pista.current;
    if (!p) return;
    const medir = () => setAvance({ desde: p.scrollLeft / p.scrollWidth, ancho: p.clientWidth / p.scrollWidth });
    medir();
    p.addEventListener('scroll', medir, { passive: true });
    window.addEventListener('resize', medir);
    const io = new IntersectionObserver(([e]) => { aLaVista.current = e.isIntersecting; }, { threshold: 0.3 });
    io.observe(p);
    const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reloj = quieto ? 0 : window.setInterval(() => { if (aLaVista.current && !encima.current && !usado.current && !document.hidden) mover(1); }, cada);
    return () => { p.removeEventListener('scroll', medir); window.removeEventListener('resize', medir); io.disconnect(); window.clearInterval(reloj); };
  }, [cada, mover]);

  const flecha = 'grid h-12 w-12 flex-none place-items-center rounded-full bg-white text-[#094372] shadow-[inset_0_0_0_1.5px_rgb(9_67_114/0.25)] transition-transform hover:scale-105';
  return (
    <div role="group" aria-roledescription="carrusel" aria-label={nombre}
      onMouseEnter={() => { encima.current = true; }} onMouseLeave={() => { encima.current = false; }}
      onFocus={() => { encima.current = true; }} onBlur={() => { encima.current = false; }}>
      <ul ref={pista} onPointerDown={() => { usado.current = true; }} className="carrusel relative flex gap-4 overflow-x-auto pb-2 lg:gap-5">
        {children.map((c, i) => <li key={i} className="w-[78%] flex-none snap-start min-[480px]:w-[46%] sm:w-[31%] lg:w-[calc((100%-60px)/4)]">{c}</li>)}
      </ul>
      <div className="mt-6 flex items-center gap-4">
        <button type="button" aria-label="Anterior" className={flecha} onClick={() => mover(-1)}><ArrowLeft size={20} aria-hidden /></button>
        <button type="button" aria-label="Siguiente" className={flecha} onClick={() => mover(1)}><ArrowRight size={20} aria-hidden /></button>
        <span className="relative h-1 flex-1 overflow-hidden rounded-full bg-[#66cc99]/25" aria-hidden="true"><span className="absolute inset-y-0 rounded-full bg-[#66cc99]" style={{ left: `${avance.desde * 100}%`, width: `${avance.ancho * 100}%` }} /></span>
      </div>
    </div>
  );
}
