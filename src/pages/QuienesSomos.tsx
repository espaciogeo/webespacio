// "Quiénes somos": página propia. Orden pedido por Pablo:
// 1) Monique y Pablo + texto de la fundación · 2) los 5 sólidos en fila · 3) texto sobre azul (clases y comunidad a la izq., redes a la der.) · 3) Nuestro equipo (pendiente) · 4) foto de Formadoras y Formadores del equipo
// 5) Formadores certificados · 6) Propuestas (igual a la home) · 7) YouTube (igual al cierre de la home)
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageData } from '../types';
import { Img } from '../lib/Img';
import { SOLIDS } from '../lib/geometry';
import { Propuestas } from '../components/Propuestas';
import { Cierre } from '../components/Cierre';
import { FormadoresEquipo } from '../components/FormadoresEquipo';
import { canalYoutube } from '../content';
import { formadores, codigosPais } from '../content/formadores';

const flag = (pais: string) => (codigosPais[pais] ? `https://flagcdn.com/w40/${codigosPais[pais]}.png` : '');

const personas = [
  { nombre: 'Monique Dumoulin', rol: 'Fundadora y Facilitadora Geómetra', img: 'equipo-monique', href: '/quienes-somos/monique-dumolin/' },
  { nombre: 'Pablo Pettinaroli', rol: 'Director Ejecutivo', img: 'equipo-pablo', href: '/quienes-somos/pablo-pettinaroli/' },
];

