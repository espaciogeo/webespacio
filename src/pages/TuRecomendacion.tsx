// Resultado de la encuesta (/tu-recomendacion/?c=&n=&e=&f=), 21/12/2026. Sin indexar.
// Una sola página: se arma con las respuestas que vienen en la dirección (content/encuesta.ts). El nombre viaja aparte, en el navegador.
// En localhost, /tu-recomendacion/?mapa=1 muestra el árbol completo para revisarlo.
import { useEffect, useState } from 'react';
import { ArrowRight, MessageCircle, RotateCcw } from 'lucide-react';
import { CAMINOS, PREGUNTAS, PRODS, direccionResultado, leerRespuestas, porQue, recomendar, textoOpcion, type Prod, type Respuestas } from '../content/encuesta';
import { links } from '../content';
import { Img } from '../lib/Img';
import { textoProximaClase } from '../components/site/ProximaClase';
import { WHATSAPP_NUMERO } from './ConsultaRecibida';

function Mapa() {
  const [c, n, e] = [PREGUNTAS[0], PREGUNTAS[1], PREGUNTAS[2]];
  return (
    <section className="wrap pb-24 pt-36">
      <p className="kicker">Solo en localhost</p>
      <h1 className="h-section mt-3" style={{ fontSize: 'var(--fs-h2)' }}>El árbol completo</h1>
      <p className="mt-4 max-w-[70ch] text-ink-2">En negrita, la recomendación principal; abajo, las otras tres: siempre van el libro y la clase gratuita. Tocá una casilla para ver la página que recibe esa persona. La cuarta pregunta (qué te frena) cambia el «por qué va con vos».</p>
      {c.opciones.map(([ck, ct]) => (
        <div key={ck} className="mt-12">
          <h2 className="font-display text-[24px] font-semibold">{ct}</h2>
          <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[900px] table-fixed border-separate border-spacing-2 text-left text-[15px]">
            <thead><tr><th className="w-[16%]" />{e.opciones.map(([ek, et]) => <th key={ek} className="mono pb-1 text-[13px] font-normal text-ink-3">{et}</th>)}</tr></thead>
            <tbody>{n.opciones.map(([nk, nt]) => (
              <tr key={nk}><th className="mono align-top text-[13px] font-normal text-ink-3">{nt}</th>
                {e.opciones.map(([ek]) => {
                  const r = { c: ck, n: nk, e: ek, f: 'nada' } as Respuestas;
                  const [a, ...otras] = recomendar(r);
                  return <td key={ek} className="rounded-[14px] align-top shadow-[inset_0_0_0_1px_var(--line-2)]"><a href={direccionResultado(r)} className="block p-3 hover:underline"><b className="block font-display text-[16px] font-semibold">{PRODS[a].nombre}</b><span className="text-ink-2">{otras.map((k) => PRODS[k].nombre).join(' · ')}</span></a></td>;
                })}
              </tr>
            ))}</tbody>
          </table></div>
        </div>
      ))}
    </section>
  );
}

function Tarjeta({ k }: { k: Prod }) {
  const p = PRODS[k];
  return (
    <article className="flex flex-col overflow-hidden rounded-[22px] bg-paper shadow-[inset_0_0_0_1px_var(--line-2)]">
      <div className="relative aspect-[4/3]"><Img name={p.img} alt="" sizes="(min-width:1024px) 32vw, 100vw" className="absolute inset-0 h-full w-full object-cover" /></div>
      <div className="flex flex-1 flex-col items-start p-6">
        <h3 className="font-display text-[23px] font-semibold leading-tight">{p.nombre}</h3>
        <p className="mt-2 text-[16px] leading-relaxed text-ink-2">{p.texto}</p>
        <a href={p.href} className="link-arrow mt-auto pt-3">{p.cta} <ArrowRight size={18} aria-hidden /></a>
      </div>
    </article>
  );
}

