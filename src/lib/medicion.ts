// Píxel de Meta, cookies y conversiones desde el navegador (23/12/2026).
//   · El píxel se carga solo si la persona aceptó, y nunca en localhost, /ingresar/ ni el CRM (ver enPlataforma).
//   · Cada conversión lleva un número (event_id) que también manda el servidor: Meta cuenta una sola.
//   · A Analytics va por Tag Manager (evento egs_conversion). Qué se avisa en cada caso: content/conversiones.ts.
import { META_PIXEL, conversionDeCheckout, conversionDeFormulario, type Conversion } from '../content/conversiones';
import { TIPO_ENVIO, servidor } from './micrositio';
import type { Region } from '../content/productos';

type Fbq = ((...a: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; push: unknown; loaded: boolean; version: string; disablePushState?: boolean };
declare global { interface Window { fbq?: Fbq; _fbq?: Fbq; dataLayer?: unknown[] } }

export type Eleccion = 'si' | 'no' | null;
const CLAVE = 'egs-cookies';
const ABRIR = 'egs-abrir-cookies';
let memoria: Eleccion = null; // si el navegador no deja guardar, vale por esta página

export function leerEleccion(): Eleccion {
  try { const v = localStorage.getItem(CLAVE); return v === 'si' || v === 'no' ? v : memoria; } catch { return memoria; }
}

// Se mide todo el dominio y sus subdominios, campus. incluido (Pablo, 24/12/2026). Quedan afuera:
//   · /ingresar/: la dirección lleva la llave para cambiar la contraseña, y Meta lee la dirección.
//   · crm.: es del equipo y muestra datos de otras personas.
//   · /academia/ mientras esté dentro de la web; en campus. sí se mide.
export const enPlataforma = () => /^\/ingresar(\/|$)/.test(location.pathname) || /^crm\./.test(location.hostname) || (enAcademia() && !location.hostname.startsWith('campus.'));
const enAcademia = () => /^\/academia(\/|$)/.test(location.pathname);
const enLaWeb = () => /^([\w-]+\.)*espaciodegeometriasagrada\.com$|^webespacio[\w-]*\.vercel\.app$/.test(location.hostname);
// Meta lee la dirección de la página: si todavía lleva las respuestas de la encuesta, no se carga.
const conRespuestas = () => location.pathname.startsWith('/tu-recomendacion') && /[?&][cnef]=/.test(location.search);
const seMide = () => !import.meta.env.DEV && enLaWeb() && !enPlataforma();

let cargado = false;
export function cargarPixel(): void {
  if (cargado || leerEleccion() !== 'si' || !seMide() || conRespuestas()) return;
  cargado = true;
  if (!window.fbq) {
    const n = function (...a: unknown[]) { if (n.callMethod) n.callMethod(...a); else n.queue.push(a); } as Fbq;
    n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    window.fbq = n; window._fbq ??= n;
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(s);
  }
  window.fbq.disablePushState = true; // un solo PageView por página
  // Sin avisos automáticos: si no, el píxel manda solo el texto de cada botón que se toca (también las respuestas de la encuesta).
  window.fbq('set', 'autoConfig', false, META_PIXEL);
  window.fbq('init', META_PIXEL);
  window.fbq('track', 'PageView');
}

const enEspera: (() => void)[] = []; // lo que pasó antes de que la persona eligiera (solo el checkout abierto)
export function elegir(v: 'si' | 'no'): void {
  memoria = v;
  try { localStorage.setItem(CLAVE, v); } catch { /* sin memoria del navegador */ }
  const pendientes = enEspera.splice(0);
  if (v === 'si') {
    if (cargado) window.fbq?.('consent', 'grant');
    cargarPixel();
    pendientes.forEach((f) => f());
    return;
  }
  if (cargado) window.fbq?.('consent', 'revoke');
  const partes = location.hostname.split('.');
  for (const c of ['_fbp', '_fbc']) {
    document.cookie = `${c}=; path=/; max-age=0`;
    for (let i = 0; i < partes.length - 1; i++) document.cookie = `${c}=; path=/; max-age=0; domain=.${partes.slice(i).join('.')}`;
  }
}
export const abrirCookies = () => window.dispatchEvent(new Event(ABRIR));
export function alAbrirCookies(f: () => void): () => void {
  window.addEventListener(ABRIR, f);
  return () => window.removeEventListener(ABRIR, f);
}

const cookie = (n: string) => document.cookie.split('; ').find((c) => c.startsWith(`${n}=`))?.slice(n.length + 1) ?? '';
export type Medicion = { acepta: boolean; id?: string; fbp?: string; fbc?: string; ga?: string; gs?: string };
// Lo que el servidor necesita para avisar. Sin aceptación no viaja ningún identificador.
export function datosMedicion(id?: string): Medicion {
  if (leerEleccion() !== 'si' || !seMide()) return { acepta: false };
  const fbclid = new URLSearchParams(location.search).get('fbclid');
  return {
    acepta: true, id, fbp: cookie('_fbp'), fbc: cookie('_fbc') || (fbclid ? `fb.1.${Date.now()}.${fbclid}` : ''),
    ga: cookie('_ga').split('.').slice(2).join('.'), gs: /^GS\d\.\d\.s?(\d+)/.exec(cookie('_ga_QDRPYQ7L7G'))?.[1] ?? '',
  };
}

const numero = () => crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
const espera = (ms: number) => new Promise<void>((ok) => { setTimeout(ok, ms); });

function aAnalytics({ analytics, datos: d }: Conversion): void {
  (window.dataLayer ??= []).push({
    event: 'egs_conversion', egs_evento: analytics, egs_producto: d.content_name, egs_categoria: d.content_category, egs_valor: d.value, egs_moneda: d.currency,
    egs_items: d.content_ids?.map((item_id) => ({ item_id, item_name: d.content_name, price: d.value, quantity: 1 })),
  });
}
const aMeta = (c: Conversion, id: string) => window.fbq?.(c.propio ? 'trackCustom' : 'track', c.nombre, c.datos, { eventID: id });

// Los de la plataforma (soporte de alumnos) no son contactos de venta: no se avisan.
// Formularios: se prepara antes de enviar (el servidor recibe el mismo número) y se avisa solo si quedó guardado.
export function prepararFormulario(tipo: string, programa?: string | null, recomendacion?: string | null): { medicion: Medicion; avisar: () => Promise<void> } {
  const c = enPlataforma() || enAcademia() || location.hostname.startsWith('campus.') ? null : conversionDeFormulario(tipo, programa, recomendacion);
  if (!c || !seMide()) return { medicion: { acepta: false }, avisar: async () => {} };
  const id = numero();
  return {
    medicion: datosMedicion(id),
    avisar: async () => {
      aAnalytics(c);
      if (cargado && leerEleccion() === 'si') aMeta(c, id);
      await espera(350); // después suele cambiar de página: tiempo para que salgan los avisos
    },
  };
}

// Checkout abierto: una vez por producto en cada visita. Si todavía no eligió sobre las cookies, a Meta se le avisa recién si acepta.
const vistos = new Set<string>();
export function avisarCheckout(producto: string, region: Region): void {
  const c = conversionDeCheckout(producto, region);
  if (!c || !seMide() || vistos.has(producto)) return;
  vistos.add(producto);
  try {
    if (sessionStorage.getItem(`egs-checkout-${producto}`)) return;
    sessionStorage.setItem(`egs-checkout-${producto}`, '1');
  } catch { /* sin memoria del navegador */ }
  aAnalytics(c);
  const id = numero();
  const avisar = async () => {
    cargarPixel();
    aMeta(c, id);
    for (let i = 0; i < 10 && !cookie('_fbp'); i++) await espera(200); // la cookie la crea el píxel al cargar
    const medicion = datosMedicion(id);
    if (medicion.acepta) await fetch(servidor('evento'), { method: 'POST', keepalive: true, headers: { 'content-type': TIPO_ENVIO }, body: JSON.stringify({ producto, region, medicion }) }).catch(() => {});
  };
  const e = leerEleccion();
  if (e === 'si') void avisar();
  else if (e === null) enEspera.push(() => void avisar());
}
