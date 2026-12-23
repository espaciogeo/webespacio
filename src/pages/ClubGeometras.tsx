// /club-de-geometras/ · oferta del Club de Geómetras (texto de Pablo, 26/11/2026; precios y links confirmados por Pablo el 04/12 y 05/12/2026).
// Fuera del menú. Las fotos marcadas quedan como recuadros hasta que lleguen.
import { useEffect, useState, type ReactElement, type ReactNode } from 'react';
import { ArrowRight, Check, Minus, Mail, Video as VideoIcon, Layers, BookOpen, Clock } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { testimonios } from '../content';
import { Accordion, Video } from '../components/site/Bits';
import { Img } from '../lib/Img';
import { useBonosClub } from '../lib/bonosClub';
import { Segmented } from '../components/site/Blocks';
import { Abanico } from '../components/site/Programa';
import { Torbellino } from '../components/site/Torbellino';
import type { PageData } from '../types';

const CTA = '#precios';
const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.02 } as const;
const lista = 'mt-5 grid gap-2.5 text-[17px] leading-relaxed text-ink-2';

const CURSOS = [
  { corto: 'Trazos I', foto: 'trazo-compas', t: 'Curso 1 · Trazos: Re-conociendo tu Campo de Potencial', tag: 'La base, todos empiezan acá', img: '/img/curso-trazos-reconociendo-800.webp', optativo: false,
    items: [
      <><b>Trazás los polígonos paso a paso, sin medir</b>, solo con compás y regla, a partir de la Vesica Piscis.</>,
      <><b>Conocés el significado de cada número y cada figura.</b></>,
      <><b>Creás tus propios mandalas.</b></>,
      <><b>Aprendés a leer tus trazos</b>: qué dicen de vos las formas, los colores y las cantidades.</>,
    ],
    para: <>tener una práctica propia que <b>te devuelve al centro</b>, y <b>ver lo que te pasa a través de lo que trazás.</b></> },
  { corto: 'Construcciones', foto: 'construccion-manos', t: 'Curso 2 · Construcciones: Los Sólidos Platónicos y la Estrella Madre', tag: '', img: '/img/curso-solidos-platonicos-estrella-madre-800.webp', optativo: false,
    items: [
      <><b>Construís los 5 sólidos platónicos en 2D y en 3D</b>, y <b>su relación con fuego, tierra, aire, agua y éter.</b></>,
      <><b>Trazás el cubo de Metatrón</b> y <b>construís la estrella madre.</b></>,
    ],
    para: <>construir con las manos es <b>una meditación activa</b>, y <b>estas figuras son las herramientas que vas a usar en tu casa y en tu energía.</b></> },
  { corto: 'Trazos II', foto: 'trazo-toro', t: 'Curso 3 · Trazos: Expandiendo tu Campo Energético', tag: 'Optativo', img: '/img/curso-trazos-expandiendo-800.webp', optativo: true,
    items: [
      <><b>La proporción áurea</b>: en la naturaleza, en el cuerpo y en el arte, y cómo trazarla.</>,
      <>Construcciones más complejas, como el <b>Laberinto de Chartres.</b></>,
    ],
    para: <>llevar tu práctica más profundo y <b>entender el orden que se repite en todo lo vivo.</b></> },
  { corto: 'Vector Equilibrio', foto: 'taller-octaedros', t: 'Curso 4 · Construcciones: Construyendo el Vector Equilibrio', tag: 'Optativo', img: '/img/curso-construyendo-vector-equilibrio-800.webp', optativo: true,
    items: [
      <><b>Construís el Vector Equilibrio</b>, que contiene a todos los sólidos.</>,
      <>Entendés su movimiento y su relación con el toroide.</>,
    ],
    para: <>dominar la construcción más completa y <b>entender cómo se relacionan todas las formas.</b></> },
  { corto: 'Armonización de Espacios', foto: 'home-pilar-armonizacion', t: 'Curso 5 · Armonización de Espacios', tag: 'Optativo', img: '/img/curso-armonizacion-de-espacios-800.webp', optativo: true,
    items: [
      <><b>Aprendés a leer los espacios</b> donde vivís y trabajás.</>,
      <>Ves principios de arquitectura sagrada, radiaciones telúricas y Feng Shui aplicados a tu casa.</>,
      <>Aprendés dónde y cómo ubicar las construcciones para <b>activar o calmar un ambiente.</b></>,
    ],
    para: <>entender por qué un lugar de tu casa "no fluye" y <b>saber qué hacer.</b></> },
  { corto: 'Medicina de las Formas', foto: 'home-pilar-medicina', t: 'Curso 6 · Medicina de las Formas', tag: 'Optativo', img: '/img/curso-medicina-de-las-formas-800.webp', optativo: true,
    items: [
      <><b>Conocés tus 3 cuerpos de energía</b>: electromagnético, gravitacional y de potencial.</>,
      <>Trabajás los centros de energía con sus formas, colores y sonidos.</>,
    ],
    para: <>tener <b>herramientas propias que cuiden tu energía y la de los tuyos.</b> Es un complemento para tu bienestar y no reemplaza ninguna consulta médica.</> },
];

