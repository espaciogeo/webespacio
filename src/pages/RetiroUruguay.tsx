// Retiro en Maldonado, Uruguay · /formaciones/experiencias/retiro-maldonado-uruguay/ · diseño propio (11/12/2026), pedido de Pablo.
// Toma textos y fotos de
// eventoUruguay (content/formaciones.ts). La reserva (precio, país y pago) está en ReservaRetiro.tsx.
import type { ReactNode } from 'react';
import { BedDouble, BookOpen, CalendarDays, CloudSun, Compass, Footprints, Gift, ListOrdered, MessageCircle, Sparkles, Star, Triangle, Users, UtensilsCrossed, Video as VideoIcon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Block, MediaRef, PageData } from '../types';
import { Accordion, MaskTitle, MediaImg, Video } from '../components/site/Bits';
import { Dibujo, type MotivoDibujo } from '../components/site/Dibujo';
import { ReservaRetiro, useEtapas, ddmm } from '../components/site/ReservaRetiro';
import { Img } from '../lib/Img';

const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.02 } as const;
const titulo = 'font-display font-bold tracking-[-0.03em]';
const RESERVAR = '#reservar';
const MAPA = 'https://maps.google.com/maps?q=-34.3547337,-54.7098809+(La+Federica+Eventos)&z=10&output=embed';

// Monique siempre antes que Pablo; los dos en negrita cursiva. "Espacio de Geometría Sagrada" en negrita azul.
function resaltar(html: string) {
  return html.replace(/Pablo y Monique/g, 'Monique y Pablo').replace(/Pablo, Monique/g, 'Monique, Pablo')
    .replace(/\b(Monique|Pablo)\b/g, '<span style="font-weight:700;font-style:italic">$1</span>')
    .replace(/Espacio de Geometría Sagrada/g, '<span style="font-weight:700;color:#094372">Espacio de Geometría Sagrada</span>');
}
const N = ({ children }: { children: ReactNode }) => <b className="italic">{children}</b>;
const B = ({ children }: { children: ReactNode }) => <b className="text-[#094372]">{children}</b>;

