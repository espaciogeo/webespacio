// Formularios propios de la web (12/12/2026). Siguen la REGLA DE FORMULARIOS de src/content/formularios.ts.
// Mandan los datos a /api/contacto (servidor de Vercel): anti-spam, Supabase, planilla, aviso a info@ y mail a la persona.
// Llevan un "asunto" oculto que dice desde qué página escribió la persona.
import { TIPO_ENVIO, servidor } from '../../lib/micrositio';
import { Telefono } from './Telefono';
import { prepararFormulario } from '../../lib/medicion';
import { despuesDeAnotarse, guardarPersona, recordar } from '../../lib/persona';
import { useEffect, useId, useRef, useState } from 'react';
import { PROGRAMA_POR_PAGINA, MENSAJE_EN_PAGINA, paginaDespues, type Programa, type TipoFormulario } from '../../content/formularios';

type Field = { label: string; type: string; required: boolean; id: string; options: string[] };

// Clave pública del widget "Formularios web nueva" (Cloudflare Turnstile). En localhost se usa la de prueba,
// salvo que se cargue VITE_TURNSTILE_SITE_KEY.
const SITEKEY_REAL = '0x4AAAAAAGry90mJBHqS1oMd';
const SITEKEY_PRUEBA = '1x00000000000000000000AA';
const SITEKEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined) || (import.meta.env.DEV ? SITEKEY_PRUEBA : SITEKEY_REAL);

type Turnstile = {
  render: (el: HTMLElement, o: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id?: string) => void;
};
declare global { interface Window { turnstile?: Turnstile } }

let cargaTurnstile: Promise<void> | null = null;
function cargarTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  cargaTurnstile ??= new Promise((ok, mal) => {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    s.async = true;
    s.onload = () => ok();
    s.onerror = () => { cargaTurnstile = null; mal(new Error('turnstile')); };
    document.head.appendChild(s);
  });
  return cargaTurnstile;
}

// Controles anti-spam de la página. Quien completa rápido puede apretar "Enviar" antes de que Cloudflare termine:
// el envío lo espera hasta 12 s en vez de dar error (24/12/2026, le pasó a Pablo en la clase gratuita).
type Control = { token: { current: string }; reiniciar: () => void };
const controles = new Set<Control>();
async function esperarControl(): Promise<Control | null> {
  for (let i = 0; i < 48; i++) {
    for (const c of controles) if (c.token.current) return c;
    await new Promise((ok) => { setTimeout(ok, 250); });
  }
  return null;
}

// Anti-spam reutilizable: Turnstile (casi siempre invisible), campo trampa y tiempo desde que se abrió la página.
export function useAntiSpam(dark = false) {
  const caja = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const token = useRef('');
  const inicio = useRef(Date.now());
  const uid = useId();
  useEffect(() => {
    let vivo = true;
    const control: Control = { token, reiniciar: () => { token.current = ''; if (widget.current && window.turnstile) window.turnstile.reset(widget.current); } };
    controles.add(control);
    cargarTurnstile().then(() => {
      if (!vivo || !caja.current || !window.turnstile) return;
      widget.current = window.turnstile.render(caja.current, {
        sitekey: SITEKEY,
        appearance: 'interaction-only',
        language: 'es',
        theme: dark ? 'dark' : 'light',
        callback: (t: string) => { token.current = t; },
        'expired-callback': () => { token.current = ''; },
        'error-callback': () => { token.current = ''; },
      });
    }).catch(() => { /* si no carga, el servidor rechaza y se muestra el error */ });
    return () => { vivo = false; controles.delete(control); if (widget.current && window.turnstile) window.turnstile.remove(widget.current); };
  }, [dark]);
  const reiniciar = () => { token.current = ''; if (widget.current && window.turnstile) window.turnstile.reset(widget.current); };
  const Trampa = () => (
    <div aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
      <label htmlFor={`${uid}-sw`}>No completar este campo</label>
      <input id={`${uid}-sw`} type="text" name="sitio_web" tabIndex={-1} autoComplete="off" defaultValue="" />
    </div>
  );
  return { caja, token, inicio, reiniciar, Trampa };
}