const DIFERENCIAS: { Ic: LucideIcon; txt: ReactNode }[] = [
  { Ic: VideoIcon, txt: <><b>Acompañamiento en vivo:</b> cada semana trazás con Monique, y además tenés los 6 cursos grabados para avanzar a tu ritmo.</> },
  { Ic: Mail, txt: <><b>Respuestas cuando te trabás:</b> escribís por correo y te responde nuestro equipo de formadores.</> },
  { Ic: Layers, txt: <><b>Un camino completo:</b> 4 pilares en 6 cursos, de tu centro a tu cabeza, a tu casa y a tu energía.</> },
  { Ic: BookOpen, txt: <><b>Conocimiento con fundamento:</b> sabiduría ancestral, enseñada en orden desde 2014.</> },
  { Ic: Clock, txt: <><b>Una práctica semanal</b> que se vuelve parte de tu vida.</> },
  { Ic: Check, txt: <><b>Por lo que cuesta un solo curso grabado de dibujo,</b> acá tenés las clases en vivo y los 6 cursos.</> },
];

function Bono({ children }: { children: ReactNode }) { return <>{children}</>; }
const esBono = (x: ReactElement) => x.type === Bono;

// Reloj de los bonos: días, horas, minutos y segundos que le quedan a esta persona
function Reloj({ ms }: { ms: number }) {
  const s = Math.floor(ms / 1000);
  const n: [number, string][] = [[Math.floor(s / 86400), 'días'], [Math.floor(s / 3600) % 24, 'horas'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'seg']];
  return (
    <div role="timer" aria-label={`Quedan ${n[0][0]} días y ${n[1][0]} horas`} className="flex flex-none gap-2">
      {n.map(([v, t]) => (
        <span key={t} aria-hidden className="grid w-[58px] justify-items-center rounded-[14px] bg-[#094372] py-2 text-white">
          <b className="font-display text-[24px] font-bold leading-none tabular-nums">{String(v).padStart(2, '0')}</b><span className="mt-1 text-[12px]">{t}</span>
        </span>
      ))}
    </div>
  );
}

const ITEMS_MENSUAL = [
  <>Trazás <b>en vivo con Monique</b> todos los jueves, con grabación</>,
  <>Arrancás con <b>Trazos I</b> y <b>cada 2 meses</b> se habilita el siguiente curso de tu camino</>,
  <>La Travesía de regalo el primer mes</>,
  <>Comunidad de geómetras, grupo privado de WhatsApp</>,
  <>Pagás de a poco, mes a mes</>,
  <>Cancelás cuando quieras</>,
];

// Los marcados con key="bono" son de miembro fundador: se van cuando a la persona se le vencen sus 4 días (lib/bonosClub.ts)
const ITEMS_ANUAL = [
  <><b>Todo lo del plan mensual</b>, con <b>La Travesía</b> incluida</>,
  <><b>Los 6 cursos habilitados desde el primer día</b></>,
  <Bono key="bono-seminario"><b>Seminario virtual en vivo "Activando tu Campo de Potencial" de regalo</b></Bono>,
  <><b>3 meses extra sin costo</b>: 15 meses de Club, sin aumentos</>,
  <Bono key="bono-libro"><b>Primeras 10 personas:</b> <b>el libro Geometría Sagrada</b> de regalo, con envío gratis a cualquier parte del mundo</Bono>,
];

