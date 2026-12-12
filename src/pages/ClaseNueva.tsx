// Landing de la clase gratuita (/clase-gratuita/), nueva desde el 12/12/2026 (aprobada por Pablo).
// Arriba: título, fecha, cuenta regresiva, horarios por país y la inscripción (foto del mes a la derecha).
// Inscripción en 2 pasos: nombre + email ya la anota (Supabase, planilla, Kit, mail desde info@); después 2 preguntas
// y el WhatsApp para el grupo de avisos (opcional). Todo lo de la clase sale de PROXIMA_CLASE_GRATUITA (content/formularios.ts).
import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { Accordion } from '../components/site/Bits';
import { armarOrigen, enviarFormulario, useAntiSpam } from '../components/site/FormContacto';
import { Horarios, momento } from '../components/site/ProximaClase';
import { GRACIAS_CLASE, PROXIMA_CLASE_GRATUITA as C } from '../content/formularios';
import { faq } from '../content';
import { Img } from '../lib/Img';

const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.02 } as const;
const input = 'h-12 w-full rounded-[14px] border-0 bg-[var(--paper-2)] px-4 text-body text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[var(--ochre)]';

function CuentaRegresiva() {
  const d = momento();
  const [falta, setFalta] = useState<number | null>(null);
  useEffect(() => {
    if (!d) return;
    const tick = () => setFalta(Math.max(0, d.getTime() - Date.now()));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [d?.getTime()]); // eslint-disable-line react-hooks/exhaustive-deps
  if (falta === null) return <div className="h-[84px]" />;
  const s = Math.floor(falta / 1000);
  const partes: [number, string][] = [[Math.floor(s / 86400), 'días'], [Math.floor((s % 86400) / 3600), 'horas'], [Math.floor((s % 3600) / 60), 'min'], [s % 60, 'seg']];
  return (
    <div className="flex gap-2" aria-label="Falta para la clase">
      {partes.map(([n, l]) => (
        <div key={l} className="w-[72px] rounded-[16px] bg-ink px-2 py-3 text-center text-paper">
          <p className="font-display text-[30px] font-semibold leading-none" style={{ fontVariantNumeric: 'tabular-nums' }}>{String(n).padStart(2, '0')}</p>
          <p className="mt-1 text-[12px] uppercase tracking-[0.06em] text-paper/70">{l}</p>
        </div>
      ))}
    </div>
  );
}

// Inscripción en dos pasos.
function Inscripcion({ id }: { id?: string }) {
  const [paso, setPaso] = useState<1 | 2>(1);
  const [estado, setEstado] = useState<'idle' | 'busy' | 'error' | 'limite'>('idle');
  const [whats, setWhats] = useState(false);
  const [persona, setPersona] = useState({ nombre: '', email: '' });
  const anti = useAntiSpam(false);

  const anotar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nombre = String(fd.get('name') ?? '').trim();
    const email = String(fd.get('email') ?? '').trim();
    setEstado('busy');
    const r = await enviarFormulario({ tipo: 'clase', formulario: 'Clase gratuita', origen: armarOrigen('clase'), nombre, email, sitio_web: String(fd.get('sitio_web') ?? ''), t: Date.now() - anti.inicio.current, token: anti.token.current });
    anti.reiniciar();
    if (r === 'ok') { setPersona({ nombre, email }); setPaso(2); setEstado('idle'); return; }
    setEstado(r === 'limite' ? 'limite' : 'error');
  };

  const completar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const campos = [
      { etiqueta: '¿Es la primera vez que estudiás Geometría Sagrada?', valor: String(fd.get('primera') ?? '') },
      { etiqueta: '¿Cómo nos conociste?', valor: String(fd.get('conociste') ?? '') },
      { etiqueta: 'Quiere el grupo de WhatsApp', valor: whats ? 'Sí' : 'No' },
      { etiqueta: 'WhatsApp', valor: whats ? String(fd.get('whatsapp') ?? '') : '' },
    ].filter((c) => c.valor);
    setEstado('busy');
    // Si esto falla no importa: la persona ya quedó anotada en el paso 1.
    await enviarFormulario({ tipo: 'clase-perfil', formulario: 'Clase gratuita · perfil', origen: armarOrigen('clase'), nombre: persona.nombre, email: persona.email, campos, sitio_web: '', t: Date.now() - anti.inicio.current, token: anti.token.current });
    location.href = GRACIAS_CLASE;
  };

  const opcion = (name: string, valor: string) => (
    <label key={valor} className="flex items-center gap-2 text-body text-ink"><input type="radio" name={name} value={valor} className="h-4 w-4 accent-[#094372]" />{valor}</label>
  );

  return (
    <div id={id} className="scroll-mt-28 rounded-[24px] bg-paper p-6 shadow-[0_24px_50px_-30px_rgb(9_67_114/0.55)] ring-1 ring-[var(--hair)] sm:p-7">
      {paso === 1 ? (
        <form onSubmit={anotar} className="relative grid gap-3" aria-label="Inscripción a la clase gratuita">
          <p className="font-display text-[22px] font-semibold text-ink">Reservá tu lugar gratis</p>
          <input name="name" required autoComplete="given-name" placeholder="Tu nombre" maxLength={120} className={input} />
          <input name="email" type="email" required autoComplete="email" placeholder="Tu email" maxLength={160} className={input} />
          <anti.Trampa />
          <button type="submit" disabled={estado === 'busy'} className="btn btn-primary mt-1 justify-center">{estado === 'busy' ? 'Anotándote…' : 'Reservá mi lugar'}</button>
          {estado === 'error' && <p role="alert" className="text-small text-error">No pudimos anotarte. Probá de nuevo en un momento.</p>}
          {estado === 'limite' && <p role="alert" className="text-small text-ink-2">Ya estás anotada/o. Te avisamos por mail.</p>}
          <p className="text-[12px] text-ink-3">Gratis. Te mandamos el link por mail. Nada de spam.</p>
        </form>
      ) : (
        <form onSubmit={completar} className="grid gap-4">
          <p className="flex items-center gap-2 font-display text-[20px] font-semibold text-ink"><Check size={20} className="text-accent-ink" aria-hidden /> ¡Ya estás anotada/o!</p>
          <p className="text-body text-ink-2">Contanos un poquito más de vos para personalizar tu experiencia.</p>
          <fieldset className="grid gap-1.5"><legend className="mb-1 text-small font-medium text-ink-2">¿Es la primera vez que estudiás Geometría Sagrada?</legend>{['Sí, es la primera vez', 'No, ya estudié'].map((v) => opcion('primera', v))}</fieldset>
          <fieldset className="grid gap-1.5"><legend className="mb-1 text-small font-medium text-ink-2">¿Cómo nos conociste?</legend>{['Es la primera vez que los conozco', 'Los conozco de las redes', 'Ya hice cosas con ustedes', 'Me lo recomendó alguien'].map((v) => opcion('conociste', v))}</fieldset>
          <label className="flex items-start gap-2 text-body text-ink"><input type="checkbox" checked={whats} onChange={(e) => setWhats(e.target.checked)} className="mt-1 h-4 w-4 accent-[#094372]" /><span>Quiero recibir los avisos por WhatsApp<span className="block text-small text-ink-2">Te sumamos a un grupo donde nunca mandamos spam. Te podés ir cuando quieras.</span></span></label>
          {whats && <input name="whatsapp" type="tel" required autoComplete="tel" placeholder="Tu WhatsApp, con código de país" maxLength={40} className={input} />}
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={estado === 'busy'} className="btn btn-primary">{estado === 'busy' ? 'Guardando…' : 'Listo'}</button>
            <a href={GRACIAS_CLASE} className="text-small text-ink-2 underline underline-offset-4">Saltar</a>
          </div>
        </form>
      )}
      {/* Verificación anti-bots (casi siempre invisible), fuera de los dos pasos para que siga viva en el paso 2. */}
      <div ref={anti.caja} className="mt-3 empty:hidden" />
    </div>
  );
}

