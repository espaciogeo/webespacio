// Formularios de consulta de la web nueva (12/12/2026).
// Vercel ejecuta este archivo en su servidor cada vez que alguien aprieta "Enviar".
// Recorrido: controles anti-spam → guarda en Supabase (formularios_leads) → pasa los datos a Google Apps Script,
// que agrega la fila en la planilla "Consultas web", avisa a info@ y manda la confirmación (texto fijo) a la persona.
//
// Claves que se cargan en Vercel (Settings → Environment Variables), nunca en el código:
//   TURNSTILE_SECRET_KEY        clave secreta del widget "Formularios web nueva" de Cloudflare
//   SUPABASE_SERVICE_ROLE_KEY   clave de servicio de Supabase (solo servidor)
//   APPS_SCRIPT_URL             dirección de la app web de Apps Script
//   APPS_SCRIPT_SECRET          palabra secreta compartida con el Apps Script
// La URL de Supabase se toma de VITE_SUPABASE_URL (ya está cargada).

import { createHash } from 'node:crypto';
// La extensión .js es obligatoria: en Vercel, sin ella, la función se cae (FUNCTION_INVOCATION_FAILED). 21/12/2026
import { PROXIMA_CLASE_GRATUITA } from '../src/content/formularios.js';

const LIMITE_POR_HORA = 2;          // envíos por hora por conexión o por email
const TIEMPO_MINIMO_MS = 3000;      // un humano tarda más de 3 s en completar el formulario
const MAX = { nombre: 120, email: 160, origen: 160, mensaje: 4000, campo: 600, campos: 15 };

// Claves de prueba públicas de Cloudflare: solo en localhost, siempre aprueban.
const TURNSTILE_SECRET_PRUEBA = '1x0000000000000000000000000000000AA';

type Campo = { etiqueta: string; valor: string };
const TIPOS = ['consulta', 'consulta-programa', 'pago', 'clase', 'clase-perfil', 'postulacion-espacio', 'postulacion-productor', 'productor-numeros', 'newsletter', 'entrevista', 'inscripcion-retiro', 'club', 'encuesta', 'lectores'] as const;
const PROGRAMAS = ['formacion-profesional', 'especializacion-en-terapias', 'armonizacion-de-espacios'] as const;
// Kit (plan gratis, API v4): la clase gratuita da de alta a la persona en el formulario de Kit "Clase gratuita"
// (sin mail de confirmación de Kit). El mail con la fecha lo manda el Apps Script desde info@. Clave: KIT_API_KEY.
const KIT_FORM_CLASE = '10321448';
type Entrada = {
  nombre?: unknown; email?: unknown; mensaje?: unknown; campos?: unknown;
  origen?: unknown; pagina?: unknown; formulario?: unknown; utm?: unknown;
  sitio_web?: unknown; t?: unknown; token?: unknown; tipo?: unknown; programa?: unknown;
};

const env = (k: string) => (process.env[k] ?? '').trim();
const enDesarrollo = () => env('CONTACTO_DEV') === '1';

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });

// Limpia un texto: sin caracteres de control (salvo saltos de línea en el mensaje) y con largo máximo.
function texto(v: unknown, max: number, multilinea = false): string {
  if (typeof v !== 'string') return '';
  const s = multilinea ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '') : v.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return s.trim().slice(0, max);
}

