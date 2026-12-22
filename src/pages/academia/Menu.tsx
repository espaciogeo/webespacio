// Menú propio de la plataforma. Reemplaza al del sitio apenas la persona entra. En cursos y clases va más chico.
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { KeyRound, LogOut, Menu as MenuIcono, X } from 'lucide-react';
import { useAuth, nombreDe, primerNombre } from '../../lib/auth';

const FIJAS = ['recorrido', 'perfil', 'soporte', 'mapa'];

export function Menu() {
  const a = useAuth();
  const { pathname } = useLocation();
  const [abierto, setAbierto] = useState(false);
  useEffect(() => setAbierto(false), [pathname]);
  const parte = pathname.split('/').filter(Boolean)[1] ?? '';
  const enCurso = !!parte && !FIJAS.includes(parte);
  const items = [
    { a: '/academia/', t: 'Mis programas', on: !parte || enCurso },
    { a: '/academia/recorrido/', t: 'Mi recorrido', on: parte === 'recorrido' },
    { a: '/academia/perfil/', t: 'Mi perfil', on: parte === 'perfil' },
    { a: '/academia/soporte/', t: 'Soporte', on: parte === 'soporte' },
    ...(a.esEquipo ? [{ a: '/academia/mapa/', t: 'Mapa', on: parte === 'mapa' }] : []),
  ];
  const links = items.map((x) => <li key={x.a}><Link to={x.a} aria-current={x.on ? 'page' : undefined} className={`ac-link ${x.on ? 'is-aca' : ''}`}>{x.t}</Link></li>);
  return (
    <header className="ac-menu">
      <nav aria-label="Plataforma" className={`wrap flex items-center justify-between gap-4 ${enCurso ? 'h-14' : 'h-[72px]'}`}>
        <Link to="/academia/" aria-label="Mis programas" className="flex-none"><img src="/img/logo.webp" alt="Espacio de Geometría Sagrada" width={220} height={68} className={`w-auto ${enCurso ? 'h-7' : 'h-9'}`} /></Link>
        <ul className="hidden items-center gap-1 lg:flex">{links}</ul>
        <div className="flex items-center gap-1">
          <Link to="/academia/perfil/" className="ac-link max-w-[220px] !px-3" title={nombreDe(a.perfil)}>
            <span className="truncate">{nombreDe(a.perfil) === a.perfil?.email ? 'Completá tu nombre' : <><span className="lg:hidden">{primerNombre(a.perfil)}</span><span className="hidden lg:inline">{nombreDe(a.perfil)}</span></>}</span>
          </Link>
          <Link to="/academia/perfil/#contrasena" className="ac-icono hidden sm:grid" aria-label="Cambiar contraseña" title="Cambiar contraseña"><KeyRound size={18} aria-hidden /></Link>
          <button type="button" onClick={() => a.salir()} className="ac-icono hidden sm:grid" aria-label="Salir" title="Salir"><LogOut size={18} aria-hidden /></button>
          <button type="button" onClick={() => setAbierto(!abierto)} aria-expanded={abierto} aria-controls="ac-movil" aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} className="ac-icono lg:hidden">{abierto ? <X size={22} aria-hidden /> : <MenuIcono size={22} aria-hidden />}</button>
        </div>
      </nav>
      <div id="ac-movil" hidden={!abierto} className="wrap absolute inset-x-0 top-full bg-paper pb-6 pt-2 shadow-[0_30px_40px_-30px_var(--shadow-strong)] lg:!hidden">
        <ul className="grid gap-1">{links}<li><button type="button" onClick={() => a.salir()} className="ac-link">Salir</button></li></ul>
      </div>
    </header>
  );
}
