// Piezas compartidas por el Club, la Formación y las Especializaciones (22/12/2026, Pablo):
// Abanico: tarjetas finas que se abren a lo ancho y corren a las demás (en celular se despliegan para abajo).
// TarjetasFinas: foto apaisada + título + texto, mismo tamaño en toda la web.
import { useState, type ReactNode } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Img } from '../../lib/Img';

export type Hoja = { sobre: string; corto: string; breve?: string; foto: string; t: string; tag?: string; items: ReactNode[]; para?: ReactNode };

export function Abanico({ hojas, porFila = 6, className = 'mt-9' }: { hojas: Hoja[]; porFila?: number; className?: string }) {
  const [sel, setSel] = useState<number | null>(0);
  const filas = Array.from({ length: Math.ceil(hojas.length / porFila) }, (_, k) => k * porFila);
  return (
    <div className={`${className} grid gap-3 lg:gap-2.5`}>
      {filas.map((desde) => {
        const fila = hojas.slice(desde, desde + porFila);
        return (
          <ul key={desde} className={`cu-fila grid gap-3 lg:flex lg:gap-2.5 ${sel !== null && sel >= desde && sel < desde + porFila ? 'hay' : ''}`}>
            {fila.map((h, k) => {
              const i = desde + k, on = sel === i, tocar = () => setSel(on ? null : i);
              const detalle = (
                <>
                  {h.tag && <p className="text-[13px] text-ink-3">{h.tag}</p>}
                  <p className="mt-1 font-display text-[20px] font-semibold leading-tight tracking-[-0.02em] text-ink">{h.t}</p>
                  <ul className="mt-4 grid gap-2 text-[15px] leading-snug text-ink-2">{h.items.map((x, n) => <li key={n} className="flex gap-2"><Check size={16} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" /><span>{x}</span></li>)}</ul>
                  {h.para && <div className="mt-4 rounded-[14px] bg-white p-4 text-[15px] leading-snug text-ink-2"><p className="mb-1 font-display font-semibold text-ink">Para qué te sirve</p><p className="first-letter:uppercase">{h.para}</p></div>}
                </>
              );
              return (
                <li key={h.t} className={`cu-card club-claro overflow-hidden rounded-[18px] bg-[#eff5f9] ${on ? 'on' : ''}`}>
                  <button type="button" onClick={tocar} aria-expanded={on} aria-label={`${h.sobre}, ${h.corto}: ${on ? 'cerrar' : 'abrir'}`} className="cu-foto relative block h-[104px] w-full overflow-hidden text-left text-white">
                    <Img name={h.foto} alt="" sizes="(min-width:1024px) 24vw, 100vw" className={`absolute inset-0 h-full w-full object-cover ${h.foto === 'prog-camilla' ? 'object-[14%_50%]' : ''}`} />
                    <span className="absolute inset-0 bg-gradient-to-b from-[#062f50] via-[#094372]/60 to-[#094372]/15" aria-hidden="true" />
                    <span className="absolute inset-0 flex flex-col justify-between p-4">
                      <span className="cu-tit pr-10 lg:pr-0"><span className="block text-[13px] opacity-85">{h.sobre}</span><span className="cu-corto mt-0.5 block font-display text-[18px] font-semibold leading-tight">{h.corto}</span>{h.breve && <span className="cu-breve mt-1 block text-[14px] leading-snug opacity-90">{h.breve}</span>}</span>
                      <span className="cu-flecha absolute bottom-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-white text-[#094372]"><ChevronDown size={19} className={`transition-transform duration-300 lg:-rotate-90 ${on ? 'rotate-180' : ''}`} aria-hidden /></span>
                    </span>
                  </button>
                  <div className="cu-panel hidden lg:block" inert={!on}><div className="cu-texto"><button type="button" onClick={tocar} aria-label="Cerrar" className="float-right ml-3 grid h-9 w-9 place-items-center rounded-full bg-[#094372] text-white"><ChevronDown size={19} className="rotate-90" aria-hidden /></button>{detalle}</div></div>
                  <div className="grid transition-[grid-template-rows] duration-500 lg:hidden" style={{ gridTemplateRows: on ? '1fr' : '0fr' }} inert={!on}><div className="overflow-hidden"><div className="p-5">{detalle}</div></div></div>
                </li>
              );
            })}
          </ul>
        );
      })}
    </div>
  );
}

export function TarjetasFinas({ items, columnas = 3 }: { items: { t: string; x: string; img: string }[]; columnas?: 3 | 4 }) {
  return (
    <ul className={`mt-9 grid gap-5 sm:grid-cols-2 ${columnas === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {items.map((x, i) => (
        <li key={x.t} data-rv className="rv fp-card group overflow-hidden rounded-[22px] bg-paper shadow-[inset_0_0_0_1px_var(--line-2)]" style={{ ['--d' as string]: `${(i % columnas) * 110}ms` }}>
          <div className="aspect-[16/8] overflow-hidden">
            <Img name={x.img} alt="" sizes="(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]" />
          </div>
          <div className="p-5">
            <h3 className="font-display text-[19px] font-semibold leading-tight tracking-[-0.01em] text-ink">{x.t}</h3>
            <p className="mt-2 text-[16px] leading-relaxed text-ink-2">{x.x}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
