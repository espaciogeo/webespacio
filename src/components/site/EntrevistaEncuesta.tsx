// Entrevista de admisión, una pregunta por pantalla y con barra de avance. Preguntas y valores: content/entrevista.ts.
// Al dejar los datos se guarda en Supabase (tipo "entrevista") y se abre el calendario con las respuestas ya puestas.
import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { ENTREVISTA, PROGRAMAS_ENTREVISTA, type Opcion } from '../../content/entrevista';
import { AGENDA, type Programa } from '../../content/formularios';
import { armarOrigen, enviarFormulario, useAntiSpam } from './FormContacto';
import { Telefono } from './Telefono';

type Respuestas = Record<string, string[]>;
type Datos = { nombre: string; email: string; whatsapp: string };
const input = 'h-14 w-full rounded-[16px] border-0 bg-[#f1f6fa] px-5 text-[17px] text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[var(--ochre)]';
const titulo = 'hyphens-none font-display font-semibold leading-[1.15] tracking-[-0.02em] text-ink outline-none';
const tam = { fontSize: 'clamp(24px, 2.4vw, 36px)' } as const;

function Eleccion({ o, on, multiple, tocar }: { o: Opcion; on: boolean; multiple?: boolean; tocar: () => void }) {
  return (
    <button type="button" role={multiple ? 'checkbox' : 'radio'} aria-checked={on} onClick={tocar}
      className={`flex min-h-[60px] w-full items-center gap-4 rounded-[18px] px-5 py-3.5 text-left text-[17px] leading-snug transition-colors ${on ? 'bg-[#eaf7f1] text-ink shadow-[inset_0_0_0_2px_#66CC99]' : 'text-ink shadow-[inset_0_0_0_1px_var(--line-2)] hover:bg-[#f1f6fa]'}`}>
      <span aria-hidden className={`grid h-6 w-6 flex-none place-items-center ${multiple ? 'rounded-[7px]' : 'rounded-full'} ${on ? 'bg-[#66CC99] text-[#094372]' : 'shadow-[inset_0_0_0_1.5px_var(--line-2)]'}`}>{on && <Check size={15} strokeWidth={3} />}</span>
      <span>{o.t}</span>
    </button>
  );
}

function PasoDatos({ programa, resp, inicio, alTerminar }: { programa: Programa; resp: Respuestas; inicio: number; alTerminar: (d: Datos) => void }) {
  const [busy, setBusy] = useState(false);
  const anti = useAntiSpam(false);
  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const fd = new FormData(e.currentTarget);
    const d = { nombre: String(fd.get('name') ?? '').trim(), email: String(fd.get('email') ?? '').trim(), whatsapp: String(fd.get('whatsapp') ?? '').trim() };
    setBusy(true);
    const { preguntas, corto } = ENTREVISTA[programa];
    // Aunque el guardado falle, la persona sigue al calendario: FunnelUp recibe todas las respuestas igual.
    await enviarFormulario({
      tipo: 'entrevista', programa, formulario: `Entrevista · ${corto}`, origen: armarOrigen('entrevista'), nombre: d.nombre, email: d.email,
      campos: [{ etiqueta: 'WhatsApp', valor: d.whatsapp }, ...preguntas.map((p) => ({ etiqueta: p.q, valor: (resp[p.clave] ?? []).map((v) => p.opciones?.find((o) => o.v === v)?.t ?? v).join(' · ') }))],
      sitio_web: String(fd.get('sitio_web') ?? ''), t: Date.now() - inicio, token: anti.token.current,
    });
    alTerminar(d);
  };
  return (
    <form onSubmit={enviar} className="relative grid gap-3" aria-label="Tus datos">
      <input name="name" required autoComplete="name" maxLength={120} placeholder="Nombre completo" aria-label="Nombre completo" className={input} />
      <input name="email" type="email" required autoComplete="email" maxLength={160} placeholder="Tu email" aria-label="Tu email" className={input} />
      <Telefono name="whatsapp" className={input} alto="h-14" />
      <anti.Trampa />
      <div ref={anti.caja} className="empty:hidden" />
      <button className="btn btn-primary mt-3 justify-self-start" disabled={busy}>{busy ? 'Un momento…' : <>Elegir día y hora <ArrowRight size={18} aria-hidden /></>}</button>
      <p className="text-[14px] leading-relaxed text-ink-3">Al dejar tus datos aceptás que te enviemos correos y mensajes sobre tu entrevista. Si querés conocer nuestra política de privacidad, escribinos a <a href="mailto:info@espaciodegeometriasagrada.com" className="underline underline-offset-4">info@espaciodegeometriasagrada.com</a>.</p>
    </form>
  );
}