// Nombre legible de la página: el título sin " · Espacio de Geometría Sagrada".
function nombrePagina(): string {
  return document.title.split(' · ')[0].split(' | ')[0].trim() || location.pathname;
}
function nombreDesdeRuta(path: string): string {
  const p = path.split('/').filter(Boolean).pop() ?? 'inicio';
  const t = decodeURIComponent(p).replace(/[-_]+/g, ' ').trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}
const PALABRA: Record<TipoFormulario, string> = {
  consulta: 'Contacto', 'consulta-programa': 'Contacto', pago: 'Pago confirmado', clase: 'Clase gratuita', 'clase-perfil': 'Clase gratuita',
  'postulacion-espacio': 'Postulación de espacio', 'postulacion-productor': 'Postulación de productor', 'productor-numeros': 'Productor: ver los números',
  'inscripcion-retiro': 'Inscripción al retiro', club: 'Alta al Club', encuesta: 'Encuesta', newsletter: 'Newsletter', entrevista: 'Entrevista', lectores: 'Zona de lectores', arrepentimiento: 'Arrepentimiento', ficha: 'Ficha', 'lista-espera': 'Lista de espera',
};
// "Contacto desde Formación profesional", "Clase gratuita desde Inicio", "Contacto desde Contacto · Problema con ebooks (venía de: Ebooks)"…
export function armarOrigen(tipo: TipoFormulario, asunto = ''): string {
  let o = `${PALABRA[tipo]} desde ${nombrePagina()}`;
  if (asunto) o += ` · ${asunto}`;
  try {
    const ref = document.referrer ? new URL(document.referrer) : null;
    if (ref && ref.origin === location.origin && ref.pathname !== location.pathname) o += ` (venía de: ${nombreDesdeRuta(ref.pathname)})`;
  } catch { /* sin referencia */ }
  return o;
}

