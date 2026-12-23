// Formación profesional (/formaciones/formacion-profesional/): página propia, orden definido por Pablo (20/10/2026).
// Textos tomados de la página vieja de WordPress y de admision.espaciodegeometriasagrada.com.
import type { ReactNode } from 'react';
import { FormadoresEquipo } from '../components/FormadoresEquipo';
import { Carrusel } from '../components/site/Carrusel';
import { Abanico, TarjetasFinas, type Hoja } from '../components/site/Programa';
import { ArrowRight } from 'lucide-react';
import type { Block, PageData } from '../types';
import { MaskTitle, Video, WpForm } from '../components/site/Bits';
import { Cifras } from '../components/Cifras';
import { Img } from '../lib/Img';
import { SolidoGira } from './QuienesSomos';
import { links } from '../content';

const ENTREVISTA = links.admision + '?programa=formacion#agenda';

// Busca en la página vieja el bloque que corresponde (por texto), así los datos vienen del contenido real.
function useBloques(page: PageData) {
  const all = page.sections.flatMap((s) => s.blocks);
  const find = <T extends Block['t']>(t: T, has?: string) =>
    all.find((b) => b.t === t && (!has || JSON.stringify(b).includes(has))) as Extract<Block, { t: T }> | undefined;
  return { all, find };
}

function BtnEntrevista({ texto = 'Solicitá tu entrevista', claro = false }: { texto?: string; claro?: boolean }) {
  return <a href={ENTREVISTA} className={`btn ${claro ? 'btn-primary' : 'btn-primary'} mt-8 inline-flex`}>{texto} <ArrowRight size={18} aria-hidden /></a>;
}

export const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.02 } as const;

// La Formación: negrita en lo importante y negrita cursiva en los nombres propios (Pablo, 22/12/2026)
const LISTA_FORMACION = '<ul>'
  + '<li>Compuesta por <strong>11 módulos</strong>.</li>'
  + '<li>Duración: <strong>desde 9 meses</strong> de cursada.</li>'
  + '<li><strong>100% online.</strong> Los primeros 6 módulos se cursan <strong>a tu ritmo</strong>, con videos y material de descarga. Los otros 5 se cursan <strong>en vivo y en directo</strong>, en diferentes días y horarios.</li>'
  + '<li><strong>Clases de acompañamiento</strong> el 2.º y 4.º sábado de cada mes, a cargo de formadores del equipo.</li>'
  + '<li><strong>4 pilares:</strong> <b><i>Trazos de Geometría Sagrada</i></b>, <b><i>Construcciones en 3D</i></b>, <b><i>Medicina de las Formas</i></b> y <b><i>Armonización de Espacios</i></b>.</li>'
  + '<li>Apoyo y orientación a cargo del <strong>Consejo Académico</strong>.</li>'
  + '</ul>';

