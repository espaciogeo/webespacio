// /club-de-geometras/ · oferta del Club de Geómetras (texto de Pablo, 26/11/2026; precios y links confirmados por Pablo el 04/12 y 05/12/2026).
// Fuera del menú. Las fotos marcadas quedan como recuadros hasta que lleguen.
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowRight, Check, Minus, Plus, Mail, Video as VideoIcon, Layers, BookOpen, Clock } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { testimonios } from '../content';
import { Accordion, Video } from '../components/site/Bits';
import { Img } from '../lib/Img';
import { Segmented } from '../components/site/Blocks';
import { Torbellino } from '../components/site/Torbellino';
import type { PageData } from '../types';

const CTA = '#precios';
const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.02 } as const;
const FOTO = 'flex items-center justify-center rounded-[18px] border-2 border-dashed hairline p-6 text-center text-small text-ink-3';
const lista = 'mt-5 grid gap-3 text-body leading-relaxed text-ink-2';

const CURSOS = [
  { t: 'Curso 1 · Trazos: Re-conociendo tu Campo de Potencial', tag: 'La base, todos empiezan acá', img: '/img/curso-trazos-reconociendo-800.webp', optativo: false,
    items: [
      <><b className="italic">Trazás los polígonos paso a paso, sin medir</b>, solo con compás y regla, a partir de la Vesica Piscis.</>,
      <><b className="italic">Conocés el significado de cada número y cada figura.</b></>,
      <><b className="italic">Creás tus propios mandalas.</b></>,
      <><b className="italic">Aprendés a leer tus trazos</b>: qué dicen de vos las formas, los colores y las cantidades.</>,
    ],
    para: <>tener una práctica propia que <b className="italic">te devuelve al centro</b>, y <b className="italic">ver lo que te pasa a través de lo que trazás.</b></> },
  { t: 'Curso 2 · Construcciones: Los Sólidos Platónicos y la Estrella Madre', tag: '', img: '/img/curso-solidos-platonicos-estrella-madre-800.webp', optativo: false,
    items: [
      <><b className="italic">Construís los 5 sólidos platónicos en 2D y en 3D</b>, y <b className="italic">su relación con fuego, tierra, aire, agua y éter.</b></>,
      <><b className="italic">Trazás el cubo de Metatrón</b> y <b className="italic">construís la estrella madre.</b></>,
    ],
    para: <>construir con las manos es <b className="italic">una meditación activa</b>, y <b className="italic">estas figuras son las herramientas que vas a usar en tu casa y en tu energía.</b></> },
  { t: 'Curso 3 · Trazos: Expandiendo tu Campo Energético', tag: 'Optativo', img: '/img/curso-trazos-expandiendo-800.webp', optativo: true,
    items: [
      <><b className="italic">La proporción áurea</b>: en la naturaleza, en el cuerpo y en el arte, y cómo trazarla.</>,
      <>Construcciones más complejas, como el <b className="italic">Laberinto de Chartres.</b></>,
    ],
    para: <>llevar tu práctica más profundo y <b className="italic">entender el orden que se repite en todo lo vivo.</b></> },
  { t: 'Curso 4 · Construcciones: Construyendo el Vector Equilibrio', tag: 'Optativo', img: '/img/curso-construyendo-vector-equilibrio-800.webp', optativo: true,
    items: [
      <><b className="italic">Construís el Vector Equilibrio</b>, que contiene a todos los sólidos.</>,
      <>Entendés su movimiento y su relación con el toroide.</>,
    ],
    para: <>dominar la construcción más completa y <b className="italic">entender cómo se relacionan todas las formas.</b></> },
  { t: 'Curso 5 · Armonización de Espacios', tag: 'Optativo', img: '/img/curso-armonizacion-de-espacios-800.webp', optativo: true,
    items: [
      <><b className="italic">Aprendés a leer los espacios</b> donde vivís y trabajás.</>,
      <>Ves principios de arquitectura sagrada, radiaciones telúricas y Feng Shui aplicados a tu casa.</>,
      <>Aprendés dónde y cómo ubicar las construcciones para <b className="italic">activar o calmar un ambiente.</b></>,
    ],
    para: <>entender por qué un lugar de tu casa "no fluye" y <b className="italic">saber qué hacer.</b></> },
  { t: 'Curso 6 · Medicina de las Formas', tag: 'Optativo', img: '/img/curso-medicina-de-las-formas-800.webp', optativo: true,
    items: [
      <><b className="italic">Conocés tus 3 cuerpos de energía</b>: electromagnético, gravitacional y de potencial.</>,
      <>Trabajás los centros de energía con sus formas, colores y sonidos.</>,
    ],
    para: <>tener <b className="italic">herramientas propias que cuiden tu energía y la de los tuyos.</b> Es un complemento para tu bienestar y no reemplaza ninguna consulta médica.</> },
];

const DIFERENCIAS: { Ic: LucideIcon; txt: ReactNode }[] = [
  { Ic: VideoIcon, txt: <><b className="italic">Acompañamiento en vivo:</b> cada semana trazás con Monique, y además tenés los 6 cursos grabados para avanzar a tu ritmo.</> },
  { Ic: Mail, txt: <><b className="italic">Respuestas cuando te trabás:</b> escribís por correo y te responde nuestro equipo de formadores.</> },
  { Ic: Layers, txt: <><b className="italic">Un camino completo:</b> 4 pilares en 6 cursos, de tu centro a tu cabeza, a tu casa y a tu energía.</> },
  { Ic: BookOpen, txt: <><b className="italic">Conocimiento con fundamento:</b> sabiduría ancestral, enseñada en orden desde 2014.</> },
  { Ic: Clock, txt: <><b className="italic">Una práctica semanal</b> que se vuelve parte de tu vida.</> },
  { Ic: Check, txt: <><b className="italic">Por lo que cuesta un solo curso grabado de dibujo,</b> acá tenés las clases en vivo y los 6 cursos.</> },
];

