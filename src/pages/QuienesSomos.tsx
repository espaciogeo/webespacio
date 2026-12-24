// "Quiénes somos": página propia. Orden pedido por Pablo:
// 1) Monique y Pablo + texto de la fundación · 2) los 5 sólidos en fila · 3) texto sobre azul (clases y comunidad a la izq., redes a la der.) · 3) Nuestro equipo (pendiente) · 4) foto de Formadoras y Formadores del equipo
// 5) Formadores certificados · 6) Propuestas (igual a la home) · 7) YouTube (igual al cierre de la home)
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, MessageCircle, MonitorPlay, Share2, Users } from 'lucide-react';
import type { PageData } from '../types';
import { Img } from '../lib/Img';
import { scrollToId } from '../lib/scroll';
import { SOLIDS } from '../lib/geometry';
import { Propuestas } from '../components/Propuestas';
import { Cierre } from '../components/Cierre';
import { FormadoresEquipo } from '../components/FormadoresEquipo';
import { links, redes } from '../content';
import { formadores, terapeutas, armonizadores, codigosPais, type Formador } from '../content/formadores';
import { IconoRed, type Red } from '../components/site/IconoRed';

const flag = (pais: string) => (codigosPais[pais] ? `https://flagcdn.com/w40/${codigosPais[pais]}.png` : '');

// Grupo de WhatsApp de los Vivos Geométricos (el que se usa en los copys de redes, noviembre 2026).
const GRUPO_WHATSAPP = 'https://chat.whatsapp.com/K8rFsmep6ay6Axw14WnbDY';

const personas = [
  { nombre: 'Monique Dumoulin', rol: 'Fundadora y Facilitadora Geómetra', img: 'equipo-monique', bio: [
    'Monique Dumoulin es Arquitecta egresada de la Universidad de Buenos Aires y Formadora Geómetra.',
    'Desde hace más de 20 años, trabaja en la misión de compartir y multiplicar. Ha estudiado y aprendido de grandes maestros como Constanza Lofredda, Drunvalo Melchizedek y colaboró con Arturo Ponce de Leon en una Universidad de Psicogeometría.',
    'Entre sus proyectos se encuentra la co-fundación de la Escuela de Sagrada Geometría del Sur del Mundo, junto a Dana Tir, la cual cerró sus puertas en diciembre de 2013.',
    'En el año 2014, fundó el Espacio de Geometría Sagrada, en el cual vuelca todos sus conocimientos en diferentes cursos y talleres. Gracias a esto, pudo recorrer gran parte de América brindando Seminarios.',
  ] },
  { nombre: 'Pablo Pettinaroli', rol: 'Director Ejecutivo', img: 'equipo-pablo', bio: [
    'Pablo Pettinaroli es Orador especialista en Motivación, Coach Ontológico, Diseñador Multimedial y Practitioner en Programación Neurolingüística.',
    'Desde hace 15 años, investiga cómo el uso de la tecnología puede ser utilizado para democratizar el conocimiento. Ha estudiado y aprendido de personas como Tony Robbins, Joe Dispenza, Deepak Chopra y Diana Fontanez.',
    'Apasionado por el Liderazgo, el desarrollo personal y la espiritualidad, es creador del Podcast "Manual para Sobrevivientes", emitido por FM Rock and Pop, donde cuenta cómo luego de sobrevivir a la tragedia de Cromañón, puso en práctica todo lo estudiado para mejorar su calidad de vida y concretar sus proyectos.',
    'Desde la fundación del Espacio de Geometría Sagrada, aporta su visión y conocimiento para que esta maravillosa herramienta llegue a todo el mundo. Hoy, dirige un equipo de personas increíbles que tienen como fin lograr cada uno de los objetivos propuestos.',
  ] },
];

// Fotos de Monique y Pablo; "Ver más" despliega el texto ahí abajo.
function Fundadores() {
  const [abierto, setAbierto] = useState<number | null>(null);
  const [visto, setVisto] = useState(0); // el texto queda puesto mientras se cierra
  const p = personas[visto];
  return (
    <div>
      <div className="grid grid-cols-2 gap-4">
        {personas.map((x, i) => (
          <button key={x.nombre} type="button" onClick={() => { setVisto(i); setAbierto(abierto === i ? null : i); }} aria-expanded={abierto === i} aria-controls="fundadores-bio" className="group flex flex-col items-start text-left">
            <span className={`block aspect-[4/5] w-full overflow-hidden rounded-[20px] ${abierto === i ? 'ring-4 ring-[var(--accent)]' : ''}`}>
              <Img name={x.img} alt={x.nombre} eager sizes="(min-width:1024px) 25vw, 50vw"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
            </span>
            <span className="mono mt-4 block text-[13px] text-ink-3">{x.rol}</span>
            <span className="mt-1 block font-display text-[clamp(22px,2.2vw,32px)] font-semibold leading-none tracking-[-0.03em]">{x.nombre}</span>
            <span className="link-arrow mt-3 text-[16px]">{abierto === i ? 'Cerrar' : 'Ver más'} <ChevronDown size={18} className={`transition-transform duration-300 ${abierto === i ? 'rotate-180' : ''}`} aria-hidden /></span>
          </button>
        ))}
      </div>
      <div id="fundadores-bio" className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: abierto === null ? '0fr' : '1fr' }} inert={abierto === null}>
        <div className="overflow-hidden">
          <div className="mt-6 rounded-[20px] p-6 shadow-[inset_0_0_0_1px_var(--line-2)] sm:p-8">
            <p className="font-display text-[24px] font-semibold leading-tight">{p.nombre}</p>
            {p.bio.map((t) => <p key={t} className="mt-4 text-[17px] leading-relaxed text-ink-2">{t}</p>)}
          </div>
        </div>
      </div>
    </div>
  );
}

