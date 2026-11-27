// Torbellino del patrón: círculos sobre espirales logarítmicas, del átomo a la galaxia (usado en Qué hacemos y en el Club).
export function Torbellino() {
  // torbellino: círculos que crecen sobre espirales logarítmicas, del átomo (centro) a la galaxia (borde)
  const ARMS = 6, STEPS = 15;
  const arms = Array.from({ length: ARMS }, (_, a) => Array.from({ length: STEPS }, (_, i) => {
    const th = (a * 2 * Math.PI) / ARMS + i * 0.42, rho = 0.1 * Math.pow(1.27, i);
    return { x: rho * Math.cos(th), y: rho * Math.sin(th), r: rho * 0.34, i };
  }));
  const spiral = (a: number) => Array.from({ length: 141 }, (_, k) => { const i = k / 10, th = (a * 2 * Math.PI) / ARMS + i * 0.42, rho = 0.1 * Math.pow(1.27, i); return `${(rho * Math.cos(th)).toFixed(3)},${(rho * Math.sin(th)).toFixed(3)}`; }).join(' ');
  return (
    <svg viewBox="-4.2 -4.2 8.4 8.4" className="h-full w-full overflow-visible" role="img" aria-label="Torbellino: el mismo patrón desde el átomo hasta la galaxia">
      <g className="qh-spin">
        <g fill="none" stroke="var(--pencil)" strokeWidth={0.012}>
          {Array.from({ length: ARMS }, (_, a) => <polyline key={a} points={spiral(a)} />)}
        </g>
        {arms.map((arm, a) => (
          <g key={a} fill="none" stroke="var(--ink)">
            {arm.map((c) => <circle key={c.i} cx={c.x} cy={c.y} r={c.r} strokeWidth={0.008 + c.r * 0.03} opacity={0.35 + (c.i / STEPS) * 0.65} />)}
          </g>
        ))}
        <circle r={0.05} fill="var(--accent)" />
      </g>
      <g fill="var(--accent-ink)" style={{ fontFamily: 'var(--font-mono)' }} fontSize={0.17}>
        <text x={0.16} y={0.42}>átomo</text>
        <text x={2.2} y={-3.25}>galaxia</text>
      </g>
    </svg>
  );
}
