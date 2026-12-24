// EMBUDOS (24/12/2026): un solo molde para workshops, masterclass y programas cortos.
// Diseño: src/pages/Embudo.tsx. Páginas de cada embudo: /[ruta]/ (venta) → /checkout/?p=[producto] → /[ruta]/gracias/ (ficha) → /[ruta]/acceso/ (bonos, link, grabación).
// Embudo nuevo = copiar el bloque WORKSHOP_3_CAMPOS, cambiar los datos, sumarlo a EMBUDOS y su producto a content/productos.ts.
// estado: 'abierto' (se vende) · 'espera' (sin fecha: pide nombre y correo) · 'terminado' (la edición pasó: lista de espera + a dónde seguir).
//   Online manda SIEMPRE este valor. Además, el producto tiene que estar en cerrado: false para que el checkout cobre.
//   En localhost, la barra de arriba deja ver los tres.
// En los textos, **así** va en negrita. Los textos finales los escribe Top Of One.
export type Estado = 'abierto' | 'espera' | 'terminado';
export type Dibujo = 'campos' | 'merkaba' | 'lectura' | 'solido' | 'laberinto' | 'onda';
export type Pregunta = { id: string; q: string; ayuda?: string; opciones?: string[]; opcional?: boolean }; // sin opciones = texto libre
export type Bono = { t: string; x: string; img: string; tipo: 'libro' | 'tablet' | 'video'; valor: string; aprende: string[]; cuando: 'ya' | 'clase1'; archivos: { t: string; href: string }[] };

type Medio = { provider: 'youtube' | 'vimeo'; id: string };
// Micrositio de acceso: cada Recurso es una pestaña. cuando: 'clase1' = se habilita al terminar el primer encuentro.
export type Bloque =
  | { t: 'texto'; x: string }
  | { t: 'video'; v: Medio; titulo: string }
  | { t: 'archivos'; items: { t: string; href: string }[] }
  | { t: 'tapa'; img: string; tipo: 'libro' | 'tablet'; x: string; archivo: string }
  | { t: 'tarea'; titulo: string; pasos: string[]; preguntas: string[] }
  | { t: 'columnas'; titulo: string; intro: string; items: { n: string; dibujo: 'toroide' | 'solido' | 'laberinto' }[]; pregunta: string; cierre: string } // ejercicio dibujado en 3 columnas
  | { t: 'libro' }                         // tapa e información de nuestro libro
  | { t: 'solidos'; items: { n: string; idx: number; v: Medio; descarga?: string }[] }
  | { t: 'encuentros' }                    // fechas, hora por país, qué tener a mano y link para entrar
  | { t: 'grabacion'; n: number }          // sale de `grabacion`
  | { t: 'boton'; x: string; href: string };
export type Recurso = { id: string; menu: string; titulo: string; bajada?: string; cuando: 'ya' | 'clase1'; bloques: Bloque[] };

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

export type Embudo = {
  id: string; ruta: string; producto: string; estado: Estado;
  tipo: string; titulo: string; bajada: string; intro: string; foto: string; fotoAlt: string;
  encuentros: string[]; duracion: string; dias: string;   // encuentros: hora de Argentina, 'AAAA-MM-DDTHH:MM'
  video: { provider: 'youtube' | 'vimeo'; id: string } | null;          // video de venta
  bienvenida: { provider: 'youtube' | 'vimeo'; id: string } | null;     // video en la página de acceso
  zoom: string | null; whatsapp: string | null; grabacion: { provider: 'youtube' | 'vimeo'; id: string; hasta: string }[];
  dolor: { titulo: string; items: { t: string; x: string }[] };
  puente: { titulo: string; texto: string; /* imágenes: figuras 3, 7 y 8 del libro */ columnas: { t: string; x: string; img: string; dibujo: Dibujo }[] };
  aprender: { titulo: string; items: { t: string; x: string; dibujo: Dibujo }[] };
  resumen: string; /* línea del workshop en la caja de la oferta */ garantia: { t: string; x: string } | null; aclaracion: string;
  preventa: { nombre: string; hasta: string } | null;   // hasta: 'AAAA-MM-DD' o '' si no hay fecha. El precio está en content/productos.ts
  pack: string; valor: string;                         // valor del workshop, para el resumen de la oferta
  bonos: { titulo: string; items: Bono[] };
  certificado: { t: string; x: string; pasos: string[] } | null;
  recursos: Recurso[];
  testimonios: { texto: string; nombre: string; lugar: string; pais: string }[];
  preguntas: { title: string; text: string }[];
  materiales: string[];
  ficha: { titulo: string; texto: string; foto: string; fotoAlt: string; preguntas: Pregunta[] };
  despues: { t: string; x: string; href: string };        // a dónde seguir cuando termina
};

