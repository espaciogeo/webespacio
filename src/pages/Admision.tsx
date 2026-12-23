// /formaciones/admision/ (Pablo, 23/12/2026): una sola pantalla, sin fotos ni venta. Primero las preguntas, de a una; al final, día y hora.
// Los textos de venta de la página anterior quedan guardados en content/formaciones.ts (no se muestran).
import { useEffect, useState } from 'react';
import { EntrevistaEncuesta } from '../components/site/EntrevistaEncuesta';
import { programaDe } from '../content/entrevista';
import type { Programa } from '../content/formularios';

export default function Admision() {
  const [programa, setPrograma] = useState<Programa | null>(null);
  useEffect(() => { setPrograma(programaDe(new URLSearchParams(location.search).get('programa'))); }, []);
  return (
    <section id="agenda" className="wrap grid min-h-[80svh] grid-cols-12 items-start gap-x-6 gap-y-8 scroll-mt-28 pb-20 tope">
      <div className="col-span-12 lg:col-span-4">
        <h1 className="display" style={{ fontSize: 'clamp(34px, 3.6vw, 60px)', lineHeight: 1.02 }}>Agendá tu entrevista</h1>
        <p className="egs-neg mt-5 max-w-[40ch] text-[18px] leading-relaxed text-ink-2">Son <b>30 minutos por videollamada</b> (Google Meet), <b>sin compromiso</b>. Te contamos valores, medios de pago, días y horarios, y vemos juntos si es para vos.</p>
      </div>
      <div className="col-span-12 lg:col-span-7 lg:col-start-6"><EntrevistaEncuesta programa={programa} /></div>
    </section>
  );
}
