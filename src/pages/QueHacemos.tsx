import type { PostCard } from '../types';
// "Qué hacemos": página propia con el mismo orden de contenido que la original
// (https://espaciodegeometriasagrada.com/que-hacemos/), dibujada con el lenguaje de la home:
// tipografía grande, trazos geométricos en línea, blanco puro y acentos en verde agua.
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Plus } from 'lucide-react';
import type { PageData } from '../types';
import { MaskTitle } from '../components/site/Bits';
import { Img } from '../lib/Img';
import { Trazo } from '../components/site/Trazo';
import { Torbellino } from '../components/site/Torbellino';
import { Blog } from '../components/Blog';
import { Equipo } from '../components/Equipo';
import { links, redes } from '../content';

/* ---------- Trazos propios de la página ---------- */

function Glifo({ n }: { n: number }) {
  const ink = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const gd = { fill: 'none', stroke: 'var(--pencil)', strokeWidth: 1 };
  return (
    <svg viewBox="0 0 96 96" className="h-12 w-12" aria-hidden="true">
      {n === 0 && (<>
        {/* Compás: los trazos se hacen con compás */}
        <path {...gd} d="M18 82 A38 38 0 0 1 78 82" strokeDasharray="3 3" />
        <line {...ink} x1={48} y1={6} x2={48} y2={14} />
        <circle {...ink} cx={48} cy={19} r={5} />
        <path {...ink} d="M45 23 L26 82 M51 23 L70 82" />
        <path {...ink} d="M36 52 L60 52" strokeWidth={1.2} />
        <path {...ink} d="M70 82 L73 90" strokeWidth={2.4} />
        <circle cx={26} cy={84} r={2.6} fill="var(--accent)" />
      </>)}
      {n === 1 && (<>
        <circle {...gd} cx={48} cy={50} r={38} />
        <path {...ink} d="M48 14 L80 32 L80 68 L48 86 L16 68 L16 32 Z" />
        <path {...ink} d="M48 14 L48 50 M48 50 L80 68 M48 50 L16 68" strokeWidth={1.2} />
        <path {...gd} d="M48 86 L48 50 M48 50 L80 32 M48 50 L16 32" strokeDasharray="3 3" />
      </>)}
      {n === 2 && (<>
        <rect {...ink} x={10} y={22} width={76} height={47} />
        <path {...ink} d="M57 22 V69 M57 40 H86" strokeWidth={1.2} />
        <path {...gd} d="M57 69 A47 47 0 0 1 10 22" />
        <path stroke="var(--accent)" strokeWidth={1.8} fill="none" d="M10 69 A47 47 0 0 1 57 22 A29 29 0 0 1 86 51" />
      </>)}
      {n === 3 && (<>
        <circle {...gd} cx={48} cy={48} r={40} />
        <path {...ink} d="M48 8 L88 48 L48 88 L8 48 Z" />
        <path {...ink} d="M48 8 L56 56 L48 88 M8 48 L56 56 L88 48" strokeWidth={1.2} />
        <path {...gd} d="M48 8 L40 40 L48 88 M8 48 L40 40 L88 48" strokeDasharray="3 3" />
        <circle cx={56} cy={56} r={2.4} fill="var(--accent)" />
      </>)}
    </svg>
  );
}

/* ---------- Contenido (textos de la página original) ---------- */
const etimologia = [
  { palabra: 'Geo', dibujo: '/img/qh/geo-brote.png', foto: 'qh-geo', alt: 'Brote que crece en la tierra', raiz: 'γῆ · tierra', texto: 'Tierra, de la tierra conocido por los griegos donde ésta desarrolla lo que está en ella.' },
  { palabra: 'Metría', dibujo: '/img/qh/metria-escuadra.png', foto: 'qh-metria', alt: 'Escuadra de madera', raiz: 'μέτρον · medida', texto: 'Medida, pero en todo lo que nos rodea, en la naturaleza y en el cosmos observamos que si bien es medible obedece a proporciones, patrones, sistemas, códigos y símbolos que surgen como fuente de vida de la materia y del espíritu.' },
  { palabra: 'Sagrada', dibujo: null, foto: 'qh-sagrada', alt: 'Rosetón de vitrales de una catedral', raiz: 'sacrum · lo sagrado', texto: 'Lo Sagrado es una noción que, permite a un grupo o una sociedad humana creer en una separación binaria, es lo opuesto a lo profano, es el respeto a la vida. La espiritualidad es el respeto de lo esencial: amar la vida. Lo Sagrado está asociado a lo sustentable. Un proceso sustentable o sostenible es aquel que puede mantenerse en el tiempo por sí mismo, sin ayuda exterior y sin que se produzca la escasez de los recursos existentes.' },
];

