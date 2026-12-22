// MAPA DE PROGRAMAS: una sola clase, mostrada distinto según el programa.
// Sale de la planilla "ESTRUCTURA PLATAFORMA PARA FORMADORES" (Serena Dradi), pestañas GG, TP1-TP3, TP2-TP4, TP5, TP6, TP9 PR, TP 10 PR.
// Cada curso existe UNA vez, con todas sus clases. En `en` se dice qué clases usa cada programa y qué se entrega.
// En la base todavía están las copias "(ETGS)" y "(ESPARM)": esto no las cambia, solo las reconoce por el título.

export type ProgramaClave = 'formacion' | 'terapias' | 'armonizacion';
export const PROGRAMAS: Record<ProgramaClave, { nombre: string; corto: string; duracion: string }> = {
  formacion: { nombre: 'Formación Profesional', corto: 'Formación', duracion: 'Primer y segundo año' },
  terapias: { nombre: 'Especialización en Terapias', corto: 'Terapias', duracion: '9 meses + 3 de extensión' },
  armonizacion: { nombre: 'Especialización en Armonización de Espacios', corto: 'Armonización', duracion: '9 meses + 3 de extensión' },
};
export const CLAVES = Object.keys(PROGRAMAS) as ProgramaClave[];

export type Nivel = { nombre: string; para?: string; entregas: string[] };
type EnPrograma = { clases?: number[]; orden?: string; niveles: Nivel[]; nota?: string }; // clases: posiciones (desde 1); sin dato = todas
export type CursoMapa = { clave: string; titulo: string; tp?: string; clases: string[]; en: Partial<Record<ProgramaClave, EnPrograma>> };

const seg = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const INICIADO_CONS = 'Para “Geómetra Iniciado” o “Especialista en Construcciones / Armonización / Medicina de las Formas”';
const ESP_TRAZOS = 'Para “Especialista en Trazos” o “Formador Geómetra”';
const INICIADO_TRAZOS = 'Para “Geómetra Iniciado” o “Especialista en Trazos / Medicina de las Formas”';
const ESP_CONS = 'Para “Especialista en Construcciones”, “Especialista en Armonización” o “Formador Geómetra”';
const PLANTILLAS_3D = ['La Estrella Madre construida', ...['tetraedro', 'cubo', 'octaedro', 'icosaedro', 'dodecaedro'].map((s) => `Trazado de la plantilla del ${s}`), 'Tetraedro en 3D', 'Cubo en 3D', 'Octaedro en 3D', 'Icosaedro en 3D', 'Dodecaedro en 3D'];
const PLANO_COMPLETO = [
  'Plano o croquis a escala, con la orientación cardinal, el acceso y los nombres de los ambientes',
  'Plano con la división de los 9 sectores (indicá el hemisferio en el que estás)',
  'Plano con las líneas geopatógenas, de Hartmann y de Curry, o al menos los cruces, y las venas de agua si hay',
  'Análisis de la rueda de elementos de quienes habitan el espacio',
  'Qué sectores te propusiste activar y qué armonización hiciste',
  'Todas las plantillas de estudio que realizaste',
  'Número Gua: estudio de las orientaciones preferenciales',
];

