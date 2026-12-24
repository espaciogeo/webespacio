// Portada del micrositio temporal (Pablo, 24/12/2026). Misma animación que la home (components/Hero.tsx), con otro texto y sin nada más abajo.
import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { FlowerOfLife } from '../components/FlowerOfLife';
import { Loader } from '../components/Loader';
import { useReady } from '../lib/ready';
import { useMedia, useReducedMotionPref } from '../lib/useMedia';

export default function Temporal() {
  const wrap = useRef<HTMLDivElement>(null);
  const ready = useReady();
  const reduced = useReducedMotionPref();
  const desktop = useMedia('(min-width: 1024px)', true);
  const touch = useMedia('(hover: none)');
  const { scrollYProgress } = useScroll({ target: wrap, offset: ['start start', 'end end'] });
  const linea = (i: number) => ({ ['--i' as string]: i, ['--d' as string]: '350ms' });
  return (
    <div className="home-white">
      <Loader />
      <section ref={wrap} id="inicio" aria-labelledby="hero-title" className="relative" style={{ height: '200svh' }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="pointer-events-none absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2" style={{ width: desktop ? 'min(86svh, 62vw)' : 'min(94vw, 58svh)' }}>
            <motion.div className="h-full w-full" style={{ x: desktop ? '21vw' : '0vw', y: desktop ? '0svh' : '-9svh' }}>
              <div className={`h-full w-full ${touch && !reduced ? 'flower-spin' : ''}`}><FlowerOfLife progress={scrollYProgress} play={ready} reduced={reduced} touch={touch} /></div>
            </motion.div>
          </div>
          <div className="wrap relative flex h-full flex-col justify-end pb-[max(28px,6svh)] pt-24 lg:justify-center lg:pb-0 lg:pt-20">
            <div className="lg:max-w-[46vw]">
              <h1 id="hero-title" className={`u237 display hero-playfair mb-6 select-none lg:mb-8 ${ready || reduced ? 'is-in is-drawn' : ''}`} style={{ whiteSpace: 'nowrap', fontSize: desktop ? 'min(6.6vw, 19svh, 124px)' : 'min(13vw, 14svh, 112px)' }}>
                <span className="u237-ln"><span className="u237-in" style={linea(0)}>Todo empieza</span></span>
                <span className="u237-ln relative">
                  <span className="relative inline-block">
                    <span className="u237-in" style={linea(1)}>en el centro</span>
                    <svg className="u237-u absolute left-0 h-[0.14em] w-full" style={{ bottom: '-0.04em', transitionDelay: '1.5s' }} viewBox="0 0 210 22" preserveAspectRatio="none" aria-hidden="true"><path d="M3 14c30-8 62-9 96-5s70 6 108-4" /></svg>
                  </span>
                </span>
              </h1>
              <p className="m-0 max-w-[46ch] text-[19px] leading-snug text-ink-2 sm:text-xl lg:text-[22px]">Estamos renovando la web. La anunciamos en unos días.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
