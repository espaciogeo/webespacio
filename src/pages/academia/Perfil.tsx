// Mi perfil: datos personales (los que la base deja editar), contraseña y programas.
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { refrescarPerfil, useAuth } from '../../lib/auth';
import { fecha, useRecorrido } from './datos';
import { Subtitulo, Titulo } from './ui';

type Estado = { ok: boolean; texto: string } | null;
const Mensaje = ({ e }: { e: Estado }) => (e ? <p role={e.ok ? 'status' : 'alert'} className={`text-small ${e.ok ? 'text-accent-ink' : 'text-error'}`}>{e.texto}</p> : null);

export default function Perfil() {
  const a = useAuth();
  const r = useRecorrido();
  const p = a.perfil;
  const [f, setF] = useState({ nombre: '', apellido: '', telefono: '', pais: '', ciudad: '' });
  const [guardando, setGuardando] = useState(false);
  const [msg, setMsg] = useState<Estado>(null);
  const [clave, setClave] = useState({ una: '', dos: '' });
  const [msgClave, setMsgClave] = useState<Estado>(null);
  useEffect(() => { if (p) setF({ nombre: p.nombre, apellido: p.apellido, telefono: p.telefono ?? '', pais: p.pais ?? '', ciudad: p.ciudad ?? '' }); }, [p]);
  useEffect(() => { if (location.hash === '#contrasena') document.getElementById('contrasena')?.scrollIntoView(); }, []);
  if (!p) return null;

  const guardar = async (e: React.FormEvent) => {
    e.preventDefault();
    setGuardando(true); setMsg(null);
    const v = (s: string) => s.trim() || null;
    const { error } = await supabase.from('perfiles').update({ nombre: f.nombre.trim(), apellido: f.apellido.trim(), telefono: v(f.telefono), pais: v(f.pais), ciudad: v(f.ciudad) }).eq('id', p.id);
    if (!error) await refrescarPerfil();
    setMsg(error ? { ok: false, texto: 'No se pudo guardar. Probá de nuevo.' } : { ok: true, texto: 'Cambios guardados.' });
    setGuardando(false);
  };
  const cambiar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (clave.una.length < 8) { setMsgClave({ ok: false, texto: 'Tiene que tener 8 caracteres o más.' }); return; }
    if (clave.una !== clave.dos) { setMsgClave({ ok: false, texto: 'Las dos contraseñas no son iguales.' }); return; }
    const { error } = await supabase.auth.updateUser({ password: clave.una });
    setMsgClave(error ? { ok: false, texto: 'No se pudo cambiar. Salí, volvé a entrar y probá de nuevo.' } : { ok: true, texto: 'Contraseña cambiada.' });
    if (!error) setClave({ una: '', dos: '' });
  };
  const campo = (k: keyof typeof f, t: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <label className="grid gap-2"><span className="text-small text-ink-2">{t}</span><input value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} maxLength={120} className="ac-campo" {...extra} /></label>
  );
  return (
    <div className="wrap pb-[12svh] pt-6 lg:pt-8">
      <Titulo>Mi perfil</Titulo>
      <div className="mt-10 grid grid-cols-12 gap-x-12 gap-y-14">
        <form onSubmit={guardar} className="col-span-12 lg:col-span-7">
          <Subtitulo>Mis datos</Subtitulo>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {campo('nombre', 'Nombre', { required: true, autoComplete: 'given-name' })}
            {campo('apellido', 'Apellido', { autoComplete: 'family-name' })}
            <label className="grid gap-2 sm:col-span-2"><span className="text-small text-ink-2">Email (es tu usuario para entrar)</span><input value={p.email} disabled className="ac-campo" /></label>
            {campo('telefono', 'WhatsApp, con código de país', { type: 'tel', autoComplete: 'tel' })}
            {campo('pais', 'País', { autoComplete: 'country-name' })}
            {campo('ciudad', 'Ciudad', { autoComplete: 'address-level2' })}
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4"><button className="btn btn-primary btn-chico" disabled={guardando}>{guardando ? 'Guardando…' : 'Guardar cambios'}</button><Mensaje e={msg} /></div>
        </form>
        <div className="col-span-12 grid content-start gap-14 lg:col-span-5">
          <section>
            <Subtitulo>Mis programas</Subtitulo>
            <ul className="mt-5 grid gap-4">
              {r.programas.map((x) => <li key={x.id}><p className="text-[17px] text-ink">{x.nombre}</p><p className="mono text-[12px] text-ink-3">{[x.desde && `desde el ${fecha(x.desde)}`, x.hasta ? `hasta el ${fecha(x.hasta)}` : null, x.estado].filter(Boolean).join(' · ')}</p></li>)}
              {!r.cargando && !r.programas.length && <li className="text-small text-ink-2">Todavía no tenés programas. <Link to="/academia/soporte/" className="underline">Escribinos</Link>.</li>}
            </ul>
          </section>
          <form onSubmit={cambiar} id="contrasena" className="scroll-mt-28">
            <Subtitulo>Contraseña</Subtitulo>
            <div className="mt-5 grid gap-4">
              <input type="password" required autoComplete="new-password" aria-label="Contraseña nueva" placeholder="Contraseña nueva" value={clave.una} onChange={(e) => setClave({ ...clave, una: e.target.value })} className="ac-campo" />
              <input type="password" required autoComplete="new-password" aria-label="Repetila" placeholder="Repetila" value={clave.dos} onChange={(e) => setClave({ ...clave, dos: e.target.value })} className="ac-campo" />
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-4"><button className="btn btn-ghost btn-chico">Cambiar contraseña</button><Mensaje e={msgClave} /></div>
          </form>
        </div>
      </div>
    </div>
  );
}