export const CURSOS_MAPA: CursoMapa[] = [
  {
    clave: 'reconociendo', titulo: 'Trazos: Re-Conociendo Tu Campo Energético', tp: 'Trabajo Práctico 1',
    clases: ['Un viaje de re-descubrimiento', 'Lecturas y Colores', 'El número uno', 'El número 2', 'El número 3', 'El número 4', 'El número 5', 'El número 6', 'El número 7', 'El número 8', 'El número 9', 'El número 10', 'El número 12', 'Consejos y consideraciones', 'Geometría Sagrada', 'La Semilla de la Vida', 'La Flor de la Vida', 'El Árbol de la Vida', 'Fruto de la Vida y Cubo de Metatrón', 'Los Sólidos Platónicos', 'El embrión humano', 'Leyes de la Creación'],
    en: {
      formacion: { niveles: [
        { nombre: 'Nivel 1', para: INICIADO_CONS, entregas: ['Tubo Toroide', 'El infinito en la Vesica Piscis', 'El pentágono y la estrella de 5 puntas', 'La estrella doble tetraedro', 'El eneagrama', 'El dodecágono'] },
        { nombre: 'Nivel 2', para: ESP_TRAZOS, entregas: ['Tubo Toroide', 'El infinito en la Vesica Piscis', 'El triángulo fractal', 'El cuadrado fractal', 'El pentágono y la estrella de 5 puntas', 'La estrella doble tetraedro', 'El heptágono', 'Estrella de 7 puntas', 'El octógono', 'El eneagrama', 'La década', 'El dodecágono'] },
      ] },
      terapias: { clases: [1, 2, 3, 4, 7, 8, 14, 15, 16, 17, 18, 19, 21, 22], niveles: [{ nombre: 'Nivel 1', entregas: ['Tubo Toro', 'Vesica Piscis', 'Pentagrama con estrella de 5 puntas', 'Hexágono con Estrella de David', 'La Semilla de la Vida', 'La Flor de la Vida', 'El Árbol de la Vida'] }] },
      armonizacion: { clases: [3, 2, 15, 16, 17, 18, 19, 20, 22], niveles: [{ nombre: 'Nivel 1', entregas: ['Tubo Toroide', 'Semilla de la Vida', 'Huevo de la Vida', 'Árbol de la Vida', 'Flor de la Vida completa', 'Estructura de la Flor de la Vida', 'Fruto de la Vida', 'Cubo de Metatrón', 'Sólidos Platónicos en el Cubo de Metatrón'] }] },
    },
  },
  {
    clave: 'solidos', titulo: 'Los Sólidos Platónicos y la Estrella Madre', tp: 'Trabajo Práctico 2',
    clases: [...['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto', 'Sexto', 'Septimo', 'Octavo', 'Noveno', 'Décimo', 'Onceavo'].map((n) => `Módulo Teórico - ${n} Encuentro`), ...['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto', 'Sexto'].map((n) => `Módulo Práctico - ${n} Encuentro`)],
    en: {
      formacion: { niveles: [
        { nombre: 'Nivel 1', para: INICIADO_TRAZOS, entregas: ['La Estrella Madre construida', 'Trazado del Tubo Toro', 'Trazado de la plantilla del tetraedro', 'Trazado de la plantilla del cubo', 'Trazado de la plantilla del octaedro', 'Foto del icosaedro en 3D', 'Foto del dodecaedro en 3D'] },
        { nombre: 'Nivel 2', para: ESP_CONS, entregas: ['La Estrella Madre construida', 'Trazado del Tubo Toro', ...PLANTILLAS_3D.slice(1, 6), 'Trazado de la Flor de la Vida', ...PLANTILLAS_3D.slice(6)] },
      ] },
      terapias: { niveles: [{ nombre: 'Nivel 2', entregas: PLANTILLAS_3D }] },
      armonizacion: { niveles: [{ nombre: 'Nivel 2', entregas: PLANTILLAS_3D }] },
    },
  },
  {
    clave: 'expandiendo', titulo: 'Trazos: Expandiendo Tu Campo Energético', tp: 'Trabajo Práctico 3',
    clases: ['Un viaje de Re-Descubrimiento', 'Espirales', 'Proporción Phi', 'Jugando con Phi', 'Pentágonos', 'Espiral Arquimedeana', 'Rectángulo Aureo', 'Espiral Logarítmica', 'Chakras', 'El Sri Yantra', 'El Laberinto', 'La Chakana', 'Laberinto Hopi', 'Laberinto de Chartes'],
    en: {
      formacion: { niveles: [
        { nombre: 'Nivel 1', para: INICIADO_CONS, entregas: ['Pentágono a través del círculo', 'Estrella de 5 puntas', 'Espiral en la estrella de 5 puntas', 'Rectángulo Áureo', 'Pentaflor', 'Pintaflor', 'Sri Yantra', 'Santa Chakana', 'Laberinto de Chartres'] },
        { nombre: 'Nivel 2', para: ESP_TRAZOS, entregas: ['Constantes geométricas', 'Corte phi en una recta', 'Pentágono a través del círculo', 'Estrella de 5 puntas', 'Huevo Áureo', 'Espiral utilizando una hoja cuadriculada', 'Espiral en la estrella de 5 puntas', 'Espiral Arquimediana', 'Rectángulo Áureo', 'Espiral Logarítmica', 'Corazón alado sufí', 'Pentaflor', 'Pintaflor', 'Sri Yantra', 'Laberinto cretense realizado con compás', 'Santa Chakana', 'Chakana femenina', 'Doble Chakana', 'Laberinto Hopi', 'Laberinto de Chartres'] },
      ] },
      terapias: { clases: [9, 11, 13, 14, 12], niveles: [{ nombre: 'Nivel 1', entregas: ['Construcción del recorrido del Laberinto Cretense', 'El Laberinto Hopi', 'El Laberinto de Chartres', 'La Chakana'] }] },
      armonizacion: { clases: [1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 11, 13, 14], niveles: [{ nombre: 'Nivel 1', entregas: ['Pentágono a través del círculo', 'Estrella de 5 puntas', 'Espiral en la estrella de 5 puntas', 'Espiral Arquimediana', 'Rectángulo Áureo', 'Espiral Logarítmica', 'Pentaflor', 'Pintaflor', 'Sri Yantra', 'Santa Chakana', 'Laberinto Cretense', 'Laberinto de Chartres', 'Laberinto Hopi'] }] },
    },
  },
  {
    clave: 'vector', titulo: 'El Vector de Equilibrio', tp: 'Trabajo Práctico 4',
    clases: ['Módulo Práctico - Trazo en 2D', 'Módulo Práctico - Construcción en 3D', 'Módulo Práctico - Flexor', 'Módulo Práctico - Construcción del Flexor'],
    en: {
      formacion: { niveles: [
        { nombre: 'Nivel 1', para: INICIADO_TRAZOS, entregas: ['Vector de Equilibrio construido'] },
        { nombre: 'Nivel 2', para: ESP_CONS, entregas: ['Vector de Equilibrio construido', 'Flexor construido', 'Trazo del Vector de Equilibrio'] },
      ] },
      terapias: { niveles: [{ nombre: 'Nivel 2', entregas: ['Vector de Equilibrio construido', 'Flexor construido', 'Trazo del Vector de Equilibrio'] }] },
      armonizacion: { clases: [1, 2], niveles: [{ nombre: 'Nivel 2', entregas: ['Vector de Equilibrio construido', 'Trazo del Vector de Equilibrio'] }] },
    },
  },
  {
    clave: 'armonizacion', titulo: 'Armonización de Espacios', tp: 'Trabajo Práctico 5',
    clases: ['Introducción a la Armonización de Espacios', 'Arquitectura Geobiológica', 'Geometría Sustentable', 'Laberintos', 'Corrientes Orientales', 'Armonizando tu Espacio', 'Recomendaciones', 'Orientaciones Cardinales', 'Creando Plantillas', 'Sólidos Platónicos'],
    en: {
      formacion: { niveles: [
        { nombre: 'Nivel 1', para: 'Para “Geómetra Iniciado”. Optativo para “Especialista en Trazos / Construcciones / Medicina”', entregas: ['Plano de un ambiente de tu hogar', PLANO_COMPLETO[1], PLANO_COMPLETO[2], PLANO_COMPLETO[4]] },
        { nombre: 'Nivel 2', para: 'Para “Especialista en Armonización de Espacios” o “Formador Geómetra”', entregas: PLANO_COMPLETO },
      ] },
      terapias: { clases: [1, 5, 6, 7, 9], niveles: [{ nombre: 'Nivel 1', entregas: ['Análisis de los 9 sectores de la casa y de sus habitantes', 'Plantilla 1: Bovis', 'Plantilla 2: medición de iones', 'Plantilla 3: geodinámetro', 'Plantilla 4: los orígenes de la nocividad de un espacio', 'Plantilla 5: causas nocivas de la arquitectura', 'Plantilla 6: origen y situación de ondas nocivas en la casa', 'Plantilla 7: causas eléctricas', 'Plantilla 8: origen geobiológico de las posibles nocividades', 'Plantilla 9: origen paranormal de la nocividad'] }] },
      armonizacion: { niveles: [{ nombre: 'Nivel 2', entregas: PLANO_COMPLETO }] },
    },
  },
  {
    clave: 'medicina', titulo: 'Medicina de las Formas', tp: 'Trabajo Práctico 6',
    clases: ['Introducción a la Medicina de las Formas', 'Meditación de Anclaje', 'Sonidos y Vibraciones', 'Péndulo', 'Terapias Complementarias', 'Laberintos', 'Biogeometrías - Chakras', 'Terapias con Sólidos', 'Limpieza del Cuerpo Físico', 'Videos Complementarios'],
    en: {
      formacion: { niveles: [
        { nombre: 'Nivel 1', para: 'Para “Geómetra Iniciado”. Optativo para “Especialista en Trazos / Construcciones / Medicina”', entregas: ['Camino por el Árbol de la Vida desde tu fecha de nacimiento hacia el corazón (sephirá 6) y hacia el destino', 'Tu nombre completo en letras hebreas: observá los caminos y los arcanos'] },
        { nombre: 'Nivel 2', para: 'Para “Especialista en Medicina de las Formas” o “Formador Geómetra”', entregas: ['Camino por el Árbol de la Vida desde tu fecha de nacimiento hacia el corazón (sephirá 6) y hacia el destino', 'Tu nombre completo en letras hebreas: observá los caminos y los arcanos', 'Una o dos terapias o autoterapias realizadas, con la experiencia de la práctica', 'Sólidos Platónicos en 3D, trazados o construidos'] },
      ] },
      terapias: { niveles: [{ nombre: 'Nivel 2', entregas: ['Camino por el Árbol de la Vida desde tu fecha de nacimiento hacia el corazón (sephirá 6) y hacia el destino', 'Tu nombre completo en letras hebreas: observá los caminos y los arcanos', 'Una o dos terapias o autoterapias realizadas, con la experiencia de la práctica', 'Sólidos Platónicos en 3D, trazados o construidos', '5 terapias realizadas: patología, terapia elegida, tu experiencia y la que compartió el consultante', '3 videos de 3 a 5 minutos, con 3 terapias diferentes'] }] },
    },
  },
  {
    clave: 'prof-trazos', titulo: 'Profundización de Trazos de Geometría Sagrada', tp: 'Trabajo Práctico 7',
    clases: seg(1, 3).map((n) => `Clase ${n} - Profundización de Trazos de Geometría Sagrada`), en: { formacion: { niveles: [] } },
  },
  {
    clave: 'prof-3d', titulo: 'Profundización en Construcciones en 3D', tp: 'Trabajo Práctico 8',
    clases: ['Clase 1 - Profundización en Construcciones de Bio-Geometrías', 'Clase 2 - Profundización de Construcciones de Bio-Geometrías', 'Clase 3 - Profundización de Construcciones de Bio-Geometrías'], en: { formacion: { niveles: [] } },
  },
  {
    clave: 'prof-armonizacion', titulo: 'Profundización en Armonización de Espacios', tp: 'Trabajo Práctico 9',
    clases: ['Encuentro #2 - Profundización Armonización de Espacios', 'Encuentro #3 - Profundización Armonización de Espacios', 'Encuentro #4 - Profundización Armonización de Espacios'],
    en: {
      formacion: { niveles: [] },
      armonizacion: { nota: 'La planilla lo llama TP 6 en una pestaña y TP 9 en otra.', niveles: [{ nombre: 'Nivel 2', entregas: ['Una memoria de tu experiencia con el curso y lo que reordenaste en tu espacio', 'Un espacio para estudiar: foto de un plano a escala, con las áreas y su orientación', 'Las áreas problemáticas, un diagnóstico completo con las plantillas del curso inicial y las soluciones que usaste', 'Una maqueta de domo en miniatura', 'Una foto de la maqueta y tu experiencia'] }] },
    },
  },
  {
    clave: 'prof-medicina', titulo: 'Profundización en Medicina de las Formas', tp: 'Trabajo Práctico 10',
    clases: ['Clase 1 - Introducción a la Profundización en Medicina de las Formas', 'Clase 2 - Sesiones con Bio-Geometrías y empleo en la salud', 'Clase 3 - Solidos Platónicos en Relación con el Cuerpo', 'Clase 3 - Profundización en Medicina de las Formas', 'Clase 4 - Dipolos', 'Clase 5 - Poliedros Compuestos'],
    en: {
      formacion: { clases: [1, 3, 4], niveles: [] },
      terapias: { clases: [1, 2, 3, 5, 6], nota: 'La planilla lo llama TP 7 en una pestaña y TP 10 en otra, y no dice qué se entrega.', niveles: [] },
    },
  },
  {
    clave: 'alquimista', titulo: 'Descubriendo el Alquimista Interno', tp: 'Trabajo Práctico 11',
    clases: ['Clase Pre-Grabada #1', 'Explicación del Trabajo Práctico', 'Solictud de Entrevista 1-1 Con Monique', 'Solictud de Entrevista 1-1 Con Pablo', 'Clase Pre-Grabada #2', 'Clase Adicional: Tu Propuesta', 'Clase Pre-Grabada #3', 'Clase Pre-Grabada #4'],
    en: {
      formacion: { niveles: [] },
      terapias: { nota: 'En la planilla va solo en los tickets medio y alto, sin trabajo práctico.', niveles: [] },
      armonizacion: { nota: 'En la planilla va solo en los tickets medio y alto, sin trabajo práctico.', niveles: [] },
    },
  },
];

