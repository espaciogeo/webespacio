// Bonos de miembro fundador del Club: 4 días para cada persona, desde la PRIMERA vez que ve la página (Pablo, 23/12/2026).
// La fecha queda en su navegador y no se reinicia al volver a entrar. Al vencer, los bonos dejan de mostrarse
// en la página del Club y en el checkout del plan anual: lo que dice el contador se cumple.
// Para revisarlo en localhost: ?bonos=vencidos | ?bonos=nuevo (empieza de cero).
import { useEffect, useState } from 'react';

const DIAS = 4;
const CLAVE = 'egs-club-bonos-hasta';
// Los regalos del plan anual que son solo de miembro fundador
export const esBonoFundador = (t: string) => /Primeras 10 personas|Seminario virtual/.test(t);

function hasta(crear: boolean): number | null {
  try {
    const q = import.meta.env.DEV ? new URLSearchParams(location.search).get('bonos') : null;
    if (q === 'vencidos') return Date.now() - 1;
    if (q === 'nuevo') localStorage.removeItem(CLAVE);
    const g = Number(localStorage.getItem(CLAVE));
    if (g > 0) return g;
    if (!crear) return null;
    const f = Date.now() + DIAS * 86400_000;
    localStorage.setItem(CLAVE, String(f));
    return f;
  } catch { return crear ? Date.now() + DIAS * 86400_000 : null; }
}

// resta = milisegundos que faltan (null: todavía no se sabe) · vencidos = ya pasaron sus 4 días
export function useBonosClub(crear = true) {
  const [resta, setResta] = useState<number | null>(null);
  useEffect(() => {
    const f = hasta(crear);
    if (f === null) return;
    const paso = () => setResta(Math.max(0, f - Date.now()));
    paso();
    const t = setInterval(paso, 1000);
    return () => clearInterval(t);
  }, [crear]);
  return { resta, vencidos: resta === 0 };
}
