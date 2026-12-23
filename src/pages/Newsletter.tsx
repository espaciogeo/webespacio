// /newsletter/: suscripción propia (Pablo, 22/12/2026). Los datos quedan en nuestra base (CRM), no en Substack.
import { useState } from 'react';
import { Check } from 'lucide-react';
import { Img } from '../lib/Img';
import { MaskTitle } from '../components/site/Bits';
import { enviarFormulario, useAntiSpam } from '../components/site/FormContacto';

export default function Newsletter() {
  const [estado, setEstado] = useState<'idle' | 'busy' | 'error' | 'limite' | 'ok'>('idle');
  const anti = useAntiSpam(false);
  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (estado === 'busy') return;
    const fd = new FormData(e.currentTarget);
    setEstado('busy');
    const r = await enviarFormulario({
      tipo: 'newsletter', formulario: 'Newsletter', origen: 'Suscripción al newsletter',
      nombre: String(fd.get('name') ?? '').trim(), email: String(fd.get('email') ?? '').trim(), campos: [],
      sitio_web: String(fd.get('sitio_web') ?? ''), t: Date.now() - anti.inicio.current, token: anti.token.current,
    });
    anti.reiniciar();
    setEstado(r === 'ok' ? 'ok' : r === 'limite' ? 'limite' : 'error');
  };
  const input = 'h-14 w-full rounded-[14px] border-0 bg-[#f1f6fa] px-5 text-reading text-ink outline-none ring-1 ring-[var(--hair)] focus:ring-2 focus:ring-[var(--ochre)]';
  return (
    <section className="wrap grid grid-cols-12 items-center gap-x-6 gap-y-10 pb-[12svh] tope">
      <div className="col-span-12 lg:col-span-6">
        <p className="kicker">News Geométrico</p>
        <MaskTitle text="Recibí el newsletter" className="display mt-4" style={{ fontSize: 'min(var(--fs-hero), clamp(38px, 4.4vw, 76px))', lineHeight: 1 }} />
        <p className="egs-neg mt-6 max-w-[46ch] text-reading leading-relaxed text-ink-2">Historias, trazos y la vida del Espacio, <b>escritos por Monique y Pablo</b>. Te llegan a tu correo, <b>gratis</b>, y te das de baja cuando quieras.</p>
        {estado === 'ok' ? (
          <p role="status" className="mt-8 flex max-w-[480px] items-start gap-3 rounded-[20px] bg-[#eaf7f1] p-6 text-reading text-ink"><Check size={24} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" />Listo, ya quedaste en la lista. El próximo news te llega a tu correo.</p>
        ) : (
          <form onSubmit={enviar} className="relative mt-8 grid max-w-[480px] gap-3" aria-label="Suscripción al newsletter">
            <input name="name" required autoComplete="given-name" placeholder="Tu nombre" aria-label="Tu nombre" maxLength={120} className={input} />
            <input name="email" type="email" required autoComplete="email" placeholder="Tu email" aria-label="Tu email" maxLength={160} className={input} />
            <anti.Trampa />
            <button type="submit" disabled={estado === 'busy'} className="btn btn-primary justify-center">{estado === 'busy' ? 'Un momento…' : 'Quiero recibirlo'}</button>
            {estado === 'error' && <p role="alert" className="text-small text-error">No pudimos anotarte. Probá de nuevo en un momento.</p>}
            {estado === 'limite' && <p role="alert" className="text-small">Ya recibimos tus datos hace un rato. Probá de nuevo en una hora.</p>}
            <div ref={anti.caja} className="empty:hidden" />
          </form>
        )}
      </div>
      <div className="col-span-12 sm:col-span-8 lg:col-span-5 lg:col-start-8">
        <Img name="taller-pintura" alt="Una estudiante pintando su trazo" sizes="(min-width:1024px) 40vw, 90vw" className="aspect-[4/5] w-full rounded-[24px] object-cover" />
      </div>
    </section>
  );
}
