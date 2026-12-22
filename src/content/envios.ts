// Envío del libro por Andreani, dentro de Argentina. Se cobra junto con la compra, igual que en la tienda anterior (Pablo, 21/12/2026).
// Tarifas leídas de esa tienda el 21/12/2026 (WooCommerce + Andreani, 1 ejemplar). Cuando Andreani cambie los precios, se actualizan acá.
// OJO: /api/pagar calcula el envío con ESTA tabla: el monto nunca sale del navegador.
export type ModoEnvio = 'domicilio' | 'sucursal';
export type Envio = { provincia: string; cp: string; modo: ModoEnvio };
const TARIFAS: Record<1 | 2 | 3 | 4, Record<ModoEnvio, number>> = {
  1: { domicilio: 9539, sucursal: 6793 },   // CABA y Gran Buenos Aires (códigos postales 1600 a 1999)
  2: { domicilio: 10969, sucursal: 8433 },  // resto de Buenos Aires, Córdoba, Entre Ríos, La Pampa y Santa Fe
  3: { domicilio: 11983, sucursal: 9279 },  // Cuyo, Litoral, Noroeste, Neuquén y Río Negro
  4: { domicilio: 12578, sucursal: 9304 },  // Jujuy, Salta, Chubut, Santa Cruz y Tierra del Fuego
};
const ZONA: Record<string, 1 | 2 | 3 | 4> = {
  'Ciudad Autónoma de Buenos Aires': 1, 'Buenos Aires': 2, Catamarca: 3, Chaco: 3, Chubut: 4, Córdoba: 2, Corrientes: 3, 'Entre Ríos': 2, Formosa: 3, Jujuy: 4, 'La Pampa': 2, 'La Rioja': 3,
  Mendoza: 3, Misiones: 3, Neuquén: 3, 'Río Negro': 3, Salta: 4, 'San Juan': 3, 'San Luis': 3, 'Santa Cruz': 4, 'Santa Fe': 2, 'Santiago del Estero': 3, 'Tierra del Fuego': 4, Tucumán: 3,
};
export const PROVINCIAS = Object.keys(ZONA);
// Acepta "1636" y también "B1636ABC".
const numeroCp = (cp: string) => Number(/^[A-Za-z]?(\d{4})(?:[A-Za-z]{3})?$/.exec(cp.trim())?.[1] ?? NaN);

/** Costo en pesos, o null si faltan datos o no son válidos. */
export function costoEnvio(e: Partial<Envio> | undefined): number | null {
  if (!e?.provincia || !e.cp || (e.modo !== 'domicilio' && e.modo !== 'sucursal')) return null;
  const zona = PROVINCIAS.includes(e.provincia) ? ZONA[e.provincia] : undefined;
  const cp = numeroCp(e.cp);
  if (!zona || !Number.isFinite(cp) || cp < 1000) return null;
  return TARIFAS[e.provincia === 'Buenos Aires' && cp >= 1600 && cp <= 1999 ? 1 : zona][e.modo];
}
