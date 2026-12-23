// Especialización en Terapias (/formaciones/especializacion-en-terapias/): página propia con el mismo modelo
// que Formación Profesional (pedido de Pablo, 23/10/2026). Textos de los documentos internos del programa:
// "Especialización Terapias – Geómetra Avanzado", "Cliente ideal" y el resumen curricular.
// Sin precios, links de pago, bonos ni cupos. Clases en vivo: 2.º y 4.º sábado. Sin garantía.
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';
import type { PageData } from '../types';
import { MaskTitle, Video } from '../components/site/Bits';
import { Cifras } from '../components/Cifras';
import { Img } from '../lib/Img';
import { Check } from 'lucide-react';
import { Abanico, TarjetasFinas, type Hoja } from '../components/site/Programa';
import { links } from '../content';
import { FranjaFlor, h2, SecTestimonios, SecExperiencia, SecFormadores, SecDudas, SecCierre } from './FormacionProfesional';

const ENTREVISTA = links.admision + '?programa=terapias#agenda';

function BtnEntrevista({ texto = 'Solicitá tu entrevista' }: { texto?: string }) {
  return <a href={ENTREVISTA} className="btn btn-primary mt-8 inline-flex">{texto} <ArrowRight size={18} aria-hidden /></a>;
}

// Negrita en lo importante y negrita cursiva en los nombres propios (Pablo, 22/12/2026)
const LISTA = '<ul>'
  + '<li>Compuesta por <strong>7 módulos</strong> y un <strong>módulo final</strong>.</li>'
  + '<li>Duración total: <strong>9 meses</strong>, más <strong>3 meses de prórroga</strong> sin costo.</li>'
  + '<li><strong>100% online.</strong> Clases pregrabadas disponibles las 24 horas y material descargable, para que avances <strong>a tu ritmo</strong>.</li>'
  + '<li><strong>Clases de acompañamiento</strong> el 2.º y 4.º sábado de cada mes, a las 11 h de Argentina, a cargo de formadores del equipo.</li>'
  + '<li><strong>2 sesiones individuales con un mentor</strong>, para adaptar lo aprendido a tu especialidad.</li>'
  + '<li><strong>2 sesiones como consultante</strong>, para vivir la terapia desde el otro lado de la camilla.</li>'
  + '<li><strong>Prácticas de prueba</strong> para ganar confianza antes de trabajar con tus consultantes.</li>'
  + '<li>Al terminar, una <strong>mentoría para vender tu servicio</strong>.</li>'
  + '</ul>';

const SALIDAS = [
  { t: 'Aplicar protocolos de Geometría Sagrada en tus terapias', x: 'E integrarlos a la modalidad que ya practicás, sin abandonarla ni empezar de cero.', img: 'trazo-compas' },
  { t: 'Acompañar procesos más profundos y duraderos', x: 'Trabajando con los Sólidos Platónicos, los trazos y los símbolos sagrados en cada sesión.', img: 'octaedros' },
  { t: 'Trabajar desde la coherencia', x: 'Para sostener cada sesión sin cargarte con la energía de tus consultantes.', img: 'vesica-lapiz' },
  { t: 'Armonizar tu consultorio', x: 'Y transformar tu lugar de trabajo en un espacio que acompañe cada terapia.', img: 'trazo-toro' },
  { t: 'Diferenciarte en tu comunidad', x: 'Ofreciendo algo propio, con la certificación del Espacio de Geometría Sagrada.', img: 'equipo-retrato' },
  { t: 'Ofrecer y vender tu servicio', x: 'Con la mentoría final para comunicar y ofrecer tus terapias con Geometría Sagrada.', img: 'pablo-icosaedro' },
];