const ITEMS_MENSUAL = [
  <>Trazás <b className="italic">en vivo con Monique</b> todos los jueves, con grabación</>,
  <>Arrancás con <b className="font-bold">Trazos I</b> y <b className="italic">cada 2 meses</b> se habilita el siguiente curso de tu camino</>,
  <>La Travesía de regalo el primer mes</>,
  <>Comunidad de geómetras, grupo privado de WhatsApp</>,
  <>Pagás de a poco, mes a mes</>,
  <>Cancelás cuando quieras</>,
];

const ITEMS_ANUAL = [
  <><b className="italic">Todo lo del plan mensual</b>, con <b className="italic">La Travesía</b> incluida</>,
  <><b className="italic">Los 6 cursos habilitados desde el primer día</b></>,
  <><b className="italic">Seminario virtual en vivo "Activando tu Campo de Potencial" de regalo</b></>,
  <><b className="italic">3 meses extra sin costo</b>: 15 meses de Club, sin aumentos</>,
  <><b className="font-bold underline">Primeras 10 personas:</b> <b className="italic underline">el libro Geometría Sagrada</b> de regalo, con envío gratis a cualquier parte del mundo</>,
];

const ITEMS_CLASE = [
  <><b className="italic">Una clase en vivo del Club</b>, un jueves a las 16 hs (Argentina)</>,
  <>Trazás <b className="italic">paso a paso con Monique</b>, con tu compás y tu papel</>,
  <>Si te gusta, seguís con el mensual o el anual</>,
];

// OJO: estos links los usa solo la carta; la página normal va al checkout.
// Links de pago confirmados por Pablo (Brújula, 04/12/2026): ARS → Mercado Pago, USD → Stripe.
const PRECIOS = {
  ARS: [
    { n: 'Probá una clase', p: '$27.000', per: 'pago único', items: ITEMS_CLASE, cta: 'Quiero probar una clase', href: 'https://www.mercadopago.com.ar/checkout/v1/redirect?pref_id=255733414-7e2d8362-00e0-4ecb-ae6b-55d333404328' },
    { n: 'Mensual', p: '$57.000', per: 'por mes', items: ITEMS_MENSUAL, cta: 'Empezar con el mensual', href: 'https://mpago.la/2tVDGxs' },
    { n: 'Anual', badge: 'La mejor opción', sub: '15 meses de Club · Ahorrás un 30%', p: '$597.000', per: 'hasta 6 cuotas sin interés', items: ITEMS_ANUAL, cta: 'Quiero el año completo', href: 'https://mpago.li/24dUi9k' },
  ],
  USD: [
    { n: 'Probá una clase', p: 'USD 27', per: 'pago único', items: ITEMS_CLASE, cta: 'Quiero probar una clase', href: 'https://buy.stripe.com/4gMcN57Bv2cO5HV3EI0sU2D' },
    { n: 'Mensual', p: 'USD 57', per: 'por mes', items: ITEMS_MENSUAL, cta: 'Empezar con el mensual', href: 'https://buy.stripe.com/8x28wPdZT2cO4DR5MQ0sU2B' },
    { n: 'Anual', badge: 'La mejor opción', sub: '15 meses de Club · Ahorrás un 30%', p: 'USD 597', per: 'pago único', items: ITEMS_ANUAL, cta: 'Quiero el año completo', href: 'https://buy.stripe.com/00wfZh5tn9Fg3zN2AE0sU2C' },
  ],
};

const FAQ = [
  { title: '¿Necesito experiencia o saber dibujar?', text: 'No. Empezás desde el primer círculo. Solo necesitás compás y tus hojas de dibujo.' },
  { title: '¿Qué materiales necesito?', text: 'Compás, regla o escuadra, lápiz negro, goma, lápices de colores y hojas de dibujo.' },
  { title: '¿Cómo son las clases?', text: 'Online, por Zoom, todos los jueves a las 16 h (hora Argentina). Trazás junto a Monique y quedan grabadas.' },
  { title: '¿Qué es La Travesía?', text: 'Es el bono de fin de año: 4 encuentros en vivo por Zoom, los miércoles a las 19:30 (hora Argentina), para cerrar el 2026 y empezar el 2027 usando la Geometría Sagrada para proyectar tu año con intención. Quedan grabados. Lo tienen los tres planes.' },
  { title: '¿El Club me certifica?', text: 'No. La certificación está en nuestras Formaciones y Especializaciones.' },
  { title: '¿Puedo empezar directo por Armonización o por Medicina?', text: 'Primero hacés Trazos I y Sólidos y Estrella Madre.' },
  { title: '¿Cómo se habilitan los cursos?', text: 'En el mensual, cada 2 meses se habilita el siguiente curso de tu camino. En el anual tenés los 6 desde el primer día.' },
  { title: '¿Cuánto tiempo por semana necesito?', text: 'La clase del jueves y un rato de práctica.' },
  { title: '¿Puedo cancelar?', text: 'Sí, el mensual se cancela cuando quieras. Mientras la membresía está activa, tenés los cursos y las clases; si la cancelás, dejás de tenerlos.' },
  { title: '¿Cómo pago desde fuera de Argentina?', text: 'Con tarjeta internacional, en dólares. Desde Argentina, en pesos: el anual se puede pagar en hasta 6 cuotas sin interés.' },
];

// Código de bandera (flagcdn) según el lugar del testimonio.
function codigoPais(lugar: string) {
  return lugar.includes('Brasil') ? 'br' : lugar.includes('México') ? 'mx' : lugar.includes('España') ? 'es' : lugar.includes('Colombia') ? 'co' : lugar.includes('Chile') ? 'cl' : 'ar';
}