// Lugares donde aparece la Geometría Sagrada (fotos del Drive del Espacio y del News Geométrico).
const enElArte = [
  { img: 'qh-arte-vitruvio', alt: 'El Hombre de Vitruvio, de Leonardo da Vinci' },
  { img: 'qh-arte-roseton', alt: 'Rosetón de una catedral gótica' },
  { img: 'qh-arte-disco', alt: 'Disco de vinilo girando' },
  { img: 'qh-arte-piramide', alt: 'Pirámide de Chichén Itzá, en México' },
  { img: 'qh-arte-mona-lisa', alt: 'La Gioconda, de Leonardo da Vinci, con la espiral áurea' },
  { img: 'qh-arte-cupula', alt: 'Cúpula vista desde abajo' },
];

const pilaresQH = [
  { titulo: 'Trazos de Geometría Sagrada', img: 'trazo-compas', corto: 'Compás, regla y lápiz para hacer consciente lo que está en tu inconsciente.', texto: ['Los trazos de Geometría Sagrada te permiten hacer consciente lo que está en tu inconsciente. A través de los trazos comprenderás el lenguaje de la vida y su importancia en todo lo que existe.', 'Cuando te pones en contacto con los códigos Sagrados y los trazas, estos relajan la mente, te hacen más consciente, re-ordenan tu estructura interna y trabajan sobre tu campo emocional. Re-cordando quien eres.'] },
  { titulo: 'Construcciones de Bio-Geometrías', img: 'construccion-manos', corto: 'Armás las formas en 3D con tus manos y las llevás a tu vida diaria.', texto: ['A medida que construyes Herramientas de la Geometría Sagrada te equilibras y armonizas tu Geometría interna.', 'Luego estas herramientas las puedes aplicar en tu vida diaria, para armonizar tu espacio, dándole mayor sustentabilidad y mayor vitalidad, para utilizar en la consulta y en Medicina de la forma.'] },
  { titulo: 'Armonización de Espacios Físicos', img: 'home-pilar-armonizacion', corto: 'Volvé a la relación entre vos, tu casa y tu entorno.', texto: ['Hace milenios se creaban espacios basándose en los principios de la Geometría Sagrada, vivíamos en armonía y equilibrio con la naturaleza, la observación de la misma y su interacción con el ser humano.', 'Te proponemos volver a la conciencia de esa relación con tu entorno, tu espacio diario, Re-creando vida y sustentabilidad en los espacios.'] },
  { titulo: 'Medicina de las Formas', img: 'home-pilar-medicina', corto: 'Las formas, en 2D y 3D, aplicadas a la práctica.', texto: ['Medicina de la Forma es la práctica nacida del pasaje de lo Instintivo a lo Cuántico llevada a formas de 2D y 3D para su aplicación.', 'Es un Camino hacia lo Sagrado, al Campo Fractal, Geometría Perfecta que reordena nuestra Geometría desajustada y define a la Vida en distribución eficiente e irradiación de energía.'] },
];

