import { useEffect, useMemo, useRef, useState } from 'react';
import type { MotionValue } from 'framer-motion';
import { flowerOfLife, metatronLines, startAngleFor, FRUIT_R } from '../lib/geometry';
import { compassPose } from '../lib/compass';

// La Flor de la Vida trazada con compás. Unidad r = 1, viewBox de ±3.7r.
// Intro (~11.5 s): ejes y guías en lápiz con anotaciones → el compás traza el centro, el primer anillo y el contenedor → la tinta repasa todo → el compás dibuja el isologo (S, E, G y las estrellas).
// Scroll (progress 0→1): el isologo se disuelve y vuelve la flor; las guías se van; 13 círculos migran al Fruto de la Vida y se trazan las 78 líneas: el Cubo de Metatrón.
// Cursor (desktop): las capas de guías y de tinta se desplazan con el mouse y la sombra se separa según la velocidad. Al terminar la intro, todo gira apenas hacia arriba a la derecha.

const V = 3.7;
const S = 115; // px de r en el isologo (medido sobre una imagen de 600 px)
const INTRO_END = 11.5;
const LOGO_AT = 5.9; // empieza a aparecer el isologo
const ROT_AT = 9.9; // empieza el giro final

const circ = (r: number) => `M${r} 0A${r} ${r} 0 1 1 ${-r} 0A${r} ${r} 0 1 1 ${r} 0`;
const UNIT = circ(1);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (k: number) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(k)); // inOutSine: mano que arranca y frena
const smooth = (k: number) => { const x = clamp(k); return x * x * (3 - 2 * x); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const deg = (d: number) => (d * Math.PI) / 180;

type Pt = [number, number];
type Entry = {
  el: () => SVGGeometryElement | null;
  start: number;
  dur: number;
  compass?: { cx: number; cy: number; r: number; a0: number; span?: number };
};

// ---- isologo: trazos medidos en px del logo, pasados a unidades de r ----
const P = (x: number, y: number): Pt => [(x - 300) / S, (y - 300) / S];
const n = (v: number) => +v.toFixed(4);
const w = (px: number) => n(px / S);
const U = (q: Pt) => { const u = P(q[0], q[1]); return `${n(u[0])} ${n(u[1])}`; };
const pt = (cx: number, cy: number, r: number, a: number): Pt => [cx + r * Math.cos(deg(a)), cy + r * Math.sin(deg(a))];
const tan = (a: number, dir: number): Pt => [-dir * Math.sin(deg(a)), dir * Math.cos(deg(a))];
const seg = (x1: number, y1: number, x2: number, y2: number) => {
  const a = P(x1, y1), b = P(x2, y2);
  return `M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}`;
};
function arc(cx: number, cy: number, r: number, a0: number, a1: number) {
  const p0 = P(...pt(cx, cy, r, a0)), p1 = P(...pt(cx, cy, r, a1));
  const R = r / S, large = Math.abs(a1 - a0) > 180 ? 1 : 0, sweep = a1 > a0 ? 1 : 0;
  return `M${n(p0[0])} ${n(p0[1])}A${n(R)} ${n(R)} 0 ${large} ${sweep} ${n(p1[0])} ${n(p1[1])}`;
}
const arcSeg = (cx: number, cy: number, r: number, a0: number, a1: number) =>
  `A${w(r)} ${w(r)} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${a1 > a0 ? 1 : 0} ${U(pt(cx, cy, r, a1))}`;

const gEnd = 8, sp = 62, kg = 10;
const g0 = pt(360, 305, 118, gEnd), gt0 = tan(gEnd, -1);
const g1 = pt(420, 380, 95, -sp), gt1 = tan(-sp, -1);
const Gd = `M${U(pt(360, 305, 118, -58))}${arcSeg(360, 305, 118, -58, gEnd - 360)}C${U([g0[0] + kg * gt0[0], g0[1] + kg * gt0[1]])} ${U([g1[0] - kg * gt1[0], g1[1] - kg * gt1[1]])} ${U(g1)}${arcSeg(420, 380, 95, -sp, -127.7)}`;
const S1d = `M${U(pt(300, 185, 115, -18))}${arcSeg(300, 185, 115, -18, -270)}`;
const S2d = `M${U(pt(300, 415, 115, -90))}${arcSeg(300, 415, 115, -90, 150)}`;

const LOGO = [
  { k: 'E', d: arc(240, 306, 118, -40, -300), stroke: 'url(#egs-gE)', width: 13 },
  { k: 'Ebar', d: seg(129, 298, 178, 298), stroke: '#83bd9d', width: 16 },
  { k: 'G', d: Gd, stroke: 'url(#egs-gG)', width: 13 },
  { k: 'S1', d: S1d, stroke: 'url(#egs-gS)', width: 14 },
  { k: 'S2', d: S2d, stroke: 'url(#egs-gS)', width: 14 },
];
const SHINE = [
  { k: 'hS1', d: arc(300, 185, 111, 158, 232), stroke: 'rgb(255 255 255 / .8)', width: 2.6 },
  { k: 'hE', d: arc(240, 306, 122, 168, 122), stroke: 'rgb(255 255 255 / .75)', width: 2.4 },
  { k: 'hG', d: arc(360, 305, 122, -150, -100), stroke: 'rgb(255 255 255 / .7)', width: 2.4 },
  { k: 'hS2', d: arc(300, 415, 119, -2.7, 72), stroke: 'rgb(214 220 244 / .9)', width: 2.6 },
];
const GRADS = [
  { id: 'egs-gS', a: [192, 300] as Pt, b: [414, 300] as Pt, stops: [[0, '#3fb0de'], [0.45, '#2386bd'], [1, '#0a4670']] as [number, string][] },
  { id: 'egs-gE', a: [150, 200] as Pt, b: [320, 420] as Pt, stops: [[0, '#8ec5a6'], [1, '#56a37d']] as [number, string][] },
  { id: 'egs-gG', a: [260, 200] as Pt, b: [470, 400] as Pt, stops: [[0, '#a3cdb3'], [1, '#3f866a']] as [number, string][] },
];
// Estrella de cinco puntas (trazo fino) y estrella tetraédrica (trazo fino)
const pent = [-90, -18, 54, 126, 198].map((a) => pt(300, 192, 100, a));
const THIN: { d: string; g: 'pent' | 'hex' }[] = [];
[0, 2, 4, 1, 3].forEach((k, i, arr) => {
  const a = pent[k], b = pent[arr[(i + 1) % 5]];
  THIN.push({ d: seg(a[0], a[1], b[0], b[1]), g: 'pent' });
});
const K: Record<string, Pt> = {
  A: [298, 300], L1: [208, 354], R1: [388, 354], L2: [208, 454], R2: [389, 454],
  B: [298, 506], C: [298, 411], C2: [298, 452], P1: [251, 381], P2: [346, 381],
};
const HEX: [string, string][] = [
  ['A', 'L2'], ['A', 'R2'], ['L2', 'R2'], ['L1', 'R1'], ['L1', 'B'], ['R1', 'B'],
  ['L1', 'C'], ['R1', 'C'], ['P1', 'P2'], ['P1', 'C2'], ['P2', 'C2'], ['C', 'B'],
];
HEX.forEach(([a, b]) => THIN.push({ d: seg(K[a][0], K[a][1], K[b][0], K[b][1]), g: 'hex' }));

export function FlowerOfLife({ progress, play, reduced, touch }: { progress: MotionValue<number>; play: boolean; reduced: boolean; touch: boolean }) {
  const circles = useMemo(flowerOfLife, []);
  const lines = useMemo(() => metatronLines().map((l) => ({ l, len: Math.hypot(l[0].x - l[1].x, l[0].y - l[1].y) })).sort((a, b) => a.len - b.len), []);
  const svg = useRef<SVGSVGElement>(null);
  const gAll = useRef<SVGGElement>(null);
  const gGuides = useRef<SVGGElement>(null);
  const gInk = useRef<SVGGElement>(null);
  const gFlower = useRef<SVGGElement>(null);
  const gLogoWrap = useRef<SVGGElement>(null);
  const gLogo = useRef<SVGGElement>(null);
  const gCompass = useRef<SVGGElement>(null);
  const pencil = useRef<(SVGPathElement | null)[]>([]);
  const ink = useRef<(SVGPathElement | null)[]>([]);
  const lineEls = useRef<(SVGLineElement | null)[]>([]);
  const q = (s: string) => (): SVGGeometryElement | null => svg.current?.querySelector<SVGGeometryElement>(s) ?? null;
  const [u, setU] = useState(0.01); // unidades de viewBox por px (para tipografía de anotaciones)
  const introDone = useRef(false);
  const introT = useRef(0);
  const progRef = useRef(0);
  const fadeK = useRef(0); // cuánto aparece el isologo
  const rotK = useRef(0); // giro final
  const rest = useRef(0); // flor de fondo cuando está el isologo

  // Tamaño de texto de anotaciones constante en px.
  useEffect(() => {
    const el = svg.current!;
    const ro = new ResizeObserver(() => setU((2 * V) / Math.max(1, el.clientWidth)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Longitud real de los trazos del isologo (para dibujarlos con el compás).
  useEffect(() => {
    const root = svg.current;
    if (!root) return;
    root.querySelectorAll<SVGPathElement>('[data-logo],[data-thin]').forEach((el) => {
      const L = el.getTotalLength();
      el.removeAttribute('pathLength');
      el.dataset.len = String(L);
      el.setAttribute('stroke-dasharray', `${L} ${L}`);
    });
  }, []);

  // Línea de tiempo de la intro.
  const schedule = useMemo<Entry[]>(() => {
    const s: Entry[] = [];
    s.push({ el: q('[data-axis="h"]'), start: 0, dur: 0.55 });
    s.push({ el: q('[data-axis="v"]'), start: 0.15, dur: 0.55 });
    s.push({ el: q('[data-guide="radius"]'), start: 0.45, dur: 0.3 });
    // compás: centro + primer anillo
    circles.forEach((c, i) => {
      if (c.ring === 2) return;
      const start = i === 0 ? 0.35 : 1.05 + (i - 1) * 0.36;
      const dur = i === 0 ? 0.7 : 0.36;
      s.push({ el: () => pencil.current[i], start, dur, compass: { cx: c.c.x, cy: c.c.y, r: 1, a0: startAngleFor(c.c) } });
    });
    // segundo anillo en lápiz, sin compás
    circles.forEach((c, i) => { if (c.ring === 2) s.push({ el: () => pencil.current[i], start: 2.9 + (i - 7) * 0.07, dur: 0.5 }); });
    s.push({ el: q('[data-guide="arc60"]'), start: 1.5, dur: 0.35 });
    // contenedor de radio 3r con el compás bien abierto
    s.push({ el: q('[data-pencil="container"]'), start: 3.25, dur: 0.8, compass: { cx: 0, cy: 0, r: 3, a0: -Math.PI / 2 } });
    s.push({ el: q('[data-guide="dim"]'), start: 3.5, dur: 0.45 });
    // tinta encima
    circles.forEach((_, i) => s.push({ el: () => ink.current[i], start: 1.35 + i * 0.19, dur: 0.55 }));
    s.push({ el: q('[data-ink="container"]'), start: 4.9, dur: 0.75 });
    s.push({ el: q('[data-ink="outer"]'), start: 5.05, dur: 0.7 });
    // isologo: estrellas finas, después S, G, E y los brillos
    THIN.forEach((t, i) => s.push({ el: q(`[data-thin="${i}"]`), start: (t.g === 'pent' ? 6.05 : 6.35) + (i % 12) * 0.08, dur: 0.45 }));
    const cp = (cx: number, cy: number, r: number, a0: number, a1: number) => {
      const c = P(cx, cy);
      return { cx: c[0], cy: c[1], r: r / S, a0: deg(a0), span: deg(a1 - a0) };
    };
    s.push({ el: q('[data-logo="S1"]'), start: 6.3, dur: 1.0, compass: cp(300, 185, 115, -18, -270) });
    s.push({ el: q('[data-logo="S2"]'), start: 7.35, dur: 1.1, compass: cp(300, 415, 115, -90, 150) });
    s.push({ el: q('[data-logo="E"]'), start: 7.9, dur: 0.9 });
    s.push({ el: q('[data-logo="Ebar"]'), start: 8.65, dur: 0.3 });
    s.push({ el: q('[data-logo="G"]'), start: 8.2, dur: 1.2 });
    SHINE.forEach((h, i) => s.push({ el: q(`[data-logo="${h.k}"]`), start: 9.35 + i * 0.12, dur: 0.55 }));
    return s;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [circles]);
  const labelsAt: [string, number][] = [['r', 0.6], ['a60', 1.7], ['vesica', 2.2], ['dim', 3.8], ['R3', 3.6]];

  // Opacidades según el scroll y el isologo (equivale a "compose" de la versión del artefacto)
  const compose = (p: number) => {
    const back = smooth((p - 0.02) / 0.12); // al deslizar, el isologo vuelve a ser flor
    const r = fadeK.current * (1 - back);
    rest.current = r;
    if (gGuides.current) gGuides.current.style.opacity = String(1 - smooth((p - 0.04) / 0.2));
    if (gFlower.current) gFlower.current.style.opacity = String(1 - 0.8 * r);
    if (gLogo.current) gLogo.current.style.opacity = String(1 - back);
    svg.current?.querySelectorAll<SVGElement>('[data-pencil]').forEach((el) => { el.style.opacity = String(1 - r); });
    if (gAll.current) gAll.current.setAttribute('transform', `rotate(${(14 * rotK.current * (1 - back)).toFixed(3)})`);
  };

  const applyIntro = (t: number) => {
    const root = svg.current;
    if (!root) return;
    for (const e of schedule) {
      const el = e.el();
      if (!el) continue;
      const k = ease((t - e.start) / e.dur);
      const len = Number((el as SVGElement).dataset.len) || 1;
      el.style.strokeDashoffset = String((1 - k) * len);
    }
    labelsAt.forEach(([id, at]) => {
      const el = root.querySelector<SVGElement>(`[data-label="${id}"]`);
      if (el) el.style.opacity = String(clamp((t - at) / 0.35));
    });
    // compás
    const comp = gCompass.current;
    const active = schedule.find((e) => e.compass && t >= e.start && t < e.start + e.dur);
    if (comp) {
      if (active && active.compass) {
        const { cx, cy, r, a0, span } = active.compass;
        const k = ease((t - active.start) / active.dur);
        const pose = compassPose(cx, cy, r, a0 + k * (span ?? Math.PI * 2), r * 1.18);
        comp.style.opacity = '1';
        const [needle, lead, handle] = Array.from(comp.querySelectorAll('line'));
        needle.setAttribute('x1', String(cx)); needle.setAttribute('y1', String(cy));
        needle.setAttribute('x2', String(pose.hx)); needle.setAttribute('y2', String(pose.hy));
        lead.setAttribute('x1', String(pose.hx)); lead.setAttribute('y1', String(pose.hy));
        lead.setAttribute('x2', String(pose.px)); lead.setAttribute('y2', String(pose.py));
        handle.setAttribute('x1', String(pose.hx)); handle.setAttribute('y1', String(pose.hy));
        handle.setAttribute('x2', String(pose.handle.x)); handle.setAttribute('y2', String(pose.handle.y));
        const [hinge, tip] = Array.from(comp.querySelectorAll('circle'));
        hinge.setAttribute('cx', String(pose.hx)); hinge.setAttribute('cy', String(pose.hy));
        tip.setAttribute('cx', String(pose.px)); tip.setAttribute('cy', String(pose.py));
      } else comp.style.opacity = '0';
    }
    fadeK.current = ease((t - LOGO_AT) / 1.0);
    rotK.current = ease((t - ROT_AT) / 1.5);
    compose(progRef.current);
  };

  // Intro
  useEffect(() => {
    if (reduced) { introDone.current = true; applyIntro(99); return; }
    applyIntro(0);
    if (!play) return;
    let raf = 0;
    const t0 = performance.now() - introT.current * 1000;
    const tick = (now: number) => {
      const t = (now - t0) / 1000;
      introT.current = t;
      if (introDone.current) { applyIntro(99); return; }
      applyIntro(t);
      if (t < INTRO_END) raf = requestAnimationFrame(tick);
      else introDone.current = true;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play, reduced]);

  // Morph por scroll → Fruto de la Vida → Cubo de Metatrón (y el isologo se disuelve)
  useEffect(() => {
    const apply = (p: number) => {
      const root = svg.current;
      if (!root) return;
      progRef.current = p;
      if (p > 0.02 && !introDone.current) { introDone.current = true; applyIntro(99); }
      const m = smooth((p - 0.12) / 0.33);
      circles.forEach((c, i) => {
        const el = ink.current[i];
        if (!el) return;
        const a = (startAngleFor(c.c) * 180) / Math.PI;
        const to = c.fruit ?? c.c;
        const x = lerp(c.c.x, to.x, m), y = lerp(c.c.y, to.y, m);
        const r = lerp(1, c.fruit ? FRUIT_R : 0.9, m);
        el.setAttribute('transform', `translate(${x} ${y}) rotate(${a})`);
        el.setAttribute('d', circ(r));
        el.style.opacity = c.fruit ? String(lerp(1, 0.55, smooth((p - 0.55) / 0.3))) : String(clamp(1 - m * 1.4));
      });
      const L = clamp((p - 0.42) / 0.45);
      lineEls.current.forEach((el, i) => {
        if (!el) return;
        const k = smooth(L * 1.7 - (i / lines.length) * 0.7);
        el.style.strokeDashoffset = String(1 - k);
      });
      const lab = root.querySelector<SVGGElement>('[data-label="metatron"]');
      if (lab) lab.style.opacity = String(smooth((p - 0.8) / 0.12));
      compose(p);
    };
    apply(progress.get());
    return progress.on('change', apply);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress, circles, lines]);

  // Movimiento con el cursor (desktop): capas que se separan según la velocidad; en táctil no.
  useEffect(() => {
    if (reduced || touch) return;
    const root = svg.current!;
    let tx = 0, ty = 0, x = 0, y = 0, dx = 0, dy = 0, sx = 0, sy = 0, raf = 0;
    let k = (2 * V) / Math.max(1, root.clientWidth);
    const onResize = () => { k = (2 * V) / Math.max(1, root.clientWidth); };
    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
      dx += e.movementX || 0; dy += e.movementY || 0;
    };
    const tick = () => {
      const c = rest.current;
      x += (tx - x) * 0.06; y += (ty - y) * 0.06;
      sx = clamp(sx * 0.9 + dx * 0.012, -1.2, 1.2);
      sy = clamp(sy * 0.9 + dy * 0.012, -1.2, 1.2);
      dx = 0; dy = 0;
      const speed = Math.min(1, Math.hypot(sx, sy));
      gGuides.current?.setAttribute('transform', `translate(${((x * 3 + sx * 7 * c) * k).toFixed(4)} ${((y * 3 + sy * 7 * c) * k).toFixed(4)})`);
      gInk.current?.setAttribute('transform', `translate(${((-x * 2 - sx * 1.5 * c) * k).toFixed(4)} ${((-y * 2 - sy * 1.5 * c) * k).toFixed(4)})`);
      gLogoWrap.current?.setAttribute('transform', `translate(${(-x * 2 * (1 - c) * k).toFixed(4)} ${(-y * 2 * (1 - c) * k).toFixed(4)})`);
      if (c > 0) root.querySelectorAll<SVGElement>('[data-pencil]').forEach((el) => { el.style.opacity = String(1 - c + c * 0.55 * speed); });
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('resize', onResize);
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove); window.removeEventListener('resize', onResize); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, touch]);

  const fs = 12.5 * u;
  const r60a = -Math.PI / 2, r60b = -Math.PI / 6, ar = 0.42;

  return (
    <svg ref={svg} viewBox={`${-V} ${-V} ${2 * V} ${2 * V}`} className="block h-full w-full overflow-visible" role="img"
      aria-label="Flor de la Vida trazada con compás: 19 círculos de radio r dentro de un círculo de radio 3r. Al avanzar se transforma en el Cubo de Metatrón; al inicio, el compás dibuja el isologo del Espacio de Geometría Sagrada.">
      <defs>
        {GRADS.map((g) => {
          const a = P(g.a[0], g.a[1]), b = P(g.b[0], g.b[1]);
          return (
            <linearGradient key={g.id} id={g.id} gradientUnits="userSpaceOnUse" x1={n(a[0])} y1={n(a[1])} x2={n(b[0])} y2={n(b[1])}>
              {g.stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
            </linearGradient>
          );
        })}
      </defs>
      <g ref={gAll} data-layer="all">
        {/* Guías en azul lápiz */}
        <g ref={gGuides} data-layer="guides" fill="none" stroke="var(--pencil)" strokeWidth={1 * u}>
          <line data-axis="h" x1={-3.55} y1={0} x2={3.55} y2={0} pathLength={1} strokeDasharray="1" />
          <line data-axis="v" x1={0} y1={-3.55} x2={0} y2={3.55} pathLength={1} strokeDasharray="1" />
          <line data-guide="radius" x1={0} y1={0} x2={0} y2={-1} pathLength={1} strokeDasharray="1" strokeWidth={1.4 * u} />
          <path data-guide="arc60" d={`M${ar * Math.cos(r60a)} ${ar * Math.sin(r60a)}A${ar} ${ar} 0 0 1 ${ar * Math.cos(r60b)} ${ar * Math.sin(r60b)}`} pathLength={1} strokeDasharray="1" />
          <line x1={0} y1={0} x2={Math.cos(r60b)} y2={Math.sin(r60b)} strokeDasharray={`${4 * u} ${5 * u}`} opacity={0.7} />
          {circles.map((c, i) => (
            <path key={i} data-pencil={i} ref={(el) => { pencil.current[i] = el; }} d={UNIT} pathLength={1} strokeDasharray="1" strokeDashoffset={1}
              transform={`translate(${c.c.x} ${c.c.y}) rotate(${(startAngleFor(c.c) * 180) / Math.PI})`} />
          ))}
          <path data-pencil="container" data-guide-container="1" d={circ(3)} pathLength={1} strokeDasharray="1" transform="rotate(-90)" />
          {/* cota: diámetro del contenedor */}
          <path data-guide="dim" d="M-3 3.32H3M-3 3.22V3.42M3 3.22V3.42" pathLength={1} strokeDasharray="1" />
          {circles.slice(1, 7).map((c, i) => (
            <path key={`x${i}`} d={`M${c.c.x - 0.05} ${c.c.y}H${c.c.x + 0.05}M${c.c.x} ${c.c.y - 0.05}V${c.c.y + 0.05}`} strokeWidth={1.2 * u} />
          ))}
          <g fill="var(--pencil-solid)" stroke="none" style={{ fontFamily: 'var(--font-mono)' }} fontSize={fs}>
            <text data-label="r" x={-0.08} y={-0.62} textAnchor="end" opacity={0}>r = 1</text>
            <text data-label="a60" x={0.36} y={-0.56} opacity={0}>60°</text>
            <g data-label="vesica" opacity={0}>
              <path d="M0.12 -0.55L1.3 -2.62H2.75" fill="none" stroke="var(--pencil)" strokeWidth={u} />
              <text x={1.35} y={-2.68}>vesica piscis</text>
            </g>
            <text data-label="dim" x={0} y={3.32} dy={-0.08} textAnchor="middle" opacity={0}>Ø 6r</text>
            <g data-label="R3" opacity={0}>
              <path d="M0 0L-2.121 -2.121" fill="none" stroke="var(--pencil)" strokeWidth={u} strokeDasharray={`${4 * u} ${5 * u}`} />
              <text x={-2.05} y={-2.2} textAnchor="end">R = 3r</text>
            </g>
          </g>
        </g>

        {/* Tinta de la flor */}
        <g ref={gInk} data-layer="ink-wrap">
          <g ref={gFlower} fill="none" stroke="var(--ink)" strokeWidth={1.25 * u} strokeLinecap="round">
            {circles.map((c, i) => (
              <path key={i} ref={(el) => { ink.current[i] = el; }} d={UNIT} pathLength={1} strokeDasharray="1" strokeDashoffset={1}
                transform={`translate(${c.c.x} ${c.c.y}) rotate(${(startAngleFor(c.c) * 180) / Math.PI})`} />
            ))}
            <path data-ink="container" d={circ(3)} pathLength={1} strokeDasharray="1" strokeDashoffset={1} transform="rotate(-90)" strokeWidth={1.5 * u} />
            <path data-ink="outer" d={circ(3.09)} pathLength={1} strokeDasharray="1" strokeDashoffset={1} transform="rotate(90)" strokeWidth={0.8 * u} />
            {lines.map(({ l }, i) => (
              <line key={`m${i}`} ref={(el) => { lineEls.current[i] = el; }} x1={l[0].x} y1={l[0].y} x2={l[1].x} y2={l[1].y}
                pathLength={1} strokeDasharray="1" strokeDashoffset={1} strokeWidth={1 * u} />
            ))}
          </g>
          <g data-label="metatron" opacity={0} fill="var(--ink-2)" style={{ fontFamily: 'var(--font-mono)' }} fontSize={fs}>
            <text x={0} y={3.62} textAnchor="middle">cubo de metatrón · 13 centros · 78 líneas</text>
          </g>
        </g>

        {/* Isologo: estrellas finas + S, G, E con brillo */}
        <g ref={gLogoWrap} data-layer="logo-wrap">
          <g ref={gLogo}>
            <g fill="none" stroke="var(--hair)" strokeWidth={0.75 * u}>
              {THIN.map((t, i) => <path key={i} data-thin={i} d={t.d} />)}
            </g>
            <g fill="none" strokeLinecap="butt">
              {LOGO.map((o) => <path key={o.k} data-logo={o.k} d={o.d} stroke={o.stroke} strokeWidth={w(o.width)} />)}
            </g>
            <g fill="none" strokeLinecap="round">
              {SHINE.map((o) => <path key={o.k} data-logo={o.k} d={o.d} stroke={o.stroke} strokeWidth={w(o.width)} />)}
            </g>
          </g>
        </g>

        {/* Compás */}
        <g ref={gCompass} opacity={0} stroke="var(--ink)" strokeLinecap="round" fill="none">
          <line strokeWidth={1.4 * u} />
          <line strokeWidth={1.4 * u} />
          <line strokeWidth={4.5 * u} />
          <circle r={4.5 * u} fill="var(--paper)" strokeWidth={1.4 * u} />
          <circle r={4 * u} fill="#66cc99" stroke="none" />
        </g>
      </g>
    </svg>
  );
}
