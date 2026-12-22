// Mi recorrido: la flor del programa (un círculo por curso) y el camino, curso por curso.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { fecha, pct, rutaCurso, useRecorrido } from './datos';
import { Aviso, Cargando, Flor, Progreso, Titulo } from './ui';

export default function Recorrido() {
  const r = useRecorrido();
  const [cual, setCual] = useState(0);
  const [activo, setActivo] = useState<string | null>(null);
  if (r.cargando) return <Cargando texto="Trazando tu recorrido…" />;
  const p = r.programas[cual];
  if (!p) return <div className="wrap py-10"><Titulo>Mi recorrido</Titulo><div className="mt-8"><Aviso titulo="Todavía no tenés programas activos">Cuando empieces uno, acá vas a ver cómo avanzás.</Aviso></div></div>;
  const conClases = p.cursos.filter((c) => c.total);
  const listos = conClases.filter((c) => c.hechas === c.total).length;
  const sigue = conClases.find((c) => c.hechas > 0 && c.hechas < c.total) ?? conClases.find((c) => c.hechas === 0);
  const datos = [[`${pct(p.hechas, p.total)}%`, 'del programa'], [`${p.hechas} de ${p.total}`, 'clases completadas'], [`${listos} de ${conClases.length}`, 'cursos completados']];
  return (
    <div className="wrap pb-[12svh] pt-6 lg:pt-8">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <Titulo>Mi recorrido</Titulo>
          <p className="mt-3 text-body text-ink-2">Cada círculo es un curso. Se va trazando con cada clase que completás.</p>
        </div>
        {r.programas.length > 1 && (
          <select aria-label="Programa" value={cual} onChange={(e) => setCual(Number(e.target.value))} className="ac-campo !w-auto max-w-full">
            {r.programas.map((x, i) => <option key={x.id} value={i}>{x.nombre}</option>)}
          </select>
        )}
      </div>
      <div className="mt-10 grid grid-cols-12 gap-x-10 gap-y-10">
        <div className="col-span-12 lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Flor cursos={p.cursos} activo={activo} className="mx-auto w-[min(440px,100%)]" />
            <p className="mt-5 text-center font-display text-[20px] font-semibold">{p.nombre}</p>
            {p.desde && <p className="mono mt-1 text-center text-[13px] text-ink-3">Desde el {fecha(p.desde)}</p>}
            <dl className="mt-6 grid grid-cols-3 gap-3 text-center">
              {datos.map(([n, t]) => <div key={t} className="flex flex-col-reverse"><dt className="text-[14px] leading-tight text-ink-2">{t}</dt><dd className="font-display text-[22px] font-semibold">{n}</dd></div>)}
            </dl>
          </div>
        </div>
        <div className="col-span-12 lg:col-span-7">
          {sigue && (
            <Link to={rutaCurso(sigue)} className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-[24px] bg-ink p-6 text-paper">
              <span><span className="block text-[14px] text-paper/70">Lo que sigue</span><span className="mt-1 block font-display text-[20px] font-semibold leading-tight">{sigue.titulo}</span></span>
              <span className="btn btn-primary btn-chico">Ir al curso <ArrowRight size={17} aria-hidden /></span>
            </Link>
          )}
          <ol className="grid gap-1" onMouseLeave={() => setActivo(null)}>
            {p.cursos.map((c, i) => {
              const listo = c.total > 0 && c.hechas === c.total;
              return (
                <li key={c.id}>
                  <Link to={rutaCurso(c)} onMouseEnter={() => setActivo(c.id)} onFocus={() => setActivo(c.id)} className="flex items-center gap-4 rounded-[18px] px-3 py-3 hover:bg-ink/5">
                    <span className={`grid h-9 w-9 flex-none place-items-center rounded-full text-[13px] ${listo ? 'bg-accent text-ink' : 'mono text-ink-3 shadow-[inset_0_0_0_1px_var(--line-2)]'}`}>{listo ? <Check size={16} aria-label="Completado" /> : i + 1}</span>
                    <span className="min-w-0 flex-1"><span className="block text-[17px] leading-snug text-ink">{c.titulo}</span><span className="mono text-[12px] text-ink-3">{c.total ? `${c.hechas} de ${c.total} clases` : 'Sin clases'}</span></span>
                    {c.total > 0 && <span className="hidden w-32 sm:block"><Progreso valor={pct(c.hechas, c.total)} /></span>}
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