// Tarjeta como las de la home: foto + ícono; el texto completo se desliza hacia abajo.
function PilarCard({ p, n }: { p: (typeof pilaresQH)[number]; n: number }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <article className="group flex flex-col overflow-hidden rounded-[22px] bg-paper shadow-[inset_0_0_0_1px_var(--line-2)]">
      <div className="relative aspect-[4/3]">
        <Img name={p.img} alt="" sizes="(min-width:1024px) 24vw, (min-width:640px) 48vw, 100vw" className={`absolute inset-0 h-full w-full object-cover ${p.img === 'construccion-manos' ? 'object-[50%_30%]' : ''}`} />
        <span className="absolute -bottom-10 left-6 grid h-20 w-20 place-items-center rounded-full bg-paper shadow-[0_6px_20px_rgb(9_67_114/0.18)]"><Glifo n={n} /></span>
      </div>
      <div className="flex flex-1 flex-col p-6 pt-14">
        <h3 className="font-display font-semibold leading-tight tracking-[-0.02em] lg:min-h-[3.75em] xl:min-h-[2.5em]" style={{ fontSize: 'clamp(21px, 1.6vw, 26px)' }}>{p.titulo}</h3>
        <p className="mt-3 text-[16px] leading-relaxed text-ink-2 lg:min-h-[4.9em]">{p.corto}</p>
        <div id={`qh-pilar-${n}`} className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: abierto ? '1fr' : '0fr' }} inert={!abierto}>
          <div className="overflow-hidden">
            {p.texto.map((t) => <p key={t} className="mt-4 text-[16px] leading-relaxed text-ink-2">{t}</p>)}
          </div>
        </div>
        <button type="button" onClick={() => setAbierto(!abierto)} aria-expanded={abierto} aria-controls={`qh-pilar-${n}`} aria-label={`${abierto ? 'Cerrar' : 'Leer más sobre'} ${p.titulo}`}
          className="mt-4 inline-flex min-h-[36px] items-center gap-1.5 self-start rounded-full bg-[#094372] px-4 text-[14px] font-medium text-white transition-colors hover:bg-[#0b5590]">
          {abierto ? 'Cerrar' : 'Leer más'} <Plus size={15} className={`transition-transform duration-300 ${abierto ? 'rotate-45' : ''}`} aria-hidden />
        </button>
      </div>
    </article>
  );
}

const propuestasQH = [
  { titulo: 'Clases gratuitas', img: 'qh-clases-gratuitas', texto: 'Un sábado al mes, nos encontramos en vivo y en directo desde nuestra web para compartir y multiplicar este conocimiento con todo el mundo. ¡Registrate y sumate a nuestras clases!', href: links.claseGratuita },
  { titulo: 'Nuestros eBooks', img: 'qh-ebooks', texto: '¿Quieres comenzar a aprender Geometría Sagrada? Nuestros eBooks son ideales entonces. Aprenderás los principios básicos y tus primeros trazos… ¡y además tendrás regalos sorpresa!', href: links.ebook },
  { titulo: 'Nuestros cursos', img: 'trazo-toro', texto: 'La Geometría Sagrada se aplica en 4 pilares: Trazos, Construcciones, Armonización de Espacios y Medicina de las Formas. Hay un curso para cada opción. ¡Conoce nuestras propuestas!', href: links.cursos },
  { titulo: 'Formación profesional', img: 'qh-formacion', texto: 'Más de 2000 estudiantes en todo el mundo están aprendiendo de manera profesional este conocimiento ancestral, y todo desde sus casas. ¡Hace click para conocer más!', href: links.formacionInfo },
];