// Dirección del calendario con las respuestas ya completadas
function calendario(programa: Programa, resp: Respuestas, d: Datos) {
  const q = new URLSearchParams({ first_name: d.nombre, email: d.email, phone: d.whatsapp.replace(/[^+\d]/g, '') });
  for (const [k, v] of Object.entries(resp)) if (v.length) q.set(k, v.join(','));
  return `${AGENDA[programa].calendario}?${q}`;
}

export function EntrevistaEncuesta({ programa: inicial }: { programa: Programa | null }) {
  const [programa, setPrograma] = useState<Programa | null>(inicial);
  const [paso, setPaso] = useState(0);
  const [resp, setResp] = useState<Respuestas>({});
  const [datos, setDatos] = useState<Datos | null>(null);
  const caja = useRef<HTMLDivElement>(null);
  const h = useRef<HTMLHeadingElement>(null);
  const movio = useRef(false);
  const inicio = useRef(Date.now()); // cuenta desde la primera pregunta (control anti-spam)
  useEffect(() => { setPrograma(inicial); }, [inicial]);
  // Al cambiar de pregunta, el foco va al título y la caja queda a la vista (en el celular el teclado mueve la pantalla)
  useEffect(() => {
    if (!movio.current) return;
    h.current?.focus({ preventScroll: true });
    if ((caja.current?.getBoundingClientRect().top ?? 0) < 0) caja.current?.scrollIntoView({ block: 'start' });
  }, [paso, programa, datos]);
  const ir = (n: number) => { movio.current = true; setPaso(n); };

  const preguntas = programa ? ENTREVISTA[programa].preguntas : [];
  const total = preguntas.length + 2; // las preguntas + tus datos + día y hora
  const actual = datos ? total : programa ? paso + 1 : 0;
  const p = preguntas[paso];
  const val = p ? resp[p.clave] ?? [] : [];
  const fijar = (v: string[]) => setResp({ ...resp, [p.clave]: v });

  return (
    <div ref={caja} className="scroll-mt-28 rounded-[28px] bg-white p-6 shadow-[inset_0_0_0_1px_var(--line-2)] sm:p-10">
      <div className="flex items-baseline justify-between gap-4 text-[15px]">
        <span className="font-medium text-ink">{programa ? ENTREVISTA[programa].corto : 'Tu entrevista'}</span>
        <span className="flex-none text-ink-2">{programa ? `Paso ${actual} de ${total}` : 'Son 2 minutos'}</span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e6eef4]" role="progressbar" aria-label="Avance" aria-valuemin={0} aria-valuemax={total} aria-valuenow={actual}>
        <i className="block h-full rounded-full bg-[#66CC99] transition-[width] duration-500" style={{ width: `${programa ? (actual / total) * 100 : 4}%` }} />
      </div>

      <div className="mt-8" key={`${programa}-${datos ? 'cal' : paso}`}>
        {!programa ? (
          <>
            <h2 ref={h} tabIndex={-1} className={titulo} style={tam}>¿Sobre qué programa querés conversar?</h2>
            <div className="mt-6 grid gap-3" role="radiogroup" aria-label="Programa">
              {PROGRAMAS_ENTREVISTA.map((k) => <Eleccion key={k} o={{ v: k, t: ENTREVISTA[k].corto }} on={false} tocar={() => { movio.current = true; setPrograma(k); }} />)}
            </div>
          </>
        ) : datos ? (
          <>
            <h2 ref={h} tabIndex={-1} className={titulo} style={tam}>Último paso: elegí día y hora</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-2">Tus respuestas ya están cargadas. <b className="text-ink">Apretá “Continuar”</b> y elegí el horario que te quede cómodo.</p>
            <div className="mt-6 overflow-hidden rounded-[20px] ring-1 ring-[var(--hair)]">
              <iframe src={calendario(programa, resp, datos)} title={`Calendario de entrevistas · ${ENTREVISTA[programa].corto}`} className="block h-[820px] w-full border-0" />
            </div>
          </>
        ) : p ? (
          <>
            <h2 ref={h} tabIndex={-1} id="pregunta" className={titulo} style={tam}>{p.q}</h2>
            {p.ayuda && <p className="mt-3 text-[17px] text-ink-2">{p.ayuda}</p>}
            {p.nota && <p className="mt-4 rounded-[16px] bg-[#f1f6fa] p-4 text-[16px] leading-relaxed text-ink-2">{p.nota}</p>}
            {p.tipo === 'texto' ? (
              <textarea rows={5} maxLength={600} value={val[0] ?? ''} onChange={(e) => fijar(e.target.value ? [e.target.value] : [])} aria-labelledby="pregunta" placeholder="Escribí acá" className="mt-6 w-full rounded-[18px] border-0 bg-[#f1f6fa] p-5 text-[17px] leading-relaxed text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[var(--ochre)]" />
            ) : (
              <div className={`mt-6 grid gap-3 ${p.opciones!.every((o) => o.t.length < 12) ? 'grid-cols-2' : ''}`} role={p.tipo === 'una' ? 'radiogroup' : 'group'} aria-labelledby="pregunta">
                {p.opciones!.map((o) => (
                  <Eleccion key={o.v} o={o} on={val.includes(o.v)} multiple={p.tipo === 'varias'}
                    tocar={() => { if (p.tipo === 'varias') fijar(val.includes(o.v) ? val.filter((x) => x !== o.v) : [...val, o.v]); else { fijar([o.v]); setTimeout(() => ir(paso + 1), 220); } }} />
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            <h2 ref={h} tabIndex={-1} className={titulo} style={tam}>¿A nombre de quién agendamos la entrevista?</h2>
            <div className="mt-6"><PasoDatos inicio={inicio.current} programa={programa} resp={resp} alTerminar={(d) => { movio.current = true; setDatos(d); }} /></div>
          </>
        )}
      </div>

      {programa && !datos && (paso > 0 || !inicial || p?.tipo !== 'una' || val.length > 0) && (
        <div className="mt-7 flex items-center justify-between gap-4">
          {paso > 0 || !inicial
            ? <button type="button" onClick={() => { if (paso > 0) ir(paso - 1); else { movio.current = true; setPrograma(null); setResp({}); } }} className="inline-flex min-h-[44px] items-center gap-2 text-[16px] font-medium text-ink-2 hover:text-ink"><ArrowLeft size={18} aria-hidden /> Volver</button>
            : <span />}
          {p && (p.tipo !== 'una' || val.length > 0) && <button type="button" disabled={!val.some((x) => x.trim())} onClick={() => ir(paso + 1)} className="btn btn-primary disabled:opacity-40">Siguiente <ArrowRight size={18} aria-hidden /></button>}
        </div>
      )}
      {datos && <button type="button" onClick={() => setDatos(null)} className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-[16px] font-medium text-ink-2 hover:text-ink"><ArrowLeft size={18} aria-hidden /> Corregir mis datos</button>}
    </div>
  );
}
