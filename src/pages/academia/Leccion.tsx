// Clase: el video entra enseguida en pantalla. Al marcarla como completada pasa sola a la siguiente.
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, LifeBuoy, List } from 'lucide-react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../lib/auth';
import { CLAVES, cursoDelMapa, programaDelMapa, type ProgramaClave } from '../../content/programas';
import { CURSO_SEL, pct, porRuta, rutaClase, rutaCurso, type CursoBase } from './datos';
import { limpiarClase } from './clase-html';
import { CajasPrograma } from './CajasPrograma';
import { Aviso, Cargando, Progreso, useProporcion, Video, Volver } from './ui';

type Lec = { id: string; slug: string; titulo: string; orden: number };
type LecDet = Lec & { contenido: string; video_proveedor: 'vimeo' | 'youtube' | null; video_id: string | null };

export default function Leccion() {
  const { curso: rutaC, leccion: rutaL } = useParams();
  const a = useAuth();
  const ir = useNavigate();
  const [cargando, setCargando] = useState(true);
  const [curso, setCurso] = useState<CursoBase | null>(null);
  const [lecs, setLecs] = useState<Lec[]>([]);
  const [lec, setLec] = useState<LecDet | null>(null);
  const [hechas, setHechas] = useState(new Set<string>());
  const [mios, setMios] = useState<ProgramaClave[]>([]);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState(false);
  const [temario, setTemario] = useState(false);

  useEffect(() => {
    if (!a.perfil || !rutaC || !rutaL) return;
    const yo = a.perfil.id;
    let vivo = true;
    setTemario(false); setError(false);
    (async () => {
      const { data: cs } = await supabase.from('cursos').select(CURSO_SEL);
      const c = porRuta((cs ?? []) as unknown as CursoBase[], rutaC);
      if (!c) { if (vivo) { setCurso(null); setCargando(false); } return; }
      const [{ data: l }, { data: p }, { data: ins }] = await Promise.all([
        supabase.from('lecciones').select('id,slug,titulo,orden').eq('curso_id', c.id).order('orden'),
        supabase.from('progreso').select('leccion_id').eq('perfil_id', yo).eq('completada', true),
        supabase.from('inscripciones').select('programa:programas(nombre)').eq('perfil_id', yo).in('estado', ['activa', 'completada']),
      ]);
      const lista = (l ?? []) as Lec[];
      const esta = porRuta(lista, rutaL);
      const { data: d } = esta ? await supabase.from('lecciones').select('id,slug,titulo,orden,contenido,video_proveedor,video_id').eq('id', esta.id).maybeSingle() : { data: null };
      if (!vivo) return;
      setCurso(c); setLecs(lista); setLec((d as LecDet | null) ?? null);
      setHechas(new Set((p ?? []).map((x: { leccion_id: string }) => x.leccion_id)));
      setMios(CLAVES.filter((k) => ((ins ?? []) as unknown as { programa: { nombre: string } | null }[]).some((x) => x.programa && programaDelMapa(x.programa.nombre) === k)));
      setCargando(false);
      if (d) {
        // "Retomá donde dejaste" + última vista
        const ahora = new Date().toISOString();
        void supabase.from('ultima_leccion').upsert({ perfil_id: yo, curso_id: c.id, leccion_id: (d as LecDet).id, vista_en: ahora }).then();
        void supabase.from('progreso').upsert({ perfil_id: yo, leccion_id: (d as LecDet).id, ultima_vista: ahora }, { onConflict: 'perfil_id,leccion_id' }).then();
      }
    })();
    return () => { vivo = false; };
  }, [a.perfil, rutaC, rutaL]);

  const soporte = curso && lec ? `/academia/soporte/?curso=${encodeURIComponent(curso.titulo)}&clase=${encodeURIComponent(lec.titulo)}` : '/academia/soporte/';
  const cont = useMemo(() => (curso && lec ? limpiarClase(lec.contenido, { curso: rutaCurso(curso), soporte }) : null), [curso, lec, soporte]);
  const texto = useProporcion(cont?.html ?? '');
  const interno = useMemo(() => ({ __html: cont?.html ?? '' }), [cont]);

  if (cargando) return <Cargando />;
  if (!curso || !lec || !cont) return <div className="wrap py-8"><Volver href={curso ? rutaCurso(curso) : '/academia/'} texto={curso?.titulo ?? 'Mis programas'} /><div className="mt-6"><Aviso titulo="No podés ver esta clase">Puede que todavía no esté liberada o que sea parte de un programa al que no tenés acceso.</Aviso></div></div>;

  const i = lecs.findIndex((x) => x.id === lec.id);
  const prev = lecs[i - 1], next = lecs[i + 1];
  const hecha = hechas.has(lec.id);
  const video = lec.video_id ? (lec.video_proveedor === 'youtube' ? `https://www.youtube-nocookie.com/embed/${lec.video_id}` : `https://player.vimeo.com/video/${lec.video_id}`) : cont.video;
  const mapa = cursoDelMapa(curso.titulo);
  const verEn = mapa ? (mapa.copia ? [mapa.copia] : a.esEquipo ? CLAVES : mios.filter((k) => mapa.curso.en[k])) : [];

  const marcar = async (completada: boolean) => {
    setGuardando(true); setError(false);
    const ahora = new Date().toISOString();
    const { error: err } = await supabase.from('progreso').upsert({ perfil_id: a.perfil!.id, leccion_id: lec.id, completada, completada_en: completada ? ahora : null, ultima_vista: ahora }, { onConflict: 'perfil_id,leccion_id' });
    setGuardando(false);
    if (err) { setError(true); return; }
    const s = new Set(hechas);
    if (completada) s.add(lec.id); else s.delete(lec.id);
    setHechas(s);
    if (completada) ir(next ? rutaClase(curso, next) : rutaCurso(curso));
  };

  const Temario = (
    <nav aria-label="Temario del curso">
      <Progreso valor={pct(lecs.filter((x) => hechas.has(x.id)).length, lecs.length)} />
      <ol className="mt-3">
        {lecs.map((x, n) => {
          const ok = hechas.has(x.id), actual = x.id === lec.id;
          return (
            <li key={x.id}>
              <Link to={rutaClase(curso, x)} aria-current={actual ? 'page' : undefined} className={`flex items-start gap-3 rounded-[14px] px-3 py-2 text-[15px] leading-snug ${actual ? 'bg-ink text-paper' : 'hover:bg-ink/5'}`}>
                <span className={`grid h-6 w-6 flex-none place-items-center rounded-full text-[11px] ${ok ? 'bg-accent text-ink' : actual ? 'mono text-paper/70 shadow-[inset_0_0_0_1px_rgba(255,255,255,.4)]' : 'mono text-ink-3 shadow-[inset_0_0_0_1px_var(--line-2)]'}`}>{ok ? <Check size={13} aria-label="Completada" /> : n + 1}</span>
                <span className="pt-0.5">{x.titulo}</span>
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );

  return (
    <div className="wrap grid grid-cols-12 gap-x-8 pb-[12svh] pt-2">
      <aside className="col-span-3 hidden lg:block"><div className="sticky top-16 max-h-[calc(100svh-5rem)] overflow-y-auto pb-4 pr-2" data-lenis-prevent><div className="mb-3"><Volver href={rutaCurso(curso)} texto={curso.titulo} /></div>{Temario}</div></aside>

      <article className="col-span-12 lg:col-span-9">
        <div className="flex items-center justify-between gap-4 lg:hidden">
          <Volver href={rutaCurso(curso)} texto="Volver al curso" />
          <button type="button" onClick={() => setTemario(!temario)} className="ac-link !px-3" aria-expanded={temario}><List size={17} aria-hidden className="mr-2" /> Temario</button>
        </div>
        {temario && <div className="ac-caja mb-4 !p-4 lg:hidden">{Temario}</div>}
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h1 className="font-display text-[clamp(21px,1.9vw,30px)] font-semibold leading-tight tracking-[-0.015em]">{lec.titulo}</h1>
          <p className="mono text-[13px] text-ink-3">Clase {i + 1} de {lecs.length}</p>
        </div>

        {video && <Video src={video} titulo={lec.titulo} />}
        <div ref={texto}>{cont.html && <div className="ac-texto mx-auto mt-8 max-w-[820px]" dangerouslySetInnerHTML={interno} />}</div>

        <div className="mx-auto mt-10 max-w-[820px] text-center">
          {!hecha && <p className="text-[16px] text-ink-2">No olvides marcarla como completada cuando termines tu trabajo, así seguís avanzando a la siguiente clase.</p>}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            {prev && <Link to={rutaClase(curso, prev)} className="btn btn-ghost btn-chico"><ArrowLeft size={16} aria-hidden /> Anterior</Link>}
            {!hecha && <button type="button" onClick={() => marcar(true)} disabled={guardando} className="btn btn-primary btn-chico max-sm:order-first max-sm:w-full"><Check size={17} aria-hidden /> {guardando ? 'Guardando…' : 'Marcar como completado'}</button>}
            {next ? <Link to={rutaClase(curso, next)} className={`btn btn-chico ${hecha ? 'btn-primary' : 'btn-ghost'}`}>Siguiente <ArrowRight size={16} aria-hidden /></Link>
              : <Link to={rutaCurso(curso)} className="btn btn-ghost btn-chico">Volver al curso</Link>}
          </div>
          {hecha && <p className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 text-[15px] text-accent-ink"><Check size={16} aria-hidden /> Clase completada <button type="button" onClick={() => marcar(false)} disabled={guardando} className="text-ink-2 underline underline-offset-4">Desmarcar</button></p>}
          {error && <p role="alert" className="mt-3 text-small text-error">No se pudo guardar. Revisá tu conexión y probá de nuevo.</p>}
          <Link to={soporte} className="mt-10 inline-flex items-center gap-4 rounded-[22px] bg-ink px-6 py-4 text-left text-paper transition-colors hover:bg-ink-soft">
            <LifeBuoy size={26} aria-hidden className="flex-none text-accent" />
            <span><span className="block font-display text-[17px] font-semibold">¿Tenés una pregunta sobre esta clase?</span><span className="block text-[15px] text-paper/75">Escribinos a soporte</span></span>
          </Link>
        </div>

        {mapa && verEn.length > 0 && (
          <section className="mt-14">
            <h2 className="mb-4 font-display text-[20px] font-semibold">{verEn.length > 1 ? 'Esta clase en cada programa' : 'Esta clase en tu programa'}</h2>
            <CajasPrograma curso={mapa.curso} programas={verEn} clase={lec.titulo} />
          </section>
        )}
      </article>
    </div>
  );
}
