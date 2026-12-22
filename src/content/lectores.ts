// Micrositio para lectores del libro (/lectores/). Reemplaza al de GoHighLevel (libro.espaciodegeometriasagrada.com), 22/12/2026.
// El QR del libro impreso apunta a libro.espaciodegeometriasagrada.com: ese subdominio se mantiene (ver SUBDOMAIN_REDIRECTS en colecciones.ts).
// Fuente: el sitio online y los bloques HTML de Drive (bloques-geometria-sagrada.md, 07/12/2026).
// Para sumar un recurso: otra línea en `recursos` del capítulo. Video de Vimeo o YouTube: solo el número o código.
export type VideoLector = { provider: 'vimeo' | 'youtube'; id: string; titulo?: string; nota?: string };
export type Recurso = {
  t: string; x?: string; min?: number;
  videos?: VideoLector[];
  descarga?: { texto: string; href: string; img: string };
  grupos?: { t: string; nota?: string; opciones: { t: string; video: VideoLector; min?: number }[] }[]; // meditaciones: se elige el cuerpo y, si hay varias, cuál
  boton?: { texto: string; href: string };
};
export type Capitulo = { id: string; t: string; bajada: string; img: string; recursos: Recurso[] };

// La palabra está impresa debajo del código QR del libro.
export const PALABRAS = ['Da Vinci', 'Flor de la Vida', 'Metatrón', 'Platón'];
export const PALABRA_CLAVE = 'metatron';

const vm = (id: string, titulo?: string): VideoLector => ({ provider: 'vimeo', id, titulo });
const yt = (id: string, titulo?: string): VideoLector => ({ provider: 'youtube', id, titulo });

export const BIENVENIDA = vm('1185251790', 'Cómo usar esta sección');

