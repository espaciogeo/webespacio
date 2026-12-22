// Página de un curso: a la izquierda título, avance y botón; a la derecha el video. Abajo, temario y todo lo que hace falta.
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Download } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import { necesitasPara } from '../../content/academia';
import { cursoDelMapa } from '../../content/programas';
import { CURSO_SEL, pct, porRuta, rutaClase, rutaCurso, type CursoBase } from './datos';
import { limpiarCurso } from './clase-html';
import { NivelCaja } from './CajasPrograma';
import { Aviso, Cargando, Progreso, Semilla, Subtitulo, Video, Volver } from './ui';

type CursoDet = CursoBase & { descripcion: string | null };
type Lec = { id: string; slug: string; titulo: string; orden: number };
type Material = { id: string; titulo: string; url_externa: string | null };

export default function Curso() {
  const { curso: ruta } = useParams();
  const a = useAuth();
  const [cargando, setCargando] = useState(true);
  const [curso, setCurso] = useState<CursoDet | null>(null);
  const [lecs, setLecs] = useState<Lec[]>([]);
  const [hechas, setHechas] = useState(new Set<string>());
  const [ultima, setUltima] = useState<string | null>(null);
  const [materiales, setMateriales] = useState<Material[]>([]);

  useEffect(() => {
    if (!a.perfil || !ruta) return;
    const yo = a.perfil.id;
    let vivo = true;
    setCargando(true);
    (async () => {
      const { data: cs } = await supabase.from('cursos').select(`${CURSO_SEL},descripcion`);
      const c = porRuta((cs ?? []) as unknown as CursoDet[], ruta);
      if (!c) { if (vivo) { setCurso(null); setCargando(false); } return; }
      const [{ data: l }, { data: p }, { data: u }, { data: m }] = await Promise.all([
        supabase.from('lecciones').select('id,slug,titulo,orden').eq('curso_id', c.id).order('orden'),
        supabase.from('progreso').select('leccion_id').eq('perfil_id', yo).eq('completada', true),
        supabase.from('ultima_leccion').select('leccion_id').eq('perfil_id', yo).eq('curso_id', c.id).maybeSingle(),
        supabase.from('materiales').select('id,titulo,url_externa').eq('curso_id', c.id).order('orden'),
      ]);
      if (!vivo) return;
      setCurso(c);
      setLecs((l ?? []) as Lec[]);
      setHechas(new Set((p ?? []).map((x: { leccion_id: string }) => x.leccion_id)));
      setUltima((u as { leccion_id: string } | null)?.leccion_id ?? null);
      setMateriales(((m ?? []) as Material[]).filter((x) => x.url_externa));
      setCargando(false);
    })();
    return () => { vivo = false; };
  }, [a.perfil, ruta]);

  const mapa = curso ? cursoDelMapa(curso.titulo) : null;
  const niveles = mapa ? mapa.curso.en[mapa.copia ?? 'formacion']?.niveles ?? [] : [];
  const texto = useMemo(() => curso && limpiarCurso(curso.descripcion ?? '', { curso: rutaCurso(curso), soporte: `/academia/soporte/?curso=${encodeURIComponent(curso.titulo)}` }, niveles.length > 0), [curso, niveles.length]);

  if (cargando) return <Cargando />;
  if (!curso || !texto) return <div className="wrap py-8"><Volver href="/academia/" texto="Mis programas" /><div className="mt-6"><Aviso titulo="No encontramos este curso">Puede que el link esté mal o que todavía no tengas acceso.</Aviso></div></div>;

  const total = lecs.length;
  const n = lecs.filter((l) => hechas.has(l.id)).length;
  const vista = lecs.find((l) => l.id === ultima);
  const sigue = (vista && !hechas.has(vista.id) ? vista : null) ?? lecs.find((l) => !hechas.has(l.id)) ?? lecs[0];

  return (
    <div className="wrap pb-[12svh] pt-3">
      <Volver href="/academia/" texto="Mis programas" />
      <section className="mt-3 grid grid-cols-12 items-center gap-x-10 gap-y-8">
        <div className="col-span-12 lg:col-span-5">
          {curso.estado !== 'publicado' && <p className="kicker mb-3">Borrador</p>}
          <h1 className="font-display font-semibold leading-[1.06] tracking-[-0.025em]" style={{ fontSize: 'clamp(30px, 3.1vw, 50px)' }}>{curso.titulo}</h1>
          <p className="mono mt-4 text-[13px] text-ink-3">{total} clases · {n} completadas</p>
          {total > 0 && <div className="mt-3 max-w-[380px]"><Progreso valor={pct(n, total)} /></div>}
          {sigue && <Link to={rutaClase(curso, sigue)} className="btn btn-primary btn-chico mt-6">{n === total ? 'Repasar el curso' : n === 0 && !vista ? 'Empezar el curso' : 'Continuar'} <ArrowRight size={17} aria-hidden /></Link>}
        </div>
        <div className="col-span-12 lg:col-span-7">
          {texto.video ? <Video src={texto.video} titulo={`Presentación de ${curso.titulo}`} />
            : <div className="aspect-video overflow-hidden rounded-[22px]">{curso.imagen?.ruta ? <img src={curso.imagen.ruta} alt="" className="h-full w-full object-cover" /> : <Semilla />}</div>}
        </div>
      </section>

      <section className="mt-14 grid grid-cols-12 gap-x-12 gap-y-14">
        <div className="col-span-12 lg:col-span-7">
          <Subtitulo>Temario</Subtitulo>
          {total === 0 ? <div className="mt-5"><Aviso titulo="Este curso todavía no tiene clases" /></div> : (
            <ol className="mt-4 grid gap-0.5">
              {lecs.map((l, i) => {
                const ok = hechas.has(l.id);
                return (
                  <li key={l.id}>
                    <Link to={rutaClase(curso, l)} className="group flex min-h-[54px] items-center gap-4 rounded-[16px] px-3 py-2 hover:bg-ink/5">
                      <span className={`grid h-8 w-8 flex-none place-items-center rounded-full text-[13px] ${ok ? 'bg-accent text-ink' : 'mono text-ink-3 shadow-[inset_0_0_0_1px_var(--line-2)]'}`}>{ok ? <Check size={15} aria-label="Completada" /> : i + 1}</span>
                      <span className="flex-1 text-[17px] leading-snug">{l.titulo}</span>
                      {l.id === ultima && <span className="mono hidden text-[12px] text-accent-ink sm:inline">acá te quedaste</span>}
                    </Link>
                  </li>
                );
              })}
            </ol>
          )}
          {texto.html && <div className="mt-14"><Subtitulo>Sobre este curso</Subtitulo><div className="ac-texto mt-4 max-w-[68ch] !text-[17px]" dangerouslySetInnerHTML={{ __html: texto.html }} /></div>}
        </div>
        <aside className="col-span-12 grid content-start gap-10 lg:col-span-5">
          {materiales.length > 0 && (
            <div>
              <Subtitulo>Materiales</Subtitulo>
              <ul className="mt-4 grid gap-2">
                {materiales.map((m) => <li key={m.id}><a href={m.url_externa!} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 rounded-[16px] px-4 py-3.5 text-[16px] font-medium leading-snug shadow-[inset_0_0_0_1px_var(--line-2)] transition-shadow hover:shadow-[inset_0_0_0_1.5px_var(--ink)]"><Download size={18} aria-hidden className="flex-none" /> {m.titulo}</a></li>)}
              </ul>
            </div>
          )}
          {niveles.length > 0 && (
            <div>
              <Subtitulo>Qué vas a entregar</Subtitulo>
              {mapa?.curso.tp && <p className="mt-2 text-small text-ink-2">{mapa.curso.tp}{niveles.length > 1 ? ': elegís el nivel según el certificado que busques' : ''}</p>}
              <div className="mt-3 grid gap-3">{niveles.map((x) => <div key={x.nombre} className="ac-caja !py-3"><NivelCaja n={x} /></div>)}</div>
            </div>
          )}
          <div>
            <Subtitulo>Qué necesitás</Subtitulo>
            <ul className="ac-lista mt-4">{necesitasPara(curso.titulo).map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div><Subtitulo>¿Tenés una duda?</Subtitulo><Link to={`/academia/soporte/?curso=${encodeURIComponent(curso.titulo)}`} className="btn btn-ghost btn-chico mt-4">Escribir a soporte</Link></div>
        </aside>
      </section>
    </div>
  );
}
