// Textos de la plataforma de alumnos. Todo lo que se lee y no viene de la base se edita acá.

// ---------- Frase de bienvenida ----------
// Se elige según cómo viene la persona y va cambiando con los días.
export type Ritmo = { ingresos: number; total: number; hechas: number; semana: number; diasSinVer: number | null };
const FRASES = {
  primera: ['Qué bueno que estés acá. Empezá por la primera clase, sin apuro.', 'Te damos la bienvenida. Este es tu lugar para estudiar, a tu ritmo.', 'Todo trazo empieza en un punto. El tuyo empieza hoy.'],
  sinEmpezar: ['Ya diste el primer paso, que es entrar. El segundo es una sola clase.', 'Tu compás te está esperando. Con una clase alcanza para arrancar.', 'Hoy puede ser un buen día para tu primera clase.'],
  vuelve: ['Qué bueno verte de nuevo. Tu recorrido quedó guardado donde lo dejaste.', 'Volver también es parte del camino. Seguimos desde tu última clase.', 'Te estábamos esperando. Retomá con una clase corta.'],
  ritmo: ['Vas con muy buen ritmo. Seguí así.', 'Qué semana. Se nota la constancia.', 'Clase a clase, tu figura va tomando forma.'],
  avanza: ['Vas bien. Una clase más y cerrás la semana con otro trazo.', 'Otra vez por acá, y eso es lo que más suma.', 'Paso a paso, estás avanzando.'],
  mitad: ['Ya pasaste la mitad del camino. Felicitaciones.', 'Mirá todo lo que recorriste. Más de la mitad ya es tuya.', 'Lo más difícil era empezar, y eso quedó atrás.'],
  final: ['Estás a muy poco de terminar. Felicitaciones por llegar hasta acá.', 'La figura está casi completa. Te faltan los últimos trazos.', 'Falta poquito. Disfrutá estas últimas clases.'],
  completo: ['Completaste todas tus clases. Felicitaciones.', 'Cerraste el círculo. Podés volver a cualquier clase cuando quieras.', 'Tu figura está completa. Qué lindo recorrido hiciste.'],
};
export function fraseDe(r: Ritmo, hoy = new Date()): string {
  const pct = r.total ? r.hechas / r.total : 0;
  const k: keyof typeof FRASES =
    r.total > 0 && r.hechas >= r.total ? 'completo'
      : r.hechas === 0 ? (r.ingresos <= 1 ? 'primera' : 'sinEmpezar')
        : r.diasSinVer !== null && r.diasSinVer >= 14 ? 'vuelve'
          : pct >= 0.85 ? 'final'
            : r.semana >= 3 ? 'ritmo'
              : pct >= 0.5 ? 'mitad' : 'avanza';
  const dia = Math.floor(hoy.getTime() / 86400000);
  return FRASES[k][dia % FRASES[k].length];
}

// ---------- Qué se necesita para cada curso ----------
// Copiado de la sección "Materiales" de cada curso en WordPress. Los cuadernillos para descargar están en la base (tabla materiales).
const TRAZAR = ['Compás, mejor si es con roldana', 'Minas de grafito para el compás', 'Block de hojas de dibujo blancas, A4', 'Regla y escuadra', 'Sacapuntas', 'Lápices de colores', 'Goma no: en Geometría Sagrada no borramos'];
const CONSTRUIR = ['Hilo de tanza de 0,5 no elastizado, un carrete', 'Palitos de globo plásticos y huecos (popotes o pitillos), de 5 colores', '12 segmentos amarillos de 3 cm, para el octaedro', '24 segmentos rojos de 3 cm, para la estrella doble tetraedro', '12 segmentos verdes de 5 cm, para el cubo', '24 palitos negros de 5 cm, para la estructura auxiliar', '30 segmentos azules de 8 cm, para el icosaedro', '60 segmentos blancos de 8 cm, para el estelado del icosaedro', '30 segmentos violetas de 8,5 cm, para el dodecaedro', '60 segmentos violetas más de 8,5 cm, para la rejilla crística'];
const VECTOR = [...TRAZAR, '120 palitos huecos de globo de un color, de 5 cm', '60 palitos de otro color, de 5 cm', '72 palitos de un tercer color, de 5 cm', 'Tanza de 0,50 para enhebrar', 'Tijera'];
const EN_CLASE = 'Materiales para tus construcciones (se indican en clase)';
const NECESITAS: [RegExp, string[]][] = [
  [/profundizaci[oó]n en medicina/i, ['Los cuadernillos de Construcciones y de Medicina de las Formas del primer año', ...TRAZAR, EN_CLASE]],
  [/profundizaci[oó]n en (construcciones|armonizaci)/i, ['Los cuadernillos de Construcciones del primer año', ...TRAZAR, EN_CLASE]],
  [/profundizaci[oó]n de trazos/i, ['Los cuadernillos de los cursos de primer año', ...TRAZAR]],
  [/vector de equilibrio/i, VECTOR],
  [/s[oó]lidos plat[oó]nicos/i, CONSTRUIR],
  [/infancias/i, [...TRAZAR, ...CONSTRUIR, 'Palillos de madera', 'Masa o plastilina de varios colores']],
  [/trazos|re-conociendo|armonizaci[oó]n de espacios|medicina de las formas|alquimista|numerolog/i, TRAZAR],
];
// PROVISORIO: para los cursos que en WordPress no tenían lista (introducciones, acompañamiento, Club).
const GENERAL = ['Un lugar tranquilo y buena conexión', 'Computadora o tablet, mejor que el celular', 'Cuaderno para tus notas'];
export const necesitasPara = (titulo: string): string[] => NECESITAS.find(([re]) => re.test(titulo))?.[1] ?? GENERAL;

export const MOTIVOS_SOPORTE = ['Duda sobre una clase', 'Trabajo práctico', 'Problema técnico o de acceso', 'Pagos y cuotas', 'Otra consulta'];