const APRENDES: { t: string; x: string; img?: string; dibujo?: MotivoDibujo }[] = [
  { t: 'Observarte observando', x: 'La manera en que observas el mundo define lo que piensas, haces y los resultados que obtienes. Descubrí cómo ser el observador de tu propia obra de teatro.', dibujo: 'ojo' },
  { t: 'Equilibrar tu vida', x: 'Hay una fuerza que impulsa cada área de tu vida. Aprendé a identificarla y equilibrarla, generando espacios de pausa, foco y reflexión.', dibujo: 'balanza' },
  { t: 'Activar tu potencial', x: 'Sos mucho más que un cuerpo físico. Reconocé tus cuerpos de energía y utilizá la información que contienen para activar todo tu potencial.', img: '/img/dibujo-energia-800.webp' },
  { t: 'Soltar el estrés y la sobrecarga', x: 'Creá una visión clara y aprendé a alinear tus acciones diarias con el resultado que realmente querés lograr.', img: '/img/dibujo-cabeza-800.webp' },
  { t: 'Conectar con energía ilimitada', x: 'Alcanzá un estado de máximo rendimiento entrenando tu cuerpo y tu energía a un nivel más profundo.', dibujo: 'infinito' },
  { t: 'Sostener el impulso en el tiempo', x: 'Descubrí cómo seguir empujando los límites de tu crecimiento en cada área de tu vida, mucho después de terminado el retiro.', dibujo: 'espiral' },
];
const INCLUYE: { t: string; x: string; dibujo: MotivoDibujo }[] = [
  { t: 'Materiales', x: 'Cuadernillos del retiro y materiales de trabajo para cada actividad', dibujo: 'cuaderno' },
  { t: 'Hospedaje', x: '2 noches en habitaciones compartidas de hasta 8 personas, con cama estilo marinera (una arriba, otra abajo)', dibujo: 'cama' },
  { t: 'Pensión completa', x: 'Cena de viernes y sábado, más desayuno, almuerzo y merienda de sábado y domingo', dibujo: 'plato' },
];
const REPORTES = [
  { v: '+ Foco', x: 'Una dirección clara de los pasos a seguir en sus desafíos' },
  { v: '+ Confianza', x: 'Aumento en la sensación de conexión con su intuición, incluso meses después del evento' },
  { v: '+ Plenitud', x: 'Una sensación de confianza en relación con el entorno' },
];
// Criterio: horarios y momentos del grupo en negrita; comidas libres en negrita cursiva.
const L = ({ children }: { children: ReactNode }) => <b className="italic">{children}</b>;
const CRONOGRAMA: { t: string; items: ReactNode[] }[] = [
  { t: 'Viernes 19 · Noche de Encuentro', items: [<b>Acceso al predio desde las 17 hs</b>, 'Recepción de estudiantes al complejo', 'Asignación de habitaciones y reconocimiento del lugar', <><b>20.30 hs Cena de bienvenida</b> con <N>Monique</N>, <N>Pablo</N> y equipo</>, <b>22.10 hs Ritual de apertura</b>] },
  { t: 'Sábado 20 · Día 1: Reconocimiento', items: [<L>Desayuno libre</L>, <b>Inicio de actividades: 10.30 hs</b>, 'Caminata y meditación al aire libre', 'Reconociendo tus Cuerpos de energía', 'Trazos de Geometría Sagrada', <b>Almuerzo en comunidad</b>, 'Descanso o actividad libre', <b>Re inicio de actividades: 15.30 hs</b>, 'Reconocer la brecha', <L>Merienda libre</L>, 'Herramientas para sostener el cambio', 'Uso aplicado de los Sólidos Platónicos', <b>Cierre 19 hs</b>, <L>Cena</L>] },
  { t: 'Domingo 21 · Día 2: Activación', items: [<L>Desayuno libre</L>, <b>Inicio de actividades: 10.00 hs</b>, 'De la célula a la tribu', 'Las 5 postas', 'Caminata por el laberinto', <b>Almuerzo de celebración</b>, 'Actividad de despedida', 'Ritual de cierre', <b>Cierre del evento: 16.30 hs</b>] },
];
const BONOS: { i: LucideIcon; t: string; x?: string; v: number }[] = [
  { i: BookOpen, t: 'Libro "Geometría Sagrada – Un camino de redescubrimiento"', x: 'De Monique y Pablo.', v: 37 },
  { i: VideoIcon, t: 'Zoom en vivo con Monique y Pablo', x: 'Unos días antes del retiro, para conocernos e ir llegando conectados.', v: 67 },
  { i: Compass, t: 'Taller de preparación', x: 'Para llegar con bases sólidas al evento.', v: 97 },
  { i: Triangle, t: 'Clase "Los 4 pilares de la Geometría Sagrada"', v: 27 },
  { i: Sparkles, t: 'Clase "Construcción del Cuerpo de Luz"', v: 47 },
  { i: MessageCircle, t: 'Comunidad exclusiva de WhatsApp', x: 'Para seguir en contacto con el grupo después del retiro.', v: 47 },
];
const STACK: [string, number][] = [
  ['Seminario presencial 2 días + materiales de trabajo', 450], ['Hospedaje 2 noches + pensión completa', 240], ['Libro "Geometría Sagrada"', 37],
  ['Zoom en vivo con Monique y Pablo', 67], ['Taller de preparación', 97], ['Clase "Los 4 pilares de la Geometría Sagrada"', 27],
  ['Clase "Construcción del Cuerpo de Luz"', 47], ['Comunidad exclusiva de WhatsApp', 47],
];
const ANTES: { i: LucideIcon; x: ReactNode }[] = [
  { i: CalendarDays, x: <>Las actividades centrales son los <b>Día 1 y 2</b>: te sugerimos revisar los horarios de acceso al predio del viernes, y de inicio y cierre del sábado y domingo, para coordinar tu viaje.</> },
  { i: BedDouble, x: <>Las camas son <b>estilo marinera</b> (una arriba, otra abajo), en habitaciones compartidas de <b>hasta 8 personas</b>. No hay habitaciones individuales.</> },
  { i: ListOrdered, x: <>Las camas se asignan <b>por orden de inscripción</b>.</> },
  { i: CloudSun, x: <>El clima <b>no afecta</b> la realización del evento: se hace llueva o truene.</> },
  { i: Footprints, x: <>No recomendado para personas con dificultades de movilidad: puede haber caminatas y actividades al aire libre si el clima lo permite.</> },
  { i: Users, x: <>Los cupos son <b>limitados para 30 personas</b>.</> },
  { i: Gift, x: <>Al finalizar, recibís un <b>regalo de asistencia</b> (no se entrega certificado).</> },
  { i: UtensilsCrossed, x: <>Contarás con un <b>formulario para solicitar tu menú</b> días previos al evento.</> },
];
// Testimonios: los dos de la página del retiro y uno de la Formación (Gema Lopez Gorosove, /formacion-profesional/).
const TESTIMONIOS = [
  { t: 'Llegué sin saber qué esperar y me fui con una decisión que venía postergando hace 2 años: dejar un trabajo que no me representaba.', n: 'María F.', r: 'Buenos Aires, participante edición 2025' },
  { t: 'En un fin de semana entendí un patrón que arrastraba hace 10 años. Los ejercicios de geometría lo hicieron tangible, no solo teórico.', n: 'Sebastián R.', r: 'Montevideo' },
  { t: 'No había experimentado anteriormente la cálida sensación de haber sido acogida en una familia tan amorosa.', n: 'Gema Lopez Gorosove', r: 'Argentina' },
];

