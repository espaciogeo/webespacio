// Lucian UX/UI Prompt #341 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#341
// Puntos que flotan. Al mover el mouse, los puntos cercanos se juntan y arman figuras chicas ahí mismo:
// los 5 sólidos girando y los trazos 2D del sitio (los de site/Trazo.tsx, menos vesica piscis y laberinto, por pedido de Pablo).
import { useEffect, useRef } from 'react';
import { rgba } from '../lib/tokens';
import { SOLIDS, fruitCenters, type V3 } from '../lib/geometry';

type Fig = { pts: V3[]; lineas: [number, number][]; circulos?: { c: number; r: number }[]; curva?: [number, number][]; gira?: boolean; esc?: number };
const poli = (n: number, r = 1, rot = -Math.PI / 2) => Array.from({ length: n }, (_, k) => [r * Math.cos(rot + (k * 2 * Math.PI) / n), r * Math.sin(rot + (k * 2 * Math.PI) / n), 0] as V3);
const lados = (n: number, salto = 1, desde = 0) => Array.from({ length: n }, (_, k) => [desde + k, desde + ((k + salto) % n)] as [number, number]);
const O: V3 = [0, 0, 0];

const PLANAS: Fig[] = (() => {
  const fruto = fruitCenters().map((p) => [p.x / 3, p.y / 3, 0] as V3);
  const pares = fruto.flatMap((_, a) => fruto.slice(a + 1).map((_, b) => [a, a + b + 1] as [number, number]));
  const flor = [O, ...poli(6, 1 / 3), ...poli(6, 2 / 3), ...poli(6, Math.sqrt(3) / 3, 0)];
  const cuad: V3[] = [[-0.72, -0.72, 0], [0.72, -0.72, 0], [0.72, 0.72, 0], [-0.72, 0.72, 0]];
  const t = 0.24;
  const casa: V3[] = [...cuad, [-t, -0.72, 0], [-t, 0.72, 0], [t, -0.72, 0], [t, 0.72, 0], [-0.72, -t, 0], [0.72, -t, 0], [-0.72, t, 0], [0.72, t, 0]];
  return [
    { pts: [...poli(3), O], lineas: lados(3), circulos: [{ c: 3, r: 0.5 }] },                                   // triángulo
    { pts: poli(4), lineas: [...lados(4), [0, 2], [1, 3]] },                                                    // cuadrado
    { pts: poli(5), lineas: [...lados(5), ...lados(5, 2)] },                                                    // pentágono y estrella de 5
    { pts: poli(6, 1, 0), lineas: lados(6) },                                                                   // hexágono
    { pts: poli(6), lineas: lados(6, 2) },                                                                      // estrella tetraédrica
    { pts: [...poli(6), O], lineas: [...lados(6), [6, 1], [6, 3], [6, 5]] },                                    // cubo en 2D
    { pts: [...poli(6, 1, 0), O], lineas: [...lados(6), ...lados(6, 2), ...lados(6).map(([k]) => [6, k] as [number, number])] }, // vector equilibrio
    { pts: poli(8), lineas: [...lados(8), ...lados(8, 3)] },                                                    // octógono y estrella de 8
    { pts: [O, ...poli(6, 0.5)], lineas: [], circulos: Array.from({ length: 7 }, (_, c) => ({ c, r: 0.5 })) },  // semilla de la vida
    { pts: flor, lineas: [], circulos: flor.map((_, c) => ({ c, r: 1 / 3 })), esc: 1.25 },                      // flor de la vida
    { pts: fruto, lineas: [], circulos: fruto.map((_, c) => ({ c, r: 0.2 })), esc: 1.15 },                      // fruto de la vida
    { pts: fruto, lineas: pares, esc: 1.3 },                                                                    // cubo de Metatrón
    { pts: poli(12, 0.5), lineas: [], circulos: Array.from({ length: 12 }, (_, c) => ({ c, r: 0.5 })) },        // tubo toroide
    { pts: [O], lineas: [], circulos: [0.25, 0.5, 0.75, 1].map((r) => ({ c: 0, r })), esc: 0.85 },              // ondas
    { pts: casa, lineas: [...lados(4), [4, 5], [6, 7], [8, 9], [10, 11]] },                                     // la casa en 9 sectores
    { pts: [...cuad, O], lineas: [...lados(4), [0, 2], [1, 3]], circulos: [{ c: 4, r: 0.9 }] },                 // círculo y cuadrado
    { pts: [O, [1, 0, 0]], lineas: [], curva: Array.from({ length: 73 }, (_, k) => { const a = (k / 72) * Math.PI * 5, r = Math.pow(1.618, (a - Math.PI * 5) / (Math.PI / 2) / 1.6); return [-r * Math.cos(a), -r * Math.sin(a)]; }) }, // espiral
  ];
})();
const SOLIDOS: Fig[] = SOLIDS.map((s) => ({ pts: s.verts, lineas: s.edges, gira: true, esc: 1.1 }));