// Testimonios extra del Club: se intercalan con los de la home (caja azul y caja blanca alternadas).
const TESTIMONIOS_EXTRA = [
  { texto: 'Siento que estoy recordando algo que ya sabía. Me llena de alegría ver cada video y sentarme a armar las figuras yo misma.', nombre: 'Helena', lugar: 'España' },
  { texto: 'Me sorprende la profundidad de cada módulo. Es muy valioso su aporte y la cercanía que se siente.', nombre: 'Gabriela', lugar: 'Argentina' },
  { texto: 'La Geometría Sagrada se ha vuelto mi compañera de vida. Estoy súper agradecida y emocionada de seguir este camino.', nombre: 'Rebeca', lugar: 'México' },
  { texto: 'La experiencia con este curso ha sido maravillosa. Logré reordenar no solo mi espacio, sino mi vida misma.', nombre: 'Adela', lugar: 'Colombia' },
  { texto: 'Trazar Geometría Sagrada nos conecta con nuestra esencia. Es un momento que tengo para mí, donde disfruto mucho; es como meditar.', nombre: 'Andrea', lugar: 'Argentina' },
  { texto: 'Los encuentros fueron extraordinarios. Me sentí muy cómoda, se resolvieron todas mis dudas y nos motivamos entre todas.', nombre: 'Gracia', lugar: 'España' },
  { texto: 'Los trazos, los mandalas, los sólidos… Aprendí a armonizar espacios con resultados excelentes.', nombre: 'Ana Rosa', lugar: 'Chile' },
  { texto: 'Trazar los yantras fue la última pieza del puzzle. Gracias a lo aprendido, me resultó mucho más fácil de lo que pensaba.', nombre: 'Lenka', lugar: 'España' },
];

