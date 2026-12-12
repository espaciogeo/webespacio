// Pago confirmado (/pago-confirmado/), página propia 12/12/2026. Sin indexar.
// Sin formulario: los datos de la compra llegan solos desde el checkout. Solo el agradecimiento, todo en una caja con el dibujo.
import type { PageData } from '../types';
import { MaskTitle } from '../components/site/Bits';
import { Trazo } from '../components/site/Trazo';

export default function PagoConfirmado(_: { page: PageData }) {
  return (
    <section className="wrap pb-20 pt-28 sm:pt-32">
      <div className="relative grid grid-cols-12 items-center gap-x-6 gap-y-10 overflow-hidden rounded-[28px] bg-[var(--paper-2)] p-6 sm:p-10 lg:p-14">
        <div className="col-span-12 lg:col-span-7">
          <p className="kicker">Confirmación</p>
          <MaskTitle text="Pago confirmado" className="display mt-4" style={{ fontSize: 'var(--fs-hero)', lineHeight: 0.98 }} />
          <p className="mt-4 font-display text-[clamp(22px,2.2vw,30px)] font-medium leading-snug text-ink">¡Gracias por tu confianza!</p>
          <p className="mt-6 max-w-[48ch] text-reading leading-relaxed text-ink-2">Te escribimos por mail con el acceso a tu compra. Si en unas horas no lo ves, revisá la carpeta de spam o escribinos a <a href="mailto:info@espaciodegeometriasagrada.com" className="underline underline-offset-4">info@espaciodegeometriasagrada.com</a>.</p>
          <a href="/" className="btn btn-primary mt-8 inline-flex">Volver al inicio</a>
        </div>
        <div className="col-span-8 col-start-3 sm:col-span-6 sm:col-start-4 lg:col-span-4 lg:col-start-9">
          <Trazo tipo="semilla" className="trazo-slow w-full opacity-90" />
        </div>
      </div>
    </section>
  );
}
