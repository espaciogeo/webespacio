// La caja de oferta de toda la web (Pablo, 24/12/2026): cada cosa con su valor tachado, el precio real tachado y la caja de pago centrada.
// La usan workshop (Embudo.tsx), eBooks y Club. Un cambio acá se ve en las tres.
// Los valores van en dólares; en pesos se usa la regla de siempre: USD 1 = $1.000.
import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { formatoPrecio, type Region } from '../../content/productos';
import { Segmented } from './Blocks';

export type Fila = { t: string; x: string; img: string; valor?: number | 'incalculable'; etiqueta: string; incluido?: boolean }; // incluido: su valor se muestra, pero no se suma al total porque ya está dentro de otra fila
const enMoneda = (usd: number, region: Region) => (region === 'ar' ? formatoPrecio(usd * 1000, 'ARS') : formatoPrecio(usd, 'USD'));

export function SelectorPais({ region, setRegion }: { region: Region; setRegion: (r: Region) => void }) {
  return (
    <div className="flex justify-center">
      <div className="club-seg">
        <style>{`.club-seg .seg{background:#ffffff;box-shadow:inset 0 0 0 1px #094372}.club-seg .seg-btn{color:#094372}.club-seg .seg-btn[aria-checked="true"]{background:#66CC99;color:#094372}`}</style>
        <Segmented label="¿Desde dónde pagás?" value={region} onChange={(x) => setRegion(x as Region)} options={[{ id: 'ar', label: 'Argentina (ARS)' }, { id: 'usd', label: 'Resto del mundo (USD)' }]} />
      </div>
    </div>
  );
}

export function CajaOferta({ filas, region, precio, detalle, href, cta, nota, cabecera }: { filas: Fila[]; region: Region; precio: string; detalle?: string; href: string; cta: string; nota?: string; cabecera?: ReactNode }) {
  const total = filas.reduce((t, f) => t + (typeof f.valor === 'number' && !f.incluido ? f.valor : 0), 0);
  return (
    <div className="mx-auto max-w-[960px] overflow-hidden rounded-[24px] bg-paper shadow-[0_0_0_1px_var(--line-2)]">
      {cabecera}
      <ul>
        {filas.map((f) => (
          <li key={f.t} className="flex flex-wrap items-center gap-x-5 gap-y-3 border-b hairline px-6 py-4 sm:flex-nowrap sm:px-8">
            <span className="relative h-[72px] w-[96px] flex-none overflow-hidden rounded-[12px]"><img src={f.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" /></span>
            <span className="min-w-0 flex-1 basis-[180px]"><span className="block font-display text-[18px] font-semibold leading-tight text-ink">{f.t}</span><span className="mt-1 block text-[15px] leading-snug text-ink-2">{f.x}</span></span>
            <span className="flex w-full flex-none flex-wrap items-center justify-between gap-x-3 gap-y-2 sm:w-auto sm:flex-col sm:items-end sm:gap-1.5">
              {f.valor !== undefined && <span className="whitespace-nowrap text-[16px] text-ink-2">Valor {typeof f.valor === 'number' ? <s className="font-bold text-ink decoration-[#e4572e] decoration-2">{enMoneda(f.valor, region)}</s> : <b className="font-bold text-ink">incalculable</b>}</span>}
              <span className="whitespace-nowrap rounded-full bg-[#66CC99]/25 px-3.5 py-1.5 text-[14px] font-semibold text-ink">{f.etiqueta}</span>
            </span>
          </li>
        ))}
      </ul>
      {/* Caja de pago */}
      <div className="sec-azul grid justify-items-center gap-3 px-6 py-10 text-center font-display sm:px-10 sm:py-12">
        <p className="text-[clamp(20px,1.9vw,28px)] font-medium text-white/80">Precio real <s className="font-bold text-white decoration-[var(--ochre)] decoration-[3px]">{enMoneda(total, region)}</s></p>
        <p className="text-[clamp(42px,5.4vw,80px)] font-bold leading-none tracking-[-0.04em] text-white">Hoy {precio}</p>
        {detalle && <p className="font-sans text-[18px] text-white/85">{detalle}</p>}
        <a href={href} className="btn btn-primary mt-5 inline-flex w-full max-w-[460px] justify-center !min-h-[72px] !px-8 !text-[clamp(19px,1.7vw,24px)]">{cta} <ArrowRight size={24} aria-hidden /></a>
        {nota && <p className="mt-2 max-w-[62ch] font-sans text-[16px] leading-relaxed text-white/80">{nota}</p>}
      </div>
    </div>
  );
}