// Mezcla determinística (misma orden en cada render, así no cambia entre el build y el navegador).
function mezclar<T>(arr: T[], seed: number): T[] {
  let st = seed >>> 0;
  const rnd = () => {
    st = (st + 0x6d2b79f5) >>> 0;
    let t = st;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Evita que dos testimonios del mismo país queden uno al lado del otro.
function sinPaisesSeguidos(seq: number[], pais: (k: number) => string): number[] {
  const out = [...seq];
  for (let i = 1; i < out.length; i++) {
    if (pais(out[i]) === pais(out[i - 1])) {
      const k = out.findIndex((x, idx) => idx > i && pais(x) !== pais(out[i - 1]));
      if (k > 0) [out[i], out[k]] = [out[k], out[i]];
    }
  }
  return out;
}

// Carrusel: los mismos testimonios de la home (testimonios.lista), en 2 filas que se mueven en sentidos opuestos.
function CarruselClub() {
  const L = [...testimonios.lista, ...TESTIMONIOS_EXTRA];
  // Orden aleatorio fijo, sin dos testimonios del mismo país seguidos. Se parte en dos filas.
  const pais = (k: number) => codigoPais(L[k].lugar);
  const seq = sinPaisesSeguidos(mezclar(L.map((_, k) => k), 7), pais);
  const mitad = Math.ceil(seq.length / 2);
  const filas = [sinPaisesSeguidos(seq.slice(0, mitad), pais), sinPaisesSeguidos(seq.slice(mitad), pais)];
  return (
    <div className="mt-12 overflow-hidden">
      <style>{`@keyframes clubMarqIzq{from{transform:translateX(0)}to{transform:translateX(-50%)}}@keyframes clubMarqDer{from{transform:translateX(-50%)}to{transform:translateX(0)}}@media (prefers-reduced-motion: reduce){.club-marq{animation:none!important}}`}</style>
      <div className="grid gap-4">
        {filas.map((fila, i) => (
          <div key={i} className="overflow-hidden">
            <div className="club-marq flex w-max gap-4" style={{ animation: `${i % 2 ? 'clubMarqDer' : 'clubMarqIzq'} ${70 + i * 10}s linear infinite` }}>
              {[...fila, ...fila].map((k, j) => {
                const t = L[k];
                return (
                  <figure key={j} className={`m-0 w-[340px] shrink-0 rounded-[18px] p-6 ${j % 2 === 0 ? 'bg-[#094372] text-white' : 'border-2 border-[#094372] bg-white text-[#094372]'}`}>
                    <blockquote className="m-0 text-[17px] leading-relaxed">“{t.texto}”</blockquote>
                    <figcaption className="mt-4"><b className="block text-[15px]">{t.nombre}</b><small className="flex items-center gap-1.5 text-[13px] opacity-75"><img src={`https://flagcdn.com/w40/${codigoPais(t.lugar)}.png`} alt="" width={16} height={12} loading="lazy" className="inline-block rounded-[2px]" />{t.lugar}</small></figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Horarios: se calculan en el navegador con Intl, así que siempre salen con la hora real y el horario de verano vigente.
const ZONAS: [string, string][] = [
  ['Arg', 'America/Argentina/Buenos_Aires'], ['Uru', 'America/Montevideo'], ['Par', 'America/Asuncion'], ['Bra', 'America/Sao_Paulo'],
  ['Chi', 'America/Santiago'], ['Bol', 'America/La_Paz'], ['Ven', 'America/Caracas'], ['Col', 'America/Bogota'], ['Per', 'America/Lima'],
  ['Ecu', 'America/Guayaquil'], ['Pan', 'America/Panama'], ['C. Rica', 'America/Costa_Rica'], ['Gua', 'America/Guatemala'], ['Méx', 'America/Mexico_City'],
  ['Rep. Dom.', 'America/Santo_Domingo'], ['Puerto Rico', 'America/Puerto_Rico'], ['Can', 'America/Toronto'],
  ['EE. UU. E', 'America/New_York'], ['EE. UU. C', 'America/Chicago'], ['EE. UU. M', 'America/Denver'], ['EE. UU. O', 'America/Los_Angeles'],
  ['Por', 'Europe/Lisbon'], ['R. Unido', 'Europe/London'], ['Esp', 'Europe/Madrid'], ['Fra', 'Europe/Paris'], ['Ita', 'Europe/Rome'], ['Ale', 'Europe/Berlin'],
];

// Próximo jueves a las 16:00 de Buenos Aires (sin horario de verano: 19:00 UTC).
function proximoJueves16BA(desde: Date): Date {
  const d = new Date(Date.UTC(desde.getUTCFullYear(), desde.getUTCMonth(), desde.getUTCDate(), 19, 0, 0));
  d.setUTCDate(d.getUTCDate() + ((4 - d.getUTCDay() + 7) % 7));
  if (d.getTime() <= desde.getTime()) d.setUTCDate(d.getUTCDate() + 7);
  return d;
}

function HorariosClub() {
  const [grupos, setGrupos] = useState<[string, string[]][]>([]);
  useEffect(() => {
    const calc = () => {
      const fecha = proximoJueves16BA(new Date());
      const mapa = new Map<string, string[]>();
      for (const [pais, zona] of ZONAS) {
        const dia = new Intl.DateTimeFormat('es', { timeZone: zona, weekday: 'short' }).format(fecha);
        const hora = new Intl.DateTimeFormat('es', { timeZone: zona, hour: '2-digit', minute: '2-digit', hour12: false }).format(fecha);
        const k = `${dia} ${hora}`;
        mapa.set(k, [...(mapa.get(k) ?? []), pais]);
      }
      setGrupos([...mapa.entries()]);
    };
    calc();
    const t = setInterval(calc, 5 * 60 * 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-[12px] leading-snug text-ink-3">
      {grupos.map(([k, paises]) => <li key={k}><b className="text-ink-2">{k}</b> · {paises.join(', ')}</li>)}
    </ul>
  );
}

// Ítem con check para listas de tarjetas.
function Item({ children }: { children: ReactNode }) {
  return <li className="flex gap-3"><Check size={18} aria-hidden className="mt-1 flex-none text-ink" /><span>{children}</span></li>;
}

// Ítem con un "+" dentro de un círculo para la lista de bonos.
function ItemMas({ children }: { children: ReactNode }) {
  return <li className="flex gap-3"><span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full border-2 border-ink text-ink"><Plus size={14} aria-hidden /></span><span>{children}</span></li>;
}

// Checkout propio (21/12/2026). La carta (/club-de-geometras/carta/) sigue con los links de pago directos: Pablo la dejó como está.
const PRODUCTO_POR_PLAN = ['club-clase', 'club-geometras', 'club-anual'];

export default function ClubGeometras({ carta = false }: { page?: PageData; carta?: boolean }) {
  const [moneda, setMoneda] = useState<'ARS' | 'USD'>('ARS');
  const planes = PRECIOS[moneda].map((pl, i) => (carta ? pl : { ...pl, href: `/checkout/?p=${PRODUCTO_POR_PLAN[i]}&r=${moneda === 'ARS' ? 'ar' : 'usd'}` }));
  return (
    <>
      {/* 1 · Inicio */}
      <section className="wrap pb-[8svh] pt-32 lg:pt-40">
        <div className="grid grid-cols-12 items-start gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <p className="kicker">Aprendé Geometría Sagrada, en vivo, por Zoom y con Monique Dumoulin, y el equipo.</p>
            <h1 className="display mt-5" style={{ fontSize: 'var(--fs-article)', lineHeight: 1.02 }}>La <i>Geometría Sagrada</i> te devuelve<br />a tu <i>centro</i>.</h1>
            <p className="mt-4 text-reading italic text-ink-2">Y desde tu centro, todo se ordena.</p>
            <p className="mt-6 font-bold text-[#094372]">Desde $57.000 / USD 57 por mes, con La Travesía de regalo</p>
            <a href={CTA} className="btn btn-primary mt-4 inline-flex">Quiero volver a mi centro <ArrowRight size={18} aria-hidden /></a>
          </div>
          <div className="col-span-12 flex flex-col items-center text-center lg:col-span-5">
            <div className={`aspect-video w-full ${FOTO}`}>Video de venta, de 5 a 7 minutos (pendiente). Miniatura: Monique con el compás, texto "Por qué todo empieza en el centro".</div>
            <p className="mt-6 text-small text-ink-3">Pioneros desde 2014 en enseñar Geometría Sagrada online en español · Más de 10.000 estudiantes en más de 30 países · Más de 30 formadores certificados · Autores del libro Geometría Sagrada, #1 en ventas en España</p>
          </div>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div className="flex flex-col items-center gap-3 text-center">
            <img src="/img/dibujo-cabeza-800.webp" alt="" aria-hidden="true" width={800} height={800} loading="lazy" className="h-28 w-28 object-contain" />
            <p className="text-reading leading-relaxed text-ink-2">Tu cabeza baja el ruido.</p>
            <p className="text-reading leading-relaxed text-ink">Todos los jueves a las <b>16 horas</b> (Argentina) <b className="italic">trazás en vivo con Monique</b>, paso a paso, con tu compás y tu papel. <a href="#horarios" className="text-small text-ink-3 underline underline-offset-4">Ver aquí los horarios</a></p>
          </div>
          <div className="flex flex-col items-center gap-3 text-center">
            <img src="/img/dibujo-casa-800.webp" alt="" aria-hidden="true" width={800} height={800} loading="lazy" className="h-28 w-28 object-contain" />
            <p className="text-reading leading-relaxed text-ink-2">Tu casa deja de agotarte.</p>
            <p className="text-reading leading-relaxed text-ink">Además, tenés <b className="italic">los 6 cursos</b> <b className="italic">que te acompañan</b> en nuestros <b className="italic">4 pilares</b>: <b className="italic">Trazos</b>, <b className="italic">Construcciones</b>, <b className="italic">Armonización de Espacios</b> y <b className="italic">Medicina de las Formas</b>.</p>
          </div>
          <div className="flex flex-col items-center gap-3 text-center">
            <img src="/img/dibujo-energia-800.webp" alt="" aria-hidden="true" width={800} height={800} loading="lazy" className="h-28 w-28 object-contain" />
            <p className="text-reading leading-relaxed text-ink-2">Tu energía deja de vaciarse.</p>
            <p className="text-reading leading-relaxed text-ink">No necesitás <b className="italic">saber dibujar</b>, <b className="italic">saber matemática</b> ni <b className="italic">tener experiencia previa del tema</b>. Tampoco es necesario que seas una persona hábil con las manos. <b className="italic">Lo único que importa son tus ganas de aprender.</b></p>
          </div>
        </div>
        <p className="mt-12 text-center text-[28px] leading-relaxed text-ink md:text-[30px]"><b className="italic">Y por primera vez, algo que empezás no se te cae a la semana: lo sostenés.</b></p>
        <CarruselClub />
      </section>

      {/* 3 · El problema (fondo azul) */}
      <section className="sec-azul border-t hairline py-[var(--section-y)]">
        <div className="wrap grid grid-cols-12 items-start gap-x-4 gap-y-8 text-white">
          <h2 className="col-span-12 font-display font-bold tracking-[-0.03em]" style={h2}>Vivís para afuera.<br />Y en algún momento te quedaste sin centro.</h2>
          <div className="col-span-12 text-reading leading-relaxed text-white/85 lg:col-span-6">
            <p>Abrís los ojos y lo primero que mirás es <b className="italic text-white">el celular.</b><br /><b className="italic text-white">La cabeza arranca antes que vos.</b> <b className="italic text-white">Y no frena ni cuando querés dormir.</b><br /><b className="italic text-white">Tu casa, que tendría que sostenerte, te cansa.</b><br />Das, resolvés, acompañás. <b className="italic text-white">A la noche no queda nada para vos.</b></p>
            <p className="mt-6">Entonces <b className="italic text-white">buscás</b> <i className="text-white">un curso, un taller, una técnica nueva, un video a la medianoche.</i> Te entusiasmás unos días de la semana y <b className="italic text-white">todo vuelve a ser como antes.</b></p>
            <p className="mt-6">No es falta de voluntad, <i className="text-white">estás buscando afuera lo que se te desordenó adentro.</i></p>
            <div className="mt-6 h-px w-1/3 max-w-[260px] bg-white/40" />
            <p className="mt-6">Le pusimos nombre:</p>
            <p className="mt-2 font-display font-bold italic leading-tight text-white" style={{ fontSize: 'clamp(26px, 3.2vw, 40px)' }}>Síndrome de Búsqueda Perpetua</p>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <Video provider="youtube" id="oHpd3qcFAIc" title="Síndrome de Búsqueda Perpetua" />
          </div>
          <p className="col-span-12 text-white md:whitespace-nowrap text-reading">Es pasar de una propuesta a otra buscando lo que falta, sin quedarte nunca el tiempo suficiente para que algo cambie.</p>
        </div>
      </section>

      {/* 4 · El giro */}
      <section className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-7">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Todo empieza en el centro.</h2>
          <p className="mt-6 text-reading leading-relaxed text-ink-2">Toda Geometría Sagrada empieza igual: <b className="italic text-ink">apoyás la punta del compás en un punto.</b> Ese punto es el centro.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2"><b className="italic text-ink">De ahí sale el primer círculo, y del primer círculo, todo lo demás.</b></p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Cuando trazás, a vos te pasa lo mismo. <b className="text-ink">La atención vuelve a un solo punto.</b> La respiración baja. El ruido se aleja, círculo por círculo.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Y lo que queda en el papel <b className="italic text-ink">te muestra algo de vos</b>:<br />en las formas, en los colores, en las cantidades.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Es lo que en el <b className="text-[#094372]">Espacio</b> llamamos <b className="text-ink">Geometría Sagrada</b> <i className="text-ink">Aplicada</i>: un conocimiento de miles de años, el mismo que está en los templos, en las catedrales y en la naturaleza, <b className="italic text-ink">ordenado paso a paso</b>, <b className="italic text-ink">para que lo aprendas haciendo</b>, <b className="italic text-ink">con personas reales que te acompañan</b>.</p>
          <p className="mt-4 font-display text-reading font-bold text-ink"><i>En un mundo cada vez más artificial, es algo real, hecho por vos, sobre papel.</i></p>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-center">
          <div className="aspect-square w-full overflow-hidden rounded-[18px]"><Img name="trazo-toro" alt="Tubo toro de Geometría Sagrada trazado a mano" sizes="(min-width:1024px) 33vw, 100vw" className="h-full w-full object-cover" /></div>
        </div>
      </section>

      {/* 5 · Lo que cambia */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Lo que cambia cuando volvés a tu centro</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          <article className="rounded-[22px] border hairline bg-[var(--ux-surface)] p-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px]"><Img name="trazo-compas" alt="Trazo de geometría sagrada con compás" sizes="(min-width:768px) 30vw, 100vw" className="h-full w-full object-cover" /></div>
            <ul className="mt-4 grid gap-3 text-body leading-relaxed text-ink-2">
              <Item><b className="italic">Una hora por semana</b> que <b className="italic">te baja el ritmo</b> y <b className="italic">te devuelve la concentración.</b></Item>
              <Item><b className="italic">Ves en el papel lo que te está pasando</b>, y <b className="italic">lo ordenás.</b></Item>
            </ul>
          </article>
          <article className="rounded-[22px] border hairline bg-[var(--ux-surface)] p-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px]"><Img name="fp-armonizacion" alt="Armonización de un espacio con geometría sagrada" sizes="(min-width:768px) 30vw, 100vw" className="h-full w-full object-cover" /></div>
            <ul className="mt-4 grid gap-3 text-body leading-relaxed text-ink-2">
              <Item><b className="italic">Entendés por qué hay un cuarto donde no descansás</b> o <b className="italic">un rincón donde nadie se queda.</b></Item>
              <Item><b className="italic">Sabés qué hacer para que tu casa te sostenga en lugar de agotarte.</b></Item>
            </ul>
          </article>
          <article className="rounded-[22px] border hairline bg-[var(--ux-surface)] p-6">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[14px]"><Img name="octaedros" alt="Sólidos platónicos construidos a mano" sizes="(min-width:768px) 30vw, 100vw" className="h-full w-full object-cover" /></div>
            <ul className="mt-4 grid gap-3 text-body leading-relaxed text-ink-2">
              <Item><b className="italic">Herramientas propias para cuidar tus cuerpos de energía en el día a día</b>, y <b className="italic">para usarlas con las personas que querés.</b></Item>
            </ul>
          </article>
        </div>
        <p className="mt-8 font-display text-reading font-bold text-ink">Y lo más importante: esta vez lo sostenés. Un día fijo por semana, Monique guiándote y un camino claro.</p>
      </section>

      {/* 6 · Qué es el Club */}
      <section className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-6">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Tu jueves con Monique, el equipo y los 4 pilares en tus manos.</h2>
          <p className="mt-6 text-reading leading-relaxed text-ink-2"><b className="italic text-ink">Todos los jueves nos juntamos a trazar en vivo con Monique y el equipo.</b></p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Te conectás por Zoom <b className="italic text-ink">a las 16 horas de Argentina.</b></p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2"><b className="italic text-ink">¿No podés ese día?</b><br /><b className="italic text-ink">La clase queda grabada</b> para que la traces cuando quieras.</p>
          <ul className={lista}>
            <Item><b className="italic">Los 6 cursos que te enseñan nuestros 4 pilares</b>, con sus cuadernillos. <b className="italic">Son la base sobre la que se forman nuestros geómetras</b>, abiertos para que los apliques en vos, en tu casa y en tu energía.</Item>
            <Item><b className="italic">Una experiencia nueva cada mes</b>, con su material de trabajo.</Item>
            <Item><b className="italic">Una comunidad de geómetras</b> de distintos países que practica con vos.</Item>
          </ul>
          <p className="mt-6 text-small text-ink-3 italic">Todo es online. La práctica es tuya, en papel y con tus manos.</p>
        </div>
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <Video provider="youtube" id="xtPz5DKA6Tc" title="Encuentro abierto del Club de Geómetras" />
          <div className="mt-6">
            <p className="font-display text-reading font-bold text-ink">Mirá la grabación de una de nuestras clases.</p>
            <p className="mt-1 text-small text-ink-2">Lo mismo, pero por Zoom.</p>
            <p className="mt-3 text-small text-ink-3">4 opiniones de ese curso (pendientes de pasar).</p>
          </div>
          <div id="horarios" className="mt-8 scroll-mt-24">
            <p className="font-bold text-ink">Horarios de la clase de los jueves:</p>
            <HorariosClub />
          </div>
        </div>
      </section>

      {/* 7 · Los 6 cursos */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Los 4 pilares, en 6 cursos</h2>
        <p className="mt-5 max-w-[60ch] text-reading leading-relaxed text-ink-2"><b className="italic text-ink">Cada curso dura 2 meses</b> y te deja una práctica que seguís aplicando.</p>
        <div className="mt-16 grid gap-3 sm:grid-cols-2 xl:grid-cols-6">
          {CURSOS.map((c) => (
            <article key={c.t} className="flex flex-col rounded-[16px] border hairline bg-[var(--ux-surface)] p-4">
              <img src={c.img} alt="" loading="lazy" className="aspect-video w-full rounded-[10px] object-cover" />
              {c.tag && <p className="mt-3 text-[12px] text-ink-3">{c.tag}</p>}
              <h3 className="mt-1 font-display text-[16px] font-bold leading-tight">{c.t}</h3>
              <ul className="mt-3 grid gap-2 text-[13px] leading-snug text-ink-2">{c.items.map((x, i) => <li key={i} className="flex gap-2"><Check size={14} aria-hidden className="mt-0.5 flex-none text-ink" /><span>{x}</span></li>)}</ul>
              <p className="mt-3 text-[13px] leading-snug text-ink-2"><b className="text-ink">Para qué te sirve:</b> {c.para}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 8 · Tu camino (fondo azul) */}
      <section className="sec-azul border-t hairline py-[var(--section-y)]">
        <div className="wrap text-white">
          <h2 className="font-display font-bold tracking-[-0.03em] text-white" style={h2}>Elegí por dónde empezar</h2>
          <p className="mt-5 max-w-[70ch] text-reading leading-relaxed text-white/85">Todos los caminos salen del centro: <b className="italic text-white">Re-conociendo tu Campo de Potencial</b> y <b className="italic text-white">Construcciones</b>. <b className="italic text-white">Expandiendo tu Campo Energético</b> y <b className="italic text-white">Vector Equilibrio</b> se suman cuando quieras.</p>
          <div className="mt-10 overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-body text-white/90">
              <thead><tr className="border-b border-white/30"><th className="py-3 pr-4 font-display text-white">Si querés…</th><th className="py-3 pr-4 font-display text-white">Tu camino</th><th className="py-3 pr-4 font-display text-white">Qué vas a lograr</th><th className="py-3 font-display text-white">Tiempo estimado</th></tr></thead>
              <tbody>
                <tr className="border-b border-white/20 align-top"><td className="py-4 pr-4 font-bold text-white">Ordenar tus pensamientos</td><td className="py-4 pr-4">Re-conociendo tu Campo de Potencial → Expandiendo tu Campo Energético</td><td className="py-4 pr-4"><b className="italic text-white">Tenés tu propia práctica de trazo</b> para bajar el ruido cuando lo necesitás, y aprendés a leer en tus mandalas lo que te está pasando.</td><td className="py-4 min-w-[220px]">4 meses en total: 2 para crear tu práctica de trazo y 2 para llevarla más profundo.</td></tr>
                <tr className="border-b border-white/20 align-top"><td className="py-4 pr-4 font-bold text-white">Que tu casa te descanse</td><td className="py-4 pr-4">Re-conociendo tu Campo de Potencial → Los Sólidos Platónicos y la Estrella Madre → Armonización de Espacios</td><td className="py-4 pr-4"><b className="italic text-white">Aprendés a leer tu casa</b>: por qué un ambiente no fluye y dónde ubicar cada construcción para activarlo o calmarlo.</td><td className="py-4 min-w-[220px]">6 meses en total: 2 para integrar la Geometría Sagrada en tu vida, 2 para aprender a construirla y 2 para aplicarla en tu casa.</td></tr>
                <tr className="align-top"><td className="py-4 pr-4 font-bold text-white">Cuidar tu energía y la de los tuyos</td><td className="py-4 pr-4">Re-conociendo tu Campo de Potencial → Los Sólidos Platónicos y la Estrella Madre → Medicina de las Formas</td><td className="py-4 pr-4"><b className="italic text-white">Cuidás tu energía y la de los tuyos</b> con herramientas propias.</td><td className="py-4 min-w-[220px]">6 meses en total: 2 para integrar la Geometría Sagrada en tu vida, 2 para aprender a construirla y 2 para aplicarla en tu energía y la de los tuyos.</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 9 · Quiénes somos */}
      <section className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-6">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Aprendé en la fuente.</h2>
          <p className="mt-6 text-reading leading-relaxed text-ink-2">En <b className="italic text-ink">2014</b>, <b className="italic text-ink">Monique Dumoulin</b>, <b className="text-ink">arquitecta de la UBA</b> y <b className="italic text-ink">Formadora Geómetra</b> con <span className="text-[#094372]">más de 20 años en este conocimiento</span>, fundó el <b className="text-[#094372]">Espacio de Geometría Sagrada</b> con una misión: <b className="italic text-[#094372]">compartir y multiplicar</b> <b className="italic text-[#094372]">la Geometría Sagrada.</b></p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">En ese momento casi no había voces que la enseñaran en español, así que decidimos empezar a enseñarla online, con orden, profundidad y fundamento. Pasamos de una mesa chiquita a una mesa virtual in-phi-nita, donde hoy trazan personas de más de 30 países.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Hoy, junto a <b className="italic text-ink">Pablo</b> Pettinaroli, diseñador multimedial y autor del podcast "Manual para Sobrevivientes", seguimos llevando la Geometría Sagrada cada vez a más personas.</p>
          <ul className={lista}>
            <Item>Más de <b className="text-ink">10.000 estudiantes</b> en más de <b className="text-ink">30 países</b></Item>
            <Item>Más de <b className="text-ink">30 formadores certificados</b></Item>
            <Item>El libro <i>Geometría Sagrada. Un camino de redescubrimiento personal</i>, <b className="text-ink">#1 en ventas en España</b></Item>
          </ul>
          <p className="mt-6 font-display text-reading font-bold text-ink">Muchas de las personas que hoy enseñan Geometría Sagrada se formaron con nosotros. En el Club aprendés a ir a la fuente.</p>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-center">
          <div className="aspect-[4/5] w-full overflow-hidden rounded-[18px]"><Img name="equipo-monique" alt="Monique Dumoulin, fundadora del Espacio de Geometría Sagrada" sizes="(min-width:1024px) 33vw, 100vw" className="h-full w-full object-cover" /></div>
        </div>
      </section>

      {/* 10 · Por qué es distinto */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Todo lo que necesitás para que esta vez se sostenga.</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {DIFERENCIAS.map(({ Ic, txt }, i) => (
            <div key={i} className="flex flex-col items-center gap-4 rounded-[18px] bg-[#094372] p-6 text-center text-white">
              <Ic size={28} aria-hidden className="flex-none text-white" />
              <p className="text-reading leading-relaxed text-white">{txt}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11 · Para quién es (fondo azul) */}
      <section className="sec-azul border-t hairline py-[var(--section-y)]">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-10 text-white">
          <div className="col-span-12 lg:col-span-5">
            <h2 className="text-center font-display font-bold tracking-[-0.03em] text-white" style={{ fontSize: 'var(--fs-h3, 28px)' }}>Es para vos si:</h2>
            <ul className="mx-auto mt-6 grid max-w-[460px] gap-3 text-reading leading-relaxed text-white/90">
              <li className="flex gap-3"><Check size={18} aria-hidden className="mt-1 flex-none text-white" /><span><b className="italic text-white">Sentís que vivís para afuera</b> y querés volver a tu centro.</span></li>
              <li className="flex gap-3"><Check size={18} aria-hidden className="mt-1 flex-none text-white" /><span>Probaste muchas cosas y <b className="italic text-white">ninguna se sostuvo.</b></span></li>
              <li className="flex gap-3"><Check size={18} aria-hidden className="mt-1 flex-none text-white" /><span>Querés <b className="italic text-white">un día fijo por semana que sea para vos.</b></span></li>
              <li className="flex gap-3"><Check size={18} aria-hidden className="mt-1 flex-none text-white" /><span>Querés <b className="italic text-white">una práctica concreta, con tus manos.</b></span></li>
              <li className="flex gap-3"><Check size={18} aria-hidden className="mt-1 flex-none text-white" /><span>Querés aprender Geometría Sagrada en serio, desde la base, y <b className="italic text-white">aplicarla en vos, en tu casa y con los tuyos.</b></span></li>
            </ul>
          </div>
          <div className="hidden lg:col-span-2 lg:block" aria-hidden="true" />
          <div className="col-span-12 lg:col-span-5">
            <h2 className="text-center font-display font-bold tracking-[-0.03em] text-white" style={{ fontSize: 'var(--fs-h3, 28px)' }}>No es para vos si:</h2>
            <ul className="mx-auto mt-6 grid max-w-[460px] gap-3 text-reading leading-relaxed text-white/90">
              <li className="flex gap-3"><Minus size={18} aria-hidden className="mt-1 flex-none text-white/70" /><span><b className="italic text-white">Buscás certificarte para trabajar con otros</b> (eso lo dan nuestras Formaciones y Especializaciones).</span></li>
              <li className="flex gap-3"><Minus size={18} aria-hidden className="mt-1 flex-none text-white/70" /><span><b className="italic text-white">Esperás resultados sin practicar.</b></span></li>
              <li className="flex gap-3"><Minus size={18} aria-hidden className="mt-1 flex-none text-white/70" /><span><b className="italic text-white">Buscás solo teoría</b>, sin trazar con tus manos.</span></li>
              <li className="flex gap-3"><Minus size={18} aria-hidden className="mt-1 flex-none text-white/70" /><span>No podés ni querés <b className="italic text-white">un día fijo por semana</b> para vos.</span></li>
              <li className="flex gap-3"><Minus size={18} aria-hidden className="mt-1 flex-none text-white/70" /><span>Querés <b className="italic text-white">una solución rápida</b>, sin constancia.</span></li>
            </ul>
          </div>
          <p className="col-span-12 text-center text-reading"><b className="italic text-white">Mirás los cursos, trazás los jueves y lo llevás a tu vida.</b></p>
        </div>
      </section>

      {/* 13 · Inscribite hoy */}
      <section className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-5">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Inscribite hoy, comenzá cuando quieras.</h2>
          <p className="mt-6 text-reading leading-relaxed text-ink-2">Con el anual asegurás hoy este precio y arrancás cuando quieras: ahora o en marzo. Con el mensual pagás de a poco, mes a mes.</p>
          <p className="mt-6 text-reading leading-relaxed text-ink-2"><b className="italic text-ink">Esta es la inscripción por miembro fundador.</b> Cuando cierre, el precio sube y estos bonos ya no están.</p>
        </div>
        <div className="col-span-12 text-reading leading-relaxed text-ink-2 lg:col-span-6 lg:col-start-7">
          <p className="font-display font-bold leading-tight text-ink" style={{ fontSize: 'calc(var(--fs-h2) * 0.6)' }}><b className="italic">Además, si entrás como miembro fundador, tenés estos bonos:</b></p>
          <ul className="mt-4 grid gap-4">
            <ItemMas><b className="italic">Los 6 cursos de nuestra formación, adentro del Club.</b> Es la única vez que vas a poder acceder a ellos desde el Club.</ItemMas>
            <ItemMas><b className="italic">La Travesía: 4 encuentros en vivo con Pablo por Zoom</b>, los miércoles a las 19:30 (hora Argentina). Son encuentros extra para cerrar el 2026 y empezar el 2027 usando la Geometría Sagrada para proyectar tu año con intención: qué querés dejar atrás, qué querés construir y cómo darle forma. Quedan grabados.</ItemMas>
            <ItemMas><b className="italic">Nuestro libro Geometría Sagrada de regalo</b> para las primeras 10 personas que elijan el plan anual, con envío gratis a cualquier parte del mundo.</ItemMas>
            <ItemMas><b className="italic">25% de descuento en nuestras experiencias presenciales.</b></ItemMas>
            <ItemMas><b className="italic">Si después querés seguir con la formación,</b> podés descontar parte de lo que pagaste en el Club.</ItemMas>
          </ul>
        </div>
      </section>

      {/* 14 · Precios */}
      <section id="precios" className="sec-azul border-t hairline py-[var(--section-y)] scroll-mt-24">
        <div className="wrap">
          <h2 className="font-display font-bold tracking-[-0.03em] text-white" style={h2}>Elegí cómo querés volver a tu centro</h2>
          <div className="mt-8 flex justify-center">
            <div className="club-seg">
              <style>{`.club-seg .seg{background:#ffffff;box-shadow:inset 0 0 0 1px #094372}.club-seg .seg-btn{color:#094372}.club-seg .seg-btn[aria-checked="true"]{background:#66CC99;color:#094372}`}</style>
              <Segmented label="Moneda" value={moneda} onChange={(v) => setMoneda(v as 'ARS' | 'USD')} options={[{ id: 'ARS', label: 'Argentina (ARS)' }, { id: 'USD', label: 'Resto del mundo (USD)' }]} />
            </div>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {planes.map((pl) => (
              <article key={pl.n} className={`flex flex-col rounded-[22px] border-2 p-6 ${pl.badge ? 'border-white bg-[#094372] text-white' : 'border-[#094372] bg-white text-[#094372]'}`}>
                {pl.badge && <span className="inline-flex w-fit rounded-full bg-white px-5 py-2 text-small font-bold text-[#094372]">{pl.badge}</span>}
                <h3 className="mt-1 font-display text-h4 font-bold">{pl.n}</h3>
                <p className="mt-4 font-display text-stat font-bold leading-none tracking-[-0.04em]">{pl.p}</p>
                <p className="mt-1 text-small opacity-75">{pl.per}</p>
                {'sub' in pl && <p className="mt-3 text-small font-bold">{pl.sub}</p>}
                <ul className="mt-6 grid gap-3 text-body leading-relaxed">{pl.items.map((x, i) => <li key={i} className="flex gap-3"><Check size={18} aria-hidden className="mt-1 flex-none" /><span>{x}</span></li>)}</ul>
                <a href={pl.href} className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#66CC99] px-6 py-3 font-bold text-[#094372]">{pl.cta} <ArrowRight size={18} aria-hidden /></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15 · Garantía */}
      <section className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-5">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>15 días para probarlo, sin riesgo</h2>
        </div>
        <p className="col-span-12 text-reading leading-relaxed text-ink-2 lg:col-span-6 lg:col-start-7">Entrá, mirá los cursos, sumate los jueves y trazás. Si en 15 días sentís que no es para vos, <b className="text-ink">te devolvemos el 100%.</b> Vale para los tres planes.</p>
      </section>

      {/* 16 · Preguntas frecuentes (mismo estilo que la home) */}
      <section aria-labelledby="club-faq" className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[14svh]">
        <h2 id="club-faq" className="h-section col-span-12 lg:col-span-4" style={{ fontSize: 'clamp(29px, calc(6.4vw - 11px), 93px)' }}>Preguntas frecuentes</h2>
        <div className="col-span-12 lg:col-span-8"><Accordion items={FAQ} pagina="club" /></div>
      </section>

      {/* 17 · Cierre */}
      <section className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-7">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Todo empieza en el centro.</h2>
          <p className="mt-6 max-w-[60ch] text-reading leading-relaxed text-ink-2">Podés seguir buscando afuera la próxima propuesta. O podés apoyar la punta del compás en el centro del papel y empezar por vos.</p>
          <p className="mt-4 font-display text-reading font-bold text-ink">Los jueves te esperamos con Monique.</p>
          <a href={CTA} className="btn btn-primary mt-8 inline-flex">Quiero volver a mi centro <ArrowRight size={18} aria-hidden /></a>
        </div>
        <div className="col-span-12 lg:col-span-5">
          <div className="aspect-square w-full"><Torbellino /></div>
        </div>
      </section>
    </>
  );
}