// Programa de estudios: temas del Dossier de la Formación (DOSSIER1.pdf) y orden de la plataforma (22/12/2026).
// La cantidad de clases sale del mapa de la plataforma (content/programas.ts); el dossier viejo dice otras. PENDIENTE: que las confirme Pablo.
const enVideo = (n: number) => `${n} clases en video, a tu ritmo`;
const EN_VIVO = 'En vivo y en directo';
const PROGRAMA: Hoja[] = [
  { sobre: 'Módulo 1', corto: 'Trazos I', breve: 'Tu práctica de trazo', foto: 'prog-circulo', t: 'Re-conociendo tu campo energético', tag: enVideo(22), items: [<><b>Todas las formas, sin medir</b>, solo con compás y escuadra, a partir de la Vesica Piscis</>, 'Los 9 sectores de un mandala, los colores y los números', 'La Semilla, la Flor y el Árbol de la Vida'], para: 'Tener tu propia práctica de trazo y leer lo que te muestra.' },
  { sobre: 'Módulo 2', corto: 'Construcciones', breve: 'Sólidos en 3D', foto: 'construccion-manos', t: 'Los Sólidos Platónicos y la Estrella Madre', tag: enVideo(17), items: [<><b>Los 5 Sólidos Platónicos</b>, sus plantillas y los 5 elementos</>, 'La Estrella Madre o Cubo de Metatrón, paso a paso', 'El toroide, del trazo a la tercera dimensión'], para: 'Construir con tus manos las herramientas que vas a usar en los demás módulos.' },
  { sobre: 'Módulo 3', corto: 'Trazos II', breve: 'Espirales y laberintos', foto: 'prog-aureo', t: 'Expandiendo tu campo energético', tag: enVideo(14), items: [<><b>La proporción áurea</b>, el rectángulo y las espirales</>, 'El Sri Yantra, la Chakana y el corazón alado sufí', 'Los laberintos cretense, Hopi y de Chartres'], para: 'Llevar tus trazos más profundo y reconocer ese orden en la naturaleza y en el arte.' },
  { sobre: 'Módulo 4', corto: 'Vector de Equilibrio', breve: 'La forma en equilibrio', foto: 'taller-octaedros', t: 'El Vector de Equilibrio', tag: enVideo(4), items: [<><b>El Vector de Equilibrio en 2D y en 3D</b>, paso a paso</>, 'La construcción del Flexor', 'Cómo anidan los Sólidos Platónicos en él'], para: 'Entender cómo se relacionan todas las formas.' },
  { sobre: 'Módulo 5', corto: 'Armonización de Espacios', breve: 'Leer y equilibrar espacios', foto: 'home-pilar-armonizacion', t: 'Armonización de Espacios', tag: enVideo(10), items: [<><b>Los 9 sectores</b> y su relación con los elementos y las formas</>, 'Arquitectura, Geobiología y Feng Shui', 'Plantillas para encontrar las debilidades de un espacio'], para: 'Leer una casa o una oficina y saber qué hacer para equilibrarla.' },
  { sobre: 'Módulo 6', corto: 'Medicina de las Formas', breve: 'Terapias complementarias', foto: 'home-pilar-medicina', t: 'Medicina de las Formas', tag: enVideo(10), items: [<><b>Terapias complementarias</b> con Sólidos Platónicos, sonidos y vibraciones</>, 'Péndulo, biogeometrías y laberintos', 'Cómo organizar tu consultorio, con videos de demostración'], para: 'Conocer los protocolos básicos y practicarlos.' },
  { sobre: 'Módulo 7', corto: 'Profundización de Trazos', breve: 'Trazos avanzados', foto: 'vesica-lapiz', t: 'Profundización de Trazos de Geometría Sagrada', tag: EN_VIVO, items: ['Volvés sobre los trazos de los primeros módulos, con el equipo', 'Sumás trazos nuevos, como los círculos de cosecha y el Vector de Equilibrio'] },
  { sobre: 'Módulo 8', corto: 'Profundización en 3D', breve: 'Construcciones avanzadas', foto: 'octaedros', t: 'Profundización en Construcciones en 3D', tag: EN_VIVO, items: ['El cubo y el tetraedro elevados', 'El cuboctaedro, el icosadodecaedro y los sólidos duales'] },
  { sobre: 'Módulo 9', corto: 'Profundización en Armonización', breve: 'Un espacio real', foto: 'prog-domo', t: 'Profundización en Armonización de Espacios', tag: EN_VIVO, items: ['Un espacio real para estudiar, con su plano y su orientación', 'El diagnóstico completo y las soluciones que elegís'] },
  { sobre: 'Módulo 10', corto: 'Profundización en Medicina', breve: 'Sesiones con biogeometrías', foto: 'prog-camilla', t: 'Profundización en Medicina de las Formas', tag: EN_VIVO, items: ['Sesiones con biogeometrías', 'Los Sólidos Platónicos en relación con el cuerpo'] },
  { sobre: 'Módulo 11', corto: 'El Alquimista Interno', breve: 'Tu trabajo final', foto: 'prog-alquimista', t: 'Descubriendo el Alquimista Interno', tag: 'Módulo final', items: ['Integrás todo lo aprendido en un trabajo propio', 'Lo presentás y tenés una entrevista final'], para: 'Cerrar tu recorrido como Formador Geómetra.' },
];