const ITEMS_CLASE = [
  <><b>Una clase en vivo del Club</b>, un jueves a las 16 hs (Argentina)</>,
  <>Trazás <b>paso a paso con Monique</b>, con tu compás y tu papel</>,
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
  // De la encuesta "Mi año con la Geometría Sagrada" (21/12/2026): todas las personas dieron permiso; firma como la pidió cada una.
  { texto: 'Antes de la Formación yo me estaba apagando; hoy volví a tener confianza.', nombre: 'Paola G. Pastrana', lugar: 'Argentina' },
  { texto: 'Estaba perdida, no sabía bien quién era. Hoy sé quién soy, qué quiero y qué me da alegría.', nombre: 'Andrea Garay', lugar: 'Argentina' },
  { texto: 'Antes vivía en automático y actuaba según lo que opinaban los demás. Hoy vivo en el presente y tomo decisiones según lo que yo siento.', nombre: 'S. T.', lugar: 'Argentina' },
  { texto: 'Hoy estoy en calma, feliz y vislumbrando un maravilloso futuro. En mi casa llegó la calma y el diálogo sincero.', nombre: 'Graciela Noemí Pérez', lugar: 'Argentina' },
  { texto: 'Antes leía sobre geometría sagrada; hoy la aplico en protocolos de sesiones, armonización de espacios, terapia holística y talleres vivenciales.', nombre: 'Marcela Fernández', lugar: 'Argentina' },
  { texto: 'Antes tenía muchos miedos. Hoy confío en mí y me atrevo.', nombre: 'Zunilda', lugar: 'Argentina' },
  { texto: 'Admiro la perseverancia, la innovación y la seriedad con que se tratan todos los temas.', nombre: 'M. G.', lugar: 'Argentina' },
  { texto: 'Las explicaciones son excelentes, y el acompañamiento y los cambios que se van dando en nuestras vidas son maravillosos.', nombre: 'L. F.', lugar: 'Colombia' },
  { texto: 'Antes vivía estresada; hoy estoy más centrada. Lo hacéis cercano, pero profundo.', nombre: 'M. C. G. M.', lugar: 'España' },
  { texto: 'Aprendemos a mirar con otros ojos y a relacionarnos con nuestro entorno, con las personas y con nosotros mismos con mayor conciencia y presencia.', nombre: 'Leticia Cabrera Tapia', lugar: 'México' },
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
const ZONAS: [string, string, string][] = [
  ['Argentina', 'ar', 'America/Argentina/Buenos_Aires'], ['Uruguay', 'uy', 'America/Montevideo'], ['Paraguay', 'py', 'America/Asuncion'], ['Brasil', 'br', 'America/Sao_Paulo'],
  ['Chile', 'cl', 'America/Santiago'], ['Bolivia', 'bo', 'America/La_Paz'], ['Venezuela', 've', 'America/Caracas'], ['Colombia', 'co', 'America/Bogota'], ['Perú', 'pe', 'America/Lima'],
  ['Ecuador', 'ec', 'America/Guayaquil'], ['Panamá', 'pa', 'America/Panama'], ['Costa Rica', 'cr', 'America/Costa_Rica'], ['Guatemala', 'gt', 'America/Guatemala'], ['México', 'mx', 'America/Mexico_City'],
  ['Rep. Dom.', 'do', 'America/Santo_Domingo'], ['Puerto Rico', 'pr', 'America/Puerto_Rico'], ['Canadá', 'ca', 'America/Toronto'],
  ['EE. UU. este', 'us', 'America/New_York'], ['EE. UU. centro', 'us', 'America/Chicago'], ['EE. UU. montaña', 'us', 'America/Denver'], ['EE. UU. oeste', 'us', 'America/Los_Angeles'],
  ['Portugal', 'pt', 'Europe/Lisbon'], ['Reino Unido', 'gb', 'Europe/London'], ['España', 'es', 'Europe/Madrid'], ['Francia', 'fr', 'Europe/Paris'], ['Italia', 'it', 'Europe/Rome'], ['Alemania', 'de', 'Europe/Berlin'],
];

// Próximo jueves a las 16:00 de Buenos Aires (sin horario de verano: 19:00 UTC).
function proximoJueves16BA(desde: Date): Date {
  const d = new Date(Date.UTC(desde.getUTCFullYear(), desde.getUTCMonth(), desde.getUTCDate(), 19, 0, 0));
  d.setUTCDate(d.getUTCDate() + ((4 - d.getUTCDay() + 7) % 7));
  if (d.getTime() <= desde.getTime()) d.setUTCDate(d.getUTCDate() + 7);
  return d;
}

// Ordenados de la hora más temprana a la más tarde, con las banderitas (Pablo, 22/12/2026).
function HorariosClub() {
  const [grupos, setGrupos] = useState<[string, [string, string][]][]>([]);
  useEffect(() => {
    const calc = () => {
      const fecha = proximoJueves16BA(new Date());
      const mapa = new Map<string, [string, string][]>();
      for (const [pais, cod, zona] of ZONAS) {
        const hora = new Intl.DateTimeFormat('es', { timeZone: zona, hour: '2-digit', minute: '2-digit', hour12: false }).format(fecha);
        mapa.set(hora, [...(mapa.get(hora) ?? []), [pais, cod]]);
      }
      setGrupos([...mapa.entries()].sort(([a], [b]) => a.localeCompare(b)));
    };
    calc();
    const t = setInterval(calc, 5 * 60 * 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <ul className="mt-3 text-[14px] leading-snug text-white/85">
      {grupos.map(([h, paises]) => (
        <li key={h} className="flex gap-4 border-t border-white/15 py-2">
          <span className="w-[46px] flex-none font-display text-[15px] font-semibold text-white">{h}</span>
          <span className="flex flex-wrap gap-x-3 gap-y-1">{paises.map(([p, c]) => <span key={p} className="inline-flex items-center gap-1.5 whitespace-nowrap"><img src={`https://flagcdn.com/w40/${c}.png`} alt="" width={18} height={12} loading="lazy" className="h-3 w-[18px] rounded-[2px] object-cover" />{p}</span>)}</span>
        </li>
      ))}
    </ul>
  );
}

// Opiniones de la encuesta "Mi año con la Geometría Sagrada" (21/12/2026), debajo de la clase de los jueves.
const OPINIONES = [
  { texto: '¡Animate! Es una formación íntegra, profesional y amorosa. Todo está cuidado; hay una comunidad que quiere transmitir este conocimiento de manera muy clara, con sabiduría y con alegría.', nombre: 'Cecilia Vigliano', lugar: 'Argentina', quien: 'Socia del Club' },
  { texto: 'Me gusta la calidez del equipo y la seriedad. Se nota la dedicación y el trabajo. Muy bueno el acompañamiento, el Club de Geómetras y cómo se renuevan.', nombre: 'Graciela Duret', lugar: 'Argentina', quien: 'Alumna de la Formación' },
  { texto: 'Antes de la Formación buscaba incesantemente afuera. Hoy entiendo que todas las respuestas ya están adentro.', nombre: 'Andrea Sessler', lugar: 'Chile', quien: 'Alumna de la Formación' },
  { texto: 'Antes estaba a merced del afuera; hoy puedo sostenerme y verme con más claridad.', nombre: 'Alejandra Selvaggi', lugar: 'Argentina', quien: 'Formadora certificada' },
];

// "Elegí por dónde empezar": según lo que toca la persona aparece su camino, el tiempo y lo que se lleva.
// Cada curso dura 2 meses; las clases en vivo son una por semana (se cuentan 4 por mes).
const CAMINOS: { t: string; cursos: number[]; lograr: ReactNode; tiempo: string }[] = [
  { t: 'Ordenar mis pensamientos', cursos: [0, 2], lograr: <><b>Tenés tu propia práctica de trazo</b> para bajar el ruido cuando lo necesitás, y aprendés a leer en tus mandalas lo que te está pasando.</>, tiempo: '2 meses para crear tu práctica de trazo y 2 para llevarla más profundo.' },
  { t: 'Que mi casa me descanse', cursos: [0, 1, 4], lograr: <><b>Aprendés a leer tu casa</b>: por qué un ambiente no fluye y dónde ubicar cada construcción para activarlo o calmarlo.</>, tiempo: '2 meses para integrar la Geometría Sagrada en tu vida, 2 para aprender a construirla y 2 para aplicarla en tu casa.' },
  { t: 'Cuidar mi energía y la de los míos', cursos: [0, 1, 5], lograr: <><b>Cuidás tu energía y la de los tuyos</b> con herramientas propias.</>, tiempo: '2 meses para integrar la Geometría Sagrada en tu vida, 2 para aprender a construirla y 2 para aplicarla en tu energía y la de los tuyos.' },
  { t: 'Todo', cursos: [0, 1, 2, 3, 4, 5], lograr: <><b>Recorrés los 4 pilares completos</b>: tu práctica de trazo, tu casa y tu energía.</>, tiempo: '2 meses por cada uno de los 6 cursos.' },
];
function Caminos() {
  const [k, setK] = useState(0);
  const c = CAMINOS[k], meses = c.cursos.length * 2;
  return (
    <div className="mt-9">
      <div role="radiogroup" aria-label="Qué querés lograr" className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {CAMINOS.map((x, i) => (
          <button key={x.t} type="button" role="radio" aria-checked={k === i} onClick={() => setK(i)}
            className={`flex min-h-[64px] items-center gap-3 rounded-[18px] px-5 py-3 text-left font-display text-[17px] font-semibold leading-tight transition-colors ${k === i ? 'bg-[#66CC99] text-[#094372]' : 'text-white ring-1 ring-inset ring-white/35 hover:bg-white/10'}`}>
            <span className={`grid h-5 w-5 flex-none place-items-center rounded-full ring-2 ring-inset ${k === i ? 'ring-[#094372]' : 'ring-white/60'}`} aria-hidden="true">{k === i && <i className="h-2 w-2 rounded-full bg-[#094372]" />}</span>{x.t}
          </button>
        ))}
      </div>
      <div key={k} className="fc-abre club-claro mt-4 rounded-[24px] bg-white p-6 text-ink sm:p-9" aria-live="polite">
        <p className="kicker">Tu camino</p>
        <ol className={`mt-4 grid gap-3 ${c.cursos.length > 3 ? 'grid-cols-2 md:grid-cols-3 lg:grid-cols-6' : c.cursos.length === 2 ? 'sm:grid-cols-2 lg:max-w-[66%]' : 'sm:grid-cols-3'}`}>
          {c.cursos.map((n, i) => (
            <li key={n} className="relative">
              <img src={CURSOS[n].img} alt="" className="aspect-video w-full rounded-[14px] object-cover" />
              <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-[13px] font-medium text-[#094372]">Meses {i * 2 + 1} y {i * 2 + 2}</span>
              <p className="mt-2 font-display text-[16px] font-semibold leading-tight text-ink">{CURSOS[n].corto}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8 grid gap-7 border-t hairline pt-7 md:grid-cols-3">
          <div><p className="font-display text-[18px] font-semibold text-ink">Qué vas a lograr</p><p className="mt-2 text-[16px] leading-relaxed text-ink-2">{c.lograr}</p></div>
          <div><p className="font-display text-[18px] font-semibold text-ink">Tiempo estimado: {meses} meses</p><p className="mt-2 text-[16px] leading-relaxed text-ink-2">{c.tiempo}</p></div>
          <div>
            <p className="font-display text-[18px] font-semibold text-ink">Lo que te llevás en ese tiempo</p>
            <ul className="mt-2 grid gap-1.5 text-[16px] leading-snug text-ink-2">
              {[`${c.cursos.length} cursos completos, con sus cuadernillos`, `Unas ${meses * 4} clases en vivo con Monique`, `${meses} experiencias, una nueva cada mes`, 'La comunidad de geómetras'].map((x) => <li key={x} className="flex gap-2"><Check size={17} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" />{x}</li>)}
            </ul>
          </div>
        </div>
        <a href={CTA} className="btn btn-primary mt-8 inline-flex">Quiero este camino <ArrowRight size={18} aria-hidden /></a>
      </div>
    </div>
  );
}

// Bonos apilados: imagen, qué es y su valor (solo los valores confirmados). Van debajo de la imagen del paquete completo.
// PENDIENTE: valor en dinero de los cursos, La Travesía y el seminario. Los pasa Pablo.
const BONOS: { img: string; t: string; x: string; para: string }[] = [
  { img: 'curso-trazos-reconociendo', t: 'Los 6 cursos de nuestra formación', x: 'Los tenés mientras seas parte del Club.', para: 'Adentro del Club' },
  { img: 'home-manifiesto', t: 'La Travesía: 4 encuentros en vivo con Pablo', x: 'Por Zoom, los miércoles a las 19:30 (hora Argentina). Para cerrar el 2026 y proyectar tu 2027 con intención. Quedan grabados.', para: 'De regalo' },
  { img: 'libro-presentacion', t: 'Nuestro libro Geometría Sagrada', x: 'Para las primeras 10 personas que elijan el plan anual, con envío gratis a cualquier parte del mundo.', para: 'De regalo, plan anual' },
  { img: 'taller-monique', t: 'Experiencias presenciales', x: 'Descuento en nuestros talleres y retiros.', para: '25% de descuento' },
  { img: 'home-pilar-medicina', t: 'Si después querés seguir con la formación', x: 'Descontás parte de lo que pagaste en el Club.', para: 'Se descuenta' },
];

// Ítem con check para listas de tarjetas.
function Item({ children }: { children: ReactNode }) {
  return <li className="flex gap-3"><Check size={18} aria-hidden className="mt-1 flex-none text-[#66CC99]" /><span>{children}</span></li>;
}

// Checkout propio (21/12/2026). La carta (/club-de-geometras/carta/) sigue con los links de pago directos: Pablo la dejó como está.
const PRODUCTO_POR_PLAN = ['club-clase', 'club-geometras', 'club-anual'];

export default function ClubGeometras({ carta = false }: { page?: PageData; carta?: boolean }) {
  const [moneda, setMoneda] = useState<'ARS' | 'USD'>('ARS');
  const { resta, vencidos } = useBonosClub();
  const planes = PRECIOS[moneda].map((p) => (vencidos ? { ...p, items: p.items.filter((x) => !esBono(x)) } : p)).map((pl, i) => (carta ? pl : { ...pl, href: `/checkout/?p=${PRODUCTO_POR_PLAN[i]}&r=${moneda === 'ARS' ? 'ar' : 'usd'}` }));
  return (
    <div className="club-pag">
      {/* 1 · Inicio */}
      <section className="wrap pb-[8svh] tope">
        <div className="grid grid-cols-12 items-start gap-x-6 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <p className="kicker">Aprendé Geometría Sagrada, en vivo, por Zoom y con Monique Dumoulin, y el equipo.</p>
            <h1 className="display mt-5" style={{ fontSize: 'var(--fs-article)', lineHeight: 1.02, textWrap: 'balance' }}>La Geometría Sagrada te devuelve a tu centro.</h1>
            <p className="mt-4 text-reading italic text-ink-2">Y desde tu centro, todo se ordena.</p>
            <p className="mt-6 font-bold text-[#094372]">Desde $57.000 / USD 57 por mes, con La Travesía de regalo</p>
            <a href={CTA} className="btn btn-primary mt-4 inline-flex">Quiero volver a mi centro <ArrowRight size={18} aria-hidden /></a>
          </div>
          <div className="col-span-12 flex flex-col items-center text-center lg:col-span-5">
            {/* PENDIENTE: video de venta, de 5 a 7 minutos. Mientras tanto va una foto. */}
            <div className="aspect-video w-full overflow-hidden rounded-[22px]"><Img name="taller-monique" alt="Monique Dumoulin en un taller" eager sizes="(min-width:1024px) 40vw, 100vw" className="h-full w-full object-cover object-[50%_30%]" /></div>
            <p className="mt-6 text-small text-ink-3">Pioneros desde 2014 en enseñar Geometría Sagrada online en español · Más de 10.000 estudiantes en más de 30 países · Más de 30 formadores certificados · Autores del libro Geometría Sagrada, #1 en ventas en España</p>
          </div>
        </div>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div className="flex flex-col items-center gap-3 text-center">
            <img src="/img/dibujo-cabeza-800.webp" alt="" aria-hidden="true" width={800} height={800} loading="lazy" className="h-28 w-28 object-contain" />
            <p className="text-reading leading-relaxed text-ink-2">Tu cabeza baja el ruido.</p>
            <p className="text-reading leading-relaxed text-ink">Todos los jueves a las <b>16 horas</b> (Argentina) <b>trazás en vivo con Monique</b>, paso a paso, con tu compás y tu papel. <a href="#horarios" className="text-small text-ink-3 underline underline-offset-4">Ver aquí los horarios</a></p>
          </div>
          <div className="flex flex-col items-center gap-3 text-center">
            <img src="/img/dibujo-casa-800.webp" alt="" aria-hidden="true" width={800} height={800} loading="lazy" className="h-28 w-28 object-contain" />
            <p className="text-reading leading-relaxed text-ink-2">Tu casa deja de agotarte.</p>
            <p className="text-reading leading-relaxed text-ink">Además, tenés <b>los 6 cursos</b> <b>que te acompañan</b> en nuestros <b>4 pilares</b>: <b>Trazos</b>, <b>Construcciones</b>, <b>Armonización de Espacios</b> y <b>Medicina de las Formas</b>.</p>
          </div>
          <div className="flex flex-col items-center gap-3 text-center">
            <img src="/img/dibujo-energia-800.webp" alt="" aria-hidden="true" width={800} height={800} loading="lazy" className="h-28 w-28 object-contain" />
            <p className="text-reading leading-relaxed text-ink-2">Tu energía deja de vaciarse.</p>
            <p className="text-reading leading-relaxed text-ink">No necesitás <b>saber dibujar</b>, <b>saber matemática</b> ni <b>tener experiencia previa del tema</b>. Tampoco es necesario que seas una persona hábil con las manos. <b>Lo único que importa son tus ganas de aprender.</b></p>
          </div>
        </div>
        <p className="mt-12 text-center text-[22px] leading-relaxed text-ink md:text-[25px]"><b>Y por primera vez, algo que empezás no se te cae a la semana: lo sostenés.</b></p>
        <CarruselClub />
      </section>

      {/* 3 · El problema (fondo azul) */}
      <section className="sec-azul border-t hairline py-[var(--section-y)]">
        <div className="wrap grid grid-cols-12 items-start gap-x-4 gap-y-8 text-white">
          <h2 className="col-span-12 font-display font-bold tracking-[-0.03em]" style={h2}>Vivís para afuera.<br />Y en algún momento te quedaste sin centro.</h2>
          <div className="col-span-12 text-reading leading-relaxed text-white/85 lg:col-span-6">
            <p>Abrís los ojos y lo primero que mirás es <b>el celular.</b><br /><b>La cabeza arranca antes que vos.</b> <b>Y no frena ni cuando querés dormir.</b><br /><b>Tu casa, que tendría que sostenerte, te cansa.</b><br />Das, resolvés, acompañás. <b>A la noche no queda nada para vos.</b></p>
            <p className="mt-6">Entonces <b>buscás</b> <i className="text-white">un curso, un taller, una técnica nueva, un video a la medianoche.</i> Te entusiasmás unos días de la semana y <b>todo vuelve a ser como antes.</b></p>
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
          <p className="mt-6 text-reading leading-relaxed text-ink-2">Toda Geometría Sagrada empieza igual: <b>apoyás la punta del compás en un punto.</b> Ese punto es el centro.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2"><b>De ahí sale el primer círculo, y del primer círculo, todo lo demás.</b></p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Cuando trazás, a vos te pasa lo mismo. <b>La atención vuelve a un solo punto.</b> La respiración baja. El ruido se aleja, círculo por círculo.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Y lo que queda en el papel <b>te muestra algo de vos</b>:<br />en las formas, en los colores, en las cantidades.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Es lo que en el <b>Espacio</b> llamamos <b>Geometría Sagrada</b> <i className="text-ink">Aplicada</i>: un conocimiento de miles de años, el mismo que está en los templos, en las catedrales y en la naturaleza, <b>ordenado paso a paso</b>, <b>para que lo aprendas haciendo</b>, <b>con personas reales que te acompañan</b>.</p>
          <p className="mt-4 font-display text-reading font-bold text-ink"><i>En un mundo cada vez más artificial, es algo real, hecho por vos, sobre papel.</i></p>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:self-center">
          <div className="aspect-square w-full overflow-hidden rounded-[18px]"><Img name="trazo-toro" alt="Tubo toro de Geometría Sagrada trazado a mano" sizes="(min-width:1024px) 33vw, 100vw" className="h-full w-full object-cover" /></div>
        </div>
      </section>

      {/* 5 · Lo que cambia */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Lo que cambia cuando volvés a tu centro</h2>
        <div className="mt-9 grid gap-5 md:grid-cols-3">
          {([
            ['trazo-compas', 'dibujo-cabeza', 'Tu cabeza', [<><b>Una hora por semana</b> que te baja el ritmo y te devuelve la concentración.</>, <>Ves en el papel <b>lo que te está pasando</b>, y lo ordenás.</>]],
            ['fp-armonizacion', 'dibujo-casa', 'Tu casa', [<>Entendés <b>por qué hay un cuarto donde no descansás</b> o un rincón donde nadie se queda.</>, <>Sabés qué hacer para que tu casa <b>te sostenga en lugar de agotarte.</b></>]],
            ['octaedros', 'dibujo-energia', 'Tu energía', [<><b>Herramientas propias</b> para cuidar tus cuerpos de energía en el día a día, y para usarlas con las personas que querés.</>]],
          ] as [string, string, string, ReactNode[]][]).map(([img, dib, t, xs]) => (
            <article key={t} className="overflow-hidden rounded-[22px] bg-paper shadow-[inset_0_0_0_1px_var(--line-2)]">
              <div className="relative aspect-[16/8]">
                <Img name={img} alt="" sizes="(min-width:768px) 30vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
                <span className="absolute -bottom-9 left-6 grid h-[72px] w-[72px] place-items-center rounded-full bg-paper shadow-[0_6px_20px_rgb(9_67_114/0.18)]"><img src={`/img/${dib}-800.webp`} alt="" className="h-14 w-14 object-contain" /></span>
              </div>
              <div className="p-6 pt-12">
                <h3 className="font-display text-[21px] font-semibold tracking-[-0.02em] text-ink">{t}</h3>
                <ul className="mt-3 grid gap-2 text-[16px] leading-relaxed text-ink-2">{xs.map((x, i) => <Item key={i}>{x}</Item>)}</ul>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-8 font-display text-reading font-bold text-ink">Y lo más importante: esta vez lo sostenés. Un día fijo por semana, Monique guiándote y un camino claro.</p>
      </section>

      {/* 6 · Qué es el Club (fondo azul) */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <div className="grid grid-cols-12 items-start gap-x-4 gap-y-10">
            <div className="col-span-12 lg:col-span-6">
              <h2 className="font-display font-bold tracking-[-0.03em] text-white" style={h2}>Tu jueves con Monique, el equipo y los 4 pilares en tus manos.</h2>
              <p className="mt-6 text-reading leading-relaxed text-white/85"><b>Todos los jueves nos juntamos a trazar en vivo con Monique y el equipo.</b> Te conectás por Zoom a las 16 horas de Argentina.</p>
              <p className="mt-2 text-[16px] leading-relaxed text-white/70">¿No podés ese día? La clase queda grabada para que la traces cuando quieras.</p>
              <ul className="mt-6 grid gap-3 text-[17px] leading-relaxed text-white/85">
                <Item><b>Los 6 cursos que te enseñan nuestros 4 pilares</b>, con sus cuadernillos. Son la base sobre la que se forman nuestros geómetras, abiertos para que los apliques en vos, en tu casa y en tu energía.</Item>
                <Item><b>Una experiencia nueva cada mes</b>, con su material de trabajo.</Item>
                <Item><b>Una comunidad de geómetras</b> de distintos países que practica con vos.</Item>
              </ul>
              <p className="mt-6 text-[15px] text-white/70">Todo es online. La práctica es tuya, en papel y con tus manos.</p>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <p className="font-display text-[21px] font-semibold leading-tight text-white">Mirá la grabación de una de nuestras clases</p>
              <p className="mb-4 mt-1 text-[16px] text-white/75">Lo mismo, pero por Zoom.</p>
              <Video provider="youtube" id="xtPz5DKA6Tc" title="Encuentro abierto del Club de Geómetras" />
              <div id="horarios" className="mt-8 scroll-mt-24">
                <p className="font-display text-[17px] font-semibold text-white">A qué hora es los jueves en tu país</p>
                <HorariosClub />
              </div>
            </div>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {OPINIONES.map((t) => (
              <figure key={t.nombre} className="m-0 flex flex-col rounded-[20px] bg-white/10 p-5 ring-1 ring-white/15">
                <blockquote className="m-0 text-[15px] leading-relaxed text-white/90">“{t.texto}”</blockquote>
                <figcaption className="mt-auto pt-4 text-[13px] text-white/70"><span className="flex items-center gap-1.5 font-display text-[15px] font-semibold text-white"><img src={`https://flagcdn.com/w40/${codigoPais(t.lugar)}.png`} alt={t.lugar} width={18} height={12} loading="lazy" className="h-3 w-[18px] rounded-[2px] object-cover" />{t.nombre}</span>{t.quien}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7 · Los 6 cursos */}
      <section className="wrap py-[var(--section-y)]">
        <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Los 4 pilares, en 6 cursos</h2>
        <p className="mt-4 max-w-[60ch] text-reading leading-relaxed text-ink-2"><b>Cada curso dura 2 meses</b> y te deja una práctica que seguís aplicando. Tocá cada uno para ver para qué te sirve.</p>
        <Abanico hojas={CURSOS.map((c, i) => ({ sobre: `Curso ${i + 1}`, corto: c.corto, breve: ['La base de todo', 'Sólidos en 3D', 'Espirales y laberintos', 'La forma en equilibrio', 'Leer y equilibrar espacios', 'Terapias complementarias'][i], foto: c.foto, t: c.t, tag: c.tag, items: c.items, para: c.para }))} />
      </section>

      {/* 8 · Tu camino (fondo azul) */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <h2 className="font-display font-bold tracking-[-0.03em] text-white" style={h2}>Elegí por dónde empezar</h2>
          <p className="mt-4 max-w-[70ch] text-reading leading-relaxed text-white/85">Todos los caminos salen del centro. ¿Qué querés lograr?</p>
          <Caminos />
        </div>
      </section>

      {/* 9 · Quiénes somos */}
      <section className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-6">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Aprendé en la fuente.</h2>
          <p className="mt-6 text-reading leading-relaxed text-ink-2">En <b>2014</b>, <b>Monique Dumoulin</b>, <b>arquitecta de la UBA</b> y <b>Formadora Geómetra</b> con <span>más de 20 años en este conocimiento</span>, fundó el <b>Espacio de Geometría Sagrada</b> con una misión: <b>compartir y multiplicar</b> <b>la Geometría Sagrada.</b></p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">En ese momento casi no había voces que la enseñaran en español, así que decidimos empezar a enseñarla online, con orden, profundidad y fundamento. Pasamos de una mesa chiquita a una mesa virtual in-phi-nita, donde hoy trazan personas de más de 30 países.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Hoy, junto a <b>Pablo</b> Pettinaroli, diseñador multimedial y autor del podcast "Manual para Sobrevivientes", seguimos llevando la Geometría Sagrada cada vez a más personas.</p>
          <ul className={lista}>
            <Item>Más de <b>10.000 estudiantes</b> en más de <b>30 países</b></Item>
            <Item>Más de <b>30 formadores certificados</b></Item>
            <Item>El libro <i>Geometría Sagrada. Un camino de redescubrimiento personal</i>, <b>#1 en ventas en España</b></Item>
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
        <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DIFERENCIAS.map(({ Ic, txt }, i) => (
            <div key={i} className="flex gap-4 rounded-[18px] bg-paper p-5 shadow-[inset_0_0_0_1px_var(--line-2)]">
              <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-[#094372] text-white"><Ic size={20} aria-hidden /></span>
              <p className="text-[16px] leading-relaxed text-ink-2">{txt}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 11 · Para quién es (fondo azul) */}
      <section className="sec-azul border-t hairline py-[var(--section-y)]">
        <div className="wrap">
          <div className="mx-auto grid max-w-[1060px] gap-5 lg:grid-cols-2">
            <div className="club-claro rounded-[24px] bg-white p-7 sm:p-9">
              <h2 className="font-display text-[clamp(24px,2vw,30px)] font-semibold tracking-[-0.02em] text-ink">Es para vos si:</h2>
              <ul className="mt-5 grid gap-3 text-[17px] leading-relaxed text-ink-2">
                <Item><b>Sentís que vivís para afuera</b> y querés volver a tu centro.</Item>
                <Item>Probaste muchas cosas y <b>ninguna se sostuvo.</b></Item>
                <Item>Querés <b>un día fijo por semana</b> que sea para vos.</Item>
                <Item>Querés <b>una práctica concreta, con tus manos.</b></Item>
                <Item>Querés aprender Geometría Sagrada en serio, desde la base, y <b>aplicarla en vos, en tu casa y con los tuyos.</b></Item>
              </ul>
            </div>
            <div className="rounded-[24px] p-7 ring-1 ring-inset ring-white/40 sm:p-9">
              <h2 className="font-display text-[clamp(24px,2vw,30px)] font-semibold tracking-[-0.02em] text-white">No es para vos si:</h2>
              <ul className="mt-5 grid gap-3 text-[17px] leading-relaxed text-white/80">
                {[<><b>Buscás certificarte para trabajar con otros</b> (eso lo dan nuestras Formaciones y Especializaciones).</>, <>Esperás <b>resultados sin practicar.</b></>, <>Buscás <b>solo teoría</b>, sin trazar con tus manos.</>, <>No podés ni querés <b>un día fijo por semana</b> para vos.</>, <>Querés <b>una solución rápida</b>, sin constancia.</>].map((x, i) => (
                  <li key={i} className="flex gap-3"><Minus size={18} aria-hidden className="mt-1 flex-none text-white/60" /><span>{x}</span></li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-8 text-center text-reading text-white"><b>Mirás los cursos, trazás los jueves y lo llevás a tu vida.</b></p>
        </div>
      </section>

      {/* 13 · Inscribite hoy: la oferta apilada (imagen del paquete, cada bono con su foto y, al final, el total) */}
      <section className="wrap py-[var(--section-y)]">
        <div className="mx-auto max-w-[760px] text-center">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Inscribite hoy, comenzá cuando quieras.</h2>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Con el anual asegurás hoy este precio y arrancás cuando quieras: ahora o en marzo. Con el mensual pagás de a poco, mes a mes.</p>
        </div>
        {!vencidos && <img src="/img/club-pack-1600.webp" srcSet="/img/club-pack-800.webp 800w, /img/club-pack-1600.webp 1600w" sizes="(min-width:1100px) 960px, 92vw" width={1600} height={608} loading="lazy" alt="Las clases en vivo, los 6 cursos, La Travesía y el libro" className="mx-auto mt-8 w-full max-w-[960px]" />}
        <div className="mx-auto mt-8 max-w-[960px] overflow-hidden rounded-[24px] bg-paper shadow-[inset_0_0_0_1px_var(--line-2)]">
          {!vencidos && <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-b hairline px-6 py-5 sm:px-8">
            <div>
              <p className="font-display text-[clamp(20px,1.7vw,25px)] font-semibold leading-tight text-ink">Si entrás como miembro fundador, tenés estos bonos</p>
              <p className="mt-1.5 text-[16px] text-ink-2">Tenés 4 días desde tu primera visita.</p>
            </div>
            {resta !== null && <Reloj ms={resta} />}
          </div>}
          {!vencidos && <ul>
            {BONOS.map((b) => (
              <li key={b.t} className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b hairline px-6 py-4 sm:flex-nowrap sm:px-8">
                <span className="relative h-[72px] w-[96px] flex-none overflow-hidden rounded-[12px]"><img src={`/img/${b.img}-800.webp`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" /></span>
                <span className="min-w-0 flex-1 basis-[180px]"><span className="block font-display text-[18px] font-semibold leading-tight text-ink">{b.t}</span><span className="mt-1 block text-[15px] leading-snug text-ink-2">{b.x}</span></span>
                <span className="flex-none rounded-full bg-[#66CC99]/20 px-4 py-2 text-[14px] font-medium text-ink">{b.para}</span>
              </li>
            ))}
          </ul>}
          <div className="sec-azul flex flex-wrap items-center justify-between gap-x-8 gap-y-5 px-6 py-7 sm:px-8">
            <div>
              <p className="text-[16px] text-white/75">Plan anual: 15 meses de Club <s className="decoration-[var(--ochre)] decoration-2">{moneda === 'ARS' ? '$855.000' : 'USD 855'}</s></p>
              <p className="mt-1 font-display text-[clamp(30px,3.2vw,46px)] font-bold leading-none tracking-[-0.04em] text-white">{moneda === 'ARS' ? '$597.000' : 'USD 597'}</p>
              {!vencidos && <p className="mt-2 text-[16px] text-white">Cuando el reloj llega a cero, el libro, el seminario y los descuentos ya no están.</p>}
            </div>
            <a href={CTA} className="btn btn-primary !min-h-[60px] !px-8 !text-[18px]">Quiero mi lugar <ArrowRight size={20} aria-hidden /></a>
          </div>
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
          <div className="mx-auto mt-10 grid max-w-[1120px] gap-4 lg:grid-cols-3">
            {planes.map((pl) => (
              <article key={pl.n} className={`flex flex-col rounded-[22px] border-2 p-6 ${pl.badge ? 'border-white bg-[#094372] text-white' : 'border-[#094372] bg-white text-[#094372]'}`}>
                {pl.badge && <span className="inline-flex w-fit rounded-full bg-white px-5 py-2 text-small font-bold text-[#094372]">{pl.badge}</span>}
                <h3 className="mt-1 font-display text-h4 font-bold">{pl.n}</h3>
                <p className="mt-4 font-display text-[clamp(38px,3.6vw,54px)] font-bold leading-none tracking-[-0.04em]">{pl.p}</p>
                <p className="mt-1 text-small opacity-75">{pl.per}</p>
                {'sub' in pl && <p className="mt-3 text-small font-bold">{pl.sub}</p>}
                <ul className="mt-6 grid gap-2.5 pb-8 text-[16px] leading-relaxed">{pl.items.map((x, i) => <li key={i} className="flex gap-3"><Check size={18} aria-hidden className="mt-1 flex-none" /><span>{x}</span></li>)}</ul>
                <a href={pl.href} className="btn btn-primary mt-auto w-full justify-center">{pl.cta} <ArrowRight size={18} aria-hidden /></a>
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
        <p className="col-span-12 text-reading leading-relaxed text-ink-2 lg:col-span-6 lg:col-start-7">Entrá, mirá los cursos, sumate los jueves y trazás. Si en 15 días sentís que no es para vos, <b>te devolvemos el 100%.</b> Vale para el plan mensual y el anual. La clase de prueba no tiene devolución.</p>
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
    </div>
  );
}