function Formadores() {
  const paises = Object.keys(codigosPais);
  const [pais, setPais] = useState<string | null>(null);
  const lista = useMemo(
    () => (pais ? formadores.filter((f) => f.pais === pais) : []).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')),
    [pais],
  );
  return (
    <section aria-labelledby="formadores-title" className="wrap border-t hairline py-[14svh]">
      {/* Columna de banderas 10% más chica (60% en vez de 66%) para que "Formadores" no se corte */}
      <div className="grid grid-cols-1 gap-x-4 gap-y-8 lg:grid-cols-[2fr_3fr]">
        <div className="min-w-0">
          <h2 id="formadores-title" className="h-section" style={{ fontSize: 'clamp(27px, calc(6.4vw - 14px), 90px)' }}>Formadores certificados</h2>
          <p className="mt-5 max-w-[34ch] text-[18px] leading-relaxed text-ink-2">{formadores.length} Formadores Geómetras en {paises.length} países. Elegí un país para ver quiénes están cerca tuyo.</p>
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por país">
            {paises.map((p) => (
              <button key={p} type="button" onClick={() => setPais(pais === p ? null : p)} aria-pressed={pais === p} title={p}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-3 text-[14px] transition ${pais === p ? 'bg-ink text-paper' : 'shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-[rgb(var(--c-ink)/0.06)]'}`}>
                <img src={flag(p)} alt="" width={20} height={14} className="h-[14px] w-[20px] rounded-[2px] object-cover" loading="lazy" />
                {p}
              </button>
            ))}
          </div>
          {pais && <ul key={pais} className="fc-abre mt-8">
            {lista.map((f) => (
              <li key={f.nombre} className="grid grid-cols-[2fr_1.5fr_1fr] gap-4 border-b hairline py-3 text-[16px] last:border-b-0">
                <span className="text-ink">{f.nombre}</span>
                <span className="text-ink-2">{f.ciudad || '—'}</span>
                <span className="flex items-center gap-2 text-ink-3">
                  <img src={flag(f.pais)} alt="" width={18} height={13} className="h-[13px] w-[18px] rounded-[2px] object-cover" loading="lazy" />
                  {f.pais}
                </span>
              </li>
            ))}
          </ul>}
        </div>
      </div>
    </section>
  );
}

// Fotos desde la biblioteca de medios de FunnelUp.
const equipoEgs = [
  { nombre: 'Nadia Presberg', rol: 'Ilustración y diseño gráfico', img: '/img/equipo-nadia-800.webp' },
  { nombre: 'Serena Dradi', rol: 'Secretaría académica', img: '/img/equipo-serena-800.webp' },
  { nombre: 'Lucas Palarino', rol: 'Atención general al público', img: '/img/equipo-lucas-800.webp' },
  { nombre: 'Maru Fernandez', rol: 'Asistente de comunicación', img: '/img/equipo-maru-800.webp' },
  { nombre: 'Pato Hurden', rol: 'Departamento administrativo', img: '/img/equipo-pato-800.webp' },
  { nombre: 'Maite Carrizo', rol: 'Filmación y edición de videos', img: '/img/equipo-maite-800.webp' },
  { nombre: 'Graciela Castro', rol: 'Admisión de nuevos estudiantes', img: '/img/equipo-graciela-800.webp' },
  { nombre: 'Ceci Redivo', rol: 'Coordinación de redes', img: '/img/equipo-ceci-800.webp' },
  { nombre: 'Silvia Tasistro', rol: 'Asistente de programación', img: '/img/formador-silvia-tasistro-800.webp' },
];

const lnk = 'text-[#fff] underline underline-offset-4 hover:text-[var(--accent)]';

// Sólido platónico en alambre que gira despacio (se pausa fuera de pantalla y con "reducir movimiento").
// Estrella doble tetraedro (estrella madre): dos tetraedros cruzados.
const K = 1 / Math.sqrt(3);
const TETRA: [number, number, number][] = [[K, K, K], [K, -K, -K], [-K, K, -K], [-K, -K, K]];
const PARES: [number, number][] = [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]];
export const ESTRELLA = {
  verts: [...TETRA, ...TETRA.map(([x, y, z]) => [-x, -y, -z] as [number, number, number])],
  edges: [...PARES, ...PARES.map(([i, j]) => [i + 4, j + 4] as [number, number])],
};

export function SolidoGira({ idx, className, forma }: { idx: number; className?: string; forma?: { verts: [number, number, number][]; edges: [number, number][] } }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current!;
    const lines = Array.from(svg.querySelectorAll('line'));
    const { verts, edges } = forma ?? SOLIDS[idx];
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0, vis = false, t = idx * 1.3;
    const draw = () => {
      const a = t * 0.35, b = t * 0.22 + 0.6, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      const P = verts.map(([x, y, z]) => { const x1 = x * ca + z * sa, z1 = -x * sa + z * ca; const y1 = y * cb - z1 * sb, z2 = y * sb + z1 * cb; return [x1, y1, z2]; });
      edges.forEach(([i, j], k) => {
        const l = lines[k]; if (!l) return;
        l.setAttribute('x1', P[i][0].toFixed(3)); l.setAttribute('y1', P[i][1].toFixed(3));
        l.setAttribute('x2', P[j][0].toFixed(3)); l.setAttribute('y2', P[j][1].toFixed(3));
        l.setAttribute('opacity', (0.45 + 0.55 * ((P[i][2] + P[j][2]) / 4 + 0.5)).toFixed(2));
      });
    };
    const loop = (now: number) => { t = now / 1000 + idx * 1.3; draw(); raf = vis ? requestAnimationFrame(loop) : 0; };
    draw();
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !rm && !raf) raf = requestAnimationFrame(loop); });
    io.observe(svg);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [idx]);
  return (
    <svg ref={ref} viewBox="-1.25 -1.25 2.5 2.5" className={className} aria-hidden="true">
      <g fill="none" stroke="var(--accent)" strokeWidth="0.022" strokeLinecap="round">
        {(forma ?? SOLIDS[idx]).edges.map((_, k) => <line key={k} />)}
      </g>
    </svg>
  );
}

export default function QuienesSomos(_props: { page?: PageData }) {
  return (
    <div className="home-white">

      {/* 1 · Monique y Pablo a la izquierda (juntos, sin espacio a la izquierda) y el texto de la fundación a la derecha */}
      <section className="wrap pt-28 pb-[8svh] lg:pt-32" aria-label="Monique Dumoulin y Pablo Pettinaroli">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div className="grid grid-cols-2 gap-4">
            {personas.map((p) => (
              <a key={p.nombre} href={p.href} className="group block">
                <div className="aspect-[4/5] overflow-hidden rounded-[20px]">
                  <Img name={p.img} alt={p.nombre} eager sizes="(min-width:1024px) 25vw, 50vw"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                </div>
                <p className="mono mt-4 text-[13px] text-ink-3">{p.rol}</p>
                <h2 className="mt-1 font-display text-[clamp(22px,2.2vw,32px)] font-semibold leading-none tracking-[-0.03em]">{p.nombre}</h2>
                <span className="link-arrow mt-3 text-[16px]">Ver más <ArrowRight size={18} aria-hidden /></span>
              </a>
            ))}
          </div>
          <div className="space-y-6 text-[20px] leading-relaxed text-ink-2 [&_strong]:font-medium [&_strong]:text-ink">
            <h1 className="h-section text-ink" style={{ fontSize: 'clamp(31px, calc(4.4vw - 6px), 68px)' }}>Quiénes somos</h1>
            <p>El <strong>Espacio de Geometría Sagrada</strong> fue fundado en el año 2014 por <strong>Monique Dumoulin</strong>, con la misión de <strong>compartir y multiplicar</strong> este conocimiento ancestral que es la Geometría Sagrada en todo el mundo, a través de Cursos, Talleres y Seminarios, tanto presenciales como por internet.</p>
            <p><strong>Monique Dumoulin</strong> es Arquitecta egresada de la U.B.A. y Formadora Geómetra. Lleva ya más de 20 años difundiendo este conocimiento. Actualmente este Espacio es dirigido por <strong>Pablo Pettinaroli</strong>, Diseñador Multimedial y autor del podcast “Manual para Sobrevivientes”.</p>
          </div>
        </div>
      </section>

      {/* 2 · Los 5 sólidos en fila, todos del mismo tamaño */}
      <section className="wrap pb-[8svh]" aria-hidden="true">
        <div className="flex flex-wrap items-center justify-center gap-6 sm:justify-between">
          {[0, 1, 2, 3, 4].map((i) => <SolidoGira key={i} idx={i} className="h-24 w-24" />)}
        </div>
      </section>

      {/* 3 · Sobre azul: dos columnas a la misma altura (clases y comunidad | redes) y abajo la estrella a la izquierda de "Juntos…" */}
      <section className="sec-azul relative overflow-hidden">
        <div className="wrap py-[14svh]">
          <div className="text-[21px] leading-relaxed [&_strong]:font-medium [&_strong]:text-[#fff]" style={{ color: 'rgb(214 228 240)' }}>
            <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
              <div className="space-y-6 text-left">
                <p><strong>Cada mes brindamos clases online y gratuitas</strong> que son emitidas desde nuestra web para todo el mundo, con el fin de democratizar el conocimiento y que este llegue a quienes resuenen.</p>
                <p><strong>Más de 10000 personas de todas partes del mundo son parte de nuestra comunidad de estudiantes</strong>, que acceden regularmente a nuestra plataforma de estudios con el fin de <b className="font-semibold italic text-[#fff]">aprender cómo aplicar esta maravillosa filosofía en sus vidas</b>.</p>
              </div>
              <p className="text-left">En las redes, el Espacio de Geometría Sagrada cuenta con más de 125000 seguidores en <a className={lnk} href="https://www.facebook.com/EspaciodeGeometriaSagrada" target="_blank" rel="noopener">Facebook</a>, más de 75000 en <a className={lnk} href="https://www.instagram.com/espaciodegeometriasagrada/" target="_blank" rel="noopener">Instagram</a> y decenas de miles de vistas en nuestro Canal de <a className={lnk} href={canalYoutube} target="_blank" rel="noopener">YouTube</a>.</p>
            </div>
            <div className="mt-[10svh] flex items-center justify-center gap-6 sm:gap-8">
              <SolidoGira idx={0} forma={ESTRELLA} className="h-24 w-24 flex-none" />
              <p className="max-w-[40ch] text-left font-display text-[clamp(24px,2.4vw,34px)] leading-snug text-[#fff]">Juntos, encabezan un equipo de profesionales interdisciplinario, con pasión por lo que hacen.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 · Nuestro equipo (del bloque "bienvenida" del libro, sin Pablo Spoto ni Küntur Agency) */}
      <section aria-labelledby="equipo-title" className="wrap border-t hairline py-[14svh]">
        <h2 id="equipo-title" className="h-section" style={{ fontSize: 'clamp(31px, calc(6.4vw - 9px), 95px)' }}>El equipo</h2>
        {/* 9 personas: dos filas centradas (5 + 4), Silvia última */}
        <ul className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-8">
          {equipoEgs.map((p, i) => (
            <li key={p.nombre} data-rv className="rv eq-card group w-[calc((100%-1rem)/2)] sm:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-4rem)/5)] xl:w-[calc((100%-4rem)/5)]" style={{ ['--d' as string]: `${i * 70}ms` }}>
              <div className="aspect-[4/5] overflow-hidden rounded-[16px] bg-[#eee]">
                <img src={p.img} alt={p.nombre} loading="lazy" className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] group-hover:grayscale-0" />
              </div>
              <p className="mt-3 font-display text-[16px] font-semibold leading-tight text-ink">{p.nombre}</p>
              <p className="mt-1 text-[13px] leading-snug text-ink-2">{p.rol}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 4 · Formadoras y Formadores del equipo (misma caja que "Nuestro equipo") */}
      <section aria-labelledby="formadores-equipo-title" className="wrap border-t hairline py-[14svh]">
        <h2 id="formadores-equipo-title" className="h-section" style={{ fontSize: 'clamp(31px, calc(6.4vw - 9px), 95px)' }}>Formadoras y Formadores del equipo</h2>
        <FormadoresEquipo />
      </section>

      {/* 5 · Formadores certificados */}
      <Formadores />

      {/* 6 · Propuestas, igual a la home */}
      <Propuestas />

      {/* 7 · YouTube, igual al cierre de la home */}
      <Cierre />
    </div>
  );
}
