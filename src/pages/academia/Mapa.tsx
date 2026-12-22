// Mapa de programas (solo equipo): cómo se arma cada programa con las mismas clases. Sale de content/programas.ts.
// Es para revisar: no cambia nada de la base.
import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../lib/auth';
import { CLAVES, clasesEn, CURSOS_MAPA, cursosDe, PROGRAMAS, type ProgramaClave } from '../../content/programas';
import { CajasPrograma } from './CajasPrograma';
import { Titulo } from './ui';

export default function Mapa() {
  const a = useAuth();
  const [prog, setProg] = useState<ProgramaClave>('formacion');
  const [clave, setClave] = useState(CURSOS_MAPA[0].clave);
  const [clase, setClase] = useState<string | undefined>();
  if (!a.esEquipo) return <Navigate to="/academia/" replace />;
  const cursos = cursosDe(prog);
  const curso = cursos.find((c) => c.clave === clave) ?? cursos[0];
  const van = clasesEn(curso, prog);
  const fuera = curso.clases.map((_, i) => i + 1).filter((n) => !van.includes(n));
  const elegir = (k: string) => { setClave(k); setClase(undefined); };
  const fila = (n: number, i: number | null) => {
    const t = curso.clases[n - 1];
    return (
      <li key={n}><button type="button" onClick={() => setClase(clase === t ? undefined : t)} aria-pressed={clase === t} className={`flex w-full items-start gap-3 rounded-[14px] px-3 py-2 text-left !font-sans text-[16px] leading-snug ${clase === t ? 'bg-ink text-paper' : 'hover:bg-ink/5'} ${i === null ? 'opacity-50' : ''}`}><span className="mono w-6 flex-none text-[13px] leading-[1.6]">{i ?? '–'}</span>{t}</button></li>
    );
  };
  return (
    <div className="wrap pb-[12svh] pt-6 lg:pt-8">
      <Titulo>Mapa de programas</Titulo>
      <p className="mt-3 max-w-[64ch] text-body text-ink-2">Cada curso y cada clase existe una sola vez. Elegí un programa para ver qué muestra, en qué orden y qué pide entregar. Sale de la planilla para formadores.</p>
      <div className="seg mt-7" role="radiogroup" aria-label="Programa">
        {CLAVES.map((k) => <button key={k} type="button" role="radio" aria-checked={prog === k} onClick={() => { setProg(k); setClase(undefined); }} className="seg-btn">{PROGRAMAS[k].corto}</button>)}
      </div>
      <p className="mt-4 text-small text-ink-2">{PROGRAMAS[prog].nombre} · {cursos.length} cursos · {PROGRAMAS[prog].duracion}</p>
      <div className="mt-8 grid grid-cols-12 gap-x-10 gap-y-10">
        <ol className="col-span-12 grid content-start gap-1 lg:col-span-5">
          {cursos.map((c, i) => (
            <li key={c.clave}><button type="button" onClick={() => elegir(c.clave)} aria-pressed={c === curso} className={`flex w-full items-center gap-4 rounded-[18px] px-4 py-3 text-left ${c === curso ? 'bg-ink text-paper' : 'hover:bg-ink/5'}`}>
              <span className="mono text-[13px]">{i + 1}</span>
              <span className="flex-1"><span className="block text-[17px] font-semibold leading-snug">{c.titulo}</span><span className={`block font-sans text-[14px] ${c === curso ? 'text-paper/75' : 'text-ink-2'}`}>{clasesEn(c, prog).length} de {c.clases.length} clases · en {CLAVES.filter((k) => c.en[k]).map((k) => PROGRAMAS[k].corto).join(', ')}</span></span>
            </button></li>
          ))}
        </ol>
        <div className="col-span-12 lg:col-span-7">
          <h2 className="font-display text-[clamp(20px,1.8vw,26px)] font-semibold">{curso.titulo}</h2>
          {curso.en[prog]?.nota && <p className="mt-2 text-small text-accent-ink">Para definir: {curso.en[prog]!.nota}</p>}
          <ol className="mt-4 grid gap-x-6 md:grid-cols-2">{van.map((n, i) => fila(n, i + 1))}</ol>
          {fuera.length > 0 && <><p className="mt-6 text-small text-ink-2">Existen, pero este programa no las muestra:</p><ol className="mt-2 grid gap-x-6 md:grid-cols-2">{fuera.map((n) => fila(n, null))}</ol></>}
        </div>
      </div>
      <section className="mt-12">
        <h2 className="mb-1 font-display text-[clamp(20px,1.8vw,26px)] font-semibold">{clase ? `“${clase}” en cada programa` : 'Este curso en cada programa'}</h2>
        <p className="mb-5 text-small text-ink-2">Estas son las cajas que van debajo de la clase. {clase ? 'Tocá la clase de nuevo para ver el curso entero.' : 'Tocá una clase para ver sus cajas.'}</p>
        <CajasPrograma curso={curso} programas={CLAVES} clase={clase} />
      </section>
    </div>
  );
}
