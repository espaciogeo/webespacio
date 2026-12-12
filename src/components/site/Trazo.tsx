// Trazos de construcción que se dibujan al entrar: guías en verde agua y trazo final en tinta azul.
// Cada página interna recibe una figura distinta para sostener el concepto de "mesa del geómetra".
export type TrazoTipo = 'vesica' | 'semilla' | 'triangulo' | 'hexagono' | 'espiral'
  // figuras para la cabecera de cada artículo, según el tema (campo trazo en news-index.json)
  | 'punto' | 'toro' | 'ondas' | 'casa' | 'estrella' | 'metatron' | 'laberinto' | 'vitruvio' | 'cubo' | 'fruto' | 'vector' | 'pentagono';
const TIPOS: TrazoTipo[] = ['vesica', 'semilla', 'triangulo', 'hexagono', 'espiral'];

export function trazoFor(seed: string): TrazoTipo {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return TIPOS[h % TIPOS.length];
}

const P = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
const pts = (n: number, r: number, rot = -Math.PI / 2) => Array.from({ length: n }, (_, k) => P(0, 0, r, rot + (k * 2 * Math.PI) / n));

export function Trazo({ tipo, className = '' }: { tipo: TrazoTipo; className?: string }) {
  let i = 0;
  const d = () => ({ pathLength: 1, style: { ['--i' as string]: i++ } as React.CSSProperties });
  const guide = 'tz-guide';
  const ink = 'tz-ink';
  let body: React.ReactNode = null;
  let notes: [number, number, string][] = [];

  if (tipo === 'vesica') {
    body = (<>
      <line {...d()} className={guide} x1={-2.4} y1={0} x2={2.4} y2={0} />
      <line {...d()} className={guide} x1={0} y1={-1.9} x2={0} y2={1.9} />
      <circle {...d()} className={ink} cx={-0.5} cy={0} r={1} />
      <circle {...d()} className={ink} cx={0.5} cy={0} r={1} />
      <path {...d()} className={ink} d={`M0 ${-Math.sqrt(3) / 2}L0 ${Math.sqrt(3) / 2}`} strokeWidth={0.034} />
    </>);
    notes = [[-0.5, 0.28, 'A'], [0.5, 0.28, 'B'], [0.08, -1.05, 'vesica piscis'], [-2.3, -0.12, 'r = 1']];
  } else if (tipo === 'semilla') {
    const c = [[0, 0], ...pts(6, 1)];
    body = (<>
      <circle {...d()} className={guide} cx={0} cy={0} r={2} />
      {c.map(([x, y], k) => <circle key={k} {...d()} className={ink} cx={x} cy={y} r={1} />)}
    </>);
    notes = [[1.45, -1.75, 'semilla de la vida'], [0.06, -0.5, 'r'], [-2.3, 2.15, 'Ø 4r']];
  } else if (tipo === 'triangulo') {
    const t = pts(3, 1.6);
    body = (<>
      <circle {...d()} className={guide} cx={0} cy={0} r={1.6} />
      <line {...d()} className={guide} x1={0} y1={-1.9} x2={0} y2={1.9} />
      {t.map(([x, y], k) => <line key={k} {...d()} className={guide} x1={0} y1={0} x2={x} y2={y} />)}
      <path {...d()} className={ink} d={`M${t.map(([x, y]) => `${x} ${y}`).join('L')}Z`} strokeWidth={0.034} />
      <circle {...d()} className={ink} cx={0} cy={0} r={0.8} />
    </>);
    notes = [[0.1, -1.7, '120°'], [1.5, 1.2, 'R = 2r'], [0.1, 0.3, 'r']];
  } else if (tipo === 'hexagono') {
    const h = pts(6, 1.6, 0);
    body = (<>
      <circle {...d()} className={guide} cx={0} cy={0} r={1.6} />
      {h.map(([x, y], k) => <line key={k} {...d()} className={guide} x1={0} y1={0} x2={x} y2={y} />)}
      <path {...d()} className={ink} d={`M${h.map(([x, y]) => `${x} ${y}`).join('L')}Z`} strokeWidth={0.034} />
      <path {...d()} className={ink} d={`M${[0, 2, 4].map((k) => `${h[k][0]} ${h[k][1]}`).join('L')}Z`} />
      <path {...d()} className={ink} d={`M${[1, 3, 5].map((k) => `${h[k][0]} ${h[k][1]}`).join('L')}Z`} />
    </>);
    notes = [[0.85, -0.1, '60°'], [1.7, 0.08, 'r'], [-1.4, -1.6, 'hexágono']];
  } else if (tipo === 'punto') {
    // del punto a la vesica: punto, línea, círculo y el segundo círculo
    body = (<>
      <circle {...d()} className={ink} cx={-0.5} cy={0} r={0.05} strokeWidth={0.06} />
      <line {...d()} className={guide} x1={-0.5} y1={0} x2={0.5} y2={0} />
      <circle {...d()} className={ink} cx={-0.5} cy={0} r={1} />
      <circle {...d()} className={ink} cx={0.5} cy={0} r={1} />
      <circle {...d()} className={ink} cx={0.5} cy={0} r={0.05} strokeWidth={0.06} />
    </>);
    notes = [[-0.62, 0.3, '·'], [-2.2, -1.2, 'punto → línea → círculo']];
  } else if (tipo === 'toro') {
    body = (<>
      <circle {...d()} className={guide} cx={0} cy={0} r={1.7} />
      {pts(12, 0.85).map(([x, y], k) => <circle key={k} {...d()} className={ink} cx={x} cy={y} r={0.85} />)}
    </>);
    notes = [[1.3, -1.6, 'tubo toroide'], [0.06, 0.1, 'centro']];
  } else if (tipo === 'ondas') {
    const wave = Array.from({ length: 49 }, (_, k) => { const x = -2.4 + k * 0.1; return `${k ? 'L' : 'M'}${x.toFixed(2)} ${(0.35 * Math.sin(x * 3)).toFixed(3)}`; }).join('');
    body = (<>
      <line {...d()} className={guide} x1={-2.4} y1={0} x2={2.4} y2={0} />
      {[0.3, 0.65, 1, 1.35, 1.7].map((r, k) => <circle key={k} {...d()} className={k % 2 ? guide : ink} cx={0} cy={0} r={r} />)}
      <path {...d()} className={ink} d={wave} strokeWidth={0.03} />
    </>);
    notes = [[1.2, -1.75, 'frecuencia'], [-2.3, 0.55, 'λ']];
  } else if (tipo === 'casa') {
    const a = 1.5, t = a / 1.5;
    body = (<>
      <circle {...d()} className={guide} cx={0} cy={0} r={2.12} />
      <line {...d()} className={guide} x1={-a} y1={-a} x2={a} y2={a} />
      <line {...d()} className={guide} x1={a} y1={-a} x2={-a} y2={a} />
      <rect {...d()} className={ink} x={-a} y={-a} width={2 * a} height={2 * a} strokeWidth={0.034} />
      {[-t / 2, t / 2].map((v, k) => <line key={`v${k}`} {...d()} className={ink} x1={v} y1={-a} x2={v} y2={a} />)}
      {[-t / 2, t / 2].map((v, k) => <line key={`h${k}`} {...d()} className={ink} x1={-a} y1={v} x2={a} y2={v} />)}
    </>);
    notes = [[-1.42, -1.62, '9 sectores'], [0.08, 0.08, 'centro']];
  } else if (tipo === 'estrella') {
    const up = pts(3, 1.6), dn = pts(3, 1.6, Math.PI / 2);
    body = (<>
      <circle {...d()} className={guide} cx={0} cy={0} r={1.6} />
      <line {...d()} className={guide} x1={0} y1={-2} x2={0} y2={2} />
      <path {...d()} className={ink} d={`M${up.map(([x, y]) => `${x} ${y}`).join('L')}Z`} strokeWidth={0.034} />
      <path {...d()} className={ink} d={`M${dn.map(([x, y]) => `${x} ${y}`).join('L')}Z`} strokeWidth={0.034} />
      {up.map(([x, y], k) => <line key={`u${k}`} {...d()} className={guide} x1={x} y1={y} x2={0} y2={0.35} />)}
      {dn.map(([x, y], k) => <line key={`d${k}`} {...d()} className={guide} x1={x} y1={y} x2={0} y2={-0.35} />)}
    </>);
    notes = [[1.25, -1.45, 'estrella tetraédrica'], [0.08, -1.75, '↑'], [0.08, 1.95, '↓']];
  } else if (tipo === 'metatron') {
    const c = [[0, 0], ...pts(6, 0.8), ...pts(6, 1.6)] as [number, number][];
    const lines: [number, number][] = [];
    for (let a = 1; a < 13; a++) for (let b = a + 1; b < 13; b++) if ((a <= 6) !== (b <= 6) || Math.abs(a - b) === 1 || Math.abs(a - b) === 5) lines.push([a, b]);
    body = (<>
      {c.map(([x, y], k) => <circle key={k} {...d()} className={guide} cx={x} cy={y} r={0.38} />)}
      {lines.slice(0, 36).map(([a, b], k) => <line key={`l${k}`} {...d()} className={ink} x1={c[a][0]} y1={c[a][1]} x2={c[b][0]} y2={c[b][1]} strokeWidth={0.014} />)}
    </>);
    notes = [[1.0, -2.05, 'cubo de metatrón'], [0.1, 0.12, '13']];
  } else if (tipo === 'laberinto') {
    body = (<>
      {[0.35, 0.65, 0.95, 1.25, 1.55, 1.85].map((r, k) => {
        const g = 0.35 + (k % 2) * Math.PI;
        const [x1, y1] = P(0, 0, r, g), [x2, y2] = P(0, 0, r, g + 2 * Math.PI - 0.6);
        return <path key={k} {...d()} className={ink} d={`M${x1} ${y1}A${r} ${r} 0 1 1 ${x2} ${y2}`} />;
      })}
      <line {...d()} className={guide} x1={0} y1={0.35} x2={0} y2={2.1} />
    </>);
    notes = [[1.3, -1.85, 'laberinto'], [0.08, 2.15, 'entrada']];
  } else if (tipo === 'vitruvio') {
    const r = 1.7, s = r * 1.65;
    body = (<>
      <line {...d()} className={guide} x1={-2.3} y1={0} x2={2.3} y2={0} />
      <line {...d()} className={guide} x1={0} y1={-2.1} x2={0} y2={2.1} />
      <circle {...d()} className={ink} cx={0} cy={0} r={r} />
      <rect {...d()} className={ink} x={-s / 2} y={r - s} width={s} height={s} strokeWidth={0.034} />
      <line {...d()} className={guide} x1={-s / 2} y1={r - s} x2={s / 2} y2={r} />
      <line {...d()} className={guide} x1={s / 2} y1={r - s} x2={-s / 2} y2={r} />
    </>);
    notes = [[1.3, -1.6, 'círculo y cuadrado'], [0.08, 0.2, 'ombligo']];
  } else if (tipo === 'cubo') {
    const h = pts(6, 1.6, -Math.PI / 2);
    body = (<>
      <circle {...d()} className={guide} cx={0} cy={0} r={1.6} />
      <path {...d()} className={ink} d={`M${h.map(([x, y]) => `${x} ${y}`).join('L')}Z`} strokeWidth={0.034} />
      {[1, 3, 5].map((k) => <line key={k} {...d()} className={ink} x1={0} y1={0} x2={h[k][0]} y2={h[k][1]} />)}
      {[0, 2, 4].map((k) => <line key={`g${k}`} {...d()} className={guide} x1={0} y1={0} x2={h[k][0]} y2={h[k][1]} />)}
    </>);
    notes = [[1.2, -1.65, '2D → 3D'], [-2.2, 1.9, 'hexaedro']];
  } else if (tipo === 'fruto') {
    const r = 0.34;
    const c = [[0, 0], ...pts(6, 2 * r, 0), ...pts(6, 4 * r, 0)] as [number, number][];
    body = (<>
      <circle {...d()} className={guide} cx={0} cy={0} r={5 * r} />
      {c.map(([x, y], k) => <circle key={k} {...d()} className={ink} cx={x} cy={y} r={r} />)}
    </>);
    notes = [[1.2, -1.85, 'fruto de la vida'], [-2.2, 1.9, '13 círculos']];
  } else if (tipo === 'vector') {
    const h = pts(6, 1.6, 0), m = pts(6, 0.8, 0);
    body = (<>
      <circle {...d()} className={guide} cx={0} cy={0} r={1.6} />
      <path {...d()} className={ink} d={`M${h.map(([x, y]) => `${x} ${y}`).join('L')}Z`} strokeWidth={0.034} />
      {h.map(([x, y], k) => <line key={k} {...d()} className={ink} x1={0} y1={0} x2={x} y2={y} />)}
      <path {...d()} className={ink} d={`M${m.map(([x, y]) => `${x} ${y}`).join('L')}Z`} />
      {h.map(([x, y], k) => <line key={`t${k}`} {...d()} className={guide} x1={x} y1={y} x2={h[(k + 2) % 6][0]} y2={h[(k + 2) % 6][1]} />)}
    </>);
    notes = [[1.1, -1.75, 'vector equilibrio'], [0.08, 0.12, '0']];
  } else if (tipo === 'pentagono') {
    const p5 = pts(5, 1.6);
    body = (<>
      <circle {...d()} className={guide} cx={0} cy={0} r={1.6} />
      <path {...d()} className={ink} d={`M${p5.map(([x, y]) => `${x} ${y}`).join('L')}Z`} strokeWidth={0.034} />
      <path {...d()} className={ink} d={`M${[0, 2, 4, 1, 3].map((k) => `${p5[k][0]} ${p5[k][1]}`).join('L')}Z`} />
    </>);
    notes = [[1.25, -1.6, 'φ'], [-2.2, 1.9, '5 × 5 = 25']];
  } else {
    // espiral áurea dentro del rectángulo áureo
    const PHI = 1.618, W = 3.6, H = W / PHI;
    let x = -W / 2, y = -H / 2, w = W, h = H;
    const sq: { r: [number, number, number]; a: string }[] = [];
    for (let k = 0; k < 6; k++) {
      const s = Math.min(w, h), dir = k % 4;
      if (dir === 0) { sq.push({ r: [x, y, s], a: `M${x} ${y + s}A${s} ${s} 0 0 1 ${x + s} ${y}` }); x += s; w -= s; }
      else if (dir === 1) { sq.push({ r: [x + w - s, y, s], a: `M${x} ${y}A${s} ${s} 0 0 1 ${x + s} ${y + s}` }); y += s; h -= s; }
      else if (dir === 2) { sq.push({ r: [x + w - s, y + h - s, s], a: `M${x + w} ${y}A${s} ${s} 0 0 1 ${x + w - s} ${y + s}` }); w -= s; }
      else { sq.push({ r: [x, y + h - s, s], a: `M${x + s} ${y + h}A${s} ${s} 0 0 1 ${x} ${y + h - s}` }); h -= s; }
    }
    body = (<>
      {sq.map((q, k) => <rect key={k} {...d()} className={guide} x={q.r[0]} y={q.r[1]} width={q.r[2]} height={q.r[2]} />)}
      <rect {...d()} className={ink} x={-W / 2} y={-H / 2} width={W} height={H} strokeWidth={0.034} />
      {sq.map((q, k) => <path key={`a${k}`} {...d()} className={ink} d={q.a} />)}
    </>);
    notes = [[-1.8, -1.3, 'φ = 1,618'], [-0.2, 1.42, 'a + b']];
  }

  return (
    <svg viewBox="-2.6 -2.3 5.2 4.6" className={`trazo ${className}`} aria-hidden="true">
      <g fill="none" strokeWidth={0.02} strokeLinecap="round" strokeLinejoin="round">{body}</g>
      <g className="trazo-notes" fill="var(--pencil-solid)" style={{ fontFamily: 'var(--font-mono)' }} fontSize={0.17}>
        {notes.map(([x, y, t]) => <text key={t} x={x} y={y}>{t}</text>)}
      </g>
    </svg>
  );
}
