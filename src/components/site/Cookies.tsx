// Cartel de cookies (23/12/2026). El píxel de Meta y los avisos del servidor salen solo si la persona acepta (lib/medicion.ts).
// Aceptar y Rechazar tienen que verse iguales. Se vuelve a abrir desde "Cookies", en el pie.
import { useEffect, useState } from 'react';
import { alAbrirCookies, cargarPixel, elegir, enPlataforma, leerEleccion } from '../../lib/medicion';

export function Cookies() {
  const [abierto, setAbierto] = useState(false);
  useEffect(() => {
    if (enPlataforma()) return;
    cargarPixel();
    if (leerEleccion() === null) setAbierto(true);
    return alAbrirCookies(() => setAbierto(true));
  }, []);
  if (!abierto) return null;
  const responder = (v: 'si' | 'no') => { elegir(v); setAbierto(false); };
  const boton = 'inline-flex min-h-[36px] items-center rounded-full border border-white/60 px-4 font-display text-[14px] font-medium text-white transition-colors hover:bg-white hover:text-[#094372]';
  return (
    <section aria-label="Cookies" className="fixed inset-x-0 bottom-0 z-[58] bg-[#094372] text-white">
      <div className="wrap flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-2.5">
        <p className="text-[14px] leading-snug text-white/90">Usamos cookies para medir nuestros anuncios. <a href="/politica-de-privacidad/#cookies" className="underline underline-offset-4 hover:text-white">Más información</a></p>
        <div className="flex gap-2">
          <button type="button" className={boton} onClick={() => responder('no')}>Rechazar</button>
          <button type="button" className={boton} onClick={() => responder('si')}>Aceptar</button>
        </div>
      </div>
    </section>
  );
}
