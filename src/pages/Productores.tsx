// Productores (/formaciones/experiencias/productores/), página propia 12/12/2026 (antes plantilla genérica).
// Sin ruta arriba ni columna de títulos a la izquierda. Foto en vez de dibujo, números en cajitas, calculadora más chica
// y centrada, "Lo que ya pasó" en azul, 4 pasos a la izquierda y el formulario propio a la derecha.
import { useId, useState } from 'react';
import type { PageData } from '../types';
import { Accordion, MaskTitle } from '../components/site/Bits';
import { FormContacto } from '../components/site/FormContacto';
import { FORM_PRODUCTORES } from '../content/formularios';
import { IMG } from '../content/formaciones';
import { Img } from '../lib/Img';

const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.02 } as const;
const FACTS = [
  { v: 'USD 200–250', l: 'Valor de la entrada' },
  { v: '40 a 90', l: 'Alumnos por edición' },
  { v: '~22', l: 'Inscriptos para cubrir costos' },
];
const NUMEROS = [
  { v: 'USD 200–250', l: 'valor de la entrada' },
  { v: '40 a 90', l: 'alumnos por edición' },
  { v: '~22', l: 'inscriptos para cubrir costos' },
  { v: '~USD 13.500', l: 'recaudación con 60 alumnos' },
];
const PASOS = [
  { t: 'Te postulás', d: 'Completás el formulario en 5 minutos.' },
  { t: 'Te contactamos', d: 'Si tu ciudad encaja, te escribimos por WhatsApp con las condiciones completas.' },
  { t: 'Firmamos y anunciamos', d: 'Cerramos fecha y lanzamos la venta juntos, con toda nuestra comunidad.' },
  { t: 'Seminario', d: 'Monique y Pablo llegan a tu ciudad y lo vivimos con tus alumnos.' },
];
const NOSOTROS = ['El seminario completo, dictado por Monique y Pablo.', 'Comunicación a nuestra comunidad: mails, redes y vivos anunciando tu fecha.', 'Piezas gráficas y videos para que promociones en tu ciudad.', 'Atención de consultas de los interesados.'];
const VOS = ['El espacio y la logística del día.', 'Viajes y alojamiento de Monique y Pablo.', 'La venta local y el cobro de las entradas.', 'La publicidad en tu ciudad y tu comunidad.'];

// Dentro de la sección azul los colores de texto se invierten: la calculadora (caja blanca) vuelve a los colores normales.
const CLARO = { '--c-ink': '9 67 114', '--c-gray': '102 102 102', '--c-accent-ink': '28 117 79', '--ink': '#094372', '--ink-2': '#666666', '--ink-3': '#666666', '--hair': 'rgb(9 67 114 / 0.14)', '--line': 'rgb(9 67 114 / 0.12)', '--line-2': 'rgb(9 67 114 / 0.2)', color: '#094372' } as React.CSSProperties;

function Calculadora() {
  const [precio, setPrecio] = useState(225);
  const [alumnos, setAlumnos] = useState(60);
  const inversion = 4750;
  const usd = (n: number) => `USD ${n.toLocaleString('es-AR')}`;
  const id = useId();
  return (
    <div className="mx-auto max-w-[560px] rounded-[24px] bg-paper p-6 text-center sm:p-8" style={CLARO}>
      <h3 className="font-display text-[24px] font-semibold text-ink">Hacé tu cuenta</h3>
      <p className="mt-1 text-small text-ink-2">Elegí el valor de la entrada y mové la barra.</p>
      <div role="radiogroup" aria-label="Valor de la entrada" className="mt-5 flex flex-wrap justify-center gap-2">
        {[200, 225, 250].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={precio === n} onClick={() => setPrecio(n)}
            className={`min-h-[44px] rounded-full px-5 text-body font-medium ring-1 transition-colors ${precio === n ? 'bg-ink text-paper ring-ink' : 'bg-paper text-ink ring-[var(--hair)] hover:ring-ink'}`}>USD {n}</button>
        ))}
      </div>
      <label htmlFor={id} className="mt-6 block text-body font-medium text-ink">Alumnos inscriptos: <output htmlFor={id} className="font-display text-[28px] font-bold">{alumnos}</output></label>
      <input id={id} type="range" min={40} max={90} step={1} value={alumnos} onChange={(e) => setAlumnos(Number(e.target.value))} className="mx-auto mt-3 block h-2 w-full max-w-[460px] cursor-pointer accent-[#094372]" style={{ accentColor: '#094372' }} />
      <dl className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-[16px] bg-[var(--paper-2)] p-3"><dt className="text-small text-ink-2">Recaudación</dt><dd className="font-display text-[20px] font-bold text-ink">{usd(precio * alumnos)}</dd></div>
        <div className="rounded-[16px] bg-[var(--paper-2)] p-3"><dt className="text-small text-ink-2">Inversión estimada</dt><dd className="font-display text-[20px] font-bold text-ink">{usd(inversion)}</dd></div>
        <div className="rounded-[16px] bg-[var(--paper-2)] p-3"><dt className="text-small text-ink-2">Margen</dt><dd className="font-display text-[20px] font-bold text-accent-ink">{usd(precio * alumnos - inversion)}</dd></div>
      </dl>
    </div>
  );
}

