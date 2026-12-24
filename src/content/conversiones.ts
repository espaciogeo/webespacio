// Conversiones de la web (23/12/2026): qué se le avisa a Meta y a Analytics en cada acción.
// Lo usan el navegador (src/lib/medicion.ts) y el servidor (api/_meta.ts): así los dos mandan exactamente lo mismo.
// REGLA: acá NUNCA entra lo que la persona escribe, ni respuestas sobre plata, salud o qué la frena. Solo el producto o el programa.
// La extensión .js es obligatoria: este archivo también lo ejecuta Vercel.
import { MONEDA, PRODUCTOS, type Region } from './productos.js';

export const META_PIXEL = '759327272620345'; // "Nuevo Pixel Geometria". Es público: viaja en la página.

export type DatosConversion = { content_name?: string; content_category?: string; content_ids?: string[]; content_type?: 'product'; value?: number; currency?: string };
// propio: evento nuestro, no uno de los estándar de Meta (en el navegador va con trackCustom).
export type Conversion = { nombre: string; analytics: string; propio?: boolean; datos: DatosConversion };

const RECOMENDADO: Record<string, string> = { clase: 'Clase gratuita', club: 'Club', ebooks: 'eBooks', libro: 'Libro', experiencias: 'Experiencias', formacion: 'Formación', terapias: 'Terapias', armonizacion: 'Armonización' };
const PROGRAMA: Record<string, string> = { 'formacion-profesional': 'Formación', 'especializacion-en-terapias': 'Terapias', 'armonizacion-de-espacios': 'Armonización' };

const evento = (nombre: string, analytics: string, producto?: string, propio = false): Conversion => ({ nombre, analytics, ...(propio ? { propio } : {}), datos: producto ? { content_name: producto } : {} });

// Formularios (api/contacto.ts). null = no se avisa nada: arrepentimiento, bajas, datos después de pagar, alta al Club y paso 2 de la clase.
export function conversionDeFormulario(tipo: string, programa?: string | null, recomendacion?: string | null): Conversion | null {
  switch (tipo) {
    case 'clase': return evento('CompleteRegistration', 'sign_up', 'Clase gratuita');
    case 'encuesta': return evento('Lead', 'generate_lead', RECOMENDADO[recomendacion ?? '']);
    case 'consulta-programa': return evento('Lead', 'generate_lead', PROGRAMA[programa ?? '']);
    case 'entrevista': return evento('SubmitApplication', 'submit_application', PROGRAMA[programa ?? '']);
    case 'consulta': return evento('Contact', 'contact');
    case 'newsletter': return evento('SuscripcionNewsletter', 'suscripcion_newsletter', undefined, true);
    case 'lectores': return evento('LectorDelLibro', 'lector_del_libro', undefined, true);
    case 'postulacion-espacio': return evento('PostulacionEspacio', 'postulacion_espacio', undefined, true);
    case 'postulacion-productor': return evento('PostulacionProductor', 'postulacion_productor', undefined, true);
    case 'productor-numeros': return evento('ProductorNumeros', 'productor_numeros', undefined, true);
    case 'inscripcion-retiro': return evento('InscripcionRetiro', 'inscripcion_retiro', 'Retiro', true); // se completa después de pagar
    default: return null;
  }
}

const existe = (id: string) => Object.keys(PRODUCTOS).includes(id);
// Familia del producto, para armar conversiones por producto.
function familia(id: string): string {
  if (id.startsWith('club-')) return 'Club';
  if (id.includes('ebook')) return 'eBooks';
  if (id === 'libro') return 'Libro';
  if (id.startsWith('workshop-')) return 'Workshop';
  return 'Mentoría';
}

export function conversionDeCheckout(id: string, region: Region): Conversion | null {
  const p = existe(id) ? PRODUCTOS[id] : undefined;
  const moneda = MONEDA[region];
  const valor = p?.precios.base[moneda];
  if (!p || valor == null) return null;
  return { nombre: 'InitiateCheckout', analytics: 'begin_checkout', datos: { content_name: p.nombre, content_category: familia(p.id), content_ids: [p.id], content_type: 'product', value: valor, currency: moneda } };
}

// Pago confirmado: solo desde el servidor (api/avisos-pago.ts). items = "ebook-7-trazos+club-geometras" (lo que se cobró).
export function conversionDeCompra(producto: string, items: string, monto: number, moneda: string): Conversion | null {
  const p = existe(producto) ? PRODUCTOS[producto] : undefined;
  if (!p) return null;
  const ids = [...new Set([producto, ...items.split('+')])].filter(existe);
  return { nombre: 'Purchase', analytics: 'purchase', datos: { content_name: p.nombre, content_category: [...new Set(ids.map(familia))].join(', '), content_ids: ids, content_type: 'product', value: monto, currency: moneda } };
}
