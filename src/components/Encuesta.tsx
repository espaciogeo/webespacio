// "¿No sabés por dónde empezar?": botón que despliega la encuesta (una pregunta por vez), pide nombre y email
// y lleva a /tu-recomendacion/, que se arma sola con las respuestas. Preguntas, árbol y textos: content/encuesta.ts.
import { useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { ENCUESTA, PREGUNTAS, PRODS, direccionResultado, recomendar, textoOpcion, type Respuestas } from '../content/encuesta';
import { armarOrigen, enviarFormulario, useAntiSpam } from './site/FormContacto';

const input = 'h-14 w-full rounded-full border-0 bg-paper px-6 text-[17px] text-ink outline-none ring-1 ring-[var(--line-2)] focus:ring-2 focus:ring-[var(--ochre)]';

function Datos({ r }: { r: Respuestas }) {
  const [estado, setEstado] = useState<'idle' | 'busy' | 'error'>('idle');
  const anti = useAntiSpam(false);
  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (estado === 'busy') return;
    const fd = new FormData(e.currentTarget);
    const nombre = String(fd.get('name') ?? '').trim();
    if (ENCUESTA.lista) {
      setEstado('busy');
      const res = await enviarFormulario({
        tipo: 'encuesta', formulario: 'Encuesta · por dónde empezar', origen: armarOrigen('encuesta'), nombre, email: String(fd.get('email') ?? '').trim(),
        mensaje: String(fd.get('lograr') ?? '').trim(),
        campos: [...PREGUNTAS.map((p) => ({ etiqueta: p.q, valor: textoOpcion(p.id, r[p.id]) })), { etiqueta: 'Recomendación', valor: recomendar(r).map((k) => PRODS[k].nombre).join(' · ') }],
        recomendacion: recomendar(r)[0], camino: r.c,
        sitio_web: String(fd.get('sitio_web') ?? ''), t: Date.now() - anti.inicio.current, token: anti.token.current,
      });
      if (res !== 'ok' && res !== 'limite') { setEstado('error'); anti.reiniciar(); return; }
    }
    try { sessionStorage.setItem('egs-nombre', nombre.split(' ')[0]); } catch { /* sin storage */ }
    location.href = direccionResultado(r);
  };
  return (
    <form className="relative grid gap-3 sm:grid-cols-2" onSubmit={enviar}>
      <p className="font-display text-[24px] font-semibold leading-tight sm:col-span-2">{ENCUESTA.datosTitulo}</p>
      <p className="mb-2 max-w-[62ch] text-[17px] text-ink-2 sm:col-span-2">{ENCUESTA.datosTexto}</p>
      <input required name="name" autoComplete="given-name" maxLength={120} placeholder={ENCUESTA.datosNombre} aria-label={ENCUESTA.datosNombre} className={input} />
      <input required type="email" name="email" autoComplete="email" maxLength={160} placeholder={ENCUESTA.datosCorreo} aria-label={ENCUESTA.datosCorreo} className={input} />
      <input name="lograr" maxLength={300} placeholder={ENCUESTA.datosLograr} aria-label={ENCUESTA.datosLograr} className={`${input} sm:col-span-2`} />
      <anti.Trampa />
      <div ref={anti.caja} className="sm:col-span-2 empty:hidden" />
      <button className="btn btn-primary justify-self-start" disabled={estado === 'busy'}>{estado === 'busy' ? 'Un momento…' : <>{ENCUESTA.datosBoton} <ArrowRight size={18} aria-hidden /></>}</button>
      <p className="text-[14px] text-ink-3 sm:col-span-2">{ENCUESTA.datosAviso}</p>
      {estado === 'error' && <p role="alert" className="text-[15px] text-error sm:col-span-2">No pudimos guardar tus datos. Probá de nuevo en un momento.</p>}
    </form>
  );
}

export function Encuesta() {
  const [abierta, setAbierta] = useState(false);
  const [paso, setPaso] = useState(0);
  const [resp, setResp] = useState<Partial<Record<keyof Respuestas, string>>>({});
  if (!ENCUESTA.lista && !import.meta.env.DEV) return null;
  const total = PREGUNTAS.length;
  const p = PREGUNTAS[paso];
  return (
    <div id="por-donde-empezar" className="mt-10 rounded-[28px] p-7 shadow-[inset_0_0_0_2px_var(--ochre)] sm:p-9">
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div>
          <h3 className="font-display font-semibold tracking-[-0.03em]" style={{ fontSize: 'clamp(26px, 2.6vw, 42px)', lineHeight: 1.05 }}>{ENCUESTA.titulo}</h3>
          <p className="mt-2 text-[18px] text-ink-2">{ENCUESTA.texto}</p>
        </div>
        <button type="button" className="btn btn-primary" aria-expanded={abierta} aria-controls="encuesta" onClick={() => setAbierta(!abierta)}>
          {abierta ? <>Cerrar <X size={18} aria-hidden /></> : <>{ENCUESTA.boton} <ArrowRight size={18} aria-hidden /></>}
        </button>
      </div>
      <div id="encuesta" className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: abierta ? '1fr' : '0fr' }} inert={!abierta}>
        <div className="overflow-hidden">
          <div className="mt-7 border-t hairline px-0.5 pb-1 pt-7" aria-live="polite">
            <div className="mb-6 h-1 overflow-hidden rounded-full bg-[var(--line)]" aria-hidden="true"><i className="block h-full bg-[var(--ochre)] transition-[width] duration-500" style={{ width: `${((paso + 1) / (total + 1)) * 100}%` }} /></div>
            {p ? (
              <>
                <p className="font-display text-[24px] font-semibold leading-tight">{p.q}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {p.opciones.map(([k, o]) => (
                    <button key={k} type="button" onClick={() => { setResp({ ...resp, [p.id]: k }); setPaso(paso + 1); }}
                      className={`min-h-[60px] rounded-[18px] px-6 py-3 text-left text-[17px] font-medium shadow-[inset_0_0_0_1px_var(--line-2)] transition-colors hover:bg-ink hover:text-paper ${resp[p.id] === k ? 'bg-ink text-paper' : ''}`}>{o}</button>
                  ))}
                </div>
              </>
            ) : <Datos r={resp as Respuestas} />}
            {paso > 0 && <button type="button" onClick={() => setPaso(paso - 1)} className="link-arrow mt-5 text-[16px]"><ArrowLeft size={16} aria-hidden /> Volver</button>}
            {!ENCUESTA.lista && <p className="mono mt-5 text-[13px] text-ink-3">(Solo en localhost: todavía no guarda nada.)</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