const EMAIL_OK = /^[^\s@<>()"',;:]+@[^\s@<>()"',;:]+\.[a-z]{2,}$/i;

function ipDe(req: Request): string {
  const xf = req.headers.get('x-forwarded-for') ?? '';
  return (xf.split(',')[0] || req.headers.get('x-real-ip') || 'sin-ip').trim();
}

// Guardamos un resumen irreversible de la conexión, no la IP.
const huella = (ip: string) => createHash('sha256').update(`egs-form|${ip}`).digest('hex').slice(0, 32);

async function turnstileOk(token: string, ip: string): Promise<boolean> {
  const secret = env('TURNSTILE_SECRET_KEY') || (enDesarrollo() ? TURNSTILE_SECRET_PRUEBA : '');
  if (!secret || !token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip !== 'sin-ip') body.set('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const j = (await r.json()) as { success?: boolean };
    return j.success === true;
  } catch {
    return false;
  }
}

// --- Supabase (REST directo, con la clave de servicio) ---
const sbUrl = () => (env('SUPABASE_URL') || env('VITE_SUPABASE_URL')).replace(/\/$/, '');
const sbKey = () => env('SUPABASE_SERVICE_ROLE_KEY');
const sbHeaders = () => ({ apikey: sbKey(), authorization: `Bearer ${sbKey()}`, 'content-type': 'application/json' });

// Límite de envíos sin Supabase (solo localhost): memoria del proceso.
const memoria: { h: string; email: string; t: number }[] = [];

async function enviosRecientes(h: string, email: string): Promise<number> {
  const desde = new Date(Date.now() - 3600_000).toISOString();
  if (!sbUrl() || !sbKey()) {
    const ahora = Date.now();
    return memoria.filter((x) => ahora - x.t < 3600_000 && (x.h === h || x.email === email)).length;
  }
  const q = new URLSearchParams({ select: 'id', creado_en: `gte.${desde}`, or: `(email.eq.${email},datos->>huella.eq.${h})` });
  const r = await fetch(`${sbUrl()}/rest/v1/formularios_leads?${q}`, { headers: { ...sbHeaders(), prefer: 'count=exact', range: '0-0' } });
  if (!r.ok) throw new Error(`supabase conteo ${r.status}`);
  const total = Number((r.headers.get('content-range') ?? '').split('/')[1]);
  return Number.isFinite(total) ? total : 0;
}

async function guardar(fila: Record<string, unknown>, h: string, email: string): Promise<void> {
  if (!sbUrl() || !sbKey()) {
    if (!enDesarrollo()) throw new Error('falta SUPABASE_SERVICE_ROLE_KEY');
    memoria.push({ h, email, t: Date.now() });
    console.log('[contacto] (localhost, sin Supabase) se guardaría:', JSON.stringify(fila));
    return;
  }
  const r = await fetch(`${sbUrl()}/rest/v1/formularios_leads`, { method: 'POST', headers: { ...sbHeaders(), prefer: 'return=minimal' }, body: JSON.stringify(fila) });
  if (!r.ok) throw new Error(`supabase alta ${r.status} ${await r.text()}`);
}

// --- Google Apps Script: planilla + aviso a info@ + confirmación ---
async function avisar(datos: Record<string, unknown>): Promise<void> {
  const url = env('APPS_SCRIPT_URL');
  const secreto = env('APPS_SCRIPT_SECRET');
  if (!url || !secreto) {
    console.log('[contacto] Apps Script sin configurar: no se mandan mails ni se carga la planilla.');
    return;
  }
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ secreto, ...datos }), redirect: 'follow' });
  const j = (await r.json().catch(() => null)) as { ok?: boolean } | null;
  if (!r.ok || !j?.ok) throw new Error(`apps script ${r.status}`);
}

// El paso 2 de la clase gratuita necesita la versión 4 del Apps Script (solo suma la fila). La versión 3 le mandaría a la
// persona el mail "Recibimos tu consulta". Sin la palabra secreta, el script no hace nada: solo contesta su versión.
const VERSION_PERFIL = 4;
async function scriptAceptaPerfil(): Promise<boolean> {
  const url = env('APPS_SCRIPT_URL');
  if (!url) return false;
  const r = await fetch(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}', redirect: 'follow' });
  const j = (await r.json().catch(() => null)) as { version?: number } | null;
  return Number(j?.version ?? 0) >= VERSION_PERFIL;
}

async function altaEnKit(email: string, nombre: string, origen: string): Promise<void> {
  const key = env('KIT_API_KEY');
  if (!key) { console.log('[contacto] Kit sin configurar: no se da de alta.'); return; }
  const h = { 'X-Kit-Api-Key': key, 'content-type': 'application/json', accept: 'application/json' };
  const a = await fetch('https://api.kit.com/v4/subscribers', { method: 'POST', headers: h, body: JSON.stringify({ email_address: email, first_name: nombre.split(' ')[0].slice(0, 60) }) });
  if (!a.ok && a.status !== 422) throw new Error(`kit alta ${a.status} ${await a.text()}`);
  const form = env('KIT_FORM_CLASE') || KIT_FORM_CLASE;
  const b = await fetch(`https://api.kit.com/v4/forms/${form}/subscribers`, { method: 'POST', headers: h, body: JSON.stringify({ email_address: email, referrer: origen.slice(0, 200) }) });
  if (!b.ok) throw new Error(`kit formulario ${b.status} ${await b.text()}`);
}