export const WORKSHOP_3_CAMPOS: Embudo = {
  id: 'workshop-3-campos',
  ruta: '/workshop/los-3-campos/',
  producto: 'workshop-3-campos',
  estado: 'espera', // sin fecha nueva todavía (24/12/2026)
  tipo: 'Workshop online',
  titulo: 'Los 3 Campos',
  bajada: 'Geometría Sagrada para terapeutas',
  intro: 'Entendé **cómo se aplica la Geometría Sagrada en una sesión real**, en 2 encuentros en vivo con Monique, Pablo y parte del equipo de formadoras.',
  foto: 'prog-camilla', fotoAlt: 'Monique Dumoulin durante una sesión, con yantras de colores en la pared',
  encuentros: ['2026-06-13T11:30', '2026-06-20T11:30'], // edición de junio: cambiar cuando haya fecha nueva
  duracion: '2 horas cada uno', dias: '2 sábados',
  video: null, bienvenida: { provider: 'vimeo', id: '1200907282' }, zoom: null, whatsapp: null, grabacion: [],
  dolor: {
    titulo: 'Te formaste, atendés y te seguís capacitando. Y aun así, algo de esto te suena',
    items: [
      { t: 'Sos una más entre miles', x: 'Reiki, registros, biodecodificación. Hiciste todo bien y **sentís que igual te perdés en el montón**, sin saber cómo mostrar lo que te hace distinta.' },
      { t: 'Los cambios no duran', x: 'Lográs un movimiento en tu consultante, lo ves, te emocionás. **Y a las semanas vuelve a donde estaba.**' },
      { t: 'Terminás cansada o vacía', x: 'Hay días en que das y das, poniendo tu propia energía, **hasta que no te queda nada** o te llevás las emociones del otro.' },
    ],
  },
  puente: {
    titulo: 'La forma hace el trabajo. Vos guiás',
    texto: 'Cuando entendés los 3 campos, **dejás de improvisar con tu propia energía**. Tenés un mapa para saber desde dónde acompañar a cada persona.',
    columnas: [
      { t: 'Campo electromagnético', x: 'Lo trabajás con color, con sonido, con palabras y con energía.', img: 'campo-electromagnetico', dibujo: 'onda' },
      { t: 'Campo gravitacional', x: 'Acá están los sólidos platónicos: las formas que ordenan y sostienen.', img: 'campo-gravitacional', dibujo: 'solido' },
      { t: 'Campo de potencial', x: 'El del cuerpo de luz, las primeras 8 células y el Merkaba.', img: 'campo-potencial', dibujo: 'merkaba' },
    ],
  },
  aprender: {
    titulo: 'Qué vas a aprender en estos 2 encuentros',
    items: [
      { t: 'Los 3 campos en profundidad', x: 'El mapa energético que ordena toda terapia con la forma.', dibujo: 'campos' },
      { t: 'El cuerpo de luz y el Merkaba', x: 'Las 8 primeras células y la base que sostiene tu trabajo desde adentro.', dibujo: 'merkaba' },
      { t: 'Tus primeros trazos y su lectura', x: 'Trazás a mano, reconocés tu eje y leés tu figura en sus 9 sectores.', dibujo: 'lectura' },
      { t: 'Tu sólido, construido por vos', x: 'Cada sólido es un elemento. Elegís el tuyo y lo construís con tus manos.', dibujo: 'solido' },
      { t: 'La información de los laberintos', x: 'Una herramienta para que tu consultante tome conciencia, sin que le des un diagnóstico.', dibujo: 'laberinto' },
      { t: 'La forma que reordena', x: 'Un experimento simple que muestra cómo podés facilitar ese orden.', dibujo: 'onda' },
    ],
  },
  resumen: '2 encuentros en vivo por Zoom, de 2 horas cada uno, y tus preguntas por correo',
  garantia: { t: 'Garantía: si sentís que no es para vos, pedí tu reembolso', x: 'Hacé el primer encuentro completo y entregá los trabajos prácticos. Si sentís que no es para vos, escribinos y te devolvemos el 100%.' },
  aclaracion: 'Es un complemento de tu práctica y no reemplaza ninguna consulta médica.',
  preventa: { nombre: 'Preventa 1', hasta: '' }, // PENDIENTE: hasta cuándo (Pablo)
  pack: 'workshop-pack', // imagen del paquete (public/img), 1600 x 680
  valor: 'USD 77', // precio de la edición de junio
  bonos: {
    titulo: 'Con tu workshop te llevás 4 regalos',
    items: [
      { t: '7 Trazos de Geometría Sagrada', x: 'eBook en PDF', img: '/img/ebook-7-trazos-tapa.webp', tipo: 'libro', valor: 'USD 67', cuando: 'ya', archivos: [{ t: 'Descargar', href: drive('1BLDiDCGUIMsb3EzKQwFt03Acz0gXSF4Y') }],
        aprende: ['Trazar tus primeros mandalas, aunque no sepas dibujar', 'Una forma simple de leer un trazo', 'Reconocer el campo de energía de una persona'] },
      { t: 'Los secretos de los Sólidos Platónicos', x: 'eBook en PDF', img: '/img/ebook-solidos-tapa.webp', tipo: 'libro', valor: 'USD 47', cuando: 'clase1', archivos: [{ t: 'Descargar', href: drive('19oYUXFKKvurmpGTVelbtm9SQgME97kgR') }],
        aprende: ['Su relación con los chakras y los 5 elementos', 'Cómo trazarlos desde la Flor de la Vida', 'Cómo trabajar con ellos en tus sesiones'] },
      { t: 'Meditando con los Sólidos Platónicos', x: '6 audios para descargar', img: '/img/audios-pantalla.webp', tipo: 'tablet', valor: 'USD 47', cuando: 'clase1',
        archivos: [['Meditación de anclaje', '1RIA-dvcp1k8EqVXUXjZ0NV2kFpCJ9cwK'], ['Tetraedro', '1Tj7ZXQkWqiQ76SnVrbaU-Oavat_okEPN'], ['Cubo', '1RmmomlOudhEIIEptJsWBLl-e2_FpjPhV'], ['Octaedro', '1v__slXBS5gEX9We5xOHHK9xuMgFdWwIH'], ['Icosaedro', '114VmF9DF_AWeaV2eXEGMjuU40q6aIJi5'], ['Dodecaedro', '1Y8bu91zulYtJ9nYc8oMj_GAsqpjyRUZ6']].map(([t, id]) => ({ t, href: drive(id) })),
        aprende: ['Vivir cada forma en vos antes de guiarla', 'Recrear los sólidos alrededor de una persona', 'Escucharlos las veces que quieras'] },
      { t: 'La grabación y material sorpresa', x: 'La grabación, por 7 días', img: '/img/taller-monique-800.webp', tipo: 'video', valor: 'incalculable', cuando: 'clase1', archivos: [],
        aprende: ['Volver a ver los 2 encuentros, o ponerte al día si no llegaste', 'Material adicional sorpresa: **el mismo que usa nuestra Formación**'] },
    ],
  },
  // Certificado de asistencia (Pablo, 24/12/2026). La entrevista final es con el equipo: ahí se presenta la Especialización.
  certificado: { t: 'Certificado de asistencia', x: 'Con tu participación, un trabajo práctico y una entrevista final con el equipo', pasos: ['Participás de **todas las actividades**', 'Entregás **un trabajo práctico**', 'Tenés **una entrevista final con el equipo**, para ver tu trabajo y cómo seguir'] },
  // De la página de junio. No se pasaron los 3 que hablan de insomnio, tinnitus y autismo: Facebook y las leyes de salud no lo permiten.
  testimonios: [
    { texto: 'Hace 12 años que trabajo como terapeuta y hoy estoy experimentando el paso siguiente. He ganado en claridad, seguridad y en conocimiento interno. Ahora entiendo el mapa que une todos mis conocimientos previos.', nombre: 'María Luciana C.', lugar: 'Estudiante de la Formación, Argentina', pais: 'ar' },
    { texto: 'Siento que el protocolo me dio claridad a mí, pero también a ellos. Me siento más segura a la hora de brindar mi servicio y empiezo a notar que mis consultantes me recomiendan más.', nombre: 'Astrid L.', lugar: 'Estudiante de la Formación, Colombia', pais: 'co' },
    { texto: 'He hecho decenas de cursos, pero este fue superlativo. No solo por la claridad y el orden de la información, sino gracias a Pablo, con toda su atención y profesionalismo. Solo con escuchar la voz de Monique ya es un placer.', nombre: 'Graciela C.', lugar: 'Estudiante de la Formación, Argentina', pais: 'ar' },
  ],
  // Del micrositio de FunnelUp (recursos-adicionales). Las grabaciones de junio no se pasaron: son de esa edición.
  recursos: [
    { id: 'inicio', menu: 'Empezá acá', titulo: 'Empezá acá', bajada: 'Mirá este video antes de comenzar, para aprovechar todos los recursos de tu workshop.', cuando: 'ya', bloques: [
      { t: 'video', v: { provider: 'vimeo', id: '1200907282' }, titulo: 'Cómo usar esta página' }, { t: 'encuentros' }] },
    { id: 'encuentro-1', menu: 'Encuentro 1', titulo: 'Encuentro 1', cuando: 'ya', bloques: [
      { t: 'grabacion', n: 1 },
      { t: 'archivos', items: [{ t: 'Cuadernillo de trabajo', href: drive('14x4fph7AeI7YHL4f9o-dsNYtn83y7NRB') }, { t: 'Cuadernillo de lectura de trazos', href: drive('1RpGwZze4MI_pPDULn7vf4H0B6tPY8tTs') }, { t: 'Código de Ética del Terapeuta Geómetra', href: drive('1GQLa58JMfBW-ObTwkIqELosGlj3hlg8S') }] }] },
    { id: 'ebook-7-trazos', menu: 'eBook 7 Trazos', titulo: '7 Trazos de Geometría Sagrada', bajada: 'Antes de abrirlo, elegí una intención. Eso enriquece toda la experiencia.', cuando: 'ya', bloques: [
      { t: 'tapa', img: '/img/ebook-7-trazos-tapa.webp', tipo: 'libro', x: 'eBook en PDF, con los 7 trazos completos.', archivo: drive('1BLDiDCGUIMsb3EzKQwFt03Acz0gXSF4Y') },
      { t: 'tarea', titulo: 'Tarea 1: elegí e integrá un trazo', pasos: ['Elegí una intención personal.', 'Abrí el eBook y elegí uno de los seis primeros trazos. El laberinto cretense lo trabajamos en el Encuentro 2.', 'Leelo completo, estereografialo y sacale una foto.'], preguntas: ['¿Qué intención elegiste?', '¿Qué trazo elegiste y por qué ese?', '¿Qué aprendiste del trazo?', '¿Qué viviste al hacerlo?'] }] },
    { id: 'lectura', menu: 'Lectura de trazos', titulo: 'Lectura de trazos', bajada: 'Aprendé a leer tus trazos.', cuando: 'ya', bloques: [{ t: 'video', v: { provider: 'youtube', id: 'nkLO7ln8R3U' }, titulo: 'Lectura de trazos' }] },
    { id: 'encuentro-2', menu: 'Encuentro 2', titulo: 'Encuentro 2', cuando: 'clase1', bloques: [
      { t: 'grabacion', n: 2 }, { t: 'archivos', items: [{ t: 'Cuadernillo de trabajo', href: drive('1xkmnSPOA3DPPM5un3Q7O7GB_ZeGEk-WA') }] }] },
    { id: 'ebook-solidos', menu: 'eBook Sólidos Platónicos', titulo: 'Los secretos de los Sólidos Platónicos', bajada: 'Sus chakras, sus elementos y su relación con la Flor de la Vida. Trae las plantillas para construirlos.', cuando: 'clase1', bloques: [
      { t: 'tapa', img: '/img/ebook-solidos-tapa.webp', tipo: 'libro', x: 'eBook en PDF, más de 70 páginas.', archivo: drive('19oYUXFKKvurmpGTVelbtm9SQgME97kgR') },
      { t: 'tarea', titulo: 'Tarea 2: elegí y construí tu sólido', pasos: ['Elegí uno de los cinco sólidos **por intuición**, sin leer primero de qué se trata.', 'Leé su información: qué chakra trabaja, con qué elemento se relaciona y cómo se vincula con la Flor de la Vida.', 'Construilo con las plantillas del eBook y traelo al Encuentro 2. El dodecaedro es el más difícil: apoyate en los videos de «Cómo trazar los sólidos».'], preguntas: ['¿Qué sólido elegiste y por qué ese?', '¿Qué información encontraste sobre él?', '¿Cómo fue construirlo? ¿Qué apareció en el proceso?', '¿Qué notás diferente desde que lo tenés cerca?'] }] },
    { id: 'trazar-solidos', menu: 'Cómo trazar los sólidos', titulo: 'Cómo trazar los Sólidos Platónicos', bajada: 'Tocá el sólido que querés trazar y mirá su video.', cuando: 'clase1', bloques: [{ t: 'solidos', items: [
      { n: 'Tetraedro', idx: 0, v: { provider: 'youtube', id: 'GvokB2C4rM4' } }, { n: 'Cubo', idx: 1, v: { provider: 'youtube', id: 'TNYHXfdaWwI' } }, { n: 'Octaedro', idx: 2, v: { provider: 'youtube', id: '-6JlIg5NFUE' } }, { n: 'Icosaedro', idx: 3, v: { provider: 'vimeo', id: '820531511?h=a53f05a72f' } }, { n: 'Dodecaedro', idx: 4, v: { provider: 'youtube', id: 'yY22Mh8ldOQ' } }] }] },
    { id: 'meditaciones', menu: 'Audios y meditaciones', titulo: 'Meditando con los Sólidos Platónicos', bajada: 'Una meditación guiada por sólido. Hacé la del que elegiste en la Tarea 2.', cuando: 'clase1', bloques: [
      { t: 'solidos', items: [
        { n: 'Tetraedro', idx: 0, v: { provider: 'vimeo', id: '1187502431' }, descarga: drive('1Tj7ZXQkWqiQ76SnVrbaU-Oavat_okEPN') }, { n: 'Cubo', idx: 1, v: { provider: 'vimeo', id: '1187502349' }, descarga: drive('1RmmomlOudhEIIEptJsWBLl-e2_FpjPhV') }, { n: 'Octaedro', idx: 2, v: { provider: 'vimeo', id: '1187502234' }, descarga: drive('1v__slXBS5gEX9We5xOHHK9xuMgFdWwIH') }, { n: 'Icosaedro', idx: 3, v: { provider: 'vimeo', id: '1187502095' }, descarga: drive('114VmF9DF_AWeaV2eXEGMjuU40q6aIJi5') }, { n: 'Dodecaedro', idx: 4, v: { provider: 'vimeo', id: '1187501978' }, descarga: drive('1Y8bu91zulYtJ9nYc8oMj_GAsqpjyRUZ6') }] },
      { t: 'archivos', items: [{ t: 'Meditación de anclaje, para empezar', href: drive('1RIA-dvcp1k8EqVXUXjZ0NV2kFpCJ9cwK') }] },
      { t: 'tarea', titulo: 'Tarea 3: meditá con tu sólido', pasos: ['Hacé la meditación del sólido que elegiste. No hay tiempo mínimo ni máximo: dejá que la experiencia suceda.'], preguntas: ['¿Qué viviste en la meditación?', '¿Cómo te imaginás usando este sólido con un consultante?'] }] },
    { id: 'herramientas', menu: 'Herramientas del terapeuta', titulo: 'Herramientas del Terapeuta Geómetra', bajada: 'Un recorrido por las herramientas que usamos en las sesiones de terapia con Geometría Sagrada.', cuando: 'clase1', bloques: [{ t: 'video', v: { provider: 'vimeo', id: '1184840451' }, titulo: 'Herramientas del Terapeuta Geómetra' }] },
    { id: 'integrar', menu: 'Cómo integrar', titulo: 'Cómo integrar lo aprendido', cuando: 'clase1', bloques: [
      { t: 'columnas', titulo: 'Ejercicio 1: las tres columnas', intro: 'Agarrá una hoja y dibujá tres columnas, como estas. Debajo de cada una respondé la misma pregunta.', items: [{ n: 'Tubo Toro', dibujo: 'toroide' }, { n: 'Sólido', dibujo: 'solido' }, { n: 'Laberinto', dibujo: 'laberinto' }], pregunta: '¿Qué me dijo esto sobre mí que todavía no había visto?', cierre: 'Mirá las tres juntas: **¿qué tienen en común?** Eso es lo que la geometría vino a ordenar en vos.' },
      { t: 'tarea', titulo: 'Ejercicio 2: diez minutos de preguntas', pasos: ['Una vez por semana, elegí una persona de confianza y proponele una conversación de diez minutos en la que vos solo hacés preguntas. Sin consejos, sin interpretar, sin contar tu experiencia.', 'Antes de empezar, trazá tu tubo toro. Para vos, no para mostrárselo.', 'Al terminar, escribí en tu cuaderno una sola cosa: en qué momento quisiste hablar en vez de preguntar. **Ahí está la práctica real: en vos como observador.**'], preguntas: [] }] },
    { id: 'certificado', menu: 'Tu certificado', titulo: 'Tu certificado de asistencia', bajada: 'Seguí estos 3 pasos para recibirlo.', cuando: 'clase1', bloques: [
      { t: 'tarea', titulo: 'Cómo lo conseguís', pasos: ['Participá de **todas las actividades** de los 2 encuentros.', 'Entregá **un trabajo práctico**.', 'Tené **una entrevista final con el equipo**, para ver tu trabajo y cómo seguir. Escribinos a info@espaciodegeometriasagrada.com para coordinarla.'], preguntas: [] }] },
    { id: 'libro', menu: 'Nuestro libro', titulo: 'Geometría Sagrada, el libro', bajada: 'Un camino de re-descubrimiento personal, de Monique Dumoulin con la colaboración de Pablo Pettinaroli.', cuando: 'ya', bloques: [{ t: 'libro' }] },
    { id: 'especializacion', menu: 'Seguí con la Especialización', titulo: 'Especialización en Terapias con Geometría Sagrada', bajada: 'Si querés ir más a fondo: 9 meses, online y con certificación. Se empieza con una entrevista, sin compromiso.', cuando: 'ya', bloques: [
      { t: 'video', v: { provider: 'vimeo', id: '1087218500' }, titulo: 'Especialización en Terapias con Geometría Sagrada' }, { t: 'boton', x: 'Pedir mi entrevista de admisión', href: '/formaciones/admision/' }] },
  ],
  preguntas: [
    { title: '¿Necesito experiencia en Geometría Sagrada?', text: '**No.** Está pensado para terapeutas que quieren incorporarla a su trabajo. Empezamos desde el trazo y **salís con tu primera figura leída**.' },
    { title: '¿Qué pasa si no puedo estar en vivo?', text: '**Tenés la grabación por 7 días** para ponerte al día. La experiencia en vivo es donde más se aprovecha.' },
    { title: '¿Qué necesito para participar?', text: '**Hojas de dibujo blancas, lápiz, compás, regla y una tijera.** En el primer encuentro te guiamos con todo.' },
    { title: '¿Cuándo recibo los bonos y el link?', text: 'Después de pagar completás una ficha corta y **ya descargás el primer eBook**. Los demás bonos se habilitan **al terminar el primer encuentro**. El link para entrar **te llega por correo unos días antes**.' },
    { title: '¿Esto es lo mismo que la Formación? ¿Puedo enseñarlo?', text: '**No.** Es una experiencia de 2 encuentros para que entiendas cómo se aplica la Geometría Sagrada en una sesión. **No habilita a enseñar.** Si querés ir más a fondo, están la **Especialización en Terapias** y la **Formación Profesional**.' },
    { title: '¿Recibo un certificado?', text: '**Sí, un certificado de asistencia.** Lo recibís si participás de todas las actividades, entregás un trabajo práctico y tenés una entrevista final con el equipo. Es de asistencia: no te habilita a enseñar ni a ejercer.' },
    { title: '¿Y si no me gusta?', text: 'Hacé el primer encuentro completo y entregá los trabajos prácticos. Si sentís que no es para vos, escribinos y **te devolvemos el 100%**.' },
  ],
  materiales: ['Hojas de dibujo blancas', 'Lápiz', 'Compás', 'Regla', 'Tijera'],
  ficha: {
    titulo: 'Contestá estas 4 preguntas',
    texto: 'Queremos conocerte mejor y personalizar tu proceso.',
    foto: 'equipo-monique', fotoAlt: 'Monique Dumoulin sonríe con un sólido en las manos',
    preguntas: [
      { id: 'terapeuta', q: '¿Qué tipo de terapeuta sos hoy?', opciones: ['Médica/o, psicóloga/o o psiquiatra', 'Terapeuta holística o energética', 'Reiki, energía o vibracional', 'Coach o facilitadora/or', 'Biodecodificación o constelaciones familiares', 'Tengo otro tipo de trabajo'] },
      { id: 'tiempo', q: '¿Hace cuánto acompañás personas?', opciones: ['Todavía no empecé, me gustaría', 'Menos de un año', '1 a 3 años', '3 a 5 años', '5 a 10 años', '10 años o más'] },
      { id: 'desafio', q: 'Hoy, ¿cuál es tu mayor desafío?', opciones: ['Sentirme más segura/o con mis herramientas', 'Diferenciarme de otros terapeutas', 'Tener más consultantes', 'Integrar algo más profundo a mi práctica', 'Encontrar una especialización que resuene conmigo', 'Siento que mi práctica está estancada'] },
      { id: 'motivo', q: '¿Qué te hizo entrar a este workshop?', ayuda: 'Contanos con tus palabras.' },
    ],
  },
  despues: { t: 'Especialización en Terapias con Geometría Sagrada', x: '9 meses, online y con certificación. Aprendés los protocolos completos para sumar a tus sesiones.', href: '/formaciones/especializacion-en-terapias/' },
};

export const EMBUDOS: Embudo[] = [WORKSHOP_3_CAMPOS];
export type PasoEmbudo = 'venta' | 'gracias' | 'acceso';
export const rutaDe = (e: Embudo, p: PasoEmbudo) => (p === 'venta' ? e.ruta : `${e.ruta}${p}/`);
export function embudoDe(path: string): { e: Embudo; paso: PasoEmbudo } | null {
  for (const e of EMBUDOS) for (const paso of ['venta', 'gracias', 'acceso'] as const) if (rutaDe(e, paso) === path) return { e, paso };
  return null;
}
// "2026-06-13T11:30" → fecha (hora de Argentina)
export const fechaDe = (x: string) => new Date(`${x}:00-03:00`);
