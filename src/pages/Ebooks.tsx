// /ebooks/ (listado de eBooks): página propia con el texto de la venta de "7 Trazos de Geometría Sagrada".
// Precio: USD 27 (en Argentina, $27.000). Botón de compra único en el hero.
import { ArrowRight, Check } from 'lucide-react';
import { MaskTitle, Accordion } from '../components/site/Bits';
import { Img } from '../lib/Img';

const CHECKOUT = '/finalizar-compra/?add-to-cart=34989';
const FOTO_LIBRO = 'https://assets.cdn.filesafe.space/WGytKrOBaLvxQONqxC4s/media/6a29fdf2944ae1c947cb5e99.png';

const PARA_VOS = [
  'Te atrae la Geometría Sagrada, pero no sabés por dónde empezar.',
  'Pintaste mandalas impresos y sentís que te falta algo más tuyo.',
  'Buscás una práctica que calme la mente y te deje algo concreto en las manos.',
  'Sos terapeuta o docente y querés probar una herramienta antes de formarte.',
];

const LOGROS = [
  'Trazar 7 símbolos sagrados con compás y regla, desde el primer punto hasta el último giro.',
  'Leer tu trazo en 9 sectores (pasado, presente y futuro) para ver qué área de tu vida pide atención.',
  'Estereografiar tu dibujo, una técnica simple para mirarlo en tres dimensiones.',
  'Entender qué dicen los números y los colores que usaste.',
  'Reconocer el campo de energía que rodea tu cuerpo con un ejercicio guiado.',
];

const TEMARIO_ANTES = ['Los materiales que necesitás', 'Qué es estereografiar y cómo hacerlo', 'Cómo leer un trazo', 'Ejercicio de reconocimiento', 'El origen, el vacío y el regreso a la esencia', 'Los números y los trazos'];
const TEMARIO_TRAZOS = ['El tubo toroide', 'El triángulo', 'El pentágono', 'El hexágono', 'El octógono', 'El yin-yang', 'El laberinto cretense'];
const TEMARIO_CIERRE = ['Qué dicen los colores de tu trazo', 'Un viaje de redescubrimiento'];

const REGALOS = [
  { t: 'Ebook "Los secretos de los Sólidos Platónicos"', v: 'valor USD 47', x: 'Más de 70 páginas a color: cómo trazarlos desde la Flor de la Vida, su relación con los chakras y los elementos, y cómo meditar con ellos.' },
  { t: 'Ebook "Trazos de Círculos de Cosecha"', v: 'valor USD 47', x: 'Cómo observar los círculos de cosecha y convertirlos en tus propios mandalas.' },
  { t: '6 audios "Meditando con los Sólidos Platónicos"', v: 'valor USD 27', x: 'Para escuchar en la computadora, el celular o la tablet.' },
  { t: 'Clase grabada "Geometría Sagrada aplicada"', v: 'valor USD 67', x: 'Un trazo para enfocarte en un objetivo cercano y cómo leerlo. Te invitamos además a la próxima clase en vivo (la fecha te llega por correo).' },
];

