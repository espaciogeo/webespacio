// /ebooks/ (listado de eBooks): página propia con el texto de la venta de "7 Trazos de Geometría Sagrada".
// Precio: USD 27 (en Argentina, $27.000). Botón de compra único en el hero.
import { ArrowRight, Check } from 'lucide-react';
import { MaskTitle, Accordion } from '../components/site/Bits';
import { Img } from '../lib/Img';
import { TestimoniosFijos } from './FormacionProfesional';
import type { ReactNode } from 'react';

// Compra: checkout propio (12/12/2026). Precios y formas de pago en src/content/productos.ts.
const CHECKOUT = '/checkout/?p=ebook-7-trazos';
const COMPRAR = '#comprar';
// Tapa del ebook (sacada del PDF original de Drive, 11/12/2026).
const FOTO_LIBRO = '/img/ebook-7-trazos-tapa.webp';

// Tarjetas con foto y dibujito, como los pilares de Qué hacemos (Pablo, 22/12/2026).
const PARA_VOS = [
  { img: 'prog-aureo', x: <><b>Te atrae la Geometría Sagrada</b>, pero no sabés por dónde empezar.</> },
  { img: 'taller-pintura', x: <>Pintaste mandalas impresos y sentís que <b>te falta algo más tuyo</b>.</> },
  { img: 'trazo-compas', x: <>Buscás <b>una práctica que calme la mente</b> y te deje algo concreto en las manos.</> },
  { img: 'fp-terapista', x: <><b>Sos terapeuta o docente</b> y querés probar una herramienta antes de formarte.</> },
];
function DibujoVos({ n }: { n: number }) {
  const t = { fill: 'none', stroke: '#094372', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }, v = { ...t, stroke: '#66CC99' };
  const h = [0, 1, 2, 3, 4, 5].map((k) => [32 + 11 * Math.cos((k * Math.PI) / 3 - Math.PI / 2), 32 + 11 * Math.sin((k * Math.PI) / 3 - Math.PI / 2)]);
  return (
    <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
      {n === 0 && <><circle {...t} cx={32} cy={32} r={22} /><path {...v} d="M32 4v12M32 48v12M4 32h12M48 32h12" /><circle cx={32} cy={32} r={3.5} fill="#66CC99" /></>}
      {n === 1 && <>{h.map(([x, y], k) => <circle key={k} {...t} cx={x} cy={y} r={11} />)}<circle {...v} cx={32} cy={32} r={11} /></>}
      {n === 2 && <><path {...t} d="M32 6v6M29.5 19 18 56M34.5 19 46 56M23 40h18" /><circle {...t} cx={32} cy={15.5} r={3.8} /><path {...v} d="M12 54a24 24 0 0 1 40 0" strokeDasharray="3 4" /></>}
      {n === 3 && <><path {...t} d="M32 8 53 44H11Z" /><path {...v} d="M32 56 11 20h42Z" /><circle cx={32} cy={32} r={3} fill="#094372" /></>}
    </svg>
  );
}

