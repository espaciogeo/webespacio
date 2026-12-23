// Cajas de venta para páginas de gracias y embudos (22/12/2026, pedido de Pablo): el libro y el Club de Geómetras,
// cada una con su selector. Precios: content/productos.ts. Links de Buscalibre por país: la lista de /libro/.
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { Segmented } from './Blocks';
import { Img } from '../../lib/Img';
import { MUNDO } from '../../content/formaciones';
import { PRODUCTOS, formatoPrecio } from '../../content/productos';

const REGIONES = [...new Set(MUNDO.map(([, r]) => r))];
const PLANES = [
  { id: 'club-clase', t: 'Una clase', x: 'Para probar' },
  { id: 'club-geometras', t: 'Mensual', x: 'Cancelás cuando quieras' },
  { id: 'club-anual', t: 'Anual', x: '15 meses de Club' },
];
const btn = 'btn btn-primary mt-5 w-full justify-center !min-h-[60px] !text-[18px]';

function Lista({ items }: { items: string[] }) {
  return <ul className="grid gap-2 text-[17px] leading-snug text-ink-2">{items.map((x) => <li key={x} className="flex gap-2"><Check size={18} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" />{x}</li>)}</ul>;
}

export function CajaLibro() {
  const [vive, setVive] = useState('ar');
  const [pais, setPais] = useState('');
  const href = MUNDO.find(([n]) => n === pais)?.[2];
  return (
    <article className="flex flex-col overflow-hidden rounded-[28px] bg-paper shadow-[inset_0_0_0_1px_var(--line-2)]">
      <div className="aspect-[16/9] overflow-hidden bg-[#eef4f8]">
        <Img name="libro-tapa" alt="Libro Geometría Sagrada, de Monique Dumoulin" sizes="(min-width:1024px) 70vw, 140vw" className="h-full w-full scale-[1.06] object-cover mix-blend-multiply" />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-9">
        <p className="kicker">El libro</p>
        <h3 className="mt-3 font-display text-[clamp(26px,2.4vw,38px)] font-semibold leading-tight tracking-[-0.02em] text-ink">Geometría Sagrada, un camino de re-descubrimiento personal</h3>
        <div className="mt-5"><Lista items={['12 años de enseñanza en 228 páginas', 'No necesitás saber dibujar', 'Trae ejercicios y láminas']} /></div>
        <div className="mt-auto pt-7">
          <Segmented label="¿Dónde vivís?" value={vive} onChange={setVive} options={[{ id: 'ar', label: 'Argentina' }, { id: 'mundo', label: 'Resto del mundo' }]} />
          {vive === 'ar' ? (
            <div className="mt-5">
              <p className="font-display text-[clamp(40px,3.6vw,56px)] font-bold leading-none tracking-[-0.04em] text-ink">{formatoPrecio(PRODUCTOS.libro.precios.base.ARS!, 'ARS')}</p>
              <p className="mt-2 text-[16px] text-ink-2">Con regalos sorpresa. El envío por Andreani se suma al pagar.</p>
              <a href="/checkout/?p=libro" className={btn}>Quiero mi libro <ArrowRight size={20} aria-hidden /></a>
            </div>
          ) : (
            <div className="mt-5">
              <label className="block text-[16px] text-ink-2">Elegí tu país y te llevamos a Buscalibre
                <select value={pais} onChange={(e) => setPais(e.target.value)} className="mt-2 h-[56px] w-full rounded-[14px] border-0 bg-paper px-4 text-[18px] text-ink outline-none ring-1 ring-[var(--line-2)] focus:ring-2 focus:ring-[var(--ochre)]">
                  <option value="">Tu país</option>
                  {REGIONES.map((r) => <optgroup key={r} label={r}>{MUNDO.filter(([, g]) => g === r).map(([n]) => <option key={n} value={n}>{n}</option>)}</optgroup>)}
                </select>
              </label>
              {href
                ? <a href={href} target="_blank" rel="noopener" className={btn}>Comprar en {pais} <ArrowUpRight size={20} aria-hidden /></a>
                : <button type="button" disabled className={`${btn} opacity-50`}>Elegí tu país</button>}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function CajaClub() {
  const [moneda, setMoneda] = useState<'ARS' | 'USD'>('ARS');
  const [plan, setPlan] = useState('club-geometras');
  return (
    <article className="sec-azul flex flex-col overflow-hidden rounded-[28px]">
      <div className="aspect-[16/9] overflow-hidden"><Img name="clase-trazo" alt="Trazando con compás" sizes="(min-width:1024px) 48vw, 100vw" className="h-full w-full object-cover" /></div>
      <div className="flex flex-1 flex-col p-6 sm:p-9">
        <p className="kicker">Club de Geómetras</p>
        <h3 className="mt-3 font-display text-[clamp(26px,2.4vw,38px)] font-semibold leading-tight tracking-[-0.02em] text-white">Trazá en vivo con Monique todos los jueves</h3>
        <div className="mt-5"><Lista items={['A las 16 h de Argentina, por Zoom', 'Paso a paso, con tu compás y tu papel', 'En el mensual y el anual, también los cursos de los 4 pilares']} /></div>
        <div className="mt-auto pt-7">
          {/* El selector va sobre blanco: usa los colores de la web, no los de la caja azul. */}
          <div className="[--ink:#094372] [--line:rgb(9_67_114/0.14)] [--paper-2:#fff]"><Segmented label="¿Cómo pagás?" value={moneda} onChange={(v) => setMoneda(v as 'ARS' | 'USD')} options={[{ id: 'ARS', label: 'Argentina' }, { id: 'USD', label: 'Resto del mundo' }]} /></div>
          <div role="radiogroup" aria-label="Elegí tu plan" className="mt-5 grid gap-2 sm:grid-cols-3">
            {PLANES.map((p) => {
              const b = PRODUCTOS[p.id].precios.base, on = plan === p.id;
              return (
                <button key={p.id} type="button" role="radio" aria-checked={on} onClick={() => setPlan(p.id)}
                  className={`rounded-[18px] p-4 text-left transition-colors ${on ? 'bg-white text-[#094372]' : 'text-white ring-1 ring-inset ring-white/30 hover:bg-white/10'}`}>
                  <span className="block text-[15px] font-medium">{p.t}</span>
                  <span className="mt-1 block whitespace-nowrap font-display text-[24px] font-bold leading-none tracking-[-0.03em]">{formatoPrecio(b[moneda]!, moneda)}</span>
                  <span className="mt-1.5 block text-[13px] font-normal leading-snug opacity-80">{b.cada ? 'por mes · ' : ''}{p.x}</span>
                </button>
              );
            })}
          </div>
          <a href={`/checkout/?p=${plan}&r=${moneda === 'ARS' ? 'ar' : 'usd'}`} className={btn}>Quiero sumarme <ArrowRight size={20} aria-hidden /></a>
          <p className="mt-3 text-center text-[15px]"><a href="/club-de-geometras/" className="underline underline-offset-4">Ver todo lo que incluye el Club</a></p>
        </div>
      </div>
    </article>
  );
}