type Mini = { f: Fig; x: number; y: number; r: number; t: number; giro: number; vel: number; de: number[] };
const ARMAR = 0.7, QUIETA = 1.9, SOLTAR = 0.8; // segundos
const suave = (x: number) => { const t = Math.min(1, Math.max(0, x)); return t * t * (3 - 2 * t); };
const mezclar = <T,>(a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

export function Constelacion() {
  const cv = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = cv.current!;
    const cx = canvas.getContext('2d')!;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const PL = 150;
    let W = 0, H = 0, reloj = 0, ultima = 0;
    let P: { x: number; y: number; vx: number; vy: number }[] = [];
    let minis: Mini[] = [];
    let ptr: { x: number; y: number } | null = null;
    let previo: { x: number; y: number } | null = null;

    // Se alternan: un sólido, un trazo 2D. Cada mazo se reparte entero antes de repetir.
    let mazo3: Fig[] = [], mazo2: Fig[] = [], turno = 0;
    const proxima = () => {
      if (turno++ % 2 === 0) { if (!mazo3.length) mazo3 = mezclar(SOLIDOS); return mazo3.pop()!; }
      if (!mazo2.length) mazo2 = mezclar(PLANAS);
      return mazo2.pop()!;
    };

    const crear = (x: number, y: number) => {
      const f = proxima();
      const r = (W < 640 ? 26 : 32 + Math.random() * 16) * (f.esc ?? 1);
      x = Math.max(r + 8, Math.min(W - r - 8, x)); y = Math.max(r + 8, Math.min(H - r - 8, y));
      if (minis.some((m) => m.t < ARMAR + QUIETA && Math.hypot(m.x - x, m.y - y) < m.r + r + 14)) { turno--; (f.gira ? mazo3 : mazo2).push(f); return false; }
      // Los vértices salen de los puntos más cercanos (si no alcanzan, un mismo punto se abre en varios).
      const usados = new Set(minis.flatMap((m) => m.de));
      const cerca = P.map((p, i) => ({ i, d: Math.hypot(p.x - x, p.y - y) })).filter((q) => !usados.has(q.i)).sort((a, b) => a.d - b.d).slice(0, Math.min(6, f.pts.length));
      if (!cerca.length) return false;
      minis.push({ f, x, y, r, t: 0, giro: Math.random() * 6, vel: Math.random() < 0.5 ? -0.8 : 0.8, de: f.pts.map((_, k) => cerca[k % cerca.length].i) });
      return true;
    };

    const punto = (m: Mini, v: V3) => {
      let [x, y, z] = v;
      if (m.f.gira) {
        const c = Math.cos(m.giro), s = Math.sin(m.giro), ci = Math.cos(0.5), si = Math.sin(0.5);
        [x, z] = [x * c + z * s, -x * s + z * c];
        [y, z] = [y * ci - z * si, y * si + z * ci];
      } else {
        const a = (m.giro - 3) * 0.06, c = Math.cos(a), s = Math.sin(a);
        [x, y] = [x * c - y * s, x * s + y * c];
      }
      return { x: m.x + x * m.r, y: m.y + y * m.r };
    };

    function draw() {
      cx.clearRect(0, 0, W, H);
      const ocupados = new Set<number>();
      for (const m of minis) {
        const sale = 1 - suave((m.t - ARMAR - QUIETA) / SOLTAR);
        const k = suave(m.t / ARMAR) * sale, l = suave((m.t - ARMAR * 0.55) / 0.6) * sale;
        const q = m.f.pts.map((v, i) => { const d = punto(m, v), p = P[m.de[i]]; ocupados.add(m.de[i]); return { x: p.x + (d.x - p.x) * k, y: p.y + (d.y - p.y) * k }; });
        if (l > 0.01) {
          cx.lineWidth = 1.3; cx.lineJoin = 'round';
          cx.strokeStyle = rgba('--c-accent', (m.f.lineas.length > 40 ? 0.45 : 0.95) * l);
          cx.beginPath();
          for (const [a, b] of m.f.lineas) { const A = q[a], B = q[b]; cx.moveTo(A.x, A.y); cx.lineTo(A.x + (B.x - A.x) * l, A.y + (B.y - A.y) * l); }
          if (m.f.curva) { const n = Math.ceil(m.f.curva.length * l); for (let i = 0; i < n; i++) { const d = punto(m, [...m.f.curva[i], 0] as V3); if (i) cx.lineTo(d.x, d.y); else cx.moveTo(d.x, d.y); } }
          cx.stroke();
          cx.strokeStyle = rgba('--c-accent', 0.8 * l);
          for (const c of m.f.circulos ?? []) { cx.beginPath(); cx.arc(q[c.c].x, q[c.c].y, c.r * m.r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * l); cx.stroke(); }
        }
        cx.fillStyle = rgba('--c-paper', 0.45 + 0.45 * k);
        for (const p of q) { cx.beginPath(); cx.arc(p.x, p.y, 1.6 + 0.3 * k, 0, 6.2832); cx.fill(); }
      }
      if (ptr) {
        P.forEach((p, i) => {
          const d = Math.hypot(p.x - ptr!.x, p.y - ptr!.y);
          if (d > PL || ocupados.has(i)) return;
          cx.strokeStyle = rgba('--c-paper', (1 - d / PL) * 0.4); cx.lineWidth = 1.1;
          cx.beginPath(); cx.moveTo(ptr!.x, ptr!.y); cx.lineTo(p.x, p.y); cx.stroke();
        });
      }
      cx.fillStyle = rgba('--c-paper', 0.45);
      P.forEach((p, i) => { if (ocupados.has(i)) return; cx.beginPath(); cx.arc(p.x, p.y, 1.6, 0, 6.2832); cx.fill(); });
    }

    const resize = () => {
      const b = canvas.getBoundingClientRect();
      W = b.width; H = b.height;
      canvas.width = W * dpr; canvas.height = H * dpr; cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.max(50, Math.min(170, (W * H) / 7000)));
      P = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 16, vy: (Math.random() - 0.5) * 16 }));
      minis = [];
      if (rm) { for (let i = 0; i < 40 && minis.length < 6; i++) crear(Math.random() * W, Math.random() * H); minis.forEach((m) => { m.t = ARMAR + 0.6; }); }
      draw();
    };

    let vis = false, raf = 0, last = 0;
    const frame = (now: number) => {
      raf = 0;
      if (!vis) return;
      const dt = Math.min(0.05, Math.max(0, (now - last) / 1000)); last = now; reloj += dt;
      for (const p of P) {
        p.x += p.vx * dt; p.y += p.vy * dt;
        if (p.x < 0 || p.x > W) { p.vx *= -1; p.x = Math.max(0, Math.min(W, p.x)); }
        if (p.y < 0 || p.y > H) { p.vy *= -1; p.y = Math.max(0, Math.min(H, p.y)); }
      }
      for (const m of minis) { m.t += dt; m.giro += dt * m.vel; }
      minis = minis.filter((m) => m.t < ARMAR + QUIETA + SOLTAR);
      // Sin mouse (o en el celular) aparece una sola cada tanto, para que no quede vacío.
      if (!ptr && reloj - ultima > 1.6) { crear(Math.random() * W, Math.random() * H); ultima = reloj; }
      draw();
      raf = requestAnimationFrame(frame);
    };
    const run = () => { if (rm) { draw(); return; } if (!raf && vis) { last = performance.now(); raf = requestAnimationFrame(frame); } };
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; run(); });
    io.observe(canvas);
    const sec = canvas.parentElement!;
    const move = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      ptr = { x: e.clientX - b.left, y: e.clientY - b.top };
      if (rm) { draw(); return; }
      if (!previo) previo = ptr;
      // Una figura nueva cada 90 px de recorrido.
      if (Math.hypot(ptr.x - previo.x, ptr.y - previo.y) > 90 && minis.length < 9 && reloj - ultima > 0.16) {
        if (crear(ptr.x, ptr.y)) ultima = reloj;
        previo = ptr;
      }
    };
    const leave = () => { ptr = null; previo = null; if (rm) draw(); };
    sec.addEventListener('pointermove', move); sec.addEventListener('pointerleave', leave);
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); sec.removeEventListener('pointermove', move); sec.removeEventListener('pointerleave', leave); };
  }, []);
  return <canvas ref={cv} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />;
}
