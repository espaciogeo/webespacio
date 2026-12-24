import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import type { RouteData } from './types';
import { SiteLayout } from './components/site/SiteLayout';
import Home from './pages/Home';
import WpPage from './pages/WpPage';
import QueHacemos from './pages/QueHacemos';
import QuienesSomos from './pages/QuienesSomos';
import FormacionProfesional from './pages/FormacionProfesional';
import EspecializacionTerapias from './pages/EspecializacionTerapias';
import EspecializacionArmonizacion from './pages/EspecializacionArmonizacion';
import Experiencias from './pages/Experiencias';
import Formaciones from './pages/Formaciones';
import Archive from './pages/Archive';
import Article from './pages/Article';
import NotFound from './pages/NotFound';
import Collection from './pages/Collection';
import { formacionesIndex, ebooksIndex } from './content/colecciones';
import Ebooks from './pages/Ebooks';
import ClubGeometras from './pages/ClubGeometras';
import DescargaEbook from './pages/DescargaEbook';
import Checkout from './pages/Checkout';
import RetiroUruguay from './pages/RetiroUruguay';
import ConsultaRecibida from './pages/ConsultaRecibida';
import ClaseGracias from './pages/ClaseGracias';
import ClubBienvenida from './pages/ClubBienvenida';
import PagoConfirmado from './pages/PagoConfirmado';
import PostulaEspacio from './pages/PostulaEspacio';
import Productores from './pages/Productores';
import Newsletter from './pages/Newsletter';
import Arrepentimiento from './pages/Arrepentimiento';
import Legal from './pages/Legal';
import Temporal from './pages/Temporal';
import { MICROSITIO, esCarta } from './lib/micrositio';
import { LEGALES } from './content/legales';
import Embudo from './pages/Embudo';
import { embudoDe } from './content/embudos';
import Admision from './pages/Admision';
import Contacto from './pages/Contacto';
import Lectores from './pages/Lectores';
import Libro from './pages/Libro';
import ClaseNueva from './pages/ClaseNueva';
import TuRecomendacion from './pages/TuRecomendacion';
import PlataformaCerrada from './pages/PlataformaCerrada';

// La academia (con Supabase) se descarga solo cuando se entra a /ingresar o /academia.
// Cerrada en la web publicada (Pablo, 22/12/2026): en localhost se ve la plataforma; online, solo el aviso. Para abrirla: PLATAFORMA_ABIERTA = true.
const PLATAFORMA_ABIERTA = false;
const AppArea = import.meta.env.DEV || PLATAFORMA_ABIERTA ? lazy(() => import('./pages/academia/AppArea')) : PlataformaCerrada;

// Cada HTML prerenderizado trae sus datos; React Router resuelve la ruta y el tipo elige la plantilla.
function View({ data }: { data: RouteData }) {
  switch (data.type) {
    case 'home': return <Home latest={data.latest} />;
    case 'temporal': return <Temporal />;
    case 'clase': return <ClaseNueva />; // landing nueva (12/12/2026); la anterior queda en pages/ClaseGratuita.tsx
    case 'page': { const emb = embudoDe(data.page.path); if (emb) return <Embudo {...emb} />; } if (LEGALES[data.page.path]) return <Legal path={data.page.path} />; return data.page.path.startsWith('/lectores/') ? <Lectores path={data.page.path} /> : data.page.path === '/libro/' || data.page.path === '/libro/carta/' ? <Libro page={data.page} latest={data.latest} carta={esCarta(data.page.path)} /> : data.page.path === '/arrepentimiento/' ? <Arrepentimiento /> : data.page.path === '/contacto/' ? <Contacto page={data.page} /> : data.page.slug === 'que-hacemos' ? <QueHacemos page={data.page} latest={data.latest} /> : data.page.path === '/quienes-somos/' ? <QuienesSomos page={data.page} /> : data.page.path === '/formaciones/formacion-profesional/' ? <FormacionProfesional page={data.page} /> : data.page.path === '/formaciones/especializacion-en-terapias/' ? <EspecializacionTerapias page={data.page} /> : data.page.path === '/formaciones/armonizacion-de-espacios/' ? <EspecializacionArmonizacion page={data.page} /> : data.page.path === '/club-de-geometras/' || data.page.path === '/club-de-geometras/carta/' ? <ClubGeometras /> : data.page.path === '/descarga/7-trazos-gs27/' ? <DescargaEbook /> : data.page.path === '/formaciones/admision/' ? <Admision /> : data.page.path === '/newsletter/' ? <Newsletter /> : data.page.path === '/checkout/' ? <Checkout /> : data.page.path === '/tu-recomendacion/' ? <TuRecomendacion /> : data.page.path === '/consulta-recibida/' ? <ConsultaRecibida /> : data.page.path === '/clase-gratuita/gracias/' ? <ClaseGracias /> : data.page.path === '/club-de-geometras/bienvenida/' ? <ClubBienvenida /> : data.page.path === '/pago-confirmado/' ? <PagoConfirmado page={data.page} /> : data.page.path === '/formaciones/experiencias/postula-tu-espacio/' ? <PostulaEspacio page={data.page} /> : data.page.path === '/formaciones/experiencias/productores/' ? <Productores page={data.page} /> : data.page.path.startsWith('/formaciones/experiencias/retiro-maldonado-uruguay/') ? <RetiroUruguay page={data.page} /> : data.page.path === '/formaciones/experiencias/' ? <Experiencias page={data.page} /> : <WpPage page={data.page} />;
    case 'archive': return <Archive data={data} />;
    case 'collection': return data.collection.title === formacionesIndex.title ? <Formaciones /> : data.collection.title === ebooksIndex.title ? <Ebooks /> : <Collection data={data.collection} />;
    case 'app': return <Suspense fallback={<div className="min-h-[70svh]" />}><AppArea /></Suspense>;
    case 'post': return <Article post={data.post} related={data.related} prev={data.prev} next={data.next} />;
    default: return <NotFound />;
  }
}

export default function App({ data }: { data: RouteData }) {
  const inicioTemporal = data.type === 'temporal';
  const temporal = inicioTemporal ? 'inicio' : MICROSITIO || (data.type === 'page' && esCarta(data.page.path)) ? 'carta' : undefined;
  return (
    <Routes>
      <Route element={<SiteLayout isHome={data.type === 'home' || inicioTemporal} temporal={temporal} sinMenu={data.type === 'page' && (!!embudoDe(data.page.path) || data.page.path.startsWith('/lectores/'))} />}>
        <Route path="*" element={<View data={data} />} />
      </Route>
    </Routes>
  );
}
