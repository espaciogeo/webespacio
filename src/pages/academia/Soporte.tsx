// Soporte: la consulta sale de acá con el curso y la clase ya puestos. Usa el mismo camino que los formularios de la web
// (/api/contacto: anti-spam, Supabase, planilla "Consultas web" y aviso a info@; máximo 2 envíos por hora).
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { enviarFormulario, useAntiSpam } from '../../components/site/FormContacto';
import { MOTIVOS_SOPORTE } from '../../content/academia';
import { useAuth, nombreDe } from '../../lib/auth';
import { useRecorrido } from './datos';
import { Titulo } from './ui';

export default function Soporte() {
  const a = useAuth();
  const r = useRecorrido();
  const anti = useAntiSpam();
  const [params] = useSearchParams();
  const clase = params.get('clase') ?? '';
  const [curso, setCurso] = useState(params.get('curso') ?? '');
  const [motivo, setMotivo] = useState(clase ? MOTIVOS_SOPORTE[0] : '');
  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [estado, setEstado] = useState<'' | 'enviando' | 'ok' | 'limite' | 'verificacion' | 'error'>('');
  useEffect(() => { if (a.perfil?.nombre) setNombre(nombreDe(a.perfil)); }, [a.perfil]);
  const cursos = [...new Set([...(curso ? [curso] : []), ...r.programas.flatMap((p) => p.cursos.map((c) => c.titulo))])];

  const enviar = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!a.perfil || estado === 'enviando') return;
    const trampa = String(new FormData(e.currentTarget).get('sitio_web') ?? '');
    setEstado('enviando');
    const x = await enviarFormulario({
      tipo: 'consulta', formulario: 'Soporte de la plataforma', origen: `Soporte de la plataforma · ${motivo}`, nombre: nombre.trim(), email: a.perfil.email, mensaje,
      campos: [{ etiqueta: 'Motivo', valor: motivo }, { etiqueta: 'Curso', valor: curso }, { etiqueta: 'Clase', valor: clase }].filter((c) => c.valor),
      sitio_web: trampa, t: Date.now() - anti.inicio.current, token: anti.token.current,
    });
    setEstado(x);
    if (x !== 'ok') anti.reiniciar();
  };

  return (
    <div className="wrap pb-[12svh] pt-6 lg:pt-8">
      <Titulo>Soporte</Titulo>
      <p className="mt-3 max-w-[52ch] text-body text-ink-2">Contanos qué necesitás y te respondemos a <span className="text-ink">{a.perfil?.email}</span> en menos de 48 horas hábiles.</p>
      {estado === 'ok' ? (
        <div role="status" className="ac-caja mt-8 max-w-[640px]"><p className="font-display text-[22px] font-semibold">Recibimos tu consulta</p><p className="mt-2 text-body text-ink-2">Te respondemos por mail a la brevedad.</p>
          <button type="button" className="btn btn-ghost btn-chico mt-5" onClick={() => { setMensaje(''); setEstado(''); anti.reiniciar(); }}>Mandar otra consulta</button></div>
      ) : (
        <form onSubmit={enviar} className="relative mt-8 grid max-w-[760px] gap-5 sm:grid-cols-2">
          <label className="grid gap-2"><span className="text-small text-ink-2">¿Sobre qué es tu consulta?</span>
            <select required value={motivo} onChange={(e) => setMotivo(e.target.value)} className="ac-campo"><option value="" disabled>Elegí una opción</option>{MOTIVOS_SOPORTE.map((m) => <option key={m}>{m}</option>)}</select></label>
          <label className="grid gap-2"><span className="text-small text-ink-2">Curso (si corresponde)</span>
            <select value={curso} onChange={(e) => setCurso(e.target.value)} className="ac-campo"><option value="">Ninguno en particular</option>{cursos.map((c) => <option key={c}>{c}</option>)}</select></label>
          {clase && <p className="text-small text-ink-2 sm:col-span-2">Clase: <span className="text-ink">{clase}</span></p>}
          {!a.perfil?.nombre && <label className="grid gap-2 sm:col-span-2"><span className="text-small text-ink-2">Tu nombre</span><input required value={nombre} onChange={(e) => setNombre(e.target.value)} maxLength={120} className="ac-campo" /></label>}
          <label className="grid gap-2 sm:col-span-2"><span className="text-small text-ink-2">Tu consulta</span><textarea required rows={6} maxLength={4000} value={mensaje} onChange={(e) => setMensaje(e.target.value)} className="ac-campo" /></label>
          <anti.Trampa />
          <div ref={anti.caja} className="empty:hidden sm:col-span-2" />
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button className="btn btn-primary btn-chico" disabled={estado === 'enviando'}>{estado === 'enviando' ? 'Enviando…' : 'Enviar consulta'}</button>
            {estado === 'limite' && <p role="alert" className="text-small text-ink-2">Ya recibimos tus mensajes. Te respondemos en menos de 48 horas hábiles.</p>}
            {(estado === 'error' || estado === 'verificacion') && <p role="alert" className="text-small text-error">No pudimos enviarla. Esperá unos segundos y probá de nuevo, o escribinos a info@espaciodegeometriasagrada.com.</p>}
          </div>
        </form>
      )}
    </div>
  );
}