// Testimonios de admision (F) + 6 testimonios en video de formacion.espaciodegeometriasagrada.com
const TESTIMONIOS = [
  { texto: 'Cada trazo generó un cambio real en mí: claridad mental, movimiento energético y un impacto positivo que sigo sintiendo en mi vida diaria después de cada práctica.', nombre: 'María Luciana C.', lugar: 'Estudiante de nuestra Formación en Argentina', pais: 'ar' },
  { texto: 'Nunca imaginé descubrir tanto de mí misma con los trazos. Me mostraron mis luces y sombras, ayudándome a crecer con más conciencia y reconocer mis fortalezas internas.', nombre: 'Karen Hernández F.', lugar: 'Estudiante de la MasterClass, en España', pais: 'es' },
  { texto: 'Mientras armaba los sólidos encontré valentía para cambios profundos. Mi vida y mi entorno se transformaron por completo, dándome un nuevo sentido y dirección real.', nombre: 'Adriana Mabel M.', lugar: 'Lectora de nuestros eBooks, en U.S.A', pais: 'us' },
  { texto: 'Los trazos me dieron paciencia y foco. Pinté un espiral y lo puse en el área del dinero: cada vez que lo miro me inspira abundancia y me recuerda que todo fluye naturalmente.', nombre: 'María Valeria G.', lugar: 'Estudiante de nuestra Mentoría en Chile', pais: 'cl' },
  { texto: 'Hice muchas capacitaciones. Nunca me sentí tan acompañada ni contenida. Monique y Pablo son generosos en lo que comparten. La mejor inversión que hice en mi vida.', nombre: 'Angelica L.', lugar: 'Estudiante de la MasterClass, en México', pais: 'mx' },
  { texto: 'Es una medicina. Al respirar y recorrer los trazos siento ajustes internos, claridad y hasta mensajes de mis ancestros que me ayudan a sanar y encontrar verdadero sentido.', nombre: 'Gracia B.', lugar: 'Estudiante de nuestra Formación, en Colombia', pais: 'co' },
];
const SALIDAS = [
  { t: 'Brindar asesoramiento en armonización y limpieza de ambientes', x: 'Para limpiar, cuidar y proteger la energía de las casas y oficinas de tu comunidad.', img: 'fp-armonizacion' },
  { t: 'Ofrecer tus servicios como Terapista Geómetra', x: 'O complementarlos con tu actividad, y ayudar a las personas a reordenarse energética y geométricamente.', img: 'fp-terapista' },
  { t: 'Ofrecer tus propios cursos y talleres en tu ciudad', x: 'Y viajar por el mundo compartiendo y multiplicando, con el aval y promoción del Espacio de Geometría Sagrada.', img: 'taller-grupo' },
  { t: 'Aplicar en tu propia vida', x: 'Cada una de las herramientas que este conocimiento ofrece, con absoluta Maestría, alcanzando un profundo nivel de conocimiento acerca de ti.', img: 'trazo-compas' },
  { t: 'Formar parte del staff de Formadores Geómetras', x: 'Lo que te ayudará a ganar visibilidad internacional al mismo tiempo que te posicionará como referente en tu localidad.', img: 'equipo-retrato' },
  { t: 'Acceder a programas de formación continua', x: 'Para sumar más saberes y experiencias, con los líderes más influyentes en el campo del desarrollo del potencial humano.', img: 'fp-formacion-continua' },
];
// Formulario de contacto con mensaje (el de la página del Dossier en WordPress: nombre, email y mensaje)
export const CONTACTO = { name: 'Contacto', formId: 'd050aec', postId: '32072', submit: 'Enviar consulta', fields: [
  { label: 'Nombre', type: 'text', required: true, id: 'name', options: [] as string[] },
  { label: 'Email', type: 'email', required: true, id: 'email', options: [] as string[] },
  { label: 'Tu mensaje', type: 'textarea', required: false, id: 'message', options: [] as string[] },
] };
// Fondo de la sección azul: flor de la vida en trazo fino
export function FlorFondo() {
  const r = 1; const pts: [number, number][] = [[0, 0]];
  for (let k = 1; k <= 2; k++) for (let i = 0; i < 6 * k; i++) {
    const side = Math.floor(i / k), step = i % k;
    const a0 = (Math.PI / 3) * side, a1 = (Math.PI / 3) * (side + 1);
    pts.push([k * Math.cos(a0) + step * (Math.cos(a1) - Math.cos(a0)), k * Math.sin(a0) + step * (Math.sin(a1) - Math.sin(a0))]);
  }
  return (
    <svg viewBox="-3.4 -3.4 6.8 6.8" className="fp-flor pointer-events-none absolute -right-[60%] top-1/2 h-[120%] -translate-y-1/2 opacity-[0.14] sm:-right-[30%] lg:-right-[3%] lg:h-[118%] lg:opacity-[0.5]" aria-hidden="true">
      <g className="fp-flor-g" fill="none" stroke="#fff" strokeWidth="0.009">
        <circle r={3.05} /><circle r={3.12} />
        {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={r} />)}
      </g>
    </svg>
  );
}