// Cantidad de clases: mapa de la plataforma (content/programas.ts, planilla de Serena). PENDIENTE: que la confirme Pablo.
const clases = (n: number) => `${n} clases · Se aprueba con un trabajo práctico`;
const MODULOS: Hoja[] = [
  { sobre: 'Módulo 1', corto: 'Trazos', breve: 'Leer un trazo', foto: 'prog-circulo', t: 'Trazos: re-conociendo tu campo energético', tag: clases(14), items: ['De la Vesica Piscis a la Flor de la Vida', <>La <b>lectura de trazos</b>: los 9 sectores y el significado de los colores</>], para: 'Leer lo que muestra un trazo, el tuyo y el de tu consultante.' },
  { sobre: 'Módulo 2', corto: 'Sólidos Platónicos', breve: 'Sólidos en 3D', foto: 'construccion-manos', t: 'Los Sólidos Platónicos y la Estrella Madre', tag: clases(17), items: ['El Cubo de Metatrón', <><b>Los 5 sólidos</b> y su anidación en la Estrella Madre, construidos paso a paso</>], para: 'Construir con tus manos las herramientas que vas a usar en cada sesión.' },
  { sobre: 'Módulo 3', corto: 'Símbolos sagrados', breve: 'Laberintos y chakras', foto: 'trazo-toro', t: 'Trazos de símbolos sagrados', tag: clases(5), items: [<><b>Los laberintos</b> cretense, de Chartres y Hopi</>, 'La Chakana', 'Los 7 chakras, con una meditación guiada'], para: 'Sumar recorridos y meditaciones a tus sesiones.' },
  { sobre: 'Módulo 4', corto: 'Vector de Equilibrio', breve: '64 tetraedros', foto: 'taller-octaedros', t: 'El Vector de Equilibrio', tag: clases(4), items: [<>La construcción del vector, con sus <b>64 tetraedros</b></>, 'El tetraedro elevado y el cubo elevado'], para: 'Tener la construcción más completa, la que contiene a los demás sólidos.' },
  { sobre: 'Módulo 5', corto: 'Tu consultorio', breve: 'Tu lugar de trabajo', foto: 'fp-armonizacion', t: 'Armonización de tu consultorio', tag: clases(5), items: ['Los elementos y su relación con los Sólidos Platónicos', <><b>Plantillas</b> para armonizar tu lugar de trabajo</>], para: 'Que tu espacio de trabajo acompañe cada terapia.' },
  { sobre: 'Módulo 6', corto: 'Medicina de las Formas', breve: 'Protocolos y práctica', foto: 'home-pilar-medicina', t: 'Aplicaciones de terapias con Geometría Sagrada', tag: clases(10), items: ['Péndulo, sonidos y vibraciones', <><b>Biogeometrías</b> y terapias con sólidos</>, 'Limpieza del cuerpo físico'], para: 'Conocer los protocolos e integrarlos a lo que ya hacés.' },
  { sobre: 'Módulo 7', corto: 'Profundización', breve: 'Nivel avanzado', foto: 'prog-camilla', t: 'Profundización de terapias con Geometría Sagrada', tag: clases(5), items: ['El nivel avanzado de la Medicina de las Formas', <><b>Práctica de sesión</b></>], para: 'Ganar confianza antes de trabajar con tus consultantes.' },
  { sobre: 'Cierre', corto: 'Módulo final y mentoría', breve: 'Vender tu servicio', foto: 'pablo-icosaedro', t: 'Módulo final y mentoría para vender tu servicio', tag: 'Al terminar los 7 módulos', items: ['Integrás todo lo aprendido', <>Salís con <b>un plan para ofrecer tus terapias</b> con Geometría Sagrada</>], para: 'Empezar a ofrecer tu servicio.' },
];