// Íconos pedidos por Pablo (11/12/2026, 23:14). El laberinto cretense coloreado sale del ebook (p. 39).
const AZUL = '#094372', VERDE = '#66CC99';
const ln = { fill: 'none', stroke: AZUL, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const ICONOS: Record<string, ReactNode> = {
  yinyang: (
    <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#fff" stroke="#111827" strokeWidth="3" /><path d="M50 10 A40 40 0 0 1 50 90 A20 20 0 0 1 50 50 A20 20 0 0 0 50 10 Z" fill="#111827" /><circle cx="50" cy="30" r="6" fill="#111827" /><circle cx="50" cy="70" r="6" fill="#fff" /></svg>
  ),
  // Grilla de lectura del trazo: 9 sectores, como en el cuadernillo (abajo el pasado 1-4-7, en el medio el presente 2-5-8, arriba el futuro 3-6-9)
  sectores: (
    <svg viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="44" fill="#eff5f9" stroke={AZUL} strokeWidth="2.4" />
      <path d="M35 4 V96 M65 4 V96 M4 35 H96 M4 65 H96" fill="none" stroke={VERDE} strokeWidth="2.6" strokeLinecap="round" />
      {[[3, 6, 9], [2, 5, 8], [1, 4, 7]].map((f, y) => f.map((n, x) => <text key={n} x={[22, 50, 78][x]} y={[27, 56, 85][y]} textAnchor="middle" fontSize="17" fontWeight="700" fontFamily="Montserrat, sans-serif" fill={AZUL}>{n}</text>))}
    </svg>
  ),
  pineal: (
    <svg viewBox="0 0 100 100"><path d="M40 90 V76 C27 72 21 60 23 46 C25 28 40 15 57 15 C73 15 84 28 82 43 L88 56 L82 58 V66 C82 72 76 74 70 73 L68 90" {...ln} /><ellipse cx="53" cy="47" rx="7" ry="9.5" fill={VERDE} /><path d="M47 43 L59 51 M47 51 L59 43 M48 47 H58" stroke="#fff" strokeWidth="1.4" /><path d="M53 33 V28 M64 38 L68 34 M42 38 L38 34" {...ln} strokeWidth="2.2" stroke={VERDE} /></svg>
  ),
  semilla: (
    <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" {...ln} strokeWidth="2.4" />{[[50, 50], ...[0, 60, 120, 180, 240, 300].map((a) => [50 + 19 * Math.cos((a * Math.PI) / 180), 50 + 19 * Math.sin((a * Math.PI) / 180)])].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="19" {...ln} strokeWidth="2.4" stroke={i ? AZUL : VERDE} />)}</svg>
  ),
};
const LOGROS: { x: ReactNode; icono: string }[] = [
  { x: <><b>Trazar 7 símbolos sagrados</b> con compás y regla, desde el primer punto hasta el último giro.</>, icono: 'yinyang' },
  { x: <><b>Leer tu trazo en 9 sectores</b> (pasado, presente y futuro) para ver qué área de tu vida pide atención.</>, icono: 'sectores' },
  { x: <><b>Estereografiar tu dibujo</b>, una técnica simple para mirarlo en tres dimensiones.</>, icono: 'pineal' },
  { x: <>Entender <b>qué dicen los números y los colores</b> que usaste.</>, icono: '/img/icono-laberinto.webp' },
  { x: <><b>Reconocer el campo de energía</b> que rodea tu cuerpo con un ejercicio guiado.</>, icono: '/img/dibujo-energia-800.webp' },
  // Sumado del ebook ("Un viaje de re-descubrimiento", p. 44), 11/12/2026
  { x: <><b>Meditar con tu mandala terminado</b> y usarlo como mensajero de lo que a veces queda oculto a simple vista.</>, icono: 'semilla' },
];
function IconoLogro({ icono }: { icono: string }) {
  return (
    <span className="grid h-24 w-24 place-items-center" aria-hidden="true">
      {icono.startsWith('/') ? <img src={icono} alt="" loading="lazy" className="max-h-full max-w-full object-contain" /> : <span className="block h-[84px] w-[84px]">{ICONOS[icono]}</span>}
    </span>
  );
}

// Mockups hechos en CSS (11/12/2026): libro tipo cuadernito (lomo, hojas y sombra) y tablet.
function Libro({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative pb-[3%] pr-[5%] ${className}`}>
      {/* hojas que asoman a la derecha y abajo */}
      <div aria-hidden="true" className="absolute bottom-[1%] right-[2.5%] top-[2%] w-[6%] rounded-r-[5px] bg-[repeating-linear-gradient(90deg,#ffffff_0,#ffffff_2px,#d6dce5_2px,#d6dce5_3px)] shadow-[2px_4px_10px_-4px_rgb(0_0_0/0.35)]" />
      <div aria-hidden="true" className="absolute bottom-0 left-[3%] right-[4%] h-[4%] rounded-b-[5px] bg-[repeating-linear-gradient(180deg,#ffffff_0,#ffffff_2px,#d6dce5_2px,#d6dce5_3px)]" />
      <div className="relative overflow-hidden rounded-[3px_8px_8px_3px] shadow-[0_40px_60px_-28px_rgb(9_67_114/0.6),0_14px_24px_-14px_rgb(0_0_0/0.4)]">
        <img src={src} alt={alt} loading="lazy" className="block w-full" />
        {/* lomo con costura y brillo */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-[8%] bg-[linear-gradient(90deg,rgb(0_0_0/0.38),rgb(255_255_255/0.28)_30%,rgb(0_0_0/0.22)_55%,transparent)]" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgb(255_255_255/0.22),transparent_38%)]" />
      </div>
    </div>
  );
}

function Tablet({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="mx-auto w-[78%] rounded-[18px] bg-[#1c1f24] p-[6%] shadow-[0_34px_50px_-26px_rgb(9_67_114/0.6),inset_0_0_0_2px_#3a3f47]">
      <img src={src} alt={alt} loading="lazy" className="block w-full rounded-[4px]" />
      <span aria-hidden="true" className="mx-auto mt-[5%] block h-3 w-3 rounded-full border border-[#4a505a]" />
    </div>
  );
}

const TEMARIO_ANTES = ['Los materiales que necesitás', 'Qué es estereografiar y cómo hacerlo', 'Cómo leer un trazo', 'Ejercicio de reconocimiento', 'El origen, el vacío y el regreso a la esencia', 'Los números y los trazos'];
const TEMARIO_TRAZOS: [string, string][] = [['El tubo toroide', 'toroide'], ['El triángulo', 'triangulo'], ['El pentágono', 'pentagono'], ['El hexágono', 'hexagono'], ['El octógono', 'octogono'], ['El yin-yang', 'yinyang'], ['El laberinto cretense', 'laberinto']];

// Pinceladas de acuarela y postal, para el cierre del temario (Pablo, 22/12/2026)
function Acuarela() {
  return (
    <svg viewBox="0 0 120 90" className="h-[84px] w-[112px] flex-none" aria-hidden="true">
      <defs><filter id="acuarela" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves={3} seed={4} result="r" /><feDisplacementMap in="SourceGraphic" in2="r" scale={16} /><feGaussianBlur stdDeviation={0.7} /></filter></defs>
      <g filter="url(#acuarela)" style={{ mixBlendMode: 'multiply' }}>
        {[[30, 32, '#e4572e'], [55, 24, '#f5a623'], [82, 32, '#f7d64a'], [92, 56, '#66cc99'], [66, 66, '#3aa6d8'], [38, 60, '#7b4fb0'], [60, 45, '#e86aa6']].map(([x, y, c]) => <circle key={c as string} cx={x as number} cy={y as number} r={19} fill={c as string} opacity={0.62} />)}
      </g>
    </svg>
  );
}
function Postal() {
  return (
    <span className="relative block h-[84px] w-[112px] flex-none -rotate-3 bg-white p-1.5 shadow-[0_10px_22px_-10px_rgb(0_0_0/0.45)]" aria-hidden="true">
      <Img name="prog-laberinto" alt="" sizes="112px" className="h-full w-full object-cover object-[50%_20%]" />
      <span className="absolute right-2.5 top-2.5 grid h-7 w-6 place-items-center border border-dashed border-[#094372]/50 bg-white"><img src="/img/trazo-toroide-mini.webp" alt="" className="w-5" /></span>
    </span>
  );
}

// Imágenes (11/12/2026): tapas de los PDF de Drive en mockup de libro, pantalla del set de audios (de
// "ebooks+audio.png") en mockup de tablet y banner vertical del Club sin texto.
const REGALOS = [
  { t: 'Ebook "Los secretos de los Sólidos Platónicos"', v: 'USD 47', img: '/img/ebook-solidos-tapa.webp', tipo: 'libro', x: <><b>Más de 70 páginas a color:</b> cómo trazarlos desde la Flor de la Vida, su relación con los chakras y los elementos, y cómo meditar con ellos.</> },
  { t: 'Ebook "Trazos de Círculos de Cosecha"', v: 'USD 47', img: '/img/ebook-cosecha-tapa.webp', tipo: 'libro', x: <>Cómo observar los círculos de cosecha y <b>convertirlos en tus propios mandalas</b>.</> },
  { t: '6 audios "Meditando con los Sólidos Platónicos"', v: 'USD 27', img: '/img/audios-pantalla.webp', tipo: 'tablet', x: <>Para escuchar <b>en la computadora, el celular o la tablet</b>.</> },
  { t: 'Pase gratuito al Club de Geómetras', v: 'USD 67', img: '/img/regalo-club.webp', tipo: 'foto', x: <>Tu invitación a <b>una clase en vivo</b> del Club de Geómetras, junto a Monique y la comunidad.</> },
];

// En el mismo orden que la imagen del paquete (public/img/ebook-pack).
const PRECIOS = [
  ['Ebook "Los secretos de los Sólidos Platónicos"', 'USD 47'],
  ['Ebook "7 Trazos de Geometría Sagrada"', 'USD 67'],
  ['Ebook "Trazos de Círculos de Cosecha"', 'USD 47'],
  ['6 audios de meditación', 'USD 27'],
  ['Pase a una clase en vivo del Club', 'USD 67'],
];
const FICHA: ReactNode[] = [<><b>PDF</b> descargable e imprimible</>, <><b>45 páginas</b></>, <><b>Autora:</b> Monique Dumoulin</>, <><b>Edición:</b> Pablo Pettinaroli</>, <><b>Diseño:</b> Nadia Presberg</>, <><b>©</b> Espacio de Geometría Sagrada</>];

const FAQ = [
  { title: '¿Cuándo recibo el ebook?', text: 'Apenas confirmás el pago, te llega un correo con el enlace de descarga.' },
  { title: '¿Dónde lo puedo ver?', text: 'Es un PDF: lo abrís en la computadora, la tablet o el celular, y lo podés imprimir.' },
  { title: '¿Cómo accedo a los regalos?', text: 'En el mismo correo de la compra te llegan los enlaces.' },
  { title: '¿Necesito saber dibujar o tener experiencia?', text: 'No. Cada trazo está explicado paso a paso desde el primer punto.' },
  { title: '¿Qué materiales necesito?', text: 'Un compás, una regla o escuadra, lápiz negro, lápices de colores y hojas blancas. En el ebook te contamos qué compás conviene.' },
  { title: '¿Cuándo es la clase en vivo?', text: 'Te avisamos la fecha por correo unos días después de la compra. Mientras tanto, podés ver la grabación.' },
  { title: '¿Y si no me gusta?', text: 'Tenés 15 días para pedir la devolución.' },
];

const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.02 } as const;

export default function Ebooks() {
  return (
    <>
      {/* 1 · Hero: título en 3 renglones del mismo tamaño; el ancho del bloque lo marca el renglón más largo */}
      <section className="overflow-hidden"><div className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-10 pb-[8svh] tope">
        <div className="col-span-12 min-w-0 lg:col-span-7">
          <div className="w-fit max-w-full">
            <p className="kicker">EBOOK · PARA EMPEZAR DESDE CERO</p>
            <MaskTitle text="Tu primer mandala, trazado por vos. Paso a paso, sin saber dibujar." lineas={['Tu primer mandala,', 'trazado por vos.', 'Paso a paso, sin saber dibujar.']} className="display mt-5 [&_.u237-in]:whitespace-nowrap" style={{ fontSize: 'clamp(min(5.9vw, 26px), 3.55vw, 58px)', lineHeight: 1.04 }} />
            <p className="mt-7 w-0 min-w-full text-reading leading-relaxed text-ink-2">Con un compás, un lápiz y 45 páginas que te guían trazo a trazo. En una tarde hacés tu primer mandala y símbolo sagrado, y además aprendés a leer lo que tu trazo dice de ti misma.</p>
            <a href={COMPRAR} className="btn btn-primary mt-8 inline-flex">Adquirí ahora desde solo USD 27 <ArrowRight size={18} aria-hidden /></a>
            {/* Línea de datos con el mismo estilo que el retiro de Maldonado */}
            <dl className="mt-8 grid w-0 min-w-full grid-cols-2 gap-x-6 gap-y-4 border-t hairline pt-5 sm:grid-cols-4">
              {[['Descarga', 'Inmediata en PDF'], ['Regalos', '4 incluidos'], ['Invitación', 'A una clase en vivo'], ['Garantía', '15 días']].map(([l, v]) => (
                <div key={l} className="min-w-0">
                  <dt className="kicker">{l}</dt>
                  <dd className="mt-1.5 font-display text-reading font-bold leading-snug text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-8">
          <div className="relative">
            <Libro src={FOTO_LIBRO} alt="Tapa del ebook 7 Trazos de Geometría Sagrada" className="mx-auto w-full max-w-[360px]" />
          </div>
        </div>
      </div></section>

      {/* 2 · Para vos: tarjetas con foto, y la frase en una franja azul (mismo lenguaje que Qué hacemos) */}
      <section className="sec-azul py-[var(--section-y)]"><div className="wrap">
        <p className="kicker">Para quién es</p>
        <h2 className="mt-3 font-display font-bold tracking-[-0.03em]" style={h2}>Este ebook es para vos si…</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PARA_VOS.map((p, i) => (
            <li key={p.img} className="club-claro egs-neg flex flex-col overflow-hidden rounded-[22px] bg-white">
              <div className="relative aspect-[4/3]">
                <Img name={p.img} alt="" sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className={`absolute inset-0 h-full w-full object-cover ${p.img === 'prog-aureo' ? 'object-bottom' : ''}`} />
                <span className="absolute -bottom-10 left-6 grid h-20 w-20 place-items-center rounded-full bg-white shadow-[0_6px_20px_rgb(9_67_114/0.18)]"><DibujoVos n={i} /></span>
              </div>
              <p className="p-6 pt-14 font-display text-[clamp(18px,1.4vw,22px)] font-medium leading-snug text-ink">{p.x}</p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-14 max-w-[30ch] text-center font-display font-light leading-[1.2] tracking-[-0.02em]" style={{ fontSize: 'clamp(26px, 3.1vw, 50px)' }}>No necesitás <b className="font-semibold text-[var(--ochre)]">experiencia</b>, ni <b className="font-semibold">saber dibujar</b>, ni haber leído nada del tema.</p>
      </div></section>

      {/* 3 · Un mandala impreso: texto más grande, con negritas y cursivas pedidas por Pablo */}
      <section className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-6">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={{ fontSize: 'clamp(36px, 4.6vw, 76px)', lineHeight: 1.02 }}>Un mandala impreso no sabe nada de vos.</h2>
          <p className="mt-8 text-[clamp(19px,1.5vw,23px)] leading-relaxed text-ink-2"><b className="italic text-ink">Pintar un mandala descargado relaja, y está muy bien.</b><br />Pero las formas las eligió otra persona.</p>
          <p className="mt-5 text-[clamp(19px,1.5vw,23px)] leading-relaxed text-ink-2"><b className="italic text-ink">Cuando trazás uno con tu propio compás pasa otra cosa.</b> <i className="italic">Donde se te patina la mano, donde dudás, el color que elegís:</i> <b className="italic text-ink">todo eso es información tuya.</b></p>
          <p className="mt-8 font-display font-bold tracking-[-0.03em] text-ink" style={h2}>Este ebook te enseña a hacerlo y a hacer <i className="italic">consciente tu inconsciente</i>.</p>
        </div>
        {/* La foto es vertical: más grande y corrida al centro, sin pegarse al texto ni al borde derecho */}
        <div className="col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-4 lg:col-start-8">
          <Img name="trazo-toro" alt="Trazo de Geometría Sagrada hecho a mano" sizes="(min-width:1024px) 34vw, 70vw" className="w-full rounded-[22px] object-cover" />
        </div>
      </section>

      {/* 4 · Qué vas a lograr: 6 cajitas, 3 y 3 (Pablo, 22/12/2026) */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <p className="kicker">Lo que te llevás aprendido</p>
        <h2 className="mt-3 font-display font-bold tracking-[-0.03em]" style={h2}>Al terminar el ebook vas a poder:</h2>
        <ol className="egs-neg mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {LOGROS.map((l, i) => (
            <li key={i} data-rv className="rv fp-card flex items-center gap-5 rounded-[22px] bg-paper p-6 shadow-[inset_0_0_0_1px_var(--line-2)]" style={{ ['--d' as string]: `${(i % 3) * 100}ms` }}>
              <span className="flex-none"><IconoLogro icono={l.icono} /></span>
              <span className="text-[17px] leading-snug text-ink-2">{l.x}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* 5 · Mensaje de la autora (fondo azul) */}
      <section className="sec-azul py-[var(--section-y)]">
      <div className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-8">
        <div className="egs-neg col-span-12 lg:col-span-7">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>"Lo escribí para quienes me mandan sus trazos"</h2>
          <p className="mt-6 text-reading leading-relaxed text-ink-2">Cada semana me llegan mandalas y trazos de personas de muchos países. Algunas son docentes que los comparten con sus alumnos.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Por eso escribí este ebook, el primero que hice. <b>Un trazo hecho por vos guarda información que un mandala impreso no tiene.</b> Aprender a leerlo te ayuda a ver más claro lo que pasa en tu trabajo, tu pareja, tu familia y tus amistades.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2"><b>No hay errores.</b> Si se te patina el compás, no borres: eso también es información.</p>
          <p className="mt-6 font-display text-reading font-bold text-ink">— Monique Dumoulin</p>
        </div>
        <div className="col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-4 lg:col-start-9">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-[18px]"><Img name="equipo-monique" alt="Monique Dumoulin, autora del ebook" sizes="(min-width:1024px) 26vw, 100vw" className="h-full w-full object-cover" /></div>
        </div>
      </div>
      </section>

      {/* 6 · Qué incluye: ficha arriba y el temario en 3 cajas de color, con los 7 trazos en el medio (Pablo, 22/12/2026) */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <div className="grid grid-cols-12 items-end gap-x-6 gap-y-6">
          <h2 className="col-span-12 font-display font-bold tracking-[-0.03em] lg:col-span-6" style={h2}>45 páginas a todo color, paso a paso</h2>
          <ul className="egs-neg col-span-12 grid gap-x-6 gap-y-2 text-[17px] text-ink-2 sm:grid-cols-2 lg:col-span-6">
            {FICHA.map((x, i) => <li key={i} className="flex items-baseline gap-3"><span aria-hidden="true" className="h-2 w-2 flex-none -translate-y-px rounded-full bg-[#66CC99]" /><span>{x}</span></li>)}
          </ul>
        </div>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1.55fr_1fr]">
          <div className="rounded-[24px] bg-[#eff5f9] p-6 sm:p-7">
            <p className="font-display text-[22px] font-bold text-ink">Antes de trazar</p>
            <ul className="mt-5 grid gap-3.5 text-[17px] leading-snug text-ink-2">{TEMARIO_ANTES.map((x) => <li key={x} className="flex gap-3"><Check size={19} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" /><span>{x}</span></li>)}</ul>
          </div>
          <div className="rounded-[24px] bg-[#094372] p-6 text-white sm:p-7">
            <p className="font-display text-[22px] font-bold">Los 7 trazos</p>
            <ol className="mt-5 grid gap-x-5 gap-y-3 sm:grid-cols-2">
              {TEMARIO_TRAZOS.map(([x, ic], i) => (
                <li key={x} className="flex items-center gap-4">
                  <img src={`/img/trazo-${ic}-mini.webp`} alt="" width={240} height={240} loading="lazy" className="h-[68px] w-[68px] flex-none rounded-full bg-white object-cover ring-2 ring-white" />
                  <span className="leading-snug"><span className="block text-[13px] text-[#66cc99]">Trazo {i + 1}</span><b className="font-display text-[17px] font-semibold">{x}</b></span>
                </li>
              ))}
            </ol>
          </div>
          <div className="rounded-[24px] bg-[#e6f6ee] p-6 sm:p-7">
            <p className="font-display text-[22px] font-bold text-ink">Para cerrar</p>
            <ul className="mt-5 grid gap-6 text-[17px] leading-snug text-ink-2 sm:grid-cols-2 lg:grid-cols-1">
              <li className="grid gap-3"><Acuarela /><span><b className="font-semibold text-ink">Los colores:</b> qué dicen los de tu trazo</span></li>
              <li className="grid gap-3"><Postal /><span><b className="font-semibold text-ink">Un viaje de redescubrimiento</b></span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7 · Regalos (fondo azul, tarjetas blancas; mockups sobre blanco) */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <h2 id="regalos" className="scroll-mt-28 font-display font-bold tracking-[-0.03em]" style={h2}>Con tu ebook te llevás 4 regalos</h2>
          <p className="mt-5 max-w-[60ch] text-reading leading-relaxed text-ink-2">Te llegan por correo junto con el ebook.</p>
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {REGALOS.map((g, i) => (
              <article key={g.t} className="club-claro egs-neg grid items-center gap-x-6 gap-y-5 rounded-[22px] bg-white p-6 sm:grid-cols-[170px_1fr]">
                <div className="mx-auto grid w-[170px] place-items-center">
                  {g.tipo === 'libro' && <Libro src={g.img} alt="" className="w-full" />}
                  {g.tipo === 'tablet' && <Tablet src={g.img} alt="" />}
                  {g.tipo === 'foto' && <img src={g.img} alt="" loading="lazy" className="aspect-[3/4] w-full rounded-[16px] object-cover object-[50%_35%]" />}
                </div>
                <div>
                  <p className="w-fit rounded-full bg-[#66cc99] px-3 py-1 text-[13px] font-semibold text-[#094372]">Regalo {i + 1}</p>
                  <h3 className="mt-3 font-display text-[21px] font-bold leading-tight text-ink">{g.t}</h3>
                  <p className="mt-2 text-[17px] text-ink-2">Valor <s className="font-bold text-ink decoration-[#e4572e] decoration-2">{g.v}</s></p>
                  <p className="mt-2 text-[16px] leading-relaxed text-ink-2">{g.x}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8 · Testimonios: 4 a la vista, sin carrusel, y el cierre centrado con el botón (Pablo, 22/12/2026) */}
      <TestimoniosFijos href={CHECKOUT} cta="Quiero mi ebook" />

      {/* 9 · Venta: todo centrado, con la imagen del paquete completo y el precio en tres renglones (Pablo, 22/12/2026) */}
      <section id="comprar" className="wrap scroll-mt-20 pb-[var(--section-y)]">
        <div className="sec-azul rounded-[28px] px-5 py-12 text-center sm:px-10 lg:px-14 lg:py-16">
          <p className="kicker">Tu ebook y los 4 regalos</p>
          <h2 className="mt-3 font-display font-bold tracking-[-0.03em]" style={h2}>Todo lo que te llevás</h2>
          <div className="mx-auto mt-8 max-w-[1080px]">
            <img src="/img/ebook-pack-1600.webp" srcSet="/img/ebook-pack-800.webp 800w, /img/ebook-pack-1600.webp 1600w" sizes="(min-width:1200px) 1080px, 92vw" width={1600} height={720} loading="lazy" alt="Los 3 ebooks, los 6 audios y el pase al Club de Geómetras" className="w-full" />
            <ul className="mt-4 grid text-left text-[16px] leading-snug lg:grid-cols-[19fr_28fr_18fr_18fr_17fr] lg:gap-x-4 lg:text-center">
              {PRECIOS.map(([n, p]) => (
                <li key={n} className="flex items-baseline justify-between gap-4 border-b border-white/15 py-3 lg:flex-col lg:items-center lg:justify-start lg:gap-1 lg:border-0 lg:py-0"><span className="text-white">{n}</span><span className="whitespace-nowrap text-white/75">Valor <s className="font-bold text-white decoration-[var(--ochre)] decoration-2">{p}</s></span></li>
              ))}
            </ul>
          </div>
          <div className="mt-10 grid justify-items-center gap-3 border-t border-white/20 pt-10 font-display">
            <span className="text-[clamp(20px,1.9vw,28px)] font-medium text-white/80">Precio real <s className="font-bold text-white decoration-[var(--ochre)] decoration-[3px]">USD 255</s></span>
            <span className="text-[clamp(36px,5vw,76px)] font-bold leading-none tracking-[-0.04em] text-white">Abonás solo USD 27</span>
            <span className="text-[clamp(18px,1.6vw,24px)] font-medium text-white/85">En Argentina, <b className="font-bold">$27.000</b></span>
          </div>
          <a href={CHECKOUT} className="btn btn-primary mt-9 inline-flex w-full max-w-[460px] justify-center !min-h-[76px] !px-10 !text-[clamp(20px,1.7vw,24px)]">Quiero mi ebook <ArrowRight size={26} aria-hidden /></a>
          <p className="mt-5 text-[16px] text-white/75">Te llega todo por correo apenas confirmás el pago. Tenés 15 días de garantía.</p>
        </div>
      </section>

      {/* 10 · Preguntas frecuentes (mismo estilo que la home) */}
      <section aria-labelledby="ebook-faq" className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[14svh]">
        <h2 id="ebook-faq" className="h-section col-span-12 lg:col-span-4" style={{ fontSize: 'clamp(29px, calc(6.4vw - 11px), 93px)' }}>Preguntas frecuentes</h2>
        <div className="col-span-12 lg:col-span-8"><Accordion items={FAQ} pagina="ebooks" /></div>
      </section>
    </>
  );
}