export default function Productores({ page }: { page: PageData }) {
  return (
    <>
      {/* Portada: texto a la izquierda, foto a la derecha */}
      <section className="wrap grid grid-cols-12 items-center gap-x-6 gap-y-10 pb-[6svh] pt-32 sm:pt-36">
        <div className="col-span-12 min-w-0 lg:col-span-6">
          <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">Para productores, escuelas y espacios</span></p>
          <MaskTitle text="Llevá Experiencias Geométricas a tu ciudad" className="display mt-6" style={{ fontSize: 'clamp(38px, 4.6vw, 76px)', lineHeight: 0.98 }} />
          <p className="mt-6 max-w-[46ch] text-reading leading-relaxed text-ink-2">Un seminario presencial de 2 días con Monique y Pablo, para 40 a 90 alumnos, con toda nuestra comunidad empujando la venta.</p>
          <dl className="mt-8 grid max-w-[620px] grid-cols-1 gap-3 min-[480px]:grid-cols-3">
            {FACTS.map((f) => (
              <div key={f.l} className="rounded-[16px] bg-[var(--paper-2)] px-4 py-3">
                <dt className="text-small text-ink-2">{f.l}</dt>
                <dd className="mt-1 font-display text-[20px] font-bold text-ink">{f.v}</dd>
              </div>
            ))}
          </dl>
          <a href="#postula" className="btn btn-primary mt-8 inline-flex">Quiero producirlo</a>
        </div>
        <div className="col-span-12 lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden rounded-[28px] bg-ink">
            <img src={IMG.talleres[0]} alt="Monique y Pablo en un seminario presencial" className="h-full w-full object-cover" />
          </div>
        </div>
      </section>

      {/* Qué es: texto y segunda foto */}
      <section className="wrap grid grid-cols-12 items-center gap-x-10 gap-y-8 py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-6">
          <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Qué es Experiencias Geométricas</h2>
          <div className="mt-6 grid gap-4 text-reading leading-relaxed text-ink-2">
            <p>Es el seminario presencial del Espacio de Geometría Sagrada. Durante dos días, Monique y Pablo llevan la geometría sagrada al cuerpo y a la vida cotidiana: experiencias corporales, juegos y desafíos en grupo, clases, meditación con sólidos y el recorrido del Laberinto de Chartres.</p>
            <p>Está pensado para quienes nos siguen desde hace años y para quienes nos conocen por primera vez. Los alumnos se van con herramientas para aplicar en su vida y con una comunidad para seguir creciendo.</p>
            <p>Después de 12 años, 6 ediciones y más de 500 personas en nuestras experiencias presenciales, ahora lo llevamos a otras ciudades de la mano de productores locales.</p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden rounded-[28px]"><Img name="taller-grupo" alt="Grupo de estudiantes en un taller presencial" className="h-full w-full object-cover" /></div>
        </div>
      </section>

      {/* Los números del seminario: caja azul, a la izquierda los números en cajitas, a la derecha la calculadora */}
      <section className="wrap py-[var(--section-y)]">
        <div className="sec-azul grid grid-cols-12 items-center gap-x-10 gap-y-10 rounded-[28px] p-6 sm:p-10 lg:p-14">
          <div className="col-span-12 lg:col-span-6">
            <p className="kicker text-paper/70">Los números del seminario</p>
            <h2 className="mt-3 max-w-[22ch] font-display font-medium tracking-[-0.03em] text-paper" style={h2}>Así se ve el negocio para vos antes de hablar de nada más</h2>
            <div className="mt-8 grid max-w-[560px] grid-cols-2 gap-3">
              {NUMEROS.map((n) => (
                <div key={n.l} className="rounded-[16px] bg-paper/10 px-4 py-4">
                  <p className="font-display text-[22px] font-bold leading-none text-paper">{n.v}</p>
                  <p className="mt-2 text-small text-paper/75">{n.l}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-[52ch] text-small text-paper/65">Estimación con una inversión total de producción de USD 4.500 a 5.000 (honorarios, viajes, alojamiento, sala y publicidad). Los valores finales se definen en el acuerdo.</p>
          </div>
          <div className="col-span-12 lg:col-span-6"><Calculadora /></div>
        </div>
      </section>

      {/* Quién pone qué */}
      <section className="wrap py-[var(--section-y)]">
        <p className="kicker">Quién pone qué</p>
        <h2 className="mt-3 max-w-[26ch] font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Vos conocés tu ciudad. Nosotros traemos el seminario y a nuestra comunidad</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {[{ t: 'Nosotros', items: NOSOTROS }, { t: 'Vos, como productor', items: VOS }].map((c) => (
            <div key={c.t} className="rounded-[24px] bg-[var(--paper-2)] p-7">
              <h3 className="font-display text-[24px] font-semibold text-ink">{c.t}</h3>
              <ul className="mt-4 grid gap-2 text-reading text-ink-2">{c.items.map((i) => <li key={i} className="flex gap-3"><span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 flex-none rounded-full bg-accent" />{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </section>

      {/* Lo que ya pasó, en azul */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <p className="kicker text-paper/70">Lo que ya pasó</p>
          <h2 className="mt-3 max-w-[26ch] font-display font-medium tracking-[-0.03em] text-paper" style={h2}>Lo que construimos con nuestras experiencias presenciales</h2>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            {[['+500', 'personas pasaron por nuestras experiencias presenciales'], ['6', 'ediciones con propuestas diferentes'], ['12', 'años enseñando geometría sagrada']].map(([v, l]) => (
              <div key={l} className="rounded-[20px] bg-paper/10 p-6">
                <dt className="font-display text-[44px] font-bold leading-none text-paper">{v}</dt>
                <dd className="mt-3 text-body text-paper/80">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Cuatro pasos a la izquierda, formulario a la derecha */}
      <section id="postula" className="wrap grid scroll-mt-24 grid-cols-12 items-start gap-x-10 gap-y-10 py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-5">
          <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Cuatro pasos desde que te postulás hasta el seminario</h2>
          <ol className="mt-8 grid gap-5">
            {PASOS.map((p, i) => (
              <li key={p.t} className="flex gap-4">
                <span className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-ink font-display text-[18px] font-bold text-paper">{i + 1}</span>
                <div><p className="font-display text-[20px] font-semibold text-ink">{p.t}</p><p className="mt-1 text-body text-ink-2">{p.d}</p></div>
              </li>
            ))}
          </ol>
          <div className="mt-10 overflow-hidden rounded-[24px] bg-ink p-6 sm:p-8">
            <img src="/img/mapa-latam-puntos.svg" alt="Mapa de Latinoamérica con ciudades marcadas" className="mx-auto w-full max-w-[300px]" />
            <h3 className="mt-4 font-display text-[24px] font-semibold text-paper">Tu ciudad puede ser la próxima</h3>
            <p className="mt-2 text-body text-paper/80">Cada año elegimos pocas ciudades para poder acompañar bien cada edición. Si sentís que Experiencias Geométricas tiene que llegar a tu gente, postulate.</p>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7">
          <div className="rounded-[24px] bg-paper p-6 ring-1 ring-[var(--hair)] sm:p-8">
            <h2 className="font-display text-[clamp(28px,2.6vw,40px)] font-medium tracking-[-0.02em] text-ink">Postulá tu ciudad</h2>
            <p className="mt-2 mb-6 text-reading text-ink-2">Completá el formulario y te respondemos por WhatsApp. Las condiciones completas las compartimos en privado con cada productor.</p>
            <FormContacto name="Productores" fields={FORM_PRODUCTORES} submit="Enviar postulación" tipo="postulacion-productor" />
          </div>
        </div>
      </section>

      {page.faq && page.faq.length > 0 && (
        <section className="wrap py-[var(--section-y)]">
          <div className="grid grid-cols-12 gap-x-4 gap-y-8">
            <div className="col-span-12 lg:col-span-4"><h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Preguntas frecuentes</h2></div>
            <div className="col-span-12 lg:col-span-7 lg:col-start-6"><Accordion items={page.faq} pagina={page.path} /></div>
          </div>
        </section>
      )}
    </>
  );
}