const INCLUYE: ReactNode[] = [
  <>Acceso completo a la <b>plataforma de estudios</b></>,
  <>Acceso permanente al <b><i>Club de Geómetras</i></b></>,
  <>Entrevistas finales con <b>Monique y Pablo</b></>,
  <>Clase especial <b><i>“Geometría Sagrada para potenciar tu emprendimiento”</i></b></>,
  <><b><i>Grupo privado de estudiantes</i></b></>,
  <><b><i>3 entrevistas individuales con formadores</i></b></>,
  <><b><i>Soporte por correo, con respuesta en menos de 48 horas hábiles</i></b></>,
];
const REGALOS = ['Newsletter semanal exclusivo e invitaciones a MasterClass', 'Invitaciones a experiencias exclusivas en congresos', 'Invitación al seminario “Activando tu Campo de Potencial”'];
// Quiénes están a cargo (Pablo, 22/12/2026)
const A_CARGO = ['Patricia Altamir', 'Liliana Colman', 'Marisa Balducci', 'Zunilda Brussa', 'Nancy Pujadas', 'Sandra Oliva Pires'];

const EXPERIENCIA = 'El <strong>Espacio de Geometría Sagrada</strong> cuenta ya con más de 12 años difundiendo este conocimiento en todo el mundo a través de sus Cursos, Talleres y Seminarios presenciales y online.';
const DUDAS = '<p>Completá el formulario para que podamos enviarte el programa de la Especialización y los medios de pago habilitados en tu país. También podés escribirnos a <strong><a href="mailto:info@espaciodegeometriasagrada.com">info@espaciodegeometriasagrada.com</a>. Te respondemos en menos de 48 hs.</strong></p>';