export default function QueHacemos({ latest }: { page: PageData; latest?: PostCard[] }) {
  const k = (_n: string, t: string) => <p className="kicker">{t}</p>;

  return (
    <>
      {/* 1 · ¿Qué es la Geometría Sagrada? */}
      <section aria-labelledby="qh-title" className="wrap relative pb-[10svh] pt-32 lg:pt-40">
        <div className="grid grid-cols-12 items-center gap-x-4 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            <p className="kicker">Qué hacemos</p>
            <MaskTitle text="¿Qué es la Geometría Sagrada?" className="display mt-5" style={{ fontSize: 'clamp(46px, 6.6vw, 112px)' }} />
            <p className="mt-8 max-w-[34ch] font-display text-[clamp(22px,2vw,30px)] leading-snug text-ink">
              En el Espacio enseñamos Geometría Sagrada para que la apliques en tu vida: trazamos, construimos los sólidos, armonizamos espacios y usamos las formas como medicina.
            </p>
            <p className="mt-6 max-w-[52ch] text-body text-ink-2">
              La Geometría Sagrada es el lenguaje del universo, codificado en símbolos y patrones, donde <span className="text-ink">la medida es profana</span> y <span className="font-medium text-accent-ink">la Proporción es Sagrada</span>.
            </p>
          </div>
          <div className="col-span-12 sm:col-span-8 sm:col-start-3 lg:col-span-5 lg:col-start-8">
            <Trazo tipo="semilla" className="w-full" />
          </div>
        </div>
      </section>

      {/* 2 · Descubramos juntos qué significa */}
      <section aria-labelledby="qh-etim" data-rv className="rv wrap border-t hairline py-[12svh]">
        {k('01', 'La palabra')}
        <h2 id="qh-etim" className="h-section mt-3 max-w-[18ch]" style={{ fontSize: 'var(--fs-h2)' }}>Descubramos juntos qué significa la Geometría Sagrada</h2>
        <div className="mt-12 grid gap-x-12 gap-y-12 lg:grid-cols-3">
          {etimologia.map((e, i) => (
            <article key={e.palabra}>
              {/* Elegido por Pablo (21/12/2026): dibujos en Geo y Metría, foto del rosetón en Sagrada. */}
              <div className="flex h-[170px] items-end">
                {e.dibujo ? <img src={e.dibujo} alt={e.alt} className="h-[120px] w-auto max-w-full object-contain object-left-bottom" loading="lazy" /> : <Img name={e.foto} alt={e.alt} sizes="280px" className="h-full w-[240px] rounded-[20px] object-cover" />}
              </div>
              <div className="relative mt-6 flex items-center justify-between lg:block">
                <h3 className="font-display font-semibold leading-none tracking-[-0.04em] text-ink" style={{ fontSize: 'clamp(48px, 5vw, 86px)' }}>{e.palabra}</h3>
                {i < 2 && <span className="font-display text-[clamp(40px,3.4vw,56px)] font-semibold leading-none text-accent lg:absolute lg:-right-[calc(24px+0.3em)] lg:top-1/2 lg:-translate-y-1/2" aria-hidden="true">+</span>}
              </div>
              <p className="mono mt-4 text-[15px] text-accent-ink">{e.raiz}</p>
              <p className="mt-4 text-body leading-relaxed text-ink-2">{e.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-label="Definición" className="sec-azul">
        <blockquote className="wrap py-[14svh] text-center">
          <p className="mx-auto max-w-[30ch] font-display font-normal leading-[1.18] tracking-[-0.02em] text-white" style={{ fontSize: 'clamp(28px, 3.4vw, 54px)' }}>
            La Geometría Sagrada es el estudio de las medidas y proporciones de la materia y la energía en relación con el principio de <b className="font-semibold">sustentabilidad</b> que crea la <b className="font-semibold">Vida</b>.
          </p>
        </blockquote>
      </section>

      {/* 3 · Un mismo patrón, del átomo a la galaxia */}
      <section aria-labelledby="qh-patron" data-rv className="rv wrap py-[12svh]">
        <div className="grid grid-cols-12 items-center gap-x-4 gap-y-10">
          <div className="col-span-12 aspect-square sm:col-span-8 sm:col-start-3 lg:col-span-5 lg:col-start-1">
            <Torbellino />
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            {k('02', 'Un mismo patrón')}
            <h2 id="qh-patron" className="mt-4 font-display text-[clamp(26px,2.6vw,40px)] font-semibold leading-tight tracking-[-0.02em]">
              Desde un simple átomo hasta una inmensa galaxia
            </h2>
            <p className="mt-6 max-w-[54ch] text-body leading-relaxed text-ink-2">Redescubrirla nos permite observar una planificación, desarrollo y mantenimiento en base a patrones, un lenguaje simbólico de las fuerzas de la creación del universo que nos ayuda a entender mentalmente lo que ya intuitivamente conocemos.</p>
            <p className="mt-5 max-w-[54ch] text-body leading-relaxed text-ink-2">Todo en el universo proviene de una misma fuente o Inteligencia Universal, podrás llamarlo, Madre Naturaleza, Espíritu. La Geometría Sagrada nos demuestra, como todo lo que existe fue creado por medio de los mismos principios básicos, como desde un simple átomo hasta una inmensa galaxia siguen un mismo patrón Geométrico idéntico.</p>
          </div>
        </div>
      </section>

      {/* 5 · Observá: tu ADN es Geometría Sagrada */}
      <section aria-labelledby="qh-adn" data-rv className="rv wrap border-t hairline py-[12svh]">
        <div className="grid grid-cols-12 items-center gap-x-4 gap-y-10">
          <div className="col-span-12 lg:col-span-7">
            {k('03', 'Observá')}
            <p id="qh-adn" className="mt-5 max-w-[40ch] font-display text-[clamp(22px,2.2vw,32px)] leading-snug text-ink">
              Tú puedes aplicar la observación y verás que tu ADN es Geometría Sagrada, forma y proporción.
            </p>
            <p className="mt-6 max-w-[56ch] text-body leading-relaxed text-ink-2">Los espacios verdes te hablan en secuencias binarias y fibonacci en un orden poco común y mágico. Todas las formas de la vida como lo sabemos emergen de códigos geométricos. El recordarlo te transforma, recuerdas que eres proporción y que eres parte de una maravillosa creación, la cual se organiza a sí misma. El alma se nutre de la información.</p>
          </div>
          <div className="col-span-8 col-start-3 h-[min(60svh,520px)] overflow-hidden rounded-[20px] lg:col-span-4 lg:col-start-9">
            <Img name="qh-adn-dorado" alt="Doble hélice del ADN" sizes="(min-width:1024px) 33vw, 70vw" className="h-full w-full object-cover" />
          </div>
        </div>

        <div className="mt-[12svh] grid grid-cols-12 items-center gap-x-4 gap-y-10">
          <ul className="col-span-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
            {enElArte.map((f) => <li key={f.img} className="overflow-hidden rounded-[18px]"><Img name={f.img} alt={f.alt} sizes="(min-width:1024px) 19vw, (min-width:640px) 32vw, 48vw" className="aspect-square w-full object-cover" /></li>)}
          </ul>
          <h3 className="col-span-12 font-display text-[clamp(28px,3vw,50px)] font-semibold leading-[1.12] tracking-[-0.02em] text-ink lg:col-span-4 lg:col-start-9">En el arte y la música, en los diseños arquitectónicos, encontrarás estos patrones de organización</h3>
        </div>

        <div className="sec-azul mt-[10svh] rounded-[28px] px-6 py-12 sm:px-12 lg:px-20 lg:py-20">
          <h3 className="mx-auto max-w-[24ch] text-center font-display text-[clamp(30px,3.6vw,60px)] font-semibold leading-[1.1] tracking-[-0.02em]">Recordarlos es parte de tu evolución consciente. ¡Te estás re-descubriendo!</h3>
          <p className="mx-auto mt-7 max-w-[46ch] text-center font-display text-[clamp(20px,1.7vw,26px)] leading-snug text-[var(--ochre)]">A través de la Geometría Sagrada podemos descubrir el equilibrio y la armonía existente en todos los aspectos de la vida y de nuestras relaciones.</p>
          <div className="mx-auto mt-10 grid max-w-[1000px] gap-x-14 gap-y-5 border-t border-white/20 pt-10 md:grid-cols-2">
            <p className="text-body leading-relaxed text-paper/85">Siendo testigo consciente comprenderás que las leyes matemáticas no son meras ecuaciones humanas, existen independientemente del intelecto. Lo que un hombre puede hacer es descubrir que están allí y tomar consciencia de ello.</p>
            <p className="text-body leading-relaxed text-paper/85">Los patrones Geométricos Sagrados de la creación se están volviendo a descubrir, es menester que lo hagamos en un contexto de comprensión espiritual.</p>
          </div>
        </div>
      </section>

      {/* 6 · Los 4 pilares */}
      <section aria-labelledby="qh-pilares" data-rv className="rv wrap border-t hairline py-[12svh]">
        {k('04', 'Los 4 pilares')}
        <h2 id="qh-pilares" className="h-section mt-3" style={{ fontSize: 'var(--fs-h2)' }}>Te proponemos descubrir y comprender la Geometría Sagrada basándonos en 4 pilares, independientes y complementarios</h2>
        <div className="mt-12 grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pilaresQH.map((p, i) => <PilarCard key={p.titulo} p={p} n={i} />)}
        </div>
      </section>

      {/* 7 · Propuestas, según el grado de interés */}
      <section aria-labelledby="qh-prop" data-rv className="rv wrap border-t hairline py-[12svh]">
        <div className="grid grid-cols-12 gap-x-4 gap-y-6">
          <div className="col-span-12 lg:col-span-5">
            {k('05', 'Propuestas')}
            <h2 id="qh-prop" className="h-section mt-3" style={{ fontSize: 'var(--fs-h2)' }}>Estas son nuestras propuestas</h2>
          </div>
          <p className="col-span-12 max-w-[46ch] text-lead text-ink-2 lg:col-span-6 lg:col-start-7 lg:self-end">Estos pilares puedes aprenderlos a través de diferentes modalidades, según el grado de interés que tengas en la involucración de los mismos.</p>
        </div>
        <div className="-mx-[var(--gutter)] mt-12 overflow-x-auto px-[var(--gutter)] [scrollbar-width:none]">
          <ol className="grid min-w-[1040px] grid-cols-4 border-y hairline">
            {propuestasQH.map((p, i) => (
              <li key={p.titulo} className={`flex flex-col px-5 py-7 lg:px-7 ${i > 0 ? 'border-l hairline' : ''}`}>
                <a href={p.href} className="group flex h-full flex-col">
                  <div className="aspect-[4/5] overflow-hidden rounded-[18px]">
                    <Img name={p.img} alt="" sizes="(min-width:1024px) 22vw, 260px" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <div className="mt-6 flex items-center gap-3">
                    <span className="mono text-[13px] text-ink-3">0{i + 1}</span>
                    <span className="flex gap-1.5" aria-label={`Nivel de involucración ${i + 1} de 4`}>
                      {[0, 1, 2, 3].map((d) => <i key={d} className={`block h-2.5 w-2.5 rounded-full ${d <= i ? 'bg-accent' : 'bg-transparent shadow-[inset_0_0_0_1.5px_var(--line-2)]'}`} />)}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-[clamp(22px,1.8vw,28px)] font-semibold leading-tight tracking-[-0.02em]">{p.titulo}</h3>
                  <p className="mt-3 flex-1 text-[17px] leading-relaxed text-ink-2">{p.texto}</p>
                  <span className="link-arrow mt-5 self-start">Ver más <ArrowRight size={18} aria-hidden /></span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 8 · Redes */}
      <section aria-labelledby="qh-redes" className="bg-ink py-[12svh] text-paper">
        <div className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-12">
          <div className="col-span-12 lg:col-span-5">
            <p className="kicker !text-paper/60">Redes</p>
            <h2 id="qh-redes" className="mt-4 font-display text-[clamp(28px,3vw,48px)] font-semibold leading-[1.08] tracking-[-0.02em]">Somos una comunidad de buscadores con más de 100.000 personas en las redes</h2>
            <p className="mt-5 max-w-[42ch] text-body text-paper/75">Estamos compartiendo y multiplicando este conocimiento. Seguinos y sumate.</p>
            <ul className="mt-8 flex flex-wrap gap-3">
              {redes.map((r) => (
                <li key={r.label}><a href={r.href} target="_blank" rel="noopener" className="btn btn-ghost-light">{r.label} <ArrowUpRight size={16} aria-hidden /></a></li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-6 lg:col-start-7">
            {['taller-grupo', 'octaedros', 'comunidad-brazos', 'comunidad-grupo'].map((n, i) => (
              <div key={n} className={`overflow-hidden rounded-[18px] ${i % 2 ? 'mt-8 aspect-[4/5]' : 'aspect-[4/5]'}`}>
                <Img name={n} alt="" sizes="(min-width:1024px) 24vw, 45vw" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9 · Últimos artículos · 10 · Equipo */}
      <Blog posts={latest} />
      <Equipo />
    </>
  );
}