export default function TuRecomendacion() {
  const [r, setR] = useState<Respuestas | null | undefined>(undefined);
  const [nombre, setNombre] = useState('');
  const [mapa, setMapa] = useState(false);
  useEffect(() => {
    setR(leerRespuestas(location.search));
    setMapa(import.meta.env.DEV && new URLSearchParams(location.search).has('mapa'));
    try { setNombre(sessionStorage.getItem('egs-nombre') ?? ''); } catch { /* sin storage */ }
  }, []);
  if (r === undefined) return <div className="min-h-[100svh]" />;
  if (mapa) return <Mapa />;
  if (!r) {
    return (
      <section className="wrap flex min-h-[80svh] flex-col items-start justify-center pb-20 pt-36">
        <h1 className="h-section max-w-[16ch]" style={{ fontSize: 'var(--fs-article)' }}>Primero contanos qué buscás</h1>
        <p className="mt-5 text-reading text-ink-2">Son 4 preguntas cortas y te decimos por dónde empezar.</p>
        <a href="/#por-donde-empezar" className="btn btn-primary mt-8">Responder las preguntas <ArrowRight size={18} aria-hidden /></a>
      </section>
    );
  }
  const [a, ...otras] = recomendar(r);
  const p = PRODS[a], camino = CAMINOS[r.c], por = porQue(r, a);
  const wa = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(`Hola, hice la encuesta de la web y me recomendaron: ${p.nombre}. Tengo una duda.`)}`;
  return (
    <>
      <section className="wrap grid items-end gap-x-10 gap-y-8 pb-[7svh] pt-32 lg:grid-cols-12 lg:pt-36">
        <div className="lg:col-span-8">
          <p className="kicker">Tu recomendación</p>
          <h1 className="h-section mt-4 max-w-[20ch]" style={{ fontSize: 'clamp(36px, 4.6vw, 74px)' }}>{nombre ? `${nombre}, tu camino es` : 'Tu camino es'} <span className="text-[var(--accent-ink)]">{camino.titulo}</span></h1>
          <p className="mt-6 max-w-[60ch] text-reading text-ink-2">{camino.texto}</p>
        </div>
        <div className="lg:col-span-4">
          <p className="text-[15px] text-ink-2">Lo que nos contaste</p>
          <ul className="mt-3 flex flex-wrap items-start gap-2 lg:flex-col">
            {PREGUNTAS.map((q) => <li key={q.id} className="rounded-full px-4 py-2 text-[16px] shadow-[inset_0_0_0_1px_var(--line-2)]">{q.id === 'n' && r.n === 'nunca' ? 'Nunca tracé' : textoOpcion(q.id, r[q.id])}</li>)}
          </ul>
        </div>
      </section>

      <section className="wrap" aria-labelledby="rec-1">
        <article className="sec-azul grid overflow-hidden rounded-[28px] lg:grid-cols-12">
          <div className="p-7 sm:p-10 lg:col-span-7 lg:p-14">
            <p className="kicker">Empezá por acá</p>
            <h2 id="rec-1" className="mt-4 font-display font-semibold tracking-[-0.03em]" style={{ fontSize: 'clamp(32px, 4vw, 62px)', lineHeight: 1.02 }}>{p.nombre}</h2>
            <p className="mt-5 max-w-[52ch] text-[19px] leading-relaxed text-paper/85">{p.texto}</p>
            {a === 'clase' && <p className="mt-4 font-display text-[20px] font-semibold text-[var(--ochre)]">{textoProximaClase()}</p>}
            <p className="mt-7 font-display text-[18px] font-semibold">Por qué va con vos</p>
            <ul className="mt-3 grid max-w-[56ch] gap-2 text-[17px] text-paper/85">
              {[por.nivel, por.freno].map((t) => <li key={t} className="flex gap-3"><span className="mt-[10px] h-2 w-2 flex-none rounded-full bg-[var(--ochre)]" aria-hidden="true" />{t}</li>)}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={p.href} className="btn btn-primary">{p.cta} <ArrowRight size={18} aria-hidden /></a>
              {p.entrevista && <a href={links.admision} className="btn btn-ghost">Agendar una entrevista</a>}
            </div>
          </div>
          <div className="relative min-h-[300px] lg:col-span-5"><Img name={p.img} alt="" eager sizes="(min-width:1024px) 40vw, 100vw" className="absolute inset-0 h-full w-full object-cover" /></div>
        </article>
      </section>

      <section className="wrap py-[8svh]" aria-labelledby="rec-2">
        <h2 id="rec-2" className="font-display font-semibold tracking-[-0.03em]" style={{ fontSize: 'clamp(26px, 2.8vw, 44px)' }}>También va con vos</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">{otras.map((k) => <Tarjeta key={k} k={k} />)}</div>
        {a !== 'experiencias' && !otras.includes('experiencias') && (
          <a href={PRODS.experiencias.href} className="group mt-6 flex items-center gap-5 overflow-hidden rounded-[22px] bg-[var(--paper-2)] pr-6">
            <span className="relative block h-28 w-32 flex-none overflow-hidden sm:w-48"><Img name={PRODS.experiencias.img} alt="" sizes="200px" className="absolute inset-0 h-full w-full object-cover" /></span>
            <span className="py-4"><b className="block font-display text-[20px] font-semibold leading-tight">¿Y si lo vivís en persona?</b><span className="mt-1 block text-[16px] text-ink-2">{PRODS.experiencias.texto}</span></span>
            <ArrowRight size={22} className="ml-auto flex-none transition-transform group-hover:translate-x-1" aria-hidden />
          </a>
        )}
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <a href={wa} target="_blank" rel="noopener" className="btn btn-ghost"><MessageCircle size={18} aria-hidden /> Consultar por WhatsApp</a>
          <a href="/#por-donde-empezar" className="link-arrow"><RotateCcw size={16} aria-hidden /> Volver a responder</a>
        </div>
      </section>
    </>
  );
}
