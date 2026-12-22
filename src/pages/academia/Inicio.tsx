// Inicio de la plataforma: saludo, frase según el avance, retomar y mis programas.
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, MessageCircle, Search } from 'lucide-react';
import { useAuth, primerNombre } from '../../lib/auth';
import { fraseDe } from '../../content/academia';
import { fecha, pct, rutaClase, useRecorrido, type Programa } from './datos';
import { Aviso, Cargando, CursoCard, Flor, Progreso, Subtitulo, Titulo } from './ui';

function BloquePrograma({ p, abierto: inicial }: { p: Programa; abierto: boolean }) {
  const [abierto, setAbierto] = useState(inicial);
  return (
    <section className="mt-10">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <button type="button" onClick={() => setAbierto(!abierto)} aria-expanded={abierto} className="flex items-center gap-3 text-left">
          <h3 className="font-display text-[clamp(22px,2vw,30px)] font-semibold leading-tight">{p.nombre}</h3>
          <ChevronDown size={22} aria-hidden className={`flex-none transition-transform ${abierto ? 'rotate-180' : ''}`} />
        </button>
        <div className="flex flex-wrap items-center gap-4">
          <div className="w-44"><Progreso valor={pct(p.hechas, p.total)} /></div>
          {p.cohorte?.whatsapp_url && <a href={p.cohorte.whatsapp_url} target="_blank" rel="noopener" className="btn btn-ghost btn-chico"><MessageCircle size={17} aria-hidden /> {p.cohorte.whatsapp_nombre || 'Grupo de WhatsApp'}</a>}
        </div>
      </div>
      {(p.cohorte || p.estado === 'pausada' || p.hasta) && (
        <p className="mono mt-2 text-[13px] text-ink-3">{[p.cohorte && `Cohorte ${p.cohorte.nombre}`, p.estado === 'pausada' ? 'acceso pausado' : p.hasta && `acceso hasta el ${fecha(p.hasta)}`].filter(Boolean).join(' · ')}</p>
      )}
      {abierto && <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{p.cursos.map((c) => <CursoCard key={c.id} c={c} />)}</div>}
    </section>
  );
}

export default function Inicio() {
  const a = useAuth();
  const r = useRecorrido();
  const [q, setQ] = useState('');
  const [borradores, setBorradores] = useState(false);
  const filtrados = useMemo(() => {
    const t = q.trim().toLowerCase();
    return r.todos.filter((c) => (borradores || c.estado === 'publicado') && (!t || c.titulo.toLowerCase().includes(t)));
  }, [r.todos, q, borradores]);

  if (r.cargando) return <Cargando texto="Preparando tu espacio…" />;
  const nombre = primerNombre(a.perfil);
  const frase = fraseDe({ ingresos: a.perfil?.cantidad_ingresos ?? 0, total: r.total, hechas: r.hechas, semana: r.semana, diasSinVer: r.ultima ? Math.floor((Date.now() - +new Date(r.ultima.vista_en)) / 86400000) : null });
  const principal = r.programas[0];
  const { leccion, curso } = r.ultima ?? {};

  return (
    <div className="wrap pb-[12svh] pt-6 lg:pt-8">
      <section className="grid grid-cols-12 items-center gap-x-6 gap-y-8">
        <div className="col-span-12 md:col-span-8">
          <Titulo>{nombre ? `Hola, ${nombre}` : 'Hola'}</Titulo>
          {a.perfil?.ultimo_ingreso && <p className="mono mt-3 text-[13px] text-ink-3">Último ingreso: {fecha(a.perfil.ultimo_ingreso)}</p>}
          <p className="mt-5 max-w-[44ch] text-lead text-ink-2">{frase}</p>
          {leccion && curso ? (
            <Link to={rutaClase(curso, leccion)} className="group mt-8 flex max-w-[640px] flex-wrap items-center justify-between gap-5 rounded-[24px] bg-ink p-6 text-paper">
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] text-paper/70">Retomá donde dejaste</span>
                <span className="mt-1 block font-display text-[20px] font-semibold leading-tight">{leccion.titulo}</span>
                <span className="mt-1 block text-[15px] text-paper/70">{curso.titulo}</span>
              </span>
              <span className="btn btn-primary btn-chico">Continuar <ArrowRight size={17} aria-hidden /></span>
            </Link>
          ) : !nombre && <Link to="/academia/perfil/" className="btn btn-ghost btn-chico mt-7">Completá tu nombre</Link>}
        </div>
        {principal && (
          <Link to="/academia/recorrido/" className="col-span-12 mx-auto block w-[min(260px,70%)] text-center md:col-span-4" aria-label="Ver mi recorrido">
            <Flor cursos={principal.cursos} className="w-full" />
            <span className="mt-3 block text-[15px] text-ink-2">{principal.hechas} de {principal.total} clases trazadas</span>
          </Link>
        )}
      </section>

      <div className="mt-[8svh]"><Subtitulo>Mis programas</Subtitulo></div>
      {r.programas.length === 0 ? (
        <div className="mt-6"><Aviso titulo="Todavía no tenés programas activos">Si ya te inscribiste y no ves tu programa, <Link className="underline" to="/academia/soporte/">escribinos a soporte</Link>.</Aviso></div>
      ) : r.programas.map((p, i) => <BloquePrograma key={p.id} p={p} abierto={i === 0} />)}

      {a.esEquipo && (
        <section className="mt-[12svh]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div><Subtitulo>Todos los cursos</Subtitulo><p className="mt-1 text-small text-ink-2">Solo lo ve el equipo · {filtrados.length} cursos</p></div>
            <div className="flex flex-wrap items-center gap-4">
              <label className="relative">
                <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-3" aria-hidden />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar curso" aria-label="Buscar curso" className="ac-campo !w-[min(280px,80vw)] !min-h-[44px] !pl-11" />
              </label>
              <label className="flex min-h-11 items-center gap-2 text-small text-ink-2"><input type="checkbox" checked={borradores} onChange={(e) => setBorradores(e.target.checked)} className="h-5 w-5 accent-[#094372]" /> Ver borradores</label>
            </div>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filtrados.map((c) => <CursoCard key={c.id} c={c} />)}</div>
        </section>
      )}
    </div>
  );
}
