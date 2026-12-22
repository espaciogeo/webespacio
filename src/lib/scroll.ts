import Lenis from 'lenis';

// Scroll suave compartido. Se desactiva con prefers-reduced-motion.
let lenis: Lenis | null = null;

export function startLenis() {
  if (typeof window === 'undefined') return () => {};
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  lenis = new Lenis({ lerp: 0.16, wheelMultiplier: 1.1, smoothWheel: true });
  let raf = 0;
  const loop = (t: number) => { lenis?.raf(t); raf = requestAnimationFrame(loop); };
  raf = requestAnimationFrame(loop);
  return () => { cancelAnimationFrame(raf); lenis?.destroy(); lenis = null; };
}

// `aire`: lugar que se deja arriba (110 para que el menú no tape el título).
export function scrollToId(id: string, aire = 24) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -aire, duration: 1.4 });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - aire });
}

export const lockScroll = (on: boolean) => {
  if (lenis) { if (on) lenis.stop(); else lenis.start(); }
  document.documentElement.style.overflow = on ? 'hidden' : '';
};