export async function POST(req: Request): Promise<Response> {
  let e: Entrada;
  try {
    const crudo = await req.text();
    if (crudo.length > 20_000) return json(413, { ok: false, error: 'muy-largo' });
    e = JSON.parse(crudo) as Entrada;
  } catch {
    return json(400, { ok: false, error: 'datos' });
  }

  // 1) Trampas para bots: respondemos "ok" para no darles pistas, pero no se guarda nada.
  const trampa = typeof e.sitio_web === 'string' && e.sitio_web.trim() !== '';
  const demora = Number(e.t);
  if (trampa || !Number.isFinite(demora) || demora < TIEMPO_MINIMO_MS) return json(200, { ok: true });

  // 2) Datos
  const nombre = texto(e.nombre, MAX.nombre);
  const email = texto(e.email, MAX.email).toLowerCase();
  const mensaje = texto(e.mensaje, MAX.mensaje, true);
  const origen = texto(e.origen, MAX.origen) || 'Contacto desde la web';
  const pagina = texto(e.pagina, 300);
  const formulario = texto(e.formulario, 80) || 'contacto';
  const tipo = (TIPOS as readonly string[]).includes(String(e.tipo)) ? String(e.tipo) : 'consulta';
  const programa = (PROGRAMAS as readonly string[]).includes(String(e.programa)) ? String(e.programa) : null;
  const campos: Campo[] = Array.isArray(e.campos)
    ? (e.campos as unknown[]).slice(0, MAX.campos).map((c) => ({ etiqueta: texto((c as Campo)?.etiqueta, 200), valor: texto((c as Campo)?.valor, MAX.campo, true) })).filter((c) => c.etiqueta && c.valor)
    : [];
  const utm = e.utm && typeof e.utm === 'object' ? Object.fromEntries(Object.entries(e.utm as Record<string, unknown>).slice(0, 8).map(([k, v]) => [texto(k, 40), texto(v, 200)])) : {};
  if (!nombre || !EMAIL_OK.test(email)) return json(400, { ok: false, error: 'datos' });

  // 3) Cloudflare Turnstile (verificación del lado del servidor)
  const ip = ipDe(req);
  if (!(await turnstileOk(texto(e.token, 4000), ip))) return json(403, { ok: false, error: 'verificacion' });

  // 4) Límite: máximo 2 envíos por hora por conexión o por email
  const h = huella(ip);
  try {
    if ((await enviosRecientes(h, email)) >= LIMITE_POR_HORA) return json(429, { ok: false, error: 'limite' });
  } catch (err) {
    console.error('[contacto] no se pudo contar envíos', err);
    return json(500, { ok: false, error: 'servidor' });
  }

  // 5) Guardar en Supabase (base del CRM)
  const creado = new Date().toISOString();
  try {
    await guardar({ formulario: tipo, nombre, email, mensaje: mensaje || null, origen_url: pagina || null, utm, datos: { origen, formulario, programa, campos, huella: h } }, h, email);
  } catch (err) {
    console.error('[contacto] no se pudo guardar', err);
    return json(500, { ok: false, error: 'servidor' });
  }

  // 6) Clase gratuita → Kit (le llega el mail de bienvenida del formulario de Kit).
  if (tipo === 'clase') {
    try { await altaEnKit(email, nombre, origen); } catch (err) { console.error('[contacto] Kit falló (quedó guardado igual)', err); }
  }

  // El newsletter es propio (no va a Kit). La entrevista sigue en el calendario de FunnelUp, que avisa y confirma el turno.
  if (tipo === 'newsletter' || tipo === 'entrevista') return json(200, { ok: true });

  // La encuesta de la home y los lectores del libro solo se guardan en Supabase (la encuesta, hasta que estén los
  // mails de resultado en el Apps Script).
  if (tipo === 'encuesta' || tipo === 'lectores') return json(200, { ok: true });

  // El perfil de la clase gratuita (paso 2 de la landing) suma una fila en la pestaña "Clase gratuita", sin mails.
  if (tipo === 'clase-perfil') {
    let acepta = false;
    try { acepta = await scriptAceptaPerfil(); } catch (err) { console.error('[contacto] Apps Script no contestó la versión', err); }
    if (!acepta) {
      console.log('[contacto] paso 2 de la clase: guardado en Supabase; falta publicar la versión 4 del Apps Script para la planilla.');
      return json(200, { ok: true });
    }
  }

  // 7) Planilla + aviso a info@ + mail a la persona. Si falla, ya quedó guardado en Supabase.
  try {
    // Quien pide los números de productores entra en la planilla y avisa a info@ como una consulta (el Apps Script no conoce ese tipo).
    await avisar({ fecha: creado, tipo: tipo === 'productor-numeros' ? 'consulta' : tipo, programa, origen, formulario, nombre, email, mensaje, campos, pagina, ...(tipo === 'clase' ? { clase: PROXIMA_CLASE_GRATUITA } : {}) });
  } catch (err) {
    console.error('[contacto] Apps Script falló (quedó guardado igual)', err);
  }

  return json(200, { ok: true });
}

export function GET(): Response {
  return json(405, { ok: false });
}