// Franja azul con la flor de la vida a la derecha: todo el texto va a la izquierda, uno debajo del otro (Pablo, 22/12/2026).
export function FranjaFlor({ titulo, kicker, children }: { titulo: string; kicker: string; children: ReactNode }) {
  return (
    <section className="sec-azul relative overflow-hidden py-[var(--section-y)]">
      <FlorFondo />
      <div className="wrap relative egs-neg" data-rv>
        <div className="max-w-[680px]">
          <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>{titulo}</h2>
          <p className="kicker mt-7">{kicker}</p>
          <div className="mt-4 grid gap-4 text-reading leading-relaxed text-white/85">{children}</div>
        </div>
      </div>
    </section>
  );
}
const VIDEOS = ['6Sz_iQ3Al1g', 'AoXVntT4J5k', 'OChXAUjjsas', 'MCqYnVsQ5Do', 'foohKfmeD7M', 'JZGZVp04obw'];

function Cita({ t }: { t: (typeof TESTIMONIOS)[number] }) {
  return (
    <figure className="fp-card m-0 flex h-full flex-col rounded-[16px] bg-white p-5 text-[#094372] shadow-[0_18px_40px_-28px_rgb(0_0_0/0.55)]">
      <span aria-hidden className="block font-display text-[40px] leading-[0.6] text-[#66cc99]">“</span>
      <blockquote className="m-0 my-auto py-3 text-[17px] leading-relaxed">{t.texto}</blockquote>
      <figcaption className="mt-auto flex items-center gap-2.5 pt-4">
        {/* PENDIENTE: si llegan las fotos de cada persona, van acá en lugar de la bandera */}
        <span className="grid h-9 w-9 flex-none place-items-center overflow-hidden rounded-full bg-[#eef4f9] ring-2 ring-[#66cc99]/60">
          <img src={`https://flagcdn.com/w80/${t.pais}.png`} alt="" width={48} height={32} loading="lazy" className="h-full w-full object-cover" />
        </span>
        <span>
          <b className="block font-display text-[15px] font-medium">{t.nombre}</b>
          <small className="block text-[12.5px] leading-snug italic text-[#094372]/70">{t.lugar}</small>
        </span>
      </figcaption>
    </figure>
  );
}
function VideoCaja({ id }: { id: string }) {
  return (
    <div className="fp-card rounded-[16px] bg-white p-1.5 shadow-[0_18px_40px_-28px_rgb(0_0_0/0.55)]">
      <Video provider="youtube" id={id} title="Testimonio en video" vertical chico />
    </div>
  );
}

