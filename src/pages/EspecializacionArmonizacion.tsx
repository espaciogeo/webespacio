// Especialización en Armonización de Espacios (/formaciones/armonizacion-de-espacios/): mismo modelo que
// Formación profesional (pedido de Pablo, 23/10/2026). Muestra solo el camino 2 o el 3 con un selector:
// arquitectos → camino 3, el resto → camino 2. Textos del PDF del programa (formaciones.ts). Sin valores,
// cupos, bonos ni garantía. El camino 1 (compra directa) no se muestra acá.
import { useState, type ReactNode } from 'react';
import { ArrowRight, Check, Play } from 'lucide-react';
import type { PageData } from '../types';
import { MaskTitle, Video } from '../components/site/Bits';
import { Cifras } from '../components/Cifras';
import { Img } from '../lib/Img';
import { Abanico, TarjetasFinas, type Hoja } from '../components/site/Programa';
import { links } from '../content';
import { FranjaFlor, h2, SecTestimonios, SecExperiencia, SecFormadores, SecDudas, SecCierre } from './FormacionProfesional';

const ENTREVISTA = links.admision + '?programa=armonizacion#agenda';

function BtnEntrevista({ texto = 'Solicitá tu entrevista' }: { texto?: string }) {
  return <a href={ENTREVISTA} className="btn btn-primary mt-8 inline-flex">{texto} <ArrowRight size={18} aria-hidden /></a>;
}

type Camino = 'especialista' | 'arquitectos';
// Negrita solo en las cifras, como en Formación profesional
const CAMINOS: Record<Camino, { nombre: string; para: ReactNode; logro: ReactNode; claves: string[]; lista: string }> = {
  especialista: {
    nombre: 'Especialización en Armonización de Espacios',
    para: <><b>Interioristas, decoradores</b> y todas las personas con ganas de ampliar sus conocimientos y <b>sumar la Armonización de Espacios a su actividad</b>, en proyectos propios y de terceros.</>,
    logro: <><b>Certificarte como Especialista</b> y salir con <b>un plan y mentoría en grupo</b> para conseguir tus primeros clientes pagos, sin tener que resolver sola o solo cómo venderlo.</>,
    claves: ['9 meses, 100% online', '3 sesiones 1:1 con tu Formador o Formadora', '6 sesiones grupales con Pablo', 'Certificación como Especialista'],
    lista: '<ul>'
      + '<li>Compuesta por <strong>7 módulos</strong> completos.</li>'
      + '<li>Duración total: <strong>9 meses</strong>.</li>'
      + '<li><strong>100% online.</strong> Videos pregrabados, cuadernillos y plantillas.</li>'
      + '<li><strong>Clases de acompañamiento</strong> el 2.º y 4.º sábado de cada mes, a las 11 h de Argentina, por Zoom.</li>'
      + '<li><strong>3 sesiones 1:1</strong> de refuerzo académico con un Formador o Formadora asignado.</li>'
      + '<li><strong>6 sesiones grupales con Pablo</strong> para entender cómo monetizar tu aprendizaje.</li>'
      + '<li><strong>Trabajos prácticos</strong> por escrito, con <strong>devolución en 5 días hábiles</strong>.</li>'
      + '<li><strong>Soporte por correo</strong> en 24 horas hábiles y comunidad de estudiantes por WhatsApp.</li>'
      + '<li>Certificación como <b><i>Especialista en Armonización de Espacios con Geometría Sagrada</i></b>.</li>'
      + '<li>El libro <b><i>“Geometría Sagrada”</i></b> de regalo en tu casa.</li>'
      + '</ul>',
  },
  arquitectos: {
    nombre: 'Especialización en Armonización de Espacios, Arquitectura y Urbanismo',
    para: <><b>Tenés estudio y cartera de clientes.</b> No te falta teoría: te falta <b>un servicio que nadie más ofrece</b> y una forma de venderlo sin devaluar tu marca.</>,
    logro: <><b>Sumar un servicio premium a tu estudio</b>, con <b>mentoría 1:1</b> diseñada para tu negocio, para dejar de competir por precio y subir tu ticket.</>,
    claves: ['9 meses, 100% online', '8 sesiones 1:1, 2 de ellas con Monique', '6 sesiones 1:1 con Pablo', 'Urbanismo, paisajismo y Arquitectura Consciente'],
    lista: '<ul>'
      + '<li>Compuesta por <strong>7 módulos</strong> completos y clases especiales.</li>'
      + '<li>Duración total: <strong>9 meses</strong>.</li>'
      + '<li><strong>100% online.</strong> Videos pregrabados, cuadernillos y plantillas.</li>'
      + '<li><strong>Clases de acompañamiento</strong> el 2.º y 4.º sábado de cada mes, a las 11 h de Argentina, por Zoom.</li>'
      + '<li><strong>8 sesiones 1:1</strong> de refuerzo académico: 6 con un Formador o Formadora y 2 con Monique.</li>'
      + '<li><strong>6 sesiones 1:1 con Pablo</strong> para sumar una propuesta de valor aplicada a tu profesión.</li>'
      + '<li><strong>Trabajos prácticos</strong> con devolución personalizada en las mentorías 1:1.</li>'
      + '<li><strong>Soporte por correo</strong> en 24 horas hábiles y comunidad de estudiantes por WhatsApp.</li>'
      + '<li><b><i>Urbanismo, paisajismo y Arquitectura Consciente</i></b> aplicados a proyectos reales.</li>'
      + '<li>Certificación como <b><i>Especialista en Armonización de Espacios con Geometría Sagrada</i></b>.</li>'
      + '<li>El libro <b><i>“Geometría Sagrada”</i></b> de regalo en tu casa.</li>'
      + '</ul>',
  },
};