// ---------- Reconocer un curso de la base por su título ----------
export const aSlug = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
const base = (t: string) => aSlug(t.replace(/\((ETGS|ESPARM)\)/i, '')).replace(/^el-/, '');

export function cursoDelMapa(titulo: string): { curso: CursoMapa; copia: ProgramaClave | null } | null {
  const curso = CURSOS_MAPA.find((c) => base(c.titulo) === base(titulo));
  if (!curso) return null;
  return { curso, copia: /\(ETGS\)/i.test(titulo) ? 'terapias' : /\(ESPARM\)/i.test(titulo) ? 'armonizacion' : null };
}
export function programaDelMapa(nombre: string): ProgramaClave | null {
  if (/armonizaci/i.test(nombre)) return 'armonizacion';
  if (/terapia/i.test(nombre)) return 'terapias';
  if (/formaci[oó]n|ge[oó]metra iniciado|20\d\d|plataforma vieja|reactivados/i.test(nombre)) return 'formacion';
  return null;
}
export const clasesEn = (c: CursoMapa, p: ProgramaClave): number[] => (c.en[p] ? c.en[p]!.clases ?? c.clases.map((_, i) => i + 1) : []);
export const cursosDe = (p: ProgramaClave) => CURSOS_MAPA.filter((c) => c.en[p]);