// Buscador por país. Se usa para formadores, terapeutas y especialistas en armonización.
// Las tres listas arrancan cerradas: se ven al tocar un país (Pablo, 24/12/2026). 'Exterior' = sin país cargado: no lleva bandera.
function Bandera({ pais }: { pais: string }) {
  return flag(pais) ? <img src={flag(pais)} alt="" width={20} height={14} className="h-[14px] w-[20px] flex-none rounded-[2px] object-cover" loading="lazy" /> : null;
}

// "13 terapeutas en 3 países". Se calcula solo; 'Exterior' no cuenta como país.
function enPaises(gente: Formador[], uno: string, varios: string) {
  const n = new Set(gente.map((x) => x.pais).filter((p) => codigosPais[p])).size;
  return `${gente.length} ${gente.length === 1 ? uno : varios} en ${n} ${n === 1 ? 'país' : 'países'}`;
}

function Certificados({ id, ancla, titulo, texto, gente }: { id: string; ancla: string; titulo: string; texto: string; gente: Formador[] }) {
  const paises = [...Object.keys(codigosPais), 'Exterior'].filter((p) => gente.some((x) => x.pais === p));
  const corta = gente.length <= 20;
  const [pais, setPais] = useState<string | null>(null);
  const lista = useMemo(
    () => gente.filter((f) => f.pais === pais).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es')),
    [pais, gente],
  );
  return (
    <section id={ancla} aria-labelledby={id} className={`wrap border-t hairline ${corta ? 'py-[9svh]' : 'py-[14svh]'}`}>
      <div className="grid grid-cols-1 gap-x-4 gap-y-8 lg:grid-cols-[2fr_3fr]">
        <div className="min-w-0">
          <h2 id={id} className="h-section" style={{ fontSize: corta ? 'clamp(27px, 3.6vw, 56px)' : 'clamp(27px, 4.6vw, 72px)' }}>{titulo}</h2>
          <p className="mt-5 max-w-[34ch] text-[18px] leading-relaxed text-ink-2">{texto}</p>
        </div>
        <div className="min-w-0">
          {(
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por país">
              {paises.map((p) => (
                <button key={p} type="button" onClick={() => setPais(pais === p ? null : p)} aria-pressed={pais === p} title={p}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-full px-3 text-[14px] transition ${pais === p ? 'bg-ink text-paper' : 'shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-[rgb(var(--c-ink)/0.06)]'}`}>
                  <Bandera pais={p} />
                  {p}
                </button>
              ))}
            </div>
          )}
          {lista.length > 0 && <ul key={pais ?? 'todos'} className="fc-abre mt-8">
            {lista.map((f) => (
              <li key={f.nombre} className="grid grid-cols-[2fr_1.5fr_1fr] gap-4 border-b hairline py-3 text-[16px] last:border-b-0">
                <span className="text-ink">{f.nombre}</span>
                <span className="text-ink-2">{f.ciudad || '—'}</span>
                <span className="flex items-center gap-2 text-ink-3"><Bandera pais={f.pais} />{f.pais}</span>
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

function TarjetaAzul({ Ic, titulo, texto, children }: { Ic: typeof Users; titulo: string; texto: string; children: React.ReactNode }) {
  return (
    <article className="flex flex-col items-start rounded-[24px] bg-white/[0.07] p-7 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18)] lg:p-9">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-[var(--accent)] text-[#094372]"><Ic size={26} strokeWidth={1.8} aria-hidden /></span>
      <h3 className="mt-6 font-display text-[clamp(24px,2vw,32px)] font-semibold leading-tight tracking-[-0.02em] text-white">{titulo}</h3>
      <p className="mb-7 mt-3 text-[18px] leading-relaxed" style={{ color: 'rgb(214 228 240)' }}>{texto}</p>
      <div className="mt-auto">{children}</div>
    </article>
  );
}

export default function QuienesSomos(_props: { page?: PageData }) {
  // Links del menú a cada grupo de certificados (/quienes-somos/#terapeutas-certificados)
  useEffect(() => {
    const ir = () => { const id = window.location.hash.slice(1); if (id.endsWith('-certificados') || id === 'formadores-del-equipo') scrollToId(id, 60); };
    const t = window.setTimeout(ir, 400);
    window.addEventListener('hashchange', ir);
    return () => { window.clearTimeout(t); window.removeEventListener('hashchange', ir); };
  }, []);
  return (
    <div className="home-white">

      {/* 1 · Monique y Pablo a la izquierda (juntos, sin espacio a la izquierda) y el texto de la fundación a la derecha */}
      <section className="wrap tope pb-[8svh]" aria-label="Monique Dumoulin y Pablo Pettinaroli">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <Fundadores />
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

      {/* 3 · Sobre azul: arriba "Juntos…" con una estrella de cada lado; abajo, tres tarjetas: clases, comunidad y redes */}
      <section className="sec-azul relative overflow-hidden">
        <div className="wrap py-[12svh]">
          <div className="flex items-center justify-center gap-5 sm:gap-10">
            <SolidoGira idx={0} forma={ESTRELLA} className="h-16 w-16 flex-none sm:h-24 sm:w-24" />
            <p className="max-w-[34ch] text-center font-display text-[clamp(21px,2.4vw,36px)] leading-snug text-white">Juntos, encabezan un equipo de profesionales interdisciplinario, con pasión por lo que hacen.</p>
            <SolidoGira idx={0} forma={ESTRELLA} className="h-16 w-16 flex-none sm:h-24 sm:w-24" />
          </div>
          <div className="mt-[8svh] grid gap-6 lg:grid-cols-3">
            <TarjetaAzul Ic={MonitorPlay} titulo="Clases online y gratuitas" texto="Cada mes brindamos clases que son emitidas desde nuestra web para todo el mundo, con el fin de democratizar el conocimiento.">
              <a href={links.claseGratuita} className="btn btn-primary">Anotarme a la clase <ArrowRight size={18} aria-hidden /></a>
            </TarjetaAzul>
            <TarjetaAzul Ic={Users} titulo="Más de 10.000 personas" texto="De todas partes del mundo son parte de nuestra comunidad de estudiantes, para aprender cómo aplicar esta maravillosa filosofía en sus vidas.">
              <a href={GRUPO_WHATSAPP} target="_blank" rel="noopener" className="btn btn-primary"><MessageCircle size={18} aria-hidden /> Sumarme al grupo</a>
            </TarjetaAzul>
            <TarjetaAzul Ic={Share2} titulo="Nuestras redes" texto="Más de 125.000 seguidores en Facebook, más de 75.000 en Instagram y decenas de miles de vistas en nuestro canal de YouTube.">
              <ul className="flex flex-wrap gap-3">
                {redes.map((r) => <li key={r.label}><a href={r.href} target="_blank" rel="noopener" aria-label={r.label} title={r.label} className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#094372] transition-colors hover:bg-[var(--accent)]"><IconoRed red={r.label as Red} size={22} /></a></li>)}
              </ul>
            </TarjetaAzul>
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
      <section id="formadores-del-equipo" aria-labelledby="formadores-equipo-title" className="wrap border-t hairline py-[14svh]">
        <h2 id="formadores-equipo-title" className="h-section" style={{ fontSize: 'clamp(31px, calc(6.4vw - 9px), 95px)' }}>Formadoras y Formadores del equipo</h2>
        <FormadoresEquipo />
      </section>

      {/* 5 · Formadores certificados */}
      <Certificados id="formadores-title" ancla="formadores-certificados" titulo="Formadores certificados" gente={formadores}
        texto={`${enPaises(formadores, 'Formador Geómetra', 'Formadores Geómetras')}. Elegí un país para ver quiénes están cerca tuyo.`} />
      <Certificados id="terapeutas-title" ancla="terapeutas-certificados" titulo="Terapeutas certificados" gente={terapeutas}
        texto={`${enPaises(terapeutas, 'terapeuta', 'terapeutas')}, con la Especialización en Terapias con Geometría Sagrada aprobada. Elegí un país para ver quiénes están cerca tuyo.`} />
      {/* Con menos de 5 personas no se dice cuántas son (Pablo, 24/12/2026) */}
      <Certificados id="armonizadores-title" ancla="especialistas-certificados" titulo="Especialistas en Armonización de Espacios" gente={armonizadores}
        texto={`${armonizadores.length < 5 ? 'Con' : `${enPaises(armonizadores, 'especialista', 'especialistas')}, con`} la Especialización en Armonización de Espacios aprobada. Elegí un país para ver quiénes están cerca tuyo.`} />

      {/* 6 · Propuestas, igual a la home */}
      <Propuestas />

      {/* 7 · YouTube, igual al cierre de la home */}
      <Cierre />
    </div>
  );
}
