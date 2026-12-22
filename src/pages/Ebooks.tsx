// /ebooks/ (listado de eBooks): página propia con el texto de la venta de "7 Trazos de Geometría Sagrada".
// Precio: USD 27 (en Argentina, $27.000). Botón de compra único en el hero.
import { ArrowRight, Check, Plus } from 'lucide-react';
import { MaskTitle, Accordion } from '../components/site/Bits';
import { Img } from '../lib/Img';
import { SecTestimonios } from './FormacionProfesional';
import type { ReactNode } from 'react';

// Compra: checkout propio (12/12/2026). Precios y formas de pago en src/content/productos.ts.
const CHECKOUT = '/checkout/?p=ebook-7-trazos';
const COMPRAR = '#comprar';
// Tapa del ebook (sacada del PDF original de Drive, 11/12/2026).
const FOTO_LIBRO = '/img/ebook-7-trazos-tapa.webp';

// 11/12/2026: se sacaron los íconos (Pablo: no van). PENDIENTE: pedirle a Nadia fotos o íconos para
// "Este ebook es para vos si…" y "Al terminar el ebook vas a poder".
const PARA_VOS = [
  'Te atrae la Geometría Sagrada, pero no sabés por dónde empezar.',
  'Pintaste mandalas impresos y sentís que te falta algo más tuyo.',
  'Buscás una práctica que calme la mente y te deje algo concreto en las manos.',
  'Sos terapeuta o docente y querés probar una herramienta antes de formarte.',
];

