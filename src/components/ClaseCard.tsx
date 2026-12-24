// Lucian UX/UI Prompt #210 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#210
// Adaptado: la "multitud" son glifos geométricos (no se inventan nombres ni cantidades de inscriptos);
// el contador muestra la cifra real de la comunidad. El formulario va al sistema propio (12/12/2026).
import { useEffect, useRef, useState } from 'react';
import { clase } from '../content';
import { armarOrigen, enviarFormulario, useAntiSpam } from './site/FormContacto';
import { despuesDeAnotarse } from '../lib/persona';
import { momento } from './site/ProximaClase';

const GLYPHS = [
  '<circle cx="11" cy="11" r="6.5"/>',
  '<path d="M11 4.5 17.5 16h-13z"/>',
  '<rect x="5" y="5" width="12" height="12"/>',
  '<path d="M11 4 17.7 8.9 15.1 16.8H6.9L4.3 8.9z"/>',
  '<path d="M11 4.5 16.6 7.75v6.5L11 17.5 5.4 14.25v-6.5z"/>',
  '<circle cx="8.5" cy="11" r="5"/><circle cx="13.5" cy="11" r="5"/>',
];
const BG = ['var(--ink-soft)', 'var(--accent)', 'var(--ink-light)', 'var(--paper)', 'var(--accent)', 'var(--ink-2)'];
const FG = ['var(--paper)', 'var(--ink)', 'var(--paper)', 'var(--ink)', 'var(--paper)', 'var(--paper)'];
const MAX = 6;

