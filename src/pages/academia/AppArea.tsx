// Área privada: ingreso y plataforma de alumnos. Todo lo de /academia/ lleva su propio menú (Menu.tsx).
import { useEffect } from 'react';
import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { useAuth } from '../../lib/auth';
import '../../styles/academia.css';
import { Cargando } from './ui';
import { Menu } from './Menu';
import Ingresar from './Ingresar';
import Inicio from './Inicio';
import Recorrido from './Recorrido';
import Perfil from './Perfil';
import Soporte from './Soporte';
import Mapa from './Mapa';
import Curso from './Curso';
import Leccion from './Leccion';

function Plataforma() {
  const a = useAuth();
  const loc = useLocation();
  useEffect(() => { if (!loc.hash) window.scrollTo(0, 0); }, [loc.pathname, loc.hash]);
  if (a.cargando) return <Cargando />;
  if (!a.session) return <Navigate to={`/ingresar/?volver=${encodeURIComponent(loc.pathname)}`} replace />;
  return <div className="min-h-[100svh]"><Menu /><Outlet /></div>;
}

export default function AppArea() {
  return (
    <Routes>
      <Route path="ingresar" element={<Ingresar />} />
      <Route path="academia" element={<Plataforma />}>
        <Route index element={<Inicio />} />
        <Route path="recorrido" element={<Recorrido />} />
        <Route path="perfil" element={<Perfil />} />
        <Route path="soporte" element={<Soporte />} />
        <Route path="mapa" element={<Mapa />} />
        <Route path=":curso" element={<Curso />} />
        <Route path=":curso/:leccion" element={<Leccion />} />
      </Route>
      <Route path="*" element={<Navigate to="/academia/" replace />} />
    </Routes>
  );
}
