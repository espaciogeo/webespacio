// Piezas compartidas de la plataforma.
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { pct, rutaCurso, type CursoFila } from './datos';

export function Cargando({ texto = 'Cargando…' }: { texto?: string }) {
  return (
    <div className="wrap grid min-h-[70svh] place-items-center" role="status">
      <div className="flex flex-col items-center gap-5">
        <svg viewBox="-2.2 -2.2 4.4 4.4" className="h-16 w-16 animate-[spin_6s_linear_infinite]" aria-hidden="true">
          <g fill="none" stroke="var(--ink)" strokeWidth={0.06}>
            <circle r={1} />
            {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} r={1} cx={Math.cos((k * Math.PI) / 3)} cy={Math.sin((k * Math.PI) / 3)} opacity={0.45} />)}
          </g>
        </svg>
        <p className="kicker">{texto}</p>
      </div>
    </div>
  );
}

export function Volver({ href, texto }: { href: string; texto: string }) {
  return <Link to={href} className="inline-flex min-h-8 items-center gap-2 text-[15px] text-ink-2 hover:text-ink"><span aria-hidden>←</span> {texto}</Link>;
}

export function Progreso({ valor, claro = false }: { valor: number; claro?: boolean }) {
  return (
    <div className="flex items-center gap-3" role="img" aria-label={`${valor}% completado`}>
      <div className={`h-1.5 flex-1 overflow-hidden rounded-full ${claro ? 'bg-paper/20' : 'bg-[var(--line)]'}`}>
        <i className="block h-full rounded-full bg-accent transition-[width] duration-700" style={{ width: `${valor}%` }} />
      </div>
      <span className={`mono text-[12px] ${claro ? 'text-paper/70' : 'text-ink-3'}`}>{valor}%</span>
    </div>
  );
}

// Un círculo por curso alrededor de un centro (el tubo toro). En verde, la guía; en azul, lo que ya se trazó.
export function Flor({ cursos, activo = null, className = '' }: { cursos: { id: string; titulo: string; total: number; hechas: number }[]; activo?: string | null; className?: string }) {
  const n = Math.max(6, cursos.length);
  return (
    <svg viewBox="-2.05 -2.05 4.1 4.1" className={`ac-flor ${className}`} role="img" aria-label="Tu recorrido: cada círculo es un curso y se completa a medida que avanzás">
      {Array.from({ length: n }, (_, k) => {
        const g = (k * 360) / n - 90;
        const x = Math.cos((g * Math.PI) / 180), y = Math.sin((g * Math.PI) / 180);
        const c = cursos[k];
        const v = c?.total ? c.hechas / c.total : 0;
        const on = c && c.id === activo ? 'on' : '';
        return (
          <g key={k}>
            <circle className={`g ${on}`} cx={x} cy={y} r={1}>{c && <title>{c.titulo}</title>}</circle>
            {v > 0 && <circle className={`t ${on}`} cx={x} cy={y} r={1} pathLength={1} strokeDasharray={`${v} 1`} transform={`rotate(${g + 180} ${x} ${y})`} />}
          </g>
        );
      })}
    </svg>
  );
}

// Video de Vimeo tal cual está configurado. Se le pregunta al reproductor el tamaño real para que no sobre espacio.
export function useProporcion(clave: string) {
  const caja = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = caja.current;
    if (!el) return;
    const medidas = new Map<Window, { w?: number; h?: number }>();
    const pedir = (w: Window) => ['getVideoWidth', 'getVideoHeight'].forEach((method) => w.postMessage(JSON.stringify({ method }), 'https://player.vimeo.com'));
    const oir = (e: MessageEvent) => {
      if (e.origin !== 'https://player.vimeo.com' || !e.source) return;
      const f = [...el.querySelectorAll('iframe')].find((x) => x.contentWindow === e.source);
      if (!f) return;
      let d: { event?: string; method?: string; value?: unknown };
      try { d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data; } catch { return; }
      const w = e.source as Window;
      if (d.event === 'ready') { pedir(w); return; }
      if (typeof d.value !== 'number') return;
      const m = medidas.get(w) ?? {};
      if (d.method === 'getVideoWidth') m.w = d.value; else if (d.method === 'getVideoHeight') m.h = d.value; else return;
      medidas.set(w, m);
      if (m.w && m.h) f.parentElement!.style.aspectRatio = `${m.w} / ${m.h}`;
    };
    window.addEventListener('message', oir);
    el.querySelectorAll('iframe').forEach((f) => f.addEventListener('load', () => f.contentWindow && /player\.vimeo/.test(f.src) && pedir(f.contentWindow)));
    return () => window.removeEventListener('message', oir);
  }, [clave]);
  return caja;
}
export function Video({ src, titulo }: { src: string; titulo: string }) {
  const caja = useProporcion(src);
  return <div ref={caja}><div key={src} className="ac-video"><iframe src={src} title={titulo} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen /></div></div>;
}

export function CursoCard({ c }: { c: CursoFila }) {
  return (
    <Link to={rutaCurso(c)} className="group flex flex-col overflow-hidden rounded-[22px] shadow-[inset_0_0_0_1px_var(--line-2)] transition-shadow hover:shadow-[inset_0_0_0_1.5px_var(--ink)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        {c.imagen?.ruta ? <img src={c.imagen.ruta} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /> : <Semilla />}
        {c.estado !== 'publicado' && <span className="mono absolute left-3 top-3 rounded-full bg-paper px-3 py-1 text-[11px] text-ink-2">borrador</span>}
        {c.total > 0 && c.hechas === c.total && <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-accent text-ink"><Check size={16} aria-label="Completado" /></span>}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h4 className="font-display text-[18px] font-semibold leading-snug tracking-[-0.01em]">{c.titulo}</h4>
        <p className="mono text-[12px] text-ink-3">{c.total ? `${c.total} clases` : 'Sin clases'}</p>
        <div className="mt-auto">{c.total > 0 && <Progreso valor={pct(c.hechas, c.total)} />}</div>
      </div>
    </Link>
  );
}

export function Semilla() {
  return (
    <svg viewBox="-3 -2 6 4" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <g fill="none" stroke="var(--pencil)" strokeWidth={0.02}>
        <circle r={1} />
        {[0, 1, 2, 3, 4, 5].map((k) => <circle key={k} r={1} cx={Math.cos((k * Math.PI) / 3)} cy={Math.sin((k * Math.PI) / 3)} />)}
        <circle r={2} />
      </g>
    </svg>
  );
}

export function Aviso({ titulo, children }: { titulo: string; children?: React.ReactNode }) {
  return (
    <div className="ac-caja lg:p-9">
      <h2 className="font-display text-[clamp(20px,1.8vw,26px)] font-semibold leading-tight">{titulo}</h2>
      {children && <div className="mt-3 max-w-[60ch] text-body text-ink-2">{children}</div>}
    </div>
  );
}
export const Titulo = ({ children }: { children: React.ReactNode }) => <h1 className="font-display font-semibold leading-[1.02] tracking-[-0.03em]" style={{ fontSize: 'clamp(34px, 4vw, 64px)' }}>{children}</h1>;
export const Subtitulo = ({ children }: { children: React.ReactNode }) => <h2 className="font-display text-[clamp(22px,2vw,30px)] font-semibold leading-tight tracking-[-0.015em]">{children}</h2>;