export default function EspecializacionTerapias(_: { page: PageData }) {
  return (
    <>
      {/* Hero: texto a la izquierda, foto a la derecha (no hay video de presentación) */}
      <section className="wrap grid grid-cols-12 items-center gap-x-6 gap-y-10 pb-[8svh] tope">
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <nav aria-label="Ruta" className="mb-5 text-small text-ink-2"><a href="/formaciones/" className="inline-flex min-h-[44px] items-center underline underline-offset-4">Formaciones</a> <span aria-hidden>/</span></nav>
          <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">Pilar Medicina de las Formas</span></p>
          <MaskTitle text="Especialización en Terapias" className="display mt-6" style={{ fontSize: 'min(var(--fs-hero), clamp(40px, 4.6vw, 80px))', lineHeight: 0.98 }} />
          <p className="mt-6 max-w-[44ch] text-reading leading-relaxed text-ink-2">Aplicá protocolos de Geometría Sagrada en tus terapias. 100% Online. 9 meses. Certificación.</p>
          <div className="flex flex-wrap gap-3">
            <a href="#programa" className="btn btn-primary mt-8">Ver el programa</a>
            <a href={ENTREVISTA} className="btn btn-ghost mt-8">Solicitá tu entrevista</a>
          </div>
        </div>
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <Video provider="vimeo" id="1087218500" title="Presentación de la Especialización en Terapias" />
        </div>
      </section>

      {/* Fondo azul con flor de la vida: la clave de la Especialización */}
      <FranjaFlor titulo="Protocolos de Geometría Sagrada para tus terapias" kicker="Para todas las personas que quieran aprender">
        <p>La <b><i>Especialización en Terapias Complementarias con Geometría Sagrada</i></b> te enseña a aplicar los protocolos de la <b>Medicina de las Formas</b> e <b>integrarlos a lo que ya hacés</b>, sin dejarlo. Está pensada para médicos, psicólogos, psiquiatras, terapeutas de Reiki, flores de Bach, biodescodificación o péndulo hebreo, y para todas las personas que quieran aprender.</p>
        <p>No se trata de diagnosticar, sino de <b>acompañar al consultante</b> para que encuentre sus propias respuestas.</p>
      </FranjaFlor>

      {/* La Especialización + botón entrevista; la foto toma el alto del texto */}
      <section className="wrap grid grid-cols-12 gap-x-6 gap-y-10 py-[var(--section-y)]" data-rv>
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>La Especialización</h2>
          <div className="prose-egs egs-neg mt-6" dangerouslySetInnerHTML={{ __html: LISTA }} />
          <BtnEntrevista />
        </div>
        {/* PENDIENTE: Pablo pasa la foto de la Especialización */}
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] lg:aspect-auto lg:h-full lg:[&_img]:absolute lg:[&_img]:inset-0">
            <Img name="construccion-manos" alt="Manos construyendo un sólido platónico" sizes="(min-width:1024px) 46vw, 100vw" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Con tu certificación podrás: 6 cajas con imagen, 3 y 3 */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <h2 className="max-w-[24ch] font-display font-medium tracking-[-0.03em]" style={h2} data-rv><b className="font-semibold italic">Con tu certificación en Terapias con Geometría Sagrada, podrás:</b></h2>
        <TarjetasFinas items={SALIDAS} />
      </section>

      {/* El programa: los módulos se abren al tocarlos, igual que en el Club */}
      <section id="programa" className="sec-azul scroll-mt-24 py-[var(--section-y)]">
        <div className="wrap egs-neg">
          <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>El programa: 7 módulos y un módulo final</h2>
          <p className="mt-4 max-w-[70ch] text-reading leading-relaxed text-white/85">Mirá el temario. Cada módulo se aprueba con <b>un trabajo práctico</b> que entregás en la plataforma. Al completarlos, recibís <b>tu certificación</b>.</p>
          <Abanico hojas={MODULOS} porFila={4} />
          <BtnEntrevista />
        </div>
      </section>

      {/* También incluye */}
      <section className="wrap egs-neg py-[var(--section-y)]" data-rv>
        <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>También incluye</h2>
        <div className="mt-8 grid gap-x-12 lg:grid-cols-12">
          <ul className="grid content-start lg:col-span-7">
            {INCLUYE.map((x, i) => (
              <li key={i} className="flex items-center gap-4 border-t hairline py-3.5 text-[17px] leading-snug text-ink-2 last:border-b">
                <span aria-hidden className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#66cc99]/20 text-[#094372]"><Check size={17} /></span><span>{x}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-[22px] p-6 shadow-[inset_0_0_0_1px_var(--line-2)] sm:p-7 lg:col-span-5 lg:mt-0">
            <p className="font-display text-[21px] font-semibold text-ink">De regalo</p>
            <ul className="mt-4 grid gap-4">{REGALOS.map((x) => <li key={x} className="flex gap-3 text-[17px] leading-snug text-ink-2"><span aria-hidden="true" className="mt-2 h-2 w-2 flex-none rounded-full bg-[#66CC99]" />{x}</li>)}</ul>
          </div>
        </div>
      </section>

      <SecTestimonios entrevista={ENTREVISTA} />

      {/* Inscripción: entrevista de admisión */}
      <section id="inscripcion" className="wrap grid scroll-mt-24 grid-cols-12 gap-x-6 gap-y-8 py-[var(--section-y)]" data-rv>
        <div className="col-span-12 lg:col-span-5">
          <h2 className="font-display font-semibold tracking-[-0.03em]" style={h2}>¿Querés anotarte? ¿Conocer los medios de pago disponibles?</h2>
          <p className="mt-5 text-reading text-ink-2">Solicitá tu entrevista de admisión.</p>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:self-end">
          <p className="text-reading leading-relaxed text-ink-2">Abrimos la Especialización dos veces al año, con plazas limitadas, para garantizar el acompañamiento personalizado que cada proceso necesita.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">La entrevista no es un filtro para excluir: es una conversación para conocerte, entender desde dónde venís y hacia dónde querés ir, y despejar todas tus dudas antes de empezar.</p>
          <BtnEntrevista texto="Solicitá tu entrevista de admisión" />
        </div>
      </section>

      {/* Mismo orden que Formación profesional (Pablo, 22/12/2026) */}
      <SecFormadores intro="Esta especialización está a cargo de:" nombres={A_CARGO} />
      <SecDudas html={DUDAS} />
      <Cifras />
      <SecExperiencia html={EXPERIENCIA} />
      <SecCierre entrevista={ENTREVISTA} />
    </>
  );
}