const LOGROS = [
  { t: 'Leer cualquier plano', x: 'Y detectar qué zona está desequilibrada y cómo restablecerla con Geometría Sagrada.', img: 'trazo-compas' },
  { t: 'Construir en tercera dimensión', x: 'Sólidos Platónicos, la Estrella Madre y el Vector de Equilibrio, para activar o neutralizar energéticamente cualquier ambiente.', img: 'construccion-manos' },
  { t: 'Detectar líneas geopatógenas', x: 'Y telúricas con varillas, para encontrar la causa real de lo que la casa no explica.', img: 'vesica-lapiz' },
  { t: 'Aplicar Feng Shui y Arquitectura Consciente', x: 'Para convertir un proyecto propio o de un cliente en un espacio que funciona y se vive distinto.', img: 'trazo-toro' },
];

// PENDIENTE: cantidad de clases por módulo (los módulos de esta página no coinciden uno a uno con los cursos de la plataforma).
const MODULOS: Hoja[] = [
  { sobre: 'Módulo 1', corto: 'Fundamentos', breve: 'Trazos aplicados a planos', foto: 'prog-circulo', t: 'Fundamentos de Geometría Sagrada', items: [<><b>Los trazos paso a paso</b>, con proporción y simbolismo aplicados a planos</>, 'Las culturas que los usaron en sus construcciones'], para: 'Mirar un plano y reconocer su orden.' },
  { sobre: 'Módulo 2', corto: 'Sólidos Platónicos', breve: 'En 2D y 3D', foto: 'construccion-manos', t: 'Sólidos Platónicos en 2D y 3D', items: [<><b>Su construcción</b>, del papel a la tercera dimensión</>, 'Su aplicación práctica en la Armonización de Espacios'], para: 'Construir las piezas que después ubicás en cada ambiente.' },
  { sobre: 'Módulo 3', corto: 'Estrella Madre y Vector', breve: 'Activar un espacio', foto: 'octaedros', t: 'Estrella Madre y Vector de Equilibrio', items: [<>La construcción de <b>las dos herramientas</b></>], para: 'Activar y equilibrar un espacio.' },
  { sobre: 'Módulo 4', corto: 'Geobiología', breve: 'Varillas y péndulo', foto: 'prog-varillas', t: 'Ambientes geométricos y Geobiología', items: ['Líneas de Hartmann, Curry y fallas geológicas', <>Detectadas con <b>varillas, péndulo y testeo muscular</b></>], para: 'Encontrar en el terreno lo que la casa no explica.' },
  { sobre: 'Módulo 5', corto: 'Vivienda y trabajo', breve: 'Con Feng Shui', foto: 'prog-domo', t: 'Vivienda y espacio de trabajo', items: [<>La Geometría Sagrada aplicada con principios del <b>Feng Shui</b> y la <b>neuroarquitectura</b></>], para: 'Ordenar una casa o una oficina según quienes la usan.' },
  { sobre: 'Módulo 6', corto: 'Ambientación energética', breve: 'Del diagnóstico al cambio', foto: 'prog-boveda', t: 'Ambientación energética de espacios', items: [<><b>Del diagnóstico a la intervención</b></>], para: 'Tener un recorrido claro para trabajar en cada espacio.' },
  { sobre: 'Módulo 7', corto: 'Arquitectura Consciente', breve: 'Proyectos reales', foto: 'prog-laberinto', t: 'Urbanismo, paisajismo y Arquitectura Consciente', items: [<>Aplicados a <b>proyectos reales</b></>], para: 'Llevar lo aprendido a un proyecto propio o de un cliente.' },
];
const PARA_ARQUITECTOS: Hoja = { sobre: 'Para arquitectos', corto: 'Clases y mentoría 1:1', breve: 'Para tu estudio', foto: 'prog-edificio', t: 'Clases especiales y mentoría 1:1', items: ['Clases especiales con el equipo', <><b>6 sesiones 1:1 con Pablo</b></>], para: 'Sumar el servicio a tu estudio.' };
// Quiénes están a cargo (Pablo, 22/12/2026)
const A_CARGO = ['Javier Stocco', 'Silvia Gagliesi Lund', 'Marisa Balducci', 'Graciela Castro', 'Nancy Pujadas', 'Romina Gayo Streinzer'];

