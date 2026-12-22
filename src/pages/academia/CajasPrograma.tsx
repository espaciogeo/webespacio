// Cajas relativas a cada programa: la misma clase o el mismo curso, con lo que le corresponde a cada uno.
import { ChevronDown } from 'lucide-react';
import { aSlug, clasesEn, PROGRAMAS, type CursoMapa, type Nivel, type ProgramaClave } from '../../content/programas';

export function NivelCaja({ n, abierta = false }: { n: Nivel; abierta?: boolean }) {
  return (
    <details open={abierta} className="group/n">
      <summary className="flex cursor-pointer items-center justify-between gap-3 py-2">
        <span className="text-[16px] font-medium text-ink">{n.nombre} <span className="font-normal text-ink-2">· {n.entregas.length} {n.entregas.length === 1 ? 'entrega' : 'entregas'}</span></span>
        <ChevronDown size={18} aria-hidden className="flex-none transition-transform group-open/n:rotate-180" />
      </summary>
      {n.para && <p className="pb-3 text-[15px] leading-snug text-ink-2">{n.para}</p>}
      <ul className="ac-lista pb-3">{n.entregas.map((e) => <li key={e}>{e}</li>)}</ul>
    </details>
  );
}

// clase: título de la clase que se está viendo (si no viene, la caja habla del curso entero)
export function CajasPrograma({ curso, programas, clase, abiertas = false }: { curso: CursoMapa; programas: ProgramaClave[]; clase?: string; abiertas?: boolean }) {
  const pos = clase ? curso.clases.findIndex((c) => aSlug(c) === aSlug(clase)) + 1 : 0;
  return (
    <div className={`grid items-start gap-4 ${programas.length > 1 ? 'md:grid-cols-2 xl:grid-cols-3' : ''}`}>
      {programas.map((p) => {
        const en = curso.en[p];
        const lista = clasesEn(curso, p);
        const lugar = pos ? lista.indexOf(pos) + 1 : 0;
        const falta = !en || (pos > 0 && !lugar);
        return (
          <article key={p} className={`ac-caja ${falta ? 'opacity-60' : ''}`}>
            <h4 className="font-display text-[17px] font-semibold leading-snug">{PROGRAMAS[p].nombre}</h4>
            {falta ? <p className="mt-2 text-[15px] text-ink-2">{en ? 'Esta clase no se muestra en este programa.' : 'Este curso no está en este programa.'}</p> : (
              <>
                <p className="mt-1 text-[15px] text-ink-2">{pos ? `Clase ${lugar} de ${lista.length}` : `${lista.length} clases`}{curso.tp && en.niveles.length ? ` · ${curso.tp}` : ''}</p>
                <div className="mt-2">{en.niveles.map((n) => <NivelCaja key={n.nombre} n={n} abierta={abiertas} />)}</div>
                {!en.niveles.length && <p className="mt-2 text-[15px] text-ink-2">Las entregas todavía no están detalladas.</p>}
              </>
            )}
          </article>
        );
      })}
    </div>
  );
}
