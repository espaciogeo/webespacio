// Próxima fecha presencial: la misma caja en /formaciones/experiencias/ y en /formaciones/ (Pablo, 24/12/2026).
import { ArrowRight } from 'lucide-react';
import { IMG, experienciasEventos } from '../../content/formaciones';

export const FOTO_EVENTO: Record<string, string> = {
  '/formaciones/experiencias/buenos-aires-28-de-noviembre/': IMG.entrada,
  '/formaciones/experiencias/retiro-maldonado-uruguay/': IMG.uruguay[0],
};
// 11/12/2026: el Workshop Laberinto de Chartres (Vol. 3) ya no va; se muestra solo el retiro.
export const EVENTOS = experienciasEventos.filter((e) => !e.path.includes('buenos-aires-28-de-noviembre'));

// Bloque del evento: foto cuadrada a la izquierda, información y botón a la derecha
export function EventoBloque({ e }: { e: (typeof experienciasEventos)[number] }) {
  const foto = e.flyer || FOTO_EVENTO[e.path];
  return (
    <div className="grid grid-cols-12 items-center gap-x-10 gap-y-8 overflow-hidden rounded-[28px] bg-paper p-5 shadow-[0_24px_50px_-34px_rgb(9_67_114/0.55)] sm:p-8">
      <a href={e.path} className="group col-span-12 block md:col-span-5">
        <div className="aspect-square overflow-hidden rounded-[20px] bg-[#094372]">
          {foto && <img src={foto} alt={`${e.nombre}, ${e.fecha}, ${e.lugar}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />}
        </div>
      </a>
      <div className="col-span-12 min-w-0 md:col-span-7">
        <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">{e.sub}</span></p>
        <h3 className="mt-6 font-display text-[clamp(28px,3vw,42px)] font-medium leading-tight tracking-[-0.02em] text-ink">{e.nombre}</h3>
        <dl className="mt-6 grid gap-3 text-[18px]">
          <div className="flex gap-3"><dt className="w-[70px] flex-none text-ink-2">Fecha</dt><dd className="font-medium text-ink">{e.fecha}</dd></div>
          <div className="flex gap-3"><dt className="w-[70px] flex-none text-ink-2">Lugar</dt><dd className="font-medium text-ink">{e.lugar}</dd></div>
        </dl>
        <p className="mt-6 max-w-[48ch] text-reading leading-relaxed text-ink-2">Una propuesta intensiva en el medio de la naturaleza: 2 noches y dos días con Monique, Pablo y equipo.</p>
        <a href={e.path} className="btn btn-primary mt-8 inline-flex">Ver detalles y entradas <ArrowRight size={18} aria-hidden /></a>
      </div>
    </div>
  );
}
