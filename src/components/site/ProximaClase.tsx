// "Próxima clase gratuita" en una caja azul de tres columnas (12/12/2026):
// la fecha · el horario en cada país con su banderita · el tema y "en vivo y en directo".
// Un solo lugar para cambiarla: PROXIMA_CLASE_GRATUITA en content/formularios.ts.
// Se usa en /clase-gratuita/ y en /clase-gratuita/gracias/.
import { useEffect, useState } from 'react';
import { PROXIMA_CLASE_GRATUITA } from '../../content/formularios';

// Países con su abreviatura y su zona horaria (los horarios se calculan solos).
export const ZONAS: [string, string, string][] = [
  ['ARG', 'ar', 'America/Argentina/Buenos_Aires'], ['URU', 'uy', 'America/Montevideo'], ['CHI', 'cl', 'America/Santiago'],
  ['PAR', 'py', 'America/Asuncion'], ['BRA', 'br', 'America/Sao_Paulo'], ['BOL', 'bo', 'America/La_Paz'],
  ['VEN', 've', 'America/Caracas'], ['COL', 'co', 'America/Bogota'], ['PER', 'pe', 'America/Lima'], ['ECU', 'ec', 'America/Guayaquil'],
  ['MEX', 'mx', 'America/Mexico_City'], ['USA Este', 'us', 'America/New_York'], ['USA Oeste', 'us', 'America/Los_Angeles'],
  ['ESP', 'es', 'Europe/Madrid'], ['ITA', 'it', 'Europe/Rome'],
];

export function momento(): Date | null {
  const { fecha, hora } = PROXIMA_CLASE_GRATUITA;
  if (!fecha) return null;
  return new Date(`${fecha}T${hora || '12:00'}:00-03:00`); // hora de Argentina
}

export function textoProximaClase(): string {
  const d = momento();
  if (!d) return 'Muy pronto te avisamos la fecha';
  const dia = d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'America/Argentina/Buenos_Aires' });
  return `${dia.charAt(0).toUpperCase()}${dia.slice(1)}${PROXIMA_CLASE_GRATUITA.hora ? ` · ${PROXIMA_CLASE_GRATUITA.hora} h (hora de Argentina)` : ''}`;
}

export function Horarios({ d, claro = true }: { d: Date; claro?: boolean }) {
  // Se calcula en el navegador, agrupando países con la misma hora.
  const [grupos, setGrupos] = useState<[string, [string, string][]][]>([]);
  useEffect(() => {
    const ar = new Intl.DateTimeFormat('es', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'short' }).format(d);
    const m = new Map<string, [string, string][]>();
    for (const [pais, cod, zona] of ZONAS) {
      const h = new Intl.DateTimeFormat('es', { timeZone: zona, hour: '2-digit', minute: '2-digit', hour12: false }).format(d);
      const dia = new Intl.DateTimeFormat('es', { timeZone: zona, weekday: 'short' }).format(d);
      const k = dia === ar ? `${h} h` : `${h} h (${dia})`;
      m.set(k, [...(m.get(k) ?? []), [pais, cod]]);
    }
    setGrupos([...m.entries()]);
  }, [d.getTime()]); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <ul className={`grid gap-2 text-[15px] ${claro ? 'text-paper/90' : 'text-ink-2'}`}>
      {grupos.map(([hora, paises]) => (
        <li key={hora} className="flex items-start gap-3">
          <b className={`w-[70px] flex-none ${claro ? 'text-paper' : 'text-ink'}`}>{hora}</b>
          <span className="flex flex-wrap gap-x-3 gap-y-1">{paises.map(([p, c]) => <span key={p} className="inline-flex items-center gap-1.5"><img src={`https://flagcdn.com/w40/${c}.png`} alt="" width={18} height={13} loading="lazy" className="rounded-[2px]" />{p}</span>)}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProximaClase() {
  const d = momento();
  const { titulo, subtitulo } = PROXIMA_CLASE_GRATUITA;
  if (!d) {
    return (
      <div className="sec-azul rounded-[28px] p-8 sm:p-10">
        <p className="mono text-[13px] uppercase tracking-[0.08em] text-paper/70">Próxima clase gratuita</p>
        <p className="mt-3 text-[28px] font-semibold leading-snug text-paper">Muy pronto te avisamos la fecha</p>
        <p className="mt-2 text-reading text-paper/75">En vivo y en directo. Te avisamos por mail cómo entrar.</p>
      </div>
    );
  }
  const tz = 'America/Argentina/Buenos_Aires';
  const semana = d.toLocaleDateString('es-AR', { weekday: 'long', timeZone: tz });
  const num = d.toLocaleDateString('es-AR', { day: 'numeric', timeZone: tz });
  const mes = d.toLocaleDateString('es-AR', { month: 'long', timeZone: tz });
  return (
    <div className="sec-azul grid gap-8 rounded-[28px] p-8 sm:p-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
      <div>
        <p className="mono text-[13px] uppercase tracking-[0.08em] text-paper/70">Próxima clase gratuita</p>
        <p className="mt-3 font-display text-[28px] font-medium capitalize leading-none text-paper">{semana}</p>
        <p className="font-display text-[96px] font-semibold leading-[0.95] text-paper">{num}</p>
        <p className="font-display text-[28px] font-medium leading-none text-paper">de {mes}</p>
      </div>
      <Horarios d={d} />
      <div>
        {titulo && <p className="font-display text-[28px] font-semibold leading-tight text-paper">{titulo}</p>}
        {subtitulo && <p className="mt-1 font-display text-[20px] font-medium leading-snug text-paper/85">{subtitulo}</p>}
        <p className="mt-3 text-reading text-paper/80">En vivo y en directo. Te avisamos por mail cómo entrar.</p>
      </div>
    </div>
  );
}