function Icono({ img, dibujo }: { img?: string; dibujo?: MotivoDibujo }) {
  return img
    ? <img src={img} alt="" aria-hidden="true" width={800} height={800} loading="lazy" className="h-28 w-28 object-contain" />
    : <Dibujo motivo={dibujo!} className="h-28 w-28" />;
}

export default function RetiroUruguay({ page }: { page: PageData }) {
  const { actual } = useEtapas();
  const portada = page.hero?.image as MediaRef | undefined;
  const galeria = (page.sections.flatMap((s) => s.blocks).find((b) => b.t === 'gallery') as Extract<Block, { t: 'gallery' }> | undefined)?.images ?? [];
  const faqItems = (page.faq ?? []).map((f) => ({ ...f, html: f.html ? resaltar(f.html.replace('en la misma habitación de 4 personas', 'en la misma habitación (de hasta 8 personas)')) : f.html }));
  const total = STACK.reduce((a, [, v]) => a + v, 0);

  return (
    <>
      {/* Portada: toda la caja (texto, datos y video) con la foto del retiro de fondo */}
      <section className="wrap pb-[7svh] tope">
        <div className="relative overflow-hidden rounded-[28px]">
          {portada && <MediaImg m={portada} eager sizes="100vw" className="absolute inset-0 h-full w-full object-cover" />}
          <div className="absolute inset-0 bg-[#094372]/65 lg:hidden" aria-hidden="true" />
          <div className="absolute inset-0 hidden bg-gradient-to-r from-[#094372]/85 via-[#094372]/55 to-[#094372]/20 lg:block" aria-hidden="true" />
          <div className="relative grid grid-cols-12 items-center gap-x-0 gap-y-8 p-6 text-white sm:p-10 lg:gap-x-8 lg:p-14">
            <div className="col-span-12 lg:col-span-7">
              {page.breadcrumb && (
                <nav aria-label="Ruta" className="mb-4">
                  <ol className="flex flex-wrap items-center gap-2 text-small text-white/85">
                    {page.breadcrumb.map((b) => <li key={b.href} className="flex items-center gap-2"><a href={b.href} className="inline-flex min-h-[44px] items-center underline underline-offset-4">{b.label}</a><span aria-hidden="true">/</span></li>)}
                  </ol>
                </nav>
              )}
              <p className="kicker !text-[#66CC99]">19 al 21 de marzo · Maldonado · Uruguay · Retiro · Seminario</p>
              <MaskTitle text={page.title} className="display mt-5 text-white [text-shadow:0_2px_24px_rgb(9_67_114/0.5)]" style={{ fontSize: 'var(--fs-hero)', lineHeight: 0.98 }} />
              <p className="mt-6 font-display text-[clamp(18px,1.7vw,24px)] font-bold uppercase leading-snug tracking-[0.01em]">Una propuesta intensiva en el medio de la naturaleza</p>
              <p className="mt-3 max-w-[56ch] text-reading leading-relaxed text-white/95">Te invitamos a pasar 2 noches y dos días con <N>Monique</N>, <N>Pablo</N> y equipo.</p>
            </div>
            <div className="col-span-12 lg:col-span-5">
              <Video provider="vimeo" id="1021827689" title="Activando tu Campo de Potencial" />
            </div>
            <dl className="col-span-12 grid grid-cols-1 gap-x-6 gap-y-4 border-t border-white/30 pt-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
              {[['Fechas', '19 al 21 de marzo'], ['Lugar', 'La Federica Eventos, Maldonado'], ['Cupos', 'Últimos disponibles'], ['Hoy', `U$D ${actual.valor}`]].map(([l, v]) => (
                <div key={l} className="min-w-0">
                  <dt className="kicker !text-white/75">{l}</dt>
                  <dd className="mt-1.5 font-display text-reading font-bold leading-snug text-white">{v}{l === 'Hoy' && actual.fechaLimite && <span className="block text-small font-normal text-white/80">hasta el {ddmm(actual.fechaLimite)}</span>}</dd>
                </div>
              ))}
            </dl>
            <div className="col-span-12 hidden lg:block">
              <a href={RESERVAR} className="btn bg-[#66CC99] text-[#094372] hover:bg-white">Reservar mi lugar</a>
            </div>
          </div>
        </div>
      </section>

      {/* Un seminario intensivo: texto a la izquierda, foto a la derecha */}
      <section className="wrap grid grid-cols-12 items-center gap-x-6 gap-y-8 py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-7">
          <h2 className={titulo} style={h2}>Un seminario intensivo para experimentar el poder de la Geometría Sagrada, en convivencia, con un grupo reducido de personas.</h2>
          <p className="mt-6 max-w-[60ch] text-reading leading-relaxed text-ink-2">En un fin de semana, vas a nombrar el patrón que te frena y salir con una práctica concreta para romperlo — no solo con una intención.</p>
        </div>
        <div className="col-span-12 lg:col-span-5">
          {galeria[0] && <div className="overflow-hidden rounded-[22px]"><MediaImg m={galeria[0]} sizes="(min-width:1024px) 40vw, 100vw" className="aspect-[4/3] w-full object-cover" /></div>}
        </div>
      </section>

      {/* ¿Qué aprenderás? */}
      <section className="wrap py-[var(--section-y)]">
        <h2 className={`text-center ${titulo}`} style={{ fontSize: 'clamp(38px, 5vw, 72px)', lineHeight: 1.02 }}>¿Qué aprenderás en este Seminario?</h2>
        <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-3">
          {APRENDES.map((a) => (
            <div key={a.t} className="flex flex-col items-center gap-3 text-center">
              <Icono img={a.img} dibujo={a.dibujo} />
              <h3 className="font-display text-h4 font-bold leading-tight tracking-[-0.02em] text-ink">{a.t}</h3>
              <p className="text-reading leading-relaxed text-ink-2">{a.x}</p>
            </div>
          ))}
        </div>
        {galeria.length > 0 && (
          <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {galeria.map((m, i) => (
              <div key={i} className={`h-[320px] overflow-hidden rounded-[16px] lg:h-[415px] ${i === galeria.length - 1 && galeria.length % 2 === 1 ? 'col-span-2 sm:col-span-1' : ''}`}>
                <MediaImg m={m} sizes="(min-width:1024px) 20vw, 50vw" className="h-full w-full object-cover" />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* En experiencias anteriores (fondo azul) */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap text-white">
          <h2 className={`mx-auto max-w-[24ch] text-center text-white ${titulo}`} style={h2}>En experiencias anteriores de Geometría Sagrada, las y los participantes reportaron:</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {REPORTES.map((r) => (
              <div key={r.v} className="border-t border-white/25 pt-5 text-center">
                <p className="font-display text-stat font-bold leading-none tracking-[-0.04em] text-[#66CC99]">{r.v}</p>
                <p className="mt-3 text-body text-white/85">{r.x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ponentes: fotos a la izquierda, texto a la derecha */}
      <section className="wrap grid grid-cols-12 items-center gap-x-6 gap-y-8 py-[var(--section-y)]">
        <div className="col-span-12 grid grid-cols-2 gap-3 lg:col-span-5">
          {[['equipo-monique', 'Monique Dumoulin'], ['equipo-pablo', 'Pablo Pettinaroli']].map(([img, nombre]) => (
            <div key={img} className="aspect-[4/5] overflow-hidden rounded-[22px]"><Img name={img} alt={nombre} sizes="(min-width:1024px) 20vw, 50vw" className="h-full w-full object-cover" /></div>
          ))}
        </div>
        <div className="col-span-12 flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
          <h2 className={titulo} style={h2}><N>Monique</N> y <N>Pablo</N></h2>
          <div className="grid gap-4 text-reading leading-relaxed text-ink-2 [&_b]:text-ink">
            <p>Desde hace más de <N>12 años</N>, tenemos la misión de compartir y multiplicar este conocimiento ancestral. Hemos acompañado a <N>miles de personas en más de 30 países</N> con nuestras propuestas presenciales y nuestra <N>Formación Online</N>.</p>
            <p><N>Monique</N> es Arquitecta y Fundadora del <B>Espacio de Geometría Sagrada</B>; <N>Pablo</N> es Diseñador Multimedial.</p>
            <p>Juntos, encabezamos un equipo interdisciplinario de personas que aman lo que hacen y lo ponen al servicio.</p>
          </div>
        </div>
      </section>

      {/* Cronograma: fondo azul, tarjetas blancas */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <h2 className={`text-center text-white ${titulo}`} style={h2}>Cronograma</h2>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {CRONOGRAMA.map((d) => (
              <article key={d.t} className="rounded-[22px] bg-white p-6">
                <h3 className="font-display text-h4 font-bold leading-tight tracking-[-0.02em] text-[#094372]">{d.t}</h3>
                <ul className="mt-4 grid gap-2 text-body leading-snug text-[#444] [&_b]:text-[#094372]">
                  {d.items.map((x, i) => <li key={i} className="flex gap-2"><span className="mt-[9px] h-1.5 w-1.5 flex-none rounded-full bg-[#66CC99]" aria-hidden="true" /><span>{x}</span></li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ¿Qué incluye tu entrada? */}
      <section className="wrap py-[var(--section-y)]">
        <h2 className={`text-center ${titulo}`} style={h2}>¿Qué incluye tu entrada?</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {INCLUYE.map((c) => (
            <article key={c.t} className="flex flex-col items-center gap-3 rounded-[22px] border hairline bg-[var(--ux-surface)] p-6 text-center">
              <Icono dibujo={c.dibujo} />
              <h3 className="font-display text-h4 font-bold leading-tight tracking-[-0.02em] text-ink">{c.t}</h3>
              <p className="text-body leading-relaxed text-ink-2">{c.x}</p>
            </article>
          ))}
        </div>

      </section>

      {/* Bonos y "Todo lo que recibís" (fondo azul, tarjetas blancas) */}
      <section className="bg-[#094372] py-[var(--section-y)]">
        <div className="wrap">
        <h3 className={`text-center text-white ${titulo}`} style={{ fontSize: 'clamp(28px,3vw,40px)', lineHeight: 1.1 }}>Y además, estos <b className="italic">bonos de regalo</b></h3>
        <div className="mt-10 grid grid-cols-12 items-start gap-x-8 gap-y-8">
          <div className="col-span-12 grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {BONOS.map((b) => (
              <article key={b.t} className="flex flex-col items-center rounded-[16px] bg-white p-4 text-center">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-[#eafff4] text-[#094372]"><b.i size={20} aria-hidden /></span>
                <h4 className="mt-3 font-display text-small font-bold leading-snug text-[#094372]">{b.t}</h4>
                {b.x && <p className="mt-1 text-small text-ink-2" dangerouslySetInnerHTML={{ __html: resaltar(b.x) }} />}
                <p className="mt-2 text-[13px] font-bold text-[#094372]">Valorado en <s>U$D {b.v}</s>, será de regalo</p>
              </article>
            ))}
          </div>
          <div className="col-span-12 rounded-[18px] bg-white p-6 sm:p-8 lg:col-span-5">
            <p className="text-center font-display text-reading font-bold text-[#094372]">¡Más de U$D 100.- en regalos y el libro entregado personalmente!</p>
            <p className="kicker mt-6 text-center">Todo lo que recibís</p>
            <dl className="mt-4 text-body text-[#333]">
              {STACK.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-[#e2e8f0] py-2 last:border-0">
                  <dt dangerouslySetInnerHTML={{ __html: resaltar(k) }} /><dd className="flex-none font-bold text-[#094372]">U$D {v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 border-t-2 border-[#094372] pt-4 font-display">
              <p className="flex justify-between text-body text-[#555]"><span>Valor total</span><s>U$D {total}</s></p>
              <p className="mt-1 flex justify-between text-reading font-bold text-[#094372]"><span>Tu inversión hoy</span><span>U$D {actual.valor}</span></p>
              <p className="mt-1 flex justify-between text-reading font-bold text-[#66CC99]"><span>Ahorrás</span><span>U$D {total - actual.valor}</span></p>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* La Federica Eventos (fondo azul): información a la izquierda, mapa a la derecha */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap grid grid-cols-12 items-center gap-x-8 gap-y-8 text-white">
          <div className="col-span-12 flex flex-col gap-4 lg:col-span-5">
            <p className="kicker">Ubicación</p>
            <h2 className={`text-white ${titulo}`} style={h2}>La Federica Eventos</h2>
            <p className="flex items-center gap-2 text-body"><span className="flex text-[#f5a623]">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={18} fill="currentColor" aria-hidden />)}</span><span className="text-white/75">4.9 en Google</span></p>
            <p className="text-reading text-white/90">La Federica, 20500 Aiguá, Departamento de Maldonado, Uruguay</p>
            <p className="text-body text-white/80">Instagram: @lafedericaeventos</p>
            <p className="text-body leading-relaxed text-white/85"><b className="text-white">Cómo llegar:</b> al confirmar tu inscripción te compartimos indicaciones de acceso y la posibilidad de coordinar traslado compartido con otros participantes.</p>
            <a href="https://maps.app.goo.gl/C96HkzZPPE6AP8n9A" target="_blank" rel="noopener" className="btn mt-2 self-start bg-[#66CC99] text-[#094372] hover:bg-white">Cómo llegar en Google Maps</a>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <iframe src={MAPA} title="Mapa de La Federica Eventos" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="aspect-[16/10] w-full rounded-[18px] border-0" />
          </div>
        </div>
      </section>

      {/* Antes de reservar, tené en cuenta */}
      <section className="wrap py-[var(--section-y)]">
        <h2 className={`text-center ${titulo}`} style={h2}>Antes de reservar, tené en cuenta</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {ANTES.map(({ i: I, x }, k) => (
            <div key={k} className="flex items-start gap-4 rounded-[18px] border hairline bg-[var(--ux-surface)] p-5">
              <span className="grid h-12 w-12 flex-none place-items-center rounded-full bg-[#eafff4] text-[#094372]"><I size={22} aria-hidden /></span>
              <p className="text-body leading-relaxed text-ink-2 [&_b]:text-[#094372]">{x}</p>
            </div>
          ))}
        </div>

        {/* Garantía con el sello de los 12 años */}
        <div className="mt-14 flex flex-col items-center gap-8 rounded-[24px] border-2 border-[#094372] bg-white p-8 text-center sm:flex-row sm:p-12 sm:text-left">
          <img src="/img/sello-12-anios.webp" alt="Sello: 12 años compartiendo y multiplicando" width={400} height={400} loading="lazy" className="h-40 w-40 flex-none lg:h-48 lg:w-48" />
          <div>
            <h3 className="font-display font-bold tracking-[-0.02em] text-[#094372]" style={{ fontSize: 'clamp(28px,3vw,40px)', lineHeight: 1.1 }}>Garantía de compromiso</h3>
            <p className="mt-3 text-reading leading-relaxed text-[#333]">Si en las primeras 2 horas del viernes sentís que este espacio no es para vos, avisás al equipo y te ofrecemos pasar tu entrada a la próxima fecha, sin cargo. Vení sin el miedo a "¿y si no me sirve?".</p>
          </div>
        </div>
      </section>

      {/* Reserva: precio, país y pago */}
      <section id="reservar" className="scroll-mt-24 bg-[#094372] py-[var(--section-y)]">
        <div className="wrap"><ReservaRetiro /></div>
      </section>

      {/* Testimonios (fondo azul) */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap text-white">
          <h2 className={`mx-auto max-w-[26ch] text-center text-white ${titulo}`} style={h2}>Mirá lo que vivieron los participantes de la edición anterior.</h2>
          <div className="mt-12 grid grid-cols-12 items-start gap-x-8 gap-y-8">
            <div className="col-span-12 lg:col-span-6 lg:sticky lg:top-28">
              <div className="overflow-hidden rounded-[18px]">
                <iframe src="https://www.youtube-nocookie.com/embed/videoseries?list=PLIcp2laFUjhc" title="Testimonios del retiro" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="aspect-video w-full border-0" />
              </div>
              <p className="mt-4"><a href="https://www.youtube.com/playlist?list=PLIcp2laFUjhc" target="_blank" rel="noopener" className="font-bold text-[#66CC99] underline underline-offset-4">Ver testimonios completos en YouTube →</a></p>
            </div>
            <div className="col-span-12 grid gap-4 lg:col-span-6">
              {TESTIMONIOS.map((q) => (
                <figure key={q.n} className="rounded-[18px] bg-white/10 p-6">
                  <blockquote className="text-body italic leading-relaxed text-white">“{q.t}”</blockquote>
                  <figcaption className="mt-4 text-small font-bold text-[#66CC99]">— {q.n}, {q.r}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cierre: texto a la izquierda, botón a la derecha */}
      <section className="bg-ink py-[var(--section-y)] text-paper">
        <div className="wrap grid grid-cols-12 items-center gap-y-8">
          <h2 className={`col-span-12 max-w-[30ch] text-paper lg:col-span-7 ${titulo}`} style={h2}>Tenés el potencial dentro tuyo.<br />Es hora de activarlo.</h2>
          <div className="col-span-12 lg:col-span-5 lg:justify-self-center">
            <a href={RESERVAR} className="btn !min-h-[68px] bg-[#66CC99] !px-12 !text-[22px] text-[#094372] hover:bg-white">Reservar mi lugar</a>
          </div>
        </div>
      </section>


      {faqItems.length > 0 && (
        <section id="preguntas" className="wrap py-[10svh]" data-rv>
          <div className="grid grid-cols-12 gap-x-4 gap-y-8">
            <div className="col-span-12 lg:col-span-4">
              <p className="kicker">Preguntas frecuentes</p>
              <h2 className="h-section mt-3" style={{ fontSize: 'var(--fs-h2)' }}>Antes de empezar</h2>
              {page.faqNote && <p className="mt-6 max-w-[40ch] text-body text-ink-2">{page.faqNote}</p>}
            </div>
            <div className="col-span-12 min-w-0 lg:col-span-7 lg:col-start-6"><Accordion items={faqItems} pagina={page.path.replace(/carta\/$/, '')} /></div>
          </div>
        </section>
      )}

      {/* Botón fijo en el celular */}
      <div className="fixed inset-x-0 bottom-0 z-40 bg-paper/95 p-3 backdrop-blur lg:hidden">
        <a href={RESERVAR} className="btn btn-primary w-full">Reservar mi lugar</a>
      </div>
      <div className="h-20 lg:hidden" aria-hidden="true" />
    </>
  );
}
