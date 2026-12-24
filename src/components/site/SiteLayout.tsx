import { esPaginaDeCliente, recordar } from '../../lib/persona';
import { useEffect, useRef, useState } from 'react';
import { Navbar } from '../Navbar';
import { Footer } from '../Footer';
import { BarraTemporal } from './BarraTemporal';
import { PieTemporal } from './PieTemporal';
import { Cookies } from './Cookies';
import { Outlet, useLocation } from 'react-router-dom';
import { startLenis } from '../../lib/scroll';
import { setReady } from '../../lib/ready';

// Estructura común a TODAS las rutas: navbar fija, contenido y footer revelado por debajo (Lucian #236).
// Se monta una sola vez como ruta de layout del router. La única pieza propia de la home es su loader.
// temporal: micrositio y cartas (barra con logo y acceso, pie mínimo; el menú de 3 va solo en su portada).
// sinMenu: páginas tipo carta de venta (sin navbar ni footer, no se puede navegar al resto del sitio).
// Adentro de la plataforma (/academia/) el menú y el pie del sitio desaparecen: la plataforma pone los suyos.
export function SiteLayout({ isHome, sinMenu: cartaDeVenta = false, temporal }: { isHome: boolean; sinMenu?: boolean; temporal?: 'inicio' | 'carta' }) {
  useEffect(() => { if (esPaginaDeCliente(location.pathname)) recordar(); }, []); // ya es cliente: no se le vuelve a preguntar (lib/persona.ts)
  const sinMenu = /^\/academia(\/|$)/.test(useLocation().pathname) || cartaDeVenta || !!temporal;
  const footer = useRef<HTMLElement>(null);
  const [fh, setFh] = useState(0);
  const [reveal, setReveal] = useState(false);

  useEffect(() => startLenis(), []);
  // Entrada de secciones al hacer scroll (misma curva que la home): todo elemento con [data-rv].
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-rv]');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { els.forEach((e) => e.classList.add('is-rv')); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-rv'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  // Sin loader (todas las páginas menos la home) la navbar aparece de inmediato.
  useEffect(() => { if (!isHome) setReady(); }, [isHome]);

  useEffect(() => {
    const el = footer.current;
    if (!el) return;
    const measure = () => { const h = el.offsetHeight; setFh(h); setReveal(h < window.innerHeight * 0.92); };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty('--r', Math.max(0, Math.min(1, 1 - (max - window.scrollY) / (el.offsetHeight || 1))).toFixed(3));
    };
    const ro = new ResizeObserver(() => { measure(); onScroll(); });
    ro.observe(el);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    measure(); onScroll();
    return () => { ro.disconnect(); window.removeEventListener('resize', measure); window.removeEventListener('scroll', onScroll); };
  }, []);

  return (
    <>
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-paper">Saltar al contenido</a>
      {temporal && <BarraTemporal menu={temporal === 'inicio'} />}
      {!sinMenu && <Navbar />}
      <main id="contenido" className="relative z-10 bg-paper" style={{ marginBottom: !sinMenu && reveal ? fh : 0 }}><Outlet /></main>
      {temporal && <PieTemporal />}
      {!sinMenu && <Footer ref={footer} reveal={reveal} />}
      <Cookies />
      <div className="paper-grain" aria-hidden="true" />
    </>
  );
}