export default function FormacionProfesional({ page }: { page: PageData }) {
  const { find } = useBloques(page);
  const video = find('video');
  const quienes = find('text', 'cuenta ya con');
  const dudas = find('text', 'Completa el formulario');
  const quienesHtml = quienes?.html.replace('cuenta ya con 8 años', 'cuenta ya con más de 12 años');

  return (
    <>
      {/* 1 · Hero: texto a la izquierda, video a la derecha */}
      <section className="wrap grid grid-cols-12 items-center gap-x-6 gap-y-10 pb-[8svh] tope">
        <div className="col-span-12 min-w-0 lg:col-span-5">
          <nav aria-label="Ruta" className="mb-5 text-small text-ink-2"><a href="/formaciones/" className="inline-flex min-h-[44px] items-center underline underline-offset-4">Formaciones</a> <span aria-hidden>/</span></nav>
          <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">Inscripciones abiertas</span></p>
          <MaskTitle text="Formación Profesional" className="display mt-6" style={{ fontSize: 'var(--fs-hero)', lineHeight: 0.98 }} />
          <p className="mt-6 max-w-[44ch] text-reading leading-relaxed text-ink-2">100% Online. Aval Internacional. Salida Laboral.</p>
          <div className="flex flex-wrap gap-3">
            <a href="#inscripcion" className="btn btn-primary mt-8">Quiero inscribirme</a>
            <a href={ENTREVISTA} className="btn btn-ghost mt-8">Solicitá tu entrevista</a>
          </div>
        </div>
        <div className="col-span-12 min-w-0 lg:col-span-7">
          {video && <Video provider={video.provider} id={video.id} title="Presentación de la Formación Profesional" />}
        </div>
      </section>

      {/* 3 + 2 · fondo azul con flor de la vida */}
      <FranjaFlor titulo="Te presentamos la primera Formación Profesional de Geometría Sagrada de habla hispana" kicker="Facilitada por Geómetras, para todo el mundo">
        <p>La <b><i>Formación Profesional en Geometría Sagrada</i></b> está diseñada para que la realices desde la comodidad de tu hogar. Está compuesta por <b>11 módulos</b>, tiene una duración <b>desde 9 meses</b>, y entrega un <b>Certificado Internacional</b> con aval del Espacio de Geometría Sagrada.</p>
      </FranjaFlor>

      {/* 12 · La Formación + botón entrevista */}
      <section className="wrap grid grid-cols-12 gap-x-6 gap-y-10 py-[var(--section-y)]" data-rv>
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>La Formación</h2>
          <div className="prose-egs egs-neg mt-6" dangerouslySetInnerHTML={{ __html: LISTA_FORMACION }} />
          <BtnEntrevista />
        </div>
        {/* Foto que mandó Nadia (22/12/2026), la misma de Qué hacemos */}
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] lg:aspect-auto lg:h-full lg:[&_img]:absolute lg:[&_img]:inset-0">
            <Img name="qh-prop-formacion" alt="Los 5 Sólidos Platónicos" sizes="(min-width:1024px) 46vw, 100vw" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* 7 + 8 · Con tu certificado podrás: 6 cajas con imagen, 3 y 3 */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <h2 className="max-w-[24ch] font-display font-medium tracking-[-0.03em]" style={h2} data-rv><b className="font-semibold italic">Con tu certificado de Formador Geómetra, podrás:</b></h2>
        <TarjetasFinas items={SALIDAS} />
      </section>

      {/* 6 · Programa de estudios: los 11 módulos del Dossier, que se abren al tocarlos */}
      <section id="programa" className="sec-azul scroll-mt-24 py-[var(--section-y)]">
        <div className="wrap egs-neg">
          <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>El programa de estudios: 11 módulos</h2>
          <p className="mt-4 max-w-[70ch] text-reading leading-relaxed text-white/85"><b>Se cursan de a uno.</b> Los primeros 6 los hacés a tu ritmo y los otros 5, en vivo. Cada módulo se aprueba con <b>un trabajo práctico</b>, y ahí se habilita el siguiente. Tocá cada uno para ver qué vas a aprender.</p>
          <Abanico hojas={PROGRAMA} />
          <BtnEntrevista />
        </div>
      </section>

      <SecTestimonios />

      {/* 13 · Inscripción (PENDIENTE: embudo de la entrevista de admisión, a definir con Pablo) */}
      <section id="inscripcion" className="wrap grid scroll-mt-24 grid-cols-12 gap-x-6 gap-y-8 py-[var(--section-y)]" data-rv>
        <div className="col-span-12 lg:col-span-5">
          <h2 className="font-display font-semibold tracking-[-0.03em]" style={h2}>¿Querés anotarte? ¿Conocer los medios de pago disponibles?</h2>
          <p className="mt-5 text-reading text-ink-2">Solicitá tu entrevista de admisión.</p>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7">
          <p className="text-reading leading-relaxed text-ink-2">La entrevista no es un filtro para excluir: es <b className="font-semibold text-ink">una conversación para conocerte</b>, entender desde dónde venís y hacia dónde querés ir, y despejar todas tus dudas antes de empezar.</p>
          <BtnEntrevista texto="Solicitá tu entrevista de admisión" />
        </div>
      </section>

      {/* Orden de Pablo, 22/12/2026: formadores, dudas, números, experiencia y misión, y el llamado final */}
      <SecFormadores />

      {dudas && <SecDudas html={dudas.html} />}

      <Cifras />

      {quienesHtml && <SecExperiencia html={quienesHtml} />}

      <SecCierre />
    </>
  );
}