const PRECIOS = [
  ['Ebook "Tus primeros mandalas con Geometría Sagrada"', 'USD 67'],
  ['Ebook "Los secretos de los Sólidos Platónicos"', 'USD 47'],
  ['Ebook "Trazos de Círculos de Cosecha"', 'USD 47'],
  ['6 audios de meditación', 'USD 27'],
  ['Clase "Geometría Sagrada aplicada"', 'USD 67'],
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
const FOTO_PENDIENTE = 'flex items-center justify-center rounded-[18px] border-2 border-dashed hairline text-small text-ink-3';

export default function Ebooks() {
  return (
    <>
      {/* 1 · Hero */}
      <section className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-10 pb-[8svh] pt-32 lg:pt-40">
        <div className="col-span-12 lg:col-span-7">
          <p className="kicker">EBOOK · PARA EMPEZAR DESDE CERO</p>
          <MaskTitle text="Tu primer mandala, trazado por vos. Paso a paso, sin saber dibujar." className="display mt-5" style={{ fontSize: 'var(--fs-article)', lineHeight: 1.02 }} />
          <p className="mt-7 max-w-[56ch] text-reading leading-relaxed text-ink-2">Un compás, un lápiz y 45 páginas que te guían trazo a trazo. En una tarde hacés tu primer símbolo sagrado y aprendés a leer lo que tu trazo dice de ti misma.</p>
          <a href={CHECKOUT} className="btn btn-primary mt-8 inline-flex">Adquirí ahora desde solo USD 27 <ArrowRight size={18} aria-hidden /></a>
          <p className="mt-4 text-small text-ink-2">Descarga inmediata en PDF · 4 regalos incluidos · 15 días de garantía</p>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-9">
          <img src={FOTO_LIBRO} alt="Ebook 7 Trazos de Geometría Sagrada" className="mx-auto block w-full max-w-[420px] rounded-[24px] bg-white shadow-[0_30px_60px_-40px_var(--shadow-strong)]" />
        </div>
      </section>

      {/* 2 · Para vos (fondo azul) */}
      <section className="border-t hairline bg-[#094372] py-[var(--section-y)] text-white">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-8">
          <div className="col-span-12 lg:col-span-7">
            <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Este ebook es para vos si…</h2>
            <ul className="mt-6 grid gap-4 text-body leading-relaxed">
              {PARA_VOS.map((x) => <li key={x} className="flex gap-3"><Check size={20} aria-hidden className="mt-1 flex-none" /><span>{x}</span></li>)}
            </ul>
          </div>
          <div className="col-span-12 flex items-center lg:col-span-4 lg:col-start-9">
            <p className="text-reading leading-relaxed">No necesitás experiencia, ni saber dibujar, ni haber leído nada del tema.</p>
          </div>
        </div>
      </section>

      {/* 3 · Un mandala impreso */}
      <section className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-7">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Un mandala impreso no sabe nada de vos.</h2>
          <p className="mt-6 text-reading leading-relaxed text-ink-2">Pintar un mandala descargado relaja, y está muy bien. Pero las formas las eligió otra persona.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Cuando trazás uno con tu propio compás pasa otra cosa. Donde se te patina la mano, donde dudás, el color que elegís: todo eso es información tuya.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink">Este ebook te enseña a hacerlo y a leerlo.</p>
        </div>
        <div className="col-span-12 lg:col-span-3 lg:col-start-10">
          <Img name="trazo-toro" alt="Trazo de Geometría Sagrada hecho a mano" sizes="(min-width:1024px) 22vw, 60vw" className="w-full rounded-[18px] object-cover" />
        </div>
      </section>

      {/* 4 · Qué vas a lograr */}
      <section className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-4">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Al terminar el ebook vas a poder:</h2>
        </div>
        <ul className="col-span-12 grid gap-4 text-body leading-relaxed text-ink-2 lg:col-span-7 lg:col-start-6">
          {LOGROS.map((x) => <li key={x} className="flex gap-3"><Check size={20} aria-hidden className="mt-1 flex-none text-ink" /><span>{x}</span></li>)}
        </ul>
      </section>

      {/* 5 · Mensaje de la autora */}
      <section className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-7">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>"Lo escribí para quienes me mandan sus trazos"</h2>
          <p className="mt-6 text-reading leading-relaxed text-ink-2">Cada semana me llegan mandalas y trazos de personas de muchos países. Algunas son docentes que los comparten con sus alumnos.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">Por eso escribí este ebook, el primero que hice. Un trazo hecho por vos guarda información que un mandala impreso no tiene. Aprender a leerlo te ayuda a ver más claro lo que pasa en tu trabajo, tu pareja, tu familia y tus amistades.</p>
          <p className="mt-4 text-reading leading-relaxed text-ink-2">No hay errores. Si se te patina el compás, no borres: eso también es información.</p>
          <p className="mt-6 font-display text-reading font-bold text-ink">— Monique Dumoulin</p>
        </div>
        <div className="col-span-12 lg:col-span-3 lg:col-start-10">
          <div className={`aspect-square w-full ${FOTO_PENDIENTE}`}>Foto de Monique</div>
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
            <ul className="mt-3 grid list-disc gap-2 pl-5 marker:text-ink">{TEMARIO_ANTES.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <p className="font-display text-reading font-bold text-ink">Los 7 trazos</p>
            <ul className="mt-3 grid list-disc gap-2 pl-5 marker:text-ink">{TEMARIO_TRAZOS.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <p className="font-display text-reading font-bold text-ink">Para cerrar</p>
            <ul className="mt-3 grid list-disc gap-2 pl-5 marker:text-ink">{TEMARIO_CIERRE.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* 7 · Regalos */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Con tu ebook te llevás 4 regalos</h2>
        <p className="mt-5 max-w-[60ch] text-reading leading-relaxed text-ink-2">Accedés a la clase grabada junto con el ebook y los regalos.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REGALOS.map((r) => (
            <article key={r.t} className="flex flex-col rounded-[22px] border hairline bg-[var(--ux-surface)] p-5">
              <div className={`aspect-[4/3] w-full ${FOTO_PENDIENTE}`}>Foto</div>
              <h3 className="mt-5 font-display text-h4 font-bold leading-tight">{r.t}</h3>
              <p className="mt-1 text-small text-ink-3">{r.v}</p>
              <p className="mt-3 text-body leading-relaxed text-ink-2">{r.x}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 8 · Testimonio (pendiente de tarjetas) */}
      <section className="wrap border-t hairline py-[var(--section-y)]">
        <figure className="m-0 mx-auto max-w-[640px] rounded-[18px] bg-paper p-6 shadow-[inset_0_0_0_1px_var(--ux-line)] sm:p-8">
          <blockquote className="m-0 text-[18px] leading-relaxed text-ink-2">"A través del trazo repetido de la Flor de la Vida pude aprender a soltar el control, a confiar, a fluir, y a no quedarme con la perfección sino disfrutar del proceso."</blockquote>
          <figcaption className="mt-4 flex items-center gap-3">
            <span className="grid h-9 w-9 flex-none place-items-center rounded-full bg-ink text-[14px] font-bold text-paper" aria-hidden="true">C</span>
            <span><b className="block text-[16px] text-ink">Carmen Rocío González Cantor</b><small className="mono block text-[13px] text-ink-3">Estudiante</small></span>
          </figcaption>
        </figure>
      </section>

      {/* 9 · Precio */}
      <section className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[var(--section-y)]">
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
            <a href={CHECKOUT} className="btn btn-primary inline-flex">Comprar en Argentina <ArrowRight size={18} aria-hidden /></a>
            <a href={CHECKOUT} className="btn btn-primary inline-flex">Comprar en resto del mundo <ArrowRight size={18} aria-hidden /></a>
          </div>
          <p className="mt-4 text-small text-ink-3">Pago con tarjeta o en efectivo, según tu país. Te llega todo por correo apenas confirmás.</p>
        </div>
      </section>

      {/* 10 · Preguntas frecuentes (mismo estilo que la home) */}
      <section aria-labelledby="ebook-faq" className="wrap grid grid-cols-12 gap-x-4 gap-y-8 border-t hairline py-[14svh]">
        <h2 id="ebook-faq" className="h-section col-span-12 lg:col-span-4" style={{ fontSize: 'clamp(29px, calc(6.4vw - 11px), 93px)' }}>Preguntas frecuentes</h2>
        <div className="col-span-12 lg:col-span-8"><Accordion items={FAQ} /></div>
      </section>
    </>
  );
}