export default function ClaseNueva() {
  const d = momento();
  const tz = 'America/Argentina/Buenos_Aires';
  const fecha = d ? d.toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: tz }) : '';
  return (
    <>
      {/* Portada */}
      <section className="wrap grid grid-cols-12 items-start gap-x-8 gap-y-10 pb-[var(--section-y)] pt-32 sm:pt-36">
        <div className="col-span-12 lg:col-span-6">
          <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">Clase gratuita · En vivo</span></p>
          <h1 className="display mt-6" style={{ fontSize: 'clamp(40px, 4.8vw, 80px)', lineHeight: 0.98 }}>{C.titulo}</h1>
          {C.subtitulo && <p className="mt-4 font-display text-[clamp(22px,2.2vw,32px)] font-medium leading-snug text-ink-2">{C.subtitulo}</p>}
          {fecha && <p className="mt-6 font-display text-[22px] font-semibold text-ink first-letter:uppercase">{fecha}</p>}
          <div className="mt-4"><CuentaRegresiva /></div>
          {d && <div className="mt-6 rounded-[20px] bg-[var(--paper-2)] p-5"><Horarios d={d} claro={false} /></div>}
        </div>
        <div className="col-span-12 lg:col-span-6">
          <div className="aspect-[16/10] overflow-hidden rounded-[28px]"><Img name={C.foto} alt="Clase gratuita en vivo" eager className="h-full w-full object-cover" /></div>
          <div className="relative z-[1] mx-auto -mt-16 max-w-[440px] px-2"><Inscripcion id="inscripcion" /></div>
        </div>
      </section>

      {/* Qué vas a aprender */}
      <section className="bg-[var(--paper-2)] py-[var(--section-y)]">
        <div className="wrap">
          <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Qué vas a aprender</h2>
          <div className={`mt-10 grid gap-3 sm:grid-cols-2 ${C.aprende.length >= 5 ? 'lg:grid-cols-5' : C.aprende.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
            {C.aprende.map((a, i) => (
              <div key={a.t} className="rounded-[20px] bg-paper p-5">
                <p className="font-display text-[14px] font-semibold text-accent-ink">{String(i + 1)}</p>
                <h3 className="mt-2 font-display text-[19px] font-semibold leading-tight text-ink">{a.t}</h3>
                <p className="mt-2 text-small text-ink-2">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quién da la clase */}
      <section className="wrap py-[var(--section-y)]">
        <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Quién da la clase</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {[{ img: 'equipo-monique', n: 'Monique Dumoulin', x: 'Cofundadora del Espacio de Geometría Sagrada.' }, { img: 'equipo-pablo', n: 'Pablo Pettinaroli', x: 'Cofundador del Espacio de Geometría Sagrada.' }].map((p) => (
            <div key={p.n} className="flex items-center gap-5 rounded-[24px] bg-[var(--paper-2)] p-5">
              <div className="h-28 w-24 flex-none overflow-hidden rounded-[18px]"><Img name={p.img} alt={p.n} sizes="120px" className="h-full w-full object-cover" /></div>
              <div><p className="font-display text-[22px] font-semibold text-ink">{p.n}</p><p className="mt-1 text-body text-ink-2">{p.x}</p></div>
            </div>
          ))}
        </div>
      </section>

      {/* Cómo son nuestras clases */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <h2 className="font-display font-medium tracking-[-0.03em] text-paper" style={h2}>Cómo son nuestras clases</h2>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Gratuitas', 'Para todo el mundo, un sábado al mes.'],
              ['En vivo', 'Y después quedan en nuestro canal de YouTube.'],
              ['Si querés más', 'Podés sumar el material de la clase y un encuentro por Zoom con el grupo.'],
              ['Qué necesitás', 'Hojas blancas, compás, regla y lápiz.'],
            ].map(([t, x]) => (
              <div key={t} className="rounded-[20px] bg-paper/10 p-6"><p className="font-display text-[22px] font-semibold text-paper">{t}</p><p className="mt-2 text-body text-paper/80">{x}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="wrap grid grid-cols-12 gap-x-4 gap-y-8 py-[var(--section-y)]">
        <div className="col-span-12 lg:col-span-4"><h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Preguntas frecuentes</h2></div>
        <div className="col-span-12 lg:col-span-7 lg:col-start-6"><Accordion items={faq.map((f) => ({ title: f.q, text: f.a }))} /></div>
      </section>

      {/* Inscripción al final */}
      <section className="bg-[var(--paper-2)] py-[var(--section-y)]">
        <div className="wrap grid grid-cols-12 items-center gap-x-8 gap-y-8">
          <div className="col-span-12 lg:col-span-6">
            <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Te esperamos el {fecha || 'próximo sábado'}</h2>
            <p className="mt-4 text-reading text-ink-2">{C.titulo}{C.subtitulo ? ` · ${C.subtitulo}` : ''}. En vivo y en directo.</p>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8"><Inscripcion /></div>
        </div>
      </section>
    </>
  );
}