/* ---------- Secciones compartidas con Especialización en Terapias ---------- */
// F · Testimonios reales: fondo azul, citas en cajas blancas intercaladas con 6 videos
export function SecTestimonios({ entrevista = ENTREVISTA, cta = 'Solicitá tu entrevista de admisión' }: { entrevista?: string; cta?: string }) {
  // Cita y video intercalados, en un carrusel que pasa solo.
  const piezas = TESTIMONIOS.flatMap((t, i) => {
    return [{ k: 'c' as const, t, i }, { k: 'v' as const, id: VIDEOS[i], i }];
  });
  return (
  <section className="sec-azul overflow-hidden border-t border-white/10 py-[var(--section-y)]" aria-labelledby="fp-testimonios">
    <div className="wrap">
      <div className="egs-neg mx-auto max-w-[860px] text-center" data-rv>
        <p className="kicker">¿Qué dicen nuestros estudiantes?</p>
        <h2 id="fp-testimonios" className="mt-4 font-display font-medium tracking-[-0.03em]" style={h2}>Testimonios reales de personas reales</h2>
        <p className="mt-5 text-reading text-ink-2">Luego de <b>12 años</b> <b><i>compartiendo y multiplicando</i></b> este conocimiento, podemos decir con orgullo y alegría que tenemos testimonios reales… de personas reales.</p>
      </div>
      <div className="mx-auto mt-12 max-w-[1180px]">
        <Carrusel nombre="Testimonios de estudiantes">
          {piezas.map((p) => p.k === 'c' ? <Cita key={'c' + p.i} t={p.t} /> : <VideoCaja key={'v' + p.i} id={p.id} />)}
        </Carrusel>
      </div>
      <div className="mt-16 grid items-center gap-6 lg:grid-cols-12" data-rv>
        <p className="font-display text-[clamp(22px,2.2vw,32px)] leading-snug lg:col-span-7">Podríamos poner cientos y cientos de testimonios…<br />pero el que más nos importa es el próximo: <b className="font-semibold">el tuyo</b>.</p>
        <div className="lg:col-span-4 lg:col-start-9 lg:text-right">
          <a href={entrevista} className="btn btn-primary inline-flex">{cta} <ArrowRight size={18} aria-hidden /></a>
        </div>
      </div>
    </div>
  </section>
  );
}

// Versión corta, sin carrusel: 2 citas y 2 videos, con el cierre y el botón centrados (eBooks)
export function TestimoniosFijos({ href, cta }: { href: string; cta: string }) {
  return (
  <section className="border-t hairline py-[var(--section-y)]" aria-labelledby="tf-titulo">
    <div className="wrap egs-neg text-center">
      <p className="kicker">¿Qué dicen nuestros estudiantes?</p>
      <h2 id="tf-titulo" className="mt-4 font-display font-medium tracking-[-0.03em]" style={h2}>Testimonios reales de personas reales</h2>
      <div className="mx-auto mt-10 grid max-w-[1180px] gap-4 text-left min-[480px]:grid-cols-2 lg:grid-cols-4 lg:gap-5">
        <Cita t={TESTIMONIOS[0]} /><VideoCaja id={VIDEOS[0]} /><Cita t={TESTIMONIOS[1]} /><VideoCaja id={VIDEOS[1]} />
      </div>
      <p className="mx-auto mt-12 max-w-[34ch] font-display text-[clamp(22px,2.2vw,32px)] leading-snug">Podríamos poner cientos de testimonios, pero el que más nos importa es el próximo: <b>el tuyo</b>.</p>
      <a href={href} className="btn btn-primary mt-7 inline-flex">{cta} <ArrowRight size={18} aria-hidden /></a>
    </div>
  </section>
  );
}

