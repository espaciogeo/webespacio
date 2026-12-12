// Dibujos en el estilo de los del Club de Geómetras (/img/dibujo-*.webp): trazo azul oscuro al centro,
// toro de círculos celeste alrededor, resplandor dorado y guías doradas. Se usan en el retiro de Uruguay
// para los temas que no tienen dibujo propio.
import { useId } from 'react';

export type MotivoDibujo = 'ojo' | 'balanza' | 'infinito' | 'espiral' | 'compas' | 'plato' | 'cuaderno' | 'cama';

const TINTA = '#1d2b4f';

function Motivo({ m }: { m: MotivoDibujo }) {
  const p = { fill: 'none', stroke: TINTA, strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  switch (m) {
    case 'ojo':
      return (
        <g {...p}>
          <path d="M66 100 Q100 72 134 100 Q100 128 66 100 Z" />
          <circle cx="100" cy="100" r="12" />
          <circle cx="100" cy="100" r="4.5" fill={TINTA} />
          <path d="M100 70 v-6 M84 74 l-3 -5 M116 74 l3 -5" />
        </g>
      );
    case 'balanza':
      return (
        <g {...p}>
          <path d="M100 70 V128 M88 128 H112 M74 80 H126" />
          <circle cx="100" cy="70" r="3" fill={TINTA} />
          <path d="M74 80 L64 103 M74 80 L84 103 M63 103 Q74 114 85 103 Z" />
          <path d="M126 80 L116 103 M126 80 L136 103 M115 103 Q126 114 137 103 Z" />
        </g>
      );
    case 'infinito':
      return (
        <g {...p}>
          <path d="M100 100 C90 84 66 84 66 100 C66 116 90 116 100 100 C110 84 134 84 134 100 C134 116 110 116 100 100 Z" />
          <path d="M100 74 v-6 M100 132 v-6 M80 78 l-3 -5 M120 78 l3 -5 M80 122 l-3 5 M120 122 l3 5" />
        </g>
      );
    case 'espiral':
      return (
        <g {...p}>
          <path d="M100 100 m0 0 a3 3 0 0 1 3 3 a6 6 0 0 1 -6 6 a10 10 0 0 1 -10 -10 a16 16 0 0 1 16 -16 a24 24 0 0 1 24 24 a34 34 0 0 1 -9 23" />
          <path d="M118 126 l10 1 l-1 -10" />
        </g>
      );
    case 'compas':
      return (
        <g {...p}>
          <circle cx="100" cy="72" r="5" />
          <path d="M97 77 L80 128 M103 77 L120 128 M100 67 v-5" />
          <path d="M86 110 Q100 116 114 110" />
          <path d="M72 128 Q100 140 128 128" strokeDasharray="3 4" />
        </g>
      );
    case 'cuaderno':
      return (
        <g {...p}>
          <rect x="76" y="70" width="50" height="62" rx="4" />
          <path d="M86 70 V132" />
          <path d="M70 78 h10 M70 90 h10 M70 102 h10 M70 114 h10 M70 126 h10" />
          <path d="M94 84 h24 M94 94 h24 M94 104 h16" />
          <path d="M100 124 l8 -8 l8 8" strokeWidth="1.8" />
        </g>
      );
    case 'cama':
      return (
        <g {...p}>
          <path d="M66 80 V126 M134 100 V126 M66 114 H134 M66 100 H134" />
          <rect x="72" y="88" width="20" height="12" rx="5" />
          <path d="M96 100 Q100 92 112 92 H128 Q134 92 134 100" />
        </g>
      );
    case 'plato':
      return (
        <g {...p}>
          <circle cx="100" cy="100" r="22" />
          <circle cx="100" cy="100" r="14" />
          <path d="M66 78 V96 M61 78 V90 Q61 96 66 96 Q71 96 71 90 V78 M66 96 V124" />
          <path d="M134 78 Q141 92 134 104 V124" />
        </g>
      );
  }
}

export function Dibujo({ motivo, className = '' }: { motivo: MotivoDibujo; className?: string }) {
  const id = useId().replace(/:/g, '');
  const circulos = Array.from({ length: 40 }, (_, i) => {
    const a = (i / 40) * Math.PI * 2;
    return { cx: 100 + Math.cos(a) * 66, cy: 100 + Math.sin(a) * 66 };
  });
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`brillo-${id}`}>
          <stop offset="0%" stopColor="#f6c76b" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#f6c76b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g fill="none" stroke="#9fbccd" strokeWidth="0.55" opacity="0.75">
        {circulos.map((c, i) => <circle key={i} cx={c.cx} cy={c.cy} r="24" />)}
      </g>
      <circle cx="100" cy="100" r="90" fill="none" stroke="#9fbccd" strokeWidth="1.2" />
      <circle cx="100" cy="100" r="43" fill="#fff" stroke="#9fbccd" strokeWidth="1.2" />
      <path d="M100 4 V196 M4 100 H196" stroke="#d9ae5f" strokeWidth="0.8" opacity="0.8" />
      <circle cx="100" cy="100" r="40" fill={`url(#brillo-${id})`} />
      <Motivo m={motivo} />
    </svg>
  );
}
