// Pago confirmado (/pago-confirmado/), página propia 12/12/2026. Sin indexar.
// Sin formulario: los datos de la compra llegan solos desde el checkout. Solo el agradecimiento, todo en una caja con el dibujo.
import { useEffect, useState } from 'react';
import type { PageData } from '../types';
import { MaskTitle } from '../components/site/Bits';
import { FormContacto } from '../components/site/FormContacto';
import { Trazo } from '../components/site/Trazo';

const campo = (id: string, label: string, type = 'text', required = true) => ({ id, label, type, required, options: [] as string[] });
const ENVIO = [
  campo('name', 'Nombre y apellido de quien recibe'), campo('email', 'Email con el que pagaste', 'email'), campo('dni', 'DNI de quien recibe'), campo('telefono', 'Teléfono', 'tel'),
  campo('direccion', 'Calle y número'), campo('piso', 'Piso y departamento', 'text', false), campo('localidad', 'Localidad'),
  campo('provincia', 'Provincia'), campo('cp', 'Código postal'), { ...campo('entrega', '¿Cómo lo recibís?', 'radio'), options: ['A domicilio', 'En una sucursal de Andreani'] }, campo('message', '¿Algo que tengamos que saber para la entrega?', 'textarea', false),
];

// Libro impreso (?p=libro): después de pagar pide la dirección de envío.
function EnvioLibro() {
  return (
    <section className="wrap grid grid-cols-12 items-start gap-x-4 gap-y-10 pb-20 pt-32 lg:pt-40">
      <div className="col-span-12 lg:col-span-5">
        <p className="kicker">Pago confirmado</p>
        <h1 className="display mt-4" style={{ fontSize: 'clamp(38px, 4.4vw, 72px)', lineHeight: 1 }}>¿A dónde te mandamos el libro?</h1>
        <p className="mt-6 max-w-[44ch] text-reading leading-relaxed text-ink-2">¡Gracias por tu compra! Dejanos la dirección y te mandamos el libro por Andreani. Si elegiste sucursal, decinos cuál te queda cerca.</p>
        <img src="/img/libro-800.webp" alt="" width={632} height={885} className="mt-8 hidden w-[220px] lg:block" />
      </div>
      <div className="col-span-12 rounded-[24px] bg-[var(--paper-2)] p-6 sm:p-8 lg:col-span-6 lg:col-start-7"><FormContacto name="Libro · Dirección de envío" tipo="pago" fields={ENVIO} submit="Enviar mi dirección" gracias={{ titulo: '¡Listo! Ya tenemos tu dirección', texto: 'Te escribimos por mail para coordinar el envío de tu libro.' }} /></div>
    </section>
  );
}

export default function PagoConfirmado(_: { page: PageData }) {
  const [libro, setLibro] = useState(false);
  useEffect(() => { setLibro(new URLSearchParams(location.search).get('p') === 'libro'); }, []);
  if (libro) return <EnvioLibro />;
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