export function ClaseCard() {
  const st = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');
  const k = useRef(MAX);

  const av = (i: number, me = false) => {
    const a = document.createElement('span');
    a.className = 'u210-av' + (me ? ' is-me' : '');
    a.setAttribute('aria-hidden', 'true');
    a.style.background = me ? 'var(--ochre)' : BG[i % BG.length];
    a.style.color = me ? 'var(--ink)' : FG[i % FG.length];
    a.innerHTML = `<svg viewBox="0 0 22 22" fill="none" stroke="currentColor" stroke-width="1.6">${me ? '<path d="M6 11.5l3.2 3.2L16 8"/>' : GLYPHS[i % GLYPHS.length]}</svg>`;
    return a;
  };
  const push = (a: HTMLElement) => {
    const s = st.current!;
    a.classList.add('is-new');
    s.insertBefore(a, s.firstChild);
    void a.offsetWidth;
    a.classList.remove('is-new');
    const L = Array.from(s.querySelectorAll('.u210-av:not(.is-gone)'));
    if (L.length > MAX) { const z = L[L.length - 1]; z.classList.add('is-gone'); setTimeout(() => z.remove(), 460); }
  };

  useEffect(() => {
    const s = st.current!;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    s.querySelectorAll('.u210-av').forEach((n) => n.remove());
    for (let i = MAX - 1; i >= 0; i--) s.insertBefore(av(i), s.firstChild);
    let vis = false, hover = false, timer = 0, rolled = false;

    // Contador con dígitos que ruedan (ported de #210)
    const cells: { el: HTMLSpanElement; ch: string }[] = [];
    num.current?.querySelectorAll('.u210-dg').forEach((n) => n.remove());
    const draw = (v: number) => {
      const str = v.toLocaleString('es-AR');
      const n = num.current!;
      while (cells.length < str.length) { const d = document.createElement('span'); d.className = 'u210-dg'; d.innerHTML = '<span></span>'; n.appendChild(d); cells.push({ el: d, ch: '' }); }
      str.split('').forEach((ch, i) => {
        const c = cells[i]; if (c.ch === ch) return;
        const inner = c.el.firstChild as HTMLSpanElement;
        if (/\d/.test(ch)) { if (!/\d/.test(c.ch)) inner.innerHTML = '0<br>1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9'; inner.style.transform = `translateY(${-+ch * 1.1}em)`; }
        else { inner.textContent = ch; inner.style.transform = 'none'; }
        c.ch = ch;
      });
    };
    draw(0);
    const loop = () => { if (vis && !hover && !rm) push(av(k.current++)); timer = window.setTimeout(loop, 2400); };
    timer = window.setTimeout(loop, 2400);
    const io = new IntersectionObserver(([e]) => {
      vis = e.isIntersecting;
      if (vis && !rolled) { rolled = true; window.setTimeout(() => draw(clase.comunidad), rm ? 0 : 250); }
    });
    io.observe(root.current!);
    const enter = () => { hover = true; }, leave = () => { hover = false; };
    s.addEventListener('pointerenter', enter); s.addEventListener('pointerleave', leave);
    return () => { clearTimeout(timer); io.disconnect(); s.removeEventListener('pointerenter', enter); s.removeEventListener('pointerleave', leave); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Inscripción: formulario propio (REGLA DE FORMULARIOS, content/formularios.ts) → Supabase, planilla, Kit y aviso a info@.
  const anti = useAntiSpam(true);
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'busy' || state === 'done') return;
    const fd = new FormData(e.currentTarget);
    setState('busy');
    const r = await enviarFormulario({
      tipo: 'clase', formulario: 'Clase gratuita', origen: armarOrigen('clase'),
      nombre: String(fd.get('name') ?? '').trim(), email: String(fd.get('email') ?? '').trim(),
      sitio_web: String(fd.get('sitio_web') ?? ''), t: Date.now() - anti.inicio.current, token: anti.token.current,
    });
    if (r === 'ok') { setState('done'); push(av(0, true)); location.href = despuesDeAnotarse(); return; }
    setState('error');
    anti.reiniciar();
  };

  const NEGRITA = 'compartir y multiplicar';
  const [antes, despues] = clase.texto.split(NEGRITA);
  // Fecha de la próxima clase (se cambia en content/formularios.ts)
  const d = momento();
  const parte = (o: Intl.DateTimeFormatOptions) => d?.toLocaleDateString('es-AR', { ...o, timeZone: 'America/Argentina/Buenos_Aires' });

  return (
    <div ref={root} className="ux u210 flex h-full flex-col">
      <span className="u210-tg mono text-[13px] uppercase tracking-[0.08em] text-paper/80"><i aria-hidden="true" />{clase.tag}</span>
      <div className="mt-4 flex flex-wrap items-start justify-between gap-x-8 gap-y-4 sm:flex-nowrap">
        <div>
          <h3 className="font-bold tracking-[-0.04em] text-paper" style={{ fontSize: 'clamp(32px, 3.4vw, 54px)', lineHeight: 0.98 }}>{clase.titulo}</h3>
          <p className="mt-4 max-w-[48ch] text-[18px] leading-relaxed text-paper/75">{antes}<b className="font-semibold text-paper">{NEGRITA}</b>{despues}</p>
        </div>
        {d && (
          <p className="flex-none self-start rounded-[18px] bg-paper/10 px-5 py-4 text-center text-paper sm:mt-1">
            <span className="block whitespace-nowrap font-display text-[19px] font-semibold leading-none">Próxima clase</span>
            <b className="my-2 block font-display text-[60px] font-bold leading-[0.95] tracking-[-0.04em] text-[#66CC99]">{parte({ day: 'numeric' })}</b>
            <span className="block whitespace-nowrap font-display text-[19px] font-semibold leading-none">de {parte({ month: 'long' })}</span>
          </p>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1">
        <div ref={st} className="u210-st" aria-hidden="true" />
        <p className="text-[17px] text-paper/75 sm:text-[16px]"><b ref={num} className="inline-flex font-display font-bold text-paper" style={{ fontVariantNumeric: 'tabular-nums' }} aria-label="100.000">+</b> {clase.comunidadLabel}</p>
      </div>

      <form onSubmit={submit} className="mt-auto grid gap-3 pt-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto]" aria-label="Inscripción a la clase gratuita">
        <label className="sr-only" htmlFor="cg-name">Nombre</label>
        <input id="cg-name" name="name" required autoComplete="given-name" placeholder="Nombre" disabled={state === 'done'}
          className="h-14 rounded-full border-0 bg-paper/10 px-5 text-[17px] text-paper placeholder:text-paper/50 outline-none ring-1 ring-paper/20 focus:ring-2 focus:ring-[var(--ochre)]" />
        <label className="sr-only" htmlFor="cg-email">Email</label>
        <input id="cg-email" name="email" type="email" required autoComplete="email" placeholder="Email" disabled={state === 'done'}
          className="h-14 rounded-full border-0 bg-paper/10 px-5 text-[17px] text-paper placeholder:text-paper/50 outline-none ring-1 ring-paper/20 focus:ring-2 focus:ring-[var(--ochre)]" />
        <button type="submit" className={`u210-jn btn btn-primary ${state === 'busy' ? 'is-busy' : ''} ${state === 'done' ? 'is-done' : ''}`} aria-live="polite">
          <i aria-hidden="true" />
          {state === 'busy' ? 'Enviando…' : state === 'done' ? clase.ok : clase.boton}
        </button>
        <anti.Trampa />
        <div ref={anti.caja} className="sm:col-span-3 empty:hidden" />
        {state === 'error' && <p className="text-[15px] text-paper sm:col-span-3" role="alert">No pudimos enviar el formulario. Probá de nuevo en un momento.</p>}
      </form>
    </div>
  );
}
