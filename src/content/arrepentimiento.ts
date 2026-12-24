// Página /arrepentimiento/: botón de arrepentimiento y baja de servicio.
// 24/12/2026 (Pablo): 15 días corridos para todos los países, desde que enviamos el acceso. Es más de lo que pide la ley en cada uno.
// Base legal: https://docs.google.com/document/d/1rw-Npfp0NoSN0x49dt0rdYozzUW4OaHeqsXFFmg_9dA/edit
// Los plazos de la ley no se cambian sin revisar la norma. Uruguay cambia el 01/01/2027 (Ley 20.531, art. 108).
export const DIAS = 15;
export type Pais = { pais: string; codigo: string; plazo: string; ley: string };
export const PAISES: Pais[] = [
  { pais: 'Argentina', codigo: 'ar', plazo: '10 días corridos', ley: 'Ley 24.240, art. 34 · Código Civil y Comercial, art. 1110 · Disposición 954/2025' },
  { pais: 'Uruguay', codigo: 'uy', plazo: '5 días hábiles, y 10 días corridos desde el 1 de enero de 2027', ley: 'Ley 17.250, art. 16' },
  { pais: 'Chile', codigo: 'cl', plazo: '10 días', ley: 'Ley 19.496, art. 3 bis' },
  { pais: 'Colombia', codigo: 'co', plazo: '5 días hábiles', ley: 'Ley 1480 de 2011, art. 47' },
  { pais: 'México', codigo: 'mx', plazo: '5 días hábiles', ley: 'Ley Federal de Protección al Consumidor, art. 56' },
  { pais: 'Brasil', codigo: 'br', plazo: '7 días', ley: 'Código de Defesa do Consumidor, art. 49' },
  { pais: 'España y Unión Europea', codigo: 'es', plazo: '14 días naturales', ley: 'Directiva 2011/83/UE · en España, Real Decreto Legislativo 1/2007' },
  { pais: 'Estados Unidos', codigo: 'us', plazo: '', ley: '' },
];

export type Caso = { que: string; texto: string; link?: { t: string; href: string } };
export const CASOS: Caso[] = [
  { que: 'Club de Geómetras', texto: 'Podés arrepentirte dentro del plazo. Las clases en vivo que ya tomaste no se devuelven. Después del plazo, podés pedir la baja cuando quieras.' },
  { que: 'Formación y Especializaciones', texto: 'Podés arrepentirte dentro del plazo. Si ya empezaste a cursar, se descuenta lo que usaste.' },
  { que: 'eBooks', texto: 'Podés arrepentirte dentro del plazo si todavía no lo descargaste. Una vez descargado, no se devuelve.' },
  { que: 'Libro impreso', texto: 'El plazo corre desde que te llega. Tiene que volver sin uso, como lo recibiste.' },
  { que: 'Retiros y encuentros presenciales', texto: 'El plazo es diferente.', link: { t: 'Mirá las condiciones', href: '/descargo-de-responsabilidad/#devoluciones' } },
];

export const PASOS: { t: string; x: string; href?: string }[] = [
  { t: 'Revisá qué norma aplica en tu país', x: 'Tocá tu país y mirá cuántos días tenés.', href: '#paises' },
  { t: 'Completá el formulario', x: 'No necesitás una cuenta ni explicar el motivo.', href: '#formulario' },
  { t: 'Te damos un código', x: 'En el momento. Guardalo: es tu comprobante.' },
  { t: 'Revisamos tu compra', x: 'Te escribimos a tu correo para decirte cómo sigue.' },
];

export const PRODUCTOS_ARR = ['Club de Geómetras', 'Formación Profesional', 'Especialización en Terapias', 'Armonización de Espacios', 'Retiro o encuentro presencial', 'eBook', 'Libro impreso', 'Otro'];
