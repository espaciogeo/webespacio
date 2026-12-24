// Clase gratuita, paso 2 ("Contanos un poquito más de vos"). Pablo, 24/12/2026:
//   · pasan por ahí todos los que se anotan, desde cualquier página (home, Qué hacemos, artículos…);
//   · a quien ya completó, o ya es cliente, no se le vuelve a preguntar: va directo a gracias.
// Lo recuerda este navegador (localStorage) y, si entra desde otro, el servidor lo reconoce por el correo (api/contacto.ts → conocido).
import { GRACIAS_CLASE } from '../content/formularios';

const CONOCIDO = 'egs-conocido', PERSONA = 'egs-clase';
export const PASO_2 = '/clase-gratuita/?paso=2';
export type Persona = { nombre: string; email: string };

export function yaConocemos(): boolean { try { return localStorage.getItem(CONOCIDO) === '1'; } catch { return false; } }
export function recordar(): void { try { localStorage.setItem(CONOCIDO, '1'); } catch { /* sin memoria del navegador */ } }
export function olvidar(): void { try { localStorage.removeItem(CONOCIDO); } catch { /* sin memoria del navegador */ } }

// Nombre y correo pasan al paso 2 sin ir en la dirección de la página. Se borran al cerrar la pestaña.
export function guardarPersona(p: Persona): void { try { sessionStorage.setItem(PERSONA, JSON.stringify(p)); } catch { /* sin memoria del navegador */ } }
export function leerPersona(): Persona | null {
  try { const p = JSON.parse(sessionStorage.getItem(PERSONA) ?? 'null') as Persona | null; return p?.email ? p : null; } catch { return null; }
}

export const despuesDeAnotarse = () => (yaConocemos() || !leerPersona() ? GRACIAS_CLASE : PASO_2);

// Páginas a las que se llega después de pagar: quien las abre ya es cliente.
export const esPaginaDeCliente = (ruta: string) => /^\/(pago-confirmado|descarga|club-de-geometras\/bienvenida)\//.test(ruta) || /^\/workshop\/[^/]+\/acceso\//.test(ruta);