// Íconos pedidos por Pablo (11/12/2026, 23:14). El laberinto cretense coloreado sale del ebook (p. 39).
const AZUL = '#094372', VERDE = '#66CC99';
const ln = { fill: 'none', stroke: AZUL, strokeWidth: 3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
const ICONOS: Record<string, ReactNode> = {
  yinyang: (
    <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" {...ln} /><path d="M50 10 A40 40 0 0 1 50 90 A20 20 0 0 1 50 50 A20 20 0 0 0 50 10 Z" fill={AZUL} /><circle cx="50" cy="30" r="6" fill={AZUL} /><circle cx="50" cy="70" r="6" fill="#fff" /></svg>
  ),
  tateti: (
    <svg viewBox="0 0 100 100"><path d="M38 14 V86 M62 14 V86 M14 38 H86 M14 62 H86" {...ln} /><path d="M19 19 L32 32 M32 19 L19 32 M68 68 L81 81 M81 68 L68 81" {...ln} stroke={VERDE} /><circle cx="50" cy="50" r="6.5" {...ln} stroke={VERDE} /><circle cx="74" cy="26" r="6.5" {...ln} /></svg>
  ),
  pineal: (
    <svg viewBox="0 0 100 100"><path d="M40 90 V76 C27 72 21 60 23 46 C25 28 40 15 57 15 C73 15 84 28 82 43 L88 56 L82 58 V66 C82 72 76 74 70 73 L68 90" {...ln} /><ellipse cx="53" cy="47" rx="7" ry="9.5" fill={VERDE} /><path d="M47 43 L59 51 M47 51 L59 43 M48 47 H58" stroke="#fff" strokeWidth="1.4" /><path d="M53 33 V28 M64 38 L68 34 M42 38 L38 34" {...ln} strokeWidth="2.2" stroke={VERDE} /></svg>
  ),
  semilla: (
    <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" {...ln} strokeWidth="2.4" />{[[50, 50], ...[0, 60, 120, 180, 240, 300].map((a) => [50 + 19 * Math.cos((a * Math.PI) / 180), 50 + 19 * Math.sin((a * Math.PI) / 180)])].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="19" {...ln} strokeWidth="2.4" stroke={i ? AZUL : VERDE} />)}</svg>
  ),
};
const LOGROS: { x: string; icono: string }[] = [
  { x: 'Trazar 7 símbolos sagrados con compás y regla, desde el primer punto hasta el último giro.', icono: 'yinyang' },
  { x: 'Leer tu trazo en 9 sectores (pasado, presente y futuro) para ver qué área de tu vida pide atención.', icono: 'tateti' },
  { x: 'Estereografiar tu dibujo, una técnica simple para mirarlo en tres dimensiones.', icono: 'pineal' },
  { x: 'Entender qué dicen los números y los colores que usaste.', icono: '/img/icono-laberinto.webp' },
  { x: 'Reconocer el campo de energía que rodea tu cuerpo con un ejercicio guiado.', icono: '/img/dibujo-energia-800.webp' },
  // Sumado del ebook ("Un viaje de re-descubrimiento", p. 44), 11/12/2026
  { x: 'Meditar con tu mandala terminado y usarlo como mensajero de lo que a veces queda oculto a simple vista.', icono: 'semilla' },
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
const TEMARIO_TRAZOS = ['El tubo toroide', 'El triángulo', 'El pentágono', 'El hexágono', 'El octógono', 'El yin-yang', 'El laberinto cretense'];
const TEMARIO_CIERRE = ['Qué dicen los colores de tu trazo', 'Un viaje de redescubrimiento'];

// Imágenes (11/12/2026): tapas de los PDF de Drive en mockup de libro, pantalla del set de audios (de
// "ebooks+audio.png") en mockup de tablet y banner vertical del Club sin texto.
const REGALOS = [
  { t: 'Ebook "Los secretos de los Sólidos Platónicos"', v: 'valor USD 47', img: '/img/ebook-solidos-tapa.webp', tipo: 'libro', x: 'Más de 70 páginas a color: cómo trazarlos desde la Flor de la Vida, su relación con los chakras y los elementos, y cómo meditar con ellos.' },
  { t: 'Ebook "Trazos de Círculos de Cosecha"', v: 'valor USD 47', img: '/img/ebook-cosecha-tapa.webp', tipo: 'libro', x: 'Cómo observar los círculos de cosecha y convertirlos en tus propios mandalas.' },
  { t: '6 audios "Meditando con los Sólidos Platónicos"', v: 'valor USD 27', img: '/img/audios-pantalla.webp', tipo: 'tablet', x: 'Para escuchar en la computadora, el celular o la tablet.' },
  { t: 'Pase gratuito al Club de Geómetras', v: 'valor USD 67', img: '/img/regalo-club.webp', tipo: 'foto', x: 'Tu invitación a una clase en vivo del Club de Geómetras, junto a Monique y la comunidad.' },
];

const PRECIOS = [
  ['Ebook "Tus primeros mandalas con Geometría Sagrada"', 'USD 67'],
  ['Ebook "Los secretos de los Sólidos Platónicos"', 'USD 47'],
  ['Ebook "Trazos de Círculos de Cosecha"', 'USD 47'],
  ['6 audios de meditación', 'USD 27'],
  ['Pase a una clase en vivo del Club de Geómetras', 'USD 67'],
];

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
      <section className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-10 pb-[8svh] pt-32 lg:pt-40">
        <div className="col-span-12 min-w-0 lg:col-span-7">
          <div className="w-fit max-w-full">
            <p className="kicker">EBOOK · PARA EMPEZAR DESDE CERO</p>
            <MaskTitle text="Tu primer mandala, trazado por vos. Paso a paso, sin saber dibujar." lineas={['Tu primer mandala,', 'trazado por vos.', 'Paso a paso, sin saber dibujar.']} className="display mt-5 [&_.u237-in]:whitespace-nowrap" style={{ fontSize: 'clamp(26px, 3.55vw, 58px)', lineHeight: 1.04 }} />
            <p className="mt-7 w-0 min-w-full text-reading leading-relaxed text-ink-2">Con un compás, un lápiz y 45 páginas que te guían trazo a trazo. En una tarde hacés tu primer mandala y símbolo sagrado, y además aprendés a leer lo que tu trazo dice de ti misma.</p>
            <a href={COMPRAR} className="btn btn-primary mt-8 inline-flex">Adquirí ahora desde solo USD 27 <ArrowRight size={18} aria-hidden /></a>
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
          <Libro src={FOTO_LIBRO} alt="Tapa del ebook 7 Trazos de Geometría Sagrada" className="mx-auto w-full max-w-[380px]" />
        </div>
      </section>

      {/* 2 · Para vos (fondo azul): uno al lado del otro. PENDIENTE: fotos o íconos (pedir a Nadia) */}
      <section className="border-t hairline bg-[#094372] py-[var(--section-y)] text-white">
        <div className="wrap">
          <h2 className="text-center font-display font-bold tracking-[-0.03em]" style={h2}>Este ebook es para vos si…</h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PARA_VOS.map((x) => (
              <li key={x} className="flex gap-3 rounded-[20px] border border-white/20 p-6"><Check size={22} aria-hidden className="mt-1 flex-none text-[#66CC99]" /><span className="text-reading leading-relaxed">{x}</span></li>
            ))}
          </ul>
          <p className="mt-12 text-center font-bold italic leading-snug text-white lg:whitespace-nowrap" style={{ fontSize: 'clamp(19px, 1.75vw, 25px)' }}>No necesitás experiencia, ni saber dibujar, ni haber leído nada del tema.</p>
        </div>
      </section>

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

      {/* 4 · Qué vas a lograr: 2 filas de 3, con íconos */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <h2 className="text-center font-display font-bold tracking-[-0.03em]" style={h2}>Al terminar el ebook vas a poder:</h2>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LOGROS.map((l) => (
            <li key={l.x} className="flex flex-col items-center gap-4 rounded-[20px] border hairline p-6 text-center"><IconoLogro icono={l.icono} /><span className="text-reading leading-relaxed text-ink-2">{l.x}</span></li>
          ))}
        </ul>
      </section>

      {/* 5 · Mensaje de la autora (fondo azul) */}
      <section className="sec-azul py-[var(--section-y)]">
      <div className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-8">
        <div className="col-span-12 lg:col-span-7">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>"Lo escribí para quienes me mandan sus trazos"</h2>
          <p className="mt-6 text-reading leading-relaxed text-ink-2">Cada semana me llegan mandalas y trazos de personas de muchos países. Algunas son docentes que los comparten con sus alumnos.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Por eso escribí este ebook, el primero que hice. Un trazo hecho por vos guarda información que un mandala impreso no tiene. Aprender a leerlo te ayuda a ver más claro lo que pasa en tu trabajo, tu pareja, tu familia y tus amistades.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">No hay errores. Si se te patina el compás, no borres: eso también es información.</p>
          <p className="mt-6 font-display text-reading font-bold text-ink">— Monique Dumoulin</p>
        </div>
        <div className="col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-4 lg:col-start-9">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-[18px]"><Img name="equipo-monique" alt="Monique Dumoulin, autora del ebook" sizes="(min-width:1024px) 26vw, 100vw" className="h-full w-full object-cover" /></div>
        </div>
      </div>
      </section>

      {/* 6 · Qué incluye */}
      <section className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-4">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>45 páginas a todo color, paso a paso</h2>
          <p className="mt-4 text-small text-ink-3">PDF descargable e imprimible · 45 páginas · Autora: Monique Dumoulin · Edición: Share &amp; Multiply · Diseño: Nadia Presberg · © Espacio de Geometría Sagrada</p>
        </div>
        <div className="col-span-12 grid gap-x-8 gap-y-8 text-body leading-relaxed text-ink-2 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
          <div>
            <p className="font-display text-reading font-bold text-ink">Antes de trazar</p>
            <ul className="mt-3 grid gap-2">{TEMARIO_ANTES.map((x) => <li key={x} className="flex gap-2"><Check size={18} aria-hidden className="mt-1 flex-none text-[#66CC99]" /><span>{x}</span></li>)}</ul>
          </div>
          <div>
            <p className="font-display text-reading font-bold text-ink">Los 7 trazos</p>
            <ol className="mt-3 grid gap-2">{TEMARIO_TRAZOS.map((x, i) => <li key={x} className="flex gap-2"><span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-[#094372] text-[13px] font-bold text-white">{i + 1}</span><span>{x}</span></li>)}</ol>
          </div>
          <div>
            <p className="font-display text-reading font-bold text-ink">Para cerrar</p>
            <ul className="mt-3 grid gap-2">{TEMARIO_CIERRE.map((x) => <li key={x} className="flex gap-2"><Plus size={18} aria-hidden className="mt-1 flex-none text-[#66CC99]" /><span>{x}</span></li>)}</ul>
          </div>
        </div>
      </section>

      {/* 7 · Regalos (fondo azul, tarjetas blancas; mockups sobre blanco) */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <h2 id="regalos" className="scroll-mt-28 font-display font-bold tracking-[-0.03em]" style={h2}>Con tu ebook te llevás 4 regalos</h2>
          <p className="mt-5 max-w-[60ch] text-reading leading-relaxed text-ink-2">Te llegan por correo junto con el ebook.</p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {REGALOS.map((r) => (
              <article key={r.t} className="flex flex-col rounded-[22px] bg-white p-5 text-[#094372]">
                <div className="grid aspect-[4/5] w-full place-items-center">
                  {r.tipo === 'libro' && <Libro src={r.img} alt="" className="w-[74%]" />}
                  {r.tipo === 'tablet' && <Tablet src={r.img} alt="" />}
                  {r.tipo === 'foto' && <img src={r.img} alt="" loading="lazy" className="aspect-[3/4] w-[78%] rounded-[18px] object-cover object-[50%_35%] shadow-[0_34px_50px_-26px_rgb(9_67_114/0.6)]" />}
                </div>
                <h3 className="mt-5 font-display text-h4 font-bold leading-tight">{r.t}</h3>
                <p className="mt-1 text-small text-[#666]">{r.v}</p>
                <p className="mt-3 text-body leading-relaxed text-[#444]">{r.x}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8 · Testimonios: misma sección que Formación profesional, en blanco y con 4 piezas */}
      <SecTestimonios entrevista={CHECKOUT} cta="Quiero mi ebook" max={4} claro />

      {/* 9 · Precio (fondo azul) */}
      <section id="comprar" className="sec-azul scroll-mt-24 py-[var(--section-y)]">
      <div className="wrap grid grid-cols-12 gap-x-4 gap-y-8">
        <div className="col-span-12 lg:col-span-6">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Todo lo que te llevás</h2>
          <ul className="mt-8 grid gap-3">
            {PRECIOS.map(([n, p]) => <li key={n} className="flex justify-between gap-4 text-body text-ink-2"><span>{n}</span><span className="whitespace-nowrap">{p}</span></li>)}
            <li className="mt-2 flex justify-between gap-4 font-display text-reading font-bold text-ink"><span>Valor total</span><span>USD 255</span></li>
          </ul>
        </div>
        <div className="col-span-12 flex flex-col justify-center lg:col-span-5 lg:col-start-8">
          <p className="text-body text-ink-2">Precio real: USD 255</p>
          <p className="mt-2 font-display text-stat font-bold leading-none tracking-[-0.04em]">Abonás solo USD 27</p>
          <p className="mt-3 text-body text-ink-2">(en Argentina, 27 mil pesos)</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={CHECKOUT} className="btn btn-primary inline-flex">Quiero mi ebook <ArrowRight size={18} aria-hidden /></a>
          </div>
          <p className="mt-4 text-small text-ink-3">Pago con tarjeta o en efectivo, según tu país. Te llega todo por correo apenas confirmás.</p>
        </div>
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