export function utmDeLaUrl(): Record<string, string> {
  const q = new URLSearchParams(location.search);
  const u: Record<string, string> = {};
  for (const k of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid']) { const v = q.get(k); if (v) u[k] = v; }
  return u;
}

export type Envio = { tipo: TipoFormulario; programa?: Programa | null; formulario: string; origen: string; nombre: string; email: string; mensaje?: string; campos?: { etiqueta: string; valor: string }[]; sitio_web: string; t: number; token: string; recomendacion?: string; camino?: string };
type Resultado = 'ok' | 'limite' | 'verificacion' | 'error';
export async function enviarFormulario(d: Envio): Promise<Resultado> { return (await enviarPedido(d)).estado; }
// Igual que enviarFormulario, pero también devuelve el código (arrepentimiento y baja de servicio).
export async function enviarPedido(d: Envio): Promise<{ estado: Resultado; codigo?: string }> {
  const { medicion, avisar } = prepararFormulario(d.tipo, d.programa, d.recomendacion);
  try {
    const desde = Date.now();
    const otro = d.token ? null : await esperarControl();
    const token = d.token || otro?.token.current || '';
    const t = d.t + (Date.now() - desde);
    otro?.reiniciar(); // cada control sirve una sola vez
    const res = await fetch(servidor('contacto'), {
      method: 'POST',
      headers: { 'content-type': TIPO_ENVIO },
      body: JSON.stringify({ ...d, token, t, pagina: location.href.split('#')[0], utm: utmDeLaUrl(), medicion }),
    });
    const j = (await res.json().catch(() => null)) as { ok?: boolean; error?: string; codigo?: string; conocido?: boolean } | null;
    if (res.ok && j?.ok) {
      if (d.tipo === 'clase') { guardarPersona({ nombre: d.nombre, email: d.email }); if (j.conocido) recordar(); }
      if (['clase-perfil', 'club', 'inscripcion-retiro', 'ficha'].includes(d.tipo)) recordar();
      if (!d.sitio_web && t >= 3000) await avisar(); // a los bots el servidor también les contesta "ok", sin guardar nada
      return { estado: 'ok', codigo: j.codigo };
    }
    if (j?.error === 'limite' || j?.error === 'verificacion') return { estado: j.error };
    return { estado: 'error' };
  } catch {
    return { estado: 'error' };
  }
}

export function FormContacto({ name, fields, submit, dark = false, tipo: tipoProp, programa: programaProp, gracias }: { gracias?: { titulo: string; texto: string }; name?: string; fields: Field[]; submit?: string; dark?: boolean; tipo?: TipoFormulario; programa?: Programa }) {
  const uid = useId();
  const [state, setState] = useState<'idle' | 'busy' | 'error' | 'limite' | 'verificacion' | 'ok'>('idle');
  const [asunto, setAsunto] = useState('');
  const anti = useAntiSpam(dark);

  useEffect(() => { setAsunto(new URLSearchParams(location.search).get('asunto') ?? ''); }, []);

  const visibles = fields.filter((f) => f.type !== 'recaptcha' && f.type !== 'hidden' && f.type !== 'honeypot');
  const input = `w-full rounded-[16px] border-0 px-5 text-body outline-none ring-1 focus:ring-2 focus:ring-[var(--ochre)] ${dark ? 'bg-paper/10 text-paper ring-paper/25 placeholder:text-paper/50' : 'bg-[var(--paper-2)] text-ink ring-[var(--hair)] placeholder:text-ink-3'}`;
  const etiqueta = `text-small font-medium ${dark ? 'text-paper/80' : 'text-ink-2'}`;

  // Tipo y programa: si no vienen, se deducen de la página (ver REGLA en content/formularios.ts).
  const resolver = (): { tipo: TipoFormulario; programa: Programa | null } => {
    const programa = programaProp ?? PROGRAMA_POR_PAGINA[location.pathname] ?? null;
    const tipo = tipoProp ?? (location.pathname === '/pago-confirmado/' ? 'pago' : programa ? 'consulta-programa' : 'consulta');
    return { tipo, programa };
  };

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'busy') return;
    const fd = new FormData(e.currentTarget);
    const valor = (f: Field) => (f.type === 'checkbox' ? fd.getAll(f.id).map(String).join(', ') : String(fd.get(f.id) ?? '')).trim();
    const emailF = visibles.find((f) => f.type === 'email') ?? visibles.find((f) => f.id === 'email');
    const nombreF = visibles.find((f) => f.id === 'name') ?? visibles.find((f) => f.type === 'text');
    const mensajeF = visibles.find((f) => f.type === 'textarea' && f.id === 'message') ?? visibles.find((f) => f.type === 'textarea');
    const campos = visibles.filter((f) => f !== emailF && f !== nombreF && f !== mensajeF).map((f) => ({ etiqueta: f.label, valor: valor(f) })).filter((x) => x.valor);
    const plan = new URLSearchParams(location.search).get('plan');
    if (plan) campos.push({ etiqueta: 'Plan', valor: plan });
    const { tipo, programa } = resolver();
    setState('busy');
    const r = await enviarFormulario({
      tipo, programa, formulario: name || PALABRA[tipo], origen: armarOrigen(tipo, asunto),
      nombre: nombreF ? valor(nombreF) : '', email: emailF ? valor(emailF) : '', mensaje: mensajeF ? valor(mensajeF) : '', campos,
      sitio_web: String(fd.get('sitio_web') ?? ''), t: Date.now() - anti.inicio.current, token: anti.token.current,
    });
    if (r === 'ok') {
      const destino = tipo === 'clase' ? despuesDeAnotarse() : paginaDespues(tipo, programa);
      if (destino) { location.href = destino; return; }
      setState('ok');
      return;
    }
    setState(r);
    anti.reiniciar();
  };

  if (state === 'ok') {
    const { tipo } = resolver();
    const m = gracias ?? MENSAJE_EN_PAGINA[tipo] ?? { titulo: 'Recibimos tus datos', texto: 'Te escribimos a la brevedad.' };
    return (
      <div role="status" className={`grid gap-3 ${dark ? 'text-paper' : 'text-ink'}`}>
        <p className="text-[24px] font-semibold leading-snug">{m.titulo}</p>
        <p className={`text-reading ${dark ? 'text-paper/80' : 'text-ink-2'}`}>{m.texto}</p>
      </div>
    );
  }

  return (
    <form id="formulario" onSubmit={onSubmit} aria-label={name || 'Formulario de contacto'} className="relative grid gap-4 sm:grid-cols-2">
      {visibles.map((f) => {
        const id = `${uid}-${f.id}`;
        const full = f.type === 'textarea' || f.type === 'radio' || f.type === 'checkbox' || visibles.length % 2 === 1 || f.label.length > 60;
        const opciones = f.options.map((o) => ({ texto: o.split('|')[0], valor: o.split('|').pop() as string }));
        if (f.type === 'radio' || f.type === 'checkbox') {
          return (
            <fieldset key={f.id} className={`grid gap-2 ${full ? 'sm:col-span-2' : ''}`}>
              <legend className={`${etiqueta} mb-2`}>{f.label}{f.required && ' *'}</legend>
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {opciones.map((o, i) => (
                  <label key={o.valor} className={`inline-flex items-center gap-2 text-body ${dark ? 'text-paper' : 'text-ink'}`}>
                    <input type={f.type} name={f.id} value={o.valor} required={f.type === 'radio' && f.required && i === 0} className="h-4 w-4 accent-[var(--ochre)]" />
                    {o.texto}
                  </label>
                ))}
              </div>
            </fieldset>
          );
        }
        return (
          <label key={f.id} htmlFor={id} className={`grid gap-2 ${full ? 'sm:col-span-2' : ''}`}>
            <span className={etiqueta}>{f.label}{f.required && ' *'}</span>
            {f.type === 'textarea'
              ? <textarea key={asunto} id={id} name={f.id} required={f.required} rows={5} maxLength={4000} defaultValue={asunto && f.id === 'message' ? `Asunto: ${asunto}\n\n` : undefined} className={`${input} py-4`} />
              : f.type === 'select'
                ? <select id={id} name={f.id} required={f.required} defaultValue="" className={`${input} h-14`}><option value="" disabled>Elegí una opción</option>{opciones.map((o) => <option key={o.valor} value={o.valor}>{o.texto}</option>)}</select>
                : f.type === 'tel' ? <Telefono name={f.id} required={f.required} className={`${input} h-14`} alto="h-14" />
                : <input id={id} name={f.id} required={f.required} maxLength={f.type === 'email' ? 160 : f.type === 'url' ? 500 : 160} type={['email', 'tel', 'number', 'date', 'url'].includes(f.type) ? f.type : 'text'} min={f.type === 'number' ? 0 : undefined} autoComplete={f.type === 'email' ? 'email' : f.id === 'name' ? 'name' : f.type === 'tel' ? 'tel' : undefined} className={`${input} h-14`} />}
          </label>
        );
      })}

      {/* Campo trampa: invisible para las personas; si un bot lo completa, el envío se descarta. */}
      <anti.Trampa />

      <div ref={anti.caja} className="sm:col-span-2 empty:hidden" />

      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={state === 'busy'} className="btn btn-primary">{state === 'busy' ? 'Enviando…' : submit || 'Enviar'}</button>
        {state === 'limite' && <p role="alert" className={`text-small ${dark ? 'text-paper' : 'text-ink-2'}`}>Ya recibimos tus mensajes. Te respondemos en menos de 48 horas hábiles.</p>}
        {state === 'verificacion' && <p role="alert" className="text-small text-error">No pudimos verificar el envío. Esperá unos segundos y probá de nuevo.</p>}
        {state === 'error' && <p role="alert" className="text-small text-error">No pudimos enviar el formulario. Probá de nuevo o escribinos a info@espaciodegeometriasagrada.com.</p>}
      </div>
    </form>
  );
}