const EXPERIENCIA = 'El <strong>Espacio de Geometría Sagrada</strong> cuenta ya con más de 12 años enseñando a leer y armonizar espacios, y formó a miles de personas en más de 30 países a través de sus Cursos, Talleres y Seminarios presenciales y online.';
const DUDAS = '<p>Completá el formulario y te ayudamos a elegir el camino que mejor se ajusta a vos, con el programa y los medios de pago habilitados en tu país. También podés escribirnos a <strong><a href="mailto:info@espaciodegeometriasagrada.com">info@espaciodegeometriasagrada.com</a>. Te respondemos en menos de 48 hs.</strong></p>';

export default function EspecializacionArmonizacion(_: { page: PageData }) {
  // Sin elegir todavía se ve el video; al tocar una opción, su camino aparece ahí mismo, al lado (Pablo, 22/12/2026).
  const [elegido, setElegido] = useState<Camino | null>(null);
  const camino = elegido ?? 'especialista';
  const c = CAMINOS[camino];
  const opcion = (id: Camino, texto: string) => (
    <button type="button" aria-pressed={elegido === id} onClick={() => setElegido(id)}
      className={`flex min-h-[54px] w-full items-center justify-between gap-3 rounded-full px-6 text-left font-display text-[16px] font-medium leading-tight transition-colors ${elegido === id ? 'bg-[#094372] text-white' : 'bg-white text-[#094372] shadow-[inset_0_0_0_1.5px_#094372] hover:bg-[#eff5f9]'}`}>
      {texto}{elegido === id ? <Check size={18} className="flex-none text-[#66cc99]" aria-hidden /> : <ArrowRight size={18} className="flex-none" aria-hidden />}
    </button>
  );

  return (
    <>
      {/* Hero */}
      <section className="wrap grid grid-cols-12 items-center gap-x-6 gap-y-10 pb-[8svh] tope">
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <nav aria-label="Ruta" className="mb-5 text-small text-ink-2"><a href="/formaciones/" className="inline-flex min-h-[44px] items-center underline underline-offset-4">Formaciones</a> <span aria-hidden>/</span></nav>
          <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">12 años formando Especialistas</span></p>
          <MaskTitle text="Armonización de Espacios" className="display mt-6" style={{ fontSize: 'min(var(--fs-hero), clamp(40px, 4.6vw, 80px))', lineHeight: 0.98 }} />
          <p className="egs-neg mt-6 max-w-[46ch] text-reading leading-relaxed text-ink-2">Leé, diagnosticá y armonizá espacios con <b>Geometría Sagrada</b>, aplicando principios de <b>Feng Shui, Geobiología y Radiestesia</b>. <b>100% online. 9 meses. Certificación.</b></p>
          <div className="mt-7 grid max-w-[440px] gap-3">
            {opcion('arquitectos', 'Soy arquitecto o arquitecta')}
            {opcion('especialista', 'Soy decorador/a o diseñador/a de interiores')}
            <a href={ENTREVISTA} className="btn btn-primary min-h-[54px] justify-center">Solicitá tu entrevista <ArrowRight size={18} aria-hidden /></a>
          </div>
        </div>
        <div className="col-span-12 min-w-0 lg:col-span-6" aria-live="polite">
          {elegido ? (
            <div key={elegido} className="fc-abre egs-neg rounded-[24px] bg-[#eff5f9] p-6 sm:p-8">
              <p className="kicker">Tu camino</p>
              <h2 className="mt-3 font-display text-[clamp(23px,2.1vw,31px)] font-semibold leading-tight tracking-[-0.02em]">{c.nombre}</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-ink-2">{c.para}</p>
              <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{c.logro}</p>
              <ul className="mt-5 grid gap-x-5 gap-y-2.5 text-[15px] leading-snug text-ink sm:grid-cols-2">{c.claves.map((x) => <li key={x} className="flex gap-2"><Check size={17} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" />{x}</li>)}</ul>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <a href={ENTREVISTA} className="btn btn-primary inline-flex">Solicitá tu entrevista <ArrowRight size={18} aria-hidden /></a>
                <button type="button" onClick={() => setElegido(null)} className="inline-flex min-h-[44px] items-center gap-2 text-[15px] text-ink underline underline-offset-4"><Play size={15} aria-hidden /> Ver el video</button>
              </div>
            </div>
          ) : <Video provider="youtube" id="BiBSGnFBoNY" title="Presentación de la Especialización en Armonización de Espacios" />}
        </div>
      </section>

      {/* Fondo azul */}
      <FranjaFlor titulo="Hace más de 12 años enseñamos a leer y armonizar espacios" kicker="Geometría Sagrada, Feng Shui y Geobiología">
        <p>Enseñamos a <b>leer y armonizar espacios</b> a partir de la <b><i>Geometría Sagrada</i></b>, aplicando conocimientos de <b>Feng Shui</b> y <b>Geobiología</b>. En este tiempo formamos a miles de personas en <b>más de 30 países</b>, muchas de las cuales hoy reinventaron su profesión.</p>
      </FranjaFlor>

      {/* La Especialización: el detalle del camino elegido arriba */}
      <section id="camino" className="wrap scroll-mt-24 py-[var(--section-y)]" data-rv>
        <div className="grid grid-cols-12 gap-x-6 gap-y-10">
          <div className="col-span-12 min-w-0 lg:col-span-6">
            <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>La Especialización</h2>
            {elegido === 'arquitectos' && <p className="mt-3 font-display text-[20px] font-semibold italic leading-snug text-ink">Arquitectura y Urbanismo</p>}
            <div className="prose-egs egs-neg mt-6" dangerouslySetInnerHTML={{ __html: c.lista }} />
            <p className="mt-4 text-[15px] text-ink-3">Varillas, péndulo y demás materiales de práctica se adquieren por separado.</p>
            <BtnEntrevista texto="Solicitá tu entrevista de admisión" />
          </div>
          {/* PENDIENTE: fotos nuevas de Armonización (las pide Pablo a su equipo) */}
          <div className="col-span-12 min-w-0 lg:col-span-6">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] lg:aspect-auto lg:h-full lg:[&_img]:absolute lg:[&_img]:inset-0">
              <Img name={camino === 'arquitectos' ? 'monique-taller' : 'home-pilar-armonizacion'} alt={camino === 'arquitectos' ? 'Monique Dumoulin, arquitecta, en un taller' : 'Medición de un ambiente con varillas'} sizes="(min-width:1024px) 46vw, 100vw" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Al finalizar vas a poder */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <h2 className="max-w-[24ch] font-display font-medium tracking-[-0.03em]" style={h2} data-rv><b className="font-semibold italic">Al finalizar, vas a poder:</b></h2>
        <TarjetasFinas items={LOGROS} columnas={4} />
      </section>

      {/* El programa: los módulos se abren al tocarlos */}
      <section id="programa" className="sec-azul scroll-mt-24 py-[var(--section-y)]">
        <div className="wrap egs-neg">
          <h2 className="font-display font-medium tracking-[-0.03em]" style={h2}>El programa: 7 módulos</h2>
          <p className="mt-4 max-w-[70ch] text-reading leading-relaxed text-white/85">{camino === 'arquitectos' ? 'En tu camino se suman clases especiales con el equipo.' : <>Los 7 módulos completos, con <b>trabajos prácticos y devolución</b>.</>} Tocá cada uno para ver qué vas a aprender.</p>
          <Abanico hojas={camino === 'arquitectos' ? [...MODULOS, PARA_ARQUITECTOS] : MODULOS} porFila={4} />
          <BtnEntrevista />
        </div>
      </section>

      <SecTestimonios entrevista={ENTREVISTA} />

      {/* Inscripción */}
      <section id="inscripcion" className="wrap grid scroll-mt-24 grid-cols-12 gap-x-6 gap-y-8 py-[var(--section-y)]" data-rv>
        <div className="col-span-12 lg:col-span-5">
          <h2 className="font-display font-semibold tracking-[-0.03em]" style={h2}>¿Querés anotarte? ¿Conocer los medios de pago disponibles?</h2>
          <p className="mt-5 text-reading text-ink-2">Solicitá tu entrevista de admisión.</p>
        </div>
        <div className="col-span-12 lg:col-span-6 lg:col-start-7 lg:self-end">
          <p className="text-reading leading-relaxed text-ink-2">El ingreso es personalizado: completás el formulario y tenemos una reunión para conocerte y despejar todas tus dudas antes de empezar.</p>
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