export const CAPITULOS: Capitulo[] = [
  {
    id: 'introduccion', t: 'Introducción', img: 'libro-presentacion', bajada: 'Una meditación de anclaje, una clase de regalo y las herramientas para empezar.',
    recursos: [
      { t: 'Meditación de anclaje', x: 'Cielo y Tierra, para empezar la lectura en tu centro.', min: 19, videos: [vm('1186324346', 'Meditación de anclaje')] },
      { t: 'Descubrí la Geometría Sagrada', x: 'Una clase de regalo.', videos: [yt('YMthj2RavBY', 'Descubrí la Geometría Sagrada')] },
      { t: 'Herramientas del geómetra', x: 'Lo que vas a usar para trazar y construir.', min: 4, videos: [vm('1184841171', 'Herramientas del geómetra')] },
    ],
  },
  {
    id: 'trazos', t: 'Trazos', img: 'trazo-compas', bajada: 'El trazo del Tubo Toro paso a paso, cómo estereografiar tu trazo y el testimonio completo que aparece en el libro.',
    recursos: [
      { t: 'Trazo del Tubo Toro', x: 'Tené a mano el compás y una hoja blanca.', videos: [yt('YMthj2RavBY?start=1366', 'Trazo del Tubo Toro')] },
      { t: 'Estereografiar tu trazo', x: 'Un video que te enseña cómo hacerlo.', min: 2, videos: [vm('1185257775', 'Cómo estereografiar tus trazos')] },
      { t: 'Testimonio de Carmen', min: 3, videos: [vm('1205650578', 'Testimonio de Carmen Rocío González Cantor')] },
      { t: 'Experiencias Geométricas', x: 'Te invitamos a trazar en persona.', min: 2, videos: [vm('1185252239', 'Te invitamos a las Experiencias Geométricas')], boton: { texto: 'Conocé las Experiencias', href: '/formaciones/experiencias/' } },
    ],
  },
  {
    id: 'construcciones', t: 'Construcciones', img: 'construccion-manos', bajada: 'Construí tu Cuerpo de Luz en 3D, descargá las plantillas para imprimir y mirá el testimonio completo que aparece en el libro.',
    recursos: [
      { t: 'Cuerpo de Luz', x: 'Gracias a Javier Stocco y Graciela Castro, Formadores del equipo.', min: 19, videos: [vm('1185252579', 'Construcción del Cuerpo de Luz en 3D')] },
      { t: 'Plantillas para descargar', x: 'Las plantillas de los cinco Sólidos Platónicos, para imprimir en A4 y construir.', descarga: { texto: 'Descargar las plantillas (PDF)', href: '/descargas/plantillas-solidos-platonicos.pdf', img: 'lectores-plantillas' } },
      { t: 'Testimonio de Cristina', min: 3, videos: [vm('1205656090', 'Testimonio de Cristina Braga')] },
      { t: 'Club de Geómetras', x: 'Trazá y construí en vivo, todos los jueves.', min: 10, videos: [vm('1166177974', 'Te invitamos al Club de Geómetras')], boton: { texto: 'Conocé el Club', href: '/club-de-geometras/' } },
    ],
  },
  {
    id: 'armonizacion', t: 'Armonización', img: 'home-pilar-armonizacion', bajada: 'La meditación del libro guiada por Monique, cómo encontrar líneas geopatógenas y una clase sobre la arquitectura de las antiguas civilizaciones.',
    recursos: [
      { t: 'Meditación: recorré tu casa', x: 'Guiada por Monique.', min: 5, videos: [vm('1186343306', 'Meditación guiada: recorré tu casa')] },
      { t: 'Líneas geopatógenas', x: 'Una de las formas de encontrarlas.', min: 7, videos: [vm('1184840820', 'Líneas geopatógenas')] },
      { t: 'Clase: un conocimiento ancestral', x: 'Clase gratuita sobre la arquitectura de las antiguas civilizaciones.', videos: [yt('scLWGt88nsI', 'Geometría Sagrada, un conocimiento ancestral')] },
      { t: 'Testimonio de Cora', videos: [yt('4T45fasMl3c', 'Testimonio de Cora Bamba')] },
      { t: 'Armonización de Espacios', x: 'Tres caminos: para tu casa, para sumarlo a tu actividad o para tu estudio.', boton: { texto: 'Conocé los 3 caminos', href: '/formaciones/armonizacion-de-espacios/' } },
    ],
  },
  {
    id: 'medicina', t: 'Medicina de las Formas', img: 'home-pilar-medicina', bajada: 'Los materiales que usamos para el trabajo con terapias, un protocolo para aliviar síntomas de dolores de cabeza, las meditaciones para trabajar tus campos de energía y los testimonios completos del libro.',
    recursos: [
      { t: 'La Geometría Sagrada en terapias', x: 'Clase gratuita: la Geometría Sagrada como terapia complementaria.', videos: [yt('333N0tfqL0Y', 'La Geometría Sagrada como terapia complementaria')] },
      { t: 'Herramientas del terapeuta', x: 'Algunas de las que usamos.', min: 3, videos: [vm('1184840451', 'Herramientas del terapeuta')] },
      { t: 'Protocolo de alivio', x: 'Uno de los protocolos aprendidos en nuestra Especialización, para aliviar síntomas de dolores de cabeza. No reemplaza una consulta médica.', min: 6, videos: [vm('1186342883', 'Protocolo de alivio')] },
      {
        // Igual que online (22/12/2026). OJO: el video cargado en «Campo Electromagnético» (1184840820) es, en Vimeo, el de líneas geopatógenas.
        t: 'Meditaciones para trabajar tus cuerpos', x: 'Elegí el cuerpo energético que desees armonizar.',
        grupos: [
          { t: 'Campo Electromagnético', opciones: [{ t: 'Reconocimiento', min: 7, video: vm('1184840820', 'Meditación: reconocimiento del campo electromagnético') }] },
          { t: 'Campo Gravitacional', nota: 'Elegí el Sólido que desees trabajar.', opciones: [
            { t: 'Tetraedro', min: 5, video: vm('1187502431', 'Meditación del Tetraedro') }, { t: 'Cubo', min: 6, video: vm('1187502349', 'Meditación del Cubo') },
            { t: 'Octaedro', min: 6, video: vm('1187502234', 'Meditación del Octaedro') }, { t: 'Icosaedro', min: 7, video: vm('1187502095', 'Meditación del Icosaedro') },
            { t: 'Dodecaedro', min: 6, video: vm('1187501978', 'Meditación del Dodecaedro') } ] },
          { t: 'Campo de Potencial', opciones: [{ t: 'Activación', min: 10, video: vm('1187502512', 'Meditación para activar tu Campo de Potencial') }] },
        ],
      },
      { t: 'Testimonios de Cynthia y Hebe', videos: [vm('1205663017', 'Testimonio de Cynthia Fusaro'), vm('1205669892', 'Testimonio de Hebe Torres')] },
      { t: 'Especialización en Terapias', min: 13, videos: [vm('1087218500', 'Especialización en Terapias con Geometría Sagrada')], boton: { texto: 'Conocé la Especialización', href: '/formaciones/especializacion-en-terapias/' } },
    ],
  },
];

export const EQUIPO_LIBRO: { n: string; r: string; img: string; logo?: boolean }[] = [
  { n: 'Nadia Presberg', r: 'Ilustraciones y arte de tapa', img: 'equipo-nadia' },
  { n: 'Serena Dradi', r: 'Edición, corrección e investigación', img: 'equipo-serena' },
  { n: 'Maite Carrizo', r: 'Filmación y edición de videos', img: 'equipo-maite' },
  { n: 'Maru Fernandez', r: 'Asistente de comunicación', img: 'equipo-maru' },
  { n: 'Ceci Redivo', r: 'Coordinación de redes', img: 'equipo-ceci' },
  { n: 'Pato Hurden', r: 'Departamento administrativo', img: 'equipo-pato' },
  { n: 'Lucas Palarino', r: 'Atención general al público', img: 'equipo-lucas' },
  { n: 'Graciela Castro', r: 'Admisión de nuevos estudiantes', img: 'equipo-graciela' },
  { n: 'Pablo Spoto', r: 'Fotografías para el libro', img: 'equipo-spoto' },
  { n: 'Patricia Iacovone', r: 'Editora, por Küntur Agency', img: 'equipo-iacovone', logo: true },
  { n: 'Del Fondo Editorial', r: 'Todo el equipo: gerencia, diseño, edición, producción, marketing y envíos', img: 'equipo-delfondo', logo: true },
];