// 4 + B · título de C: misión con sólidos platónicos girando, en escalera
export function SecExperiencia({ html }: { html: string }) {
  return (
  <section className="sec-azul relative overflow-hidden py-[var(--section-y)]">
    <div className="wrap" data-rv>
      <div className="grid grid-cols-12 gap-x-6 gap-y-6">
        <h2 className="col-span-12 font-display font-medium tracking-[-0.03em] lg:col-span-6" style={h2}>La experiencia, nuestro mayor orgullo</h2>
        <div className="prose-egs col-span-12 text-reading lg:col-span-5 lg:col-start-8 lg:self-end" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
      <p className="kicker mt-10">Nuestra Misión: Compartir y Multiplicar</p>
      <ol className="mt-6 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Democratizar el conocimiento', 'Nuestra misión es expandir la Geometría Sagrada al mayor número de personas posible. Estas clases tienen un valor simbólico, para que cualquiera pueda dar sus primeros pasos y beneficiarse de este conocimiento ancestral.'],
          ['Una Trayectoria de 12 Años', 'Llevamos más de 12 años compartiendo y multiplicando esta enseñanza. A lo largo de este camino hemos acompañado a miles de personas en su proceso de transformación, siempre con honestidad y respeto por cada estudiante.'],
          ['Experiencias Transformadoras', 'Estas clases son el primer contacto con un conocimiento ancestral que puede aplicarse en tu vida diaria. No es solo teoría: son experiencias que te permiten sentir la geometría en tu cuerpo, tus emociones y tu entorno.'],
          ['El Camino a la Maestría', 'Para quienes buscan ir más allá, tenemos propuestas de aprendizaje profesional. No prometemos soluciones rápidas: se trata de un viaje de práctica y compromiso, diseñado para quienes quieren integrar esta sabiduría en profundidad.'],
        ].map(([t, x], i) => (
          <li key={t} data-rv className={`rv fp-mision ${['', '', 'lg:-mt-10', 'lg:-mt-20'][i]}`} style={{ ['--d' as string]: `${i * 140}ms` }}>
            <div className="relative grid h-36 w-36 place-items-center">
              <span className="absolute inset-3 rounded-full bg-white/[0.06]" aria-hidden />
              <SolidoGira idx={i} className="relative h-32 w-32" />
            </div>
            <h3 className="mt-5 font-display text-[24px] font-medium leading-tight">{t}</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{x}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
  );
}

// 16 · Nuestro equipo de formadores
export function SecFormadores({ titulo = 'Nuestro equipo de formadores', intro, nombres }: { titulo?: string; intro?: string; nombres?: string[] }) {
  return (
  <section aria-labelledby="fp-formadores" className="wrap py-[var(--section-y)]" data-rv>
    <h2 id="fp-formadores" className="font-display font-medium tracking-[-0.03em]" style={h2}>{titulo}</h2>
    {intro && <p className="mt-4 text-reading text-ink-2">{intro}</p>}
    <FormadoresEquipo nombres={nombres} conMonique />
  </section>
  );
}

// Último llamado, al pie de la página
export function SecCierre({ entrevista = ENTREVISTA, titulo = '¿Empezamos? Contanos de vos' }: { entrevista?: string; titulo?: string }) {
  return (
  <section aria-labelledby="fp-cierre" className="wrap py-[var(--section-y)] text-center" data-rv>
    <h2 id="fp-cierre" className="mx-auto max-w-[22ch] font-display font-medium tracking-[-0.03em]" style={h2}>{titulo}</h2>
    <p className="mx-auto mt-4 max-w-[52ch] text-reading leading-relaxed text-ink-2">En la entrevista de admisión nos conocemos, resolvemos tus dudas y te contamos los medios de pago disponibles en tu país.</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      <a href={entrevista} className="btn btn-primary inline-flex">Solicitá tu entrevista de admisión <ArrowRight size={18} aria-hidden /></a>
      <a href="#formulario" className="btn btn-ghost inline-flex">Tengo una duda</a>
    </div>
  </section>
  );
}

// 15 · Dudas o consultas, con formulario que incluye mensaje
export function SecDudas({ html, form = CONTACTO }: { html: string; form?: typeof CONTACTO }) {
  return (
  <section id="formulario" className="bg-[var(--paper-2)] scroll-mt-24 py-[var(--section-y)]">
    <div className="wrap grid grid-cols-12 gap-x-6 gap-y-8" data-rv>
      <div className="col-span-12 lg:col-span-5">
        <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>¿Dudas o consultas?</h2>
        <div className="prose-egs mt-5" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
      <div className="col-span-12 lg:col-span-6 lg:col-start-7"><div className="rounded-[24px] bg-paper p-6 sm:p-8"><WpForm {...form} /></div></div>
    </div>
  </section>
  );
}
