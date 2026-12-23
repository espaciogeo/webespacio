// "¿No sabés por dónde empezar?" (21/12/2026): preguntas, árbol de recomendaciones y textos de /tu-recomendacion/.
// Método ASK: preguntas fáciles de una por vez → en qué camino está la persona → qué la frena → nombre y correo → recomendación.
// La página de resultado es UNA sola y se arma con lo que viene en la dirección: ?c=camino&n=nivel&e=empezar&f=freno
// Mientras lista = false: la encuesta se ve solo en localhost y no guarda nada. Al aprobarla Pablo, pasar a true.
// Textos: Categoria Top Of One, https://docs.google.com/document/d/1MrQdU4gD1vMVZiVEl9Ng99MxNoIMslFm0z1180GVnjc/edit (los precios no van en este archivo).
import { links } from '../content';

export const ENCUESTA = {
  lista: false,
  titulo: '¿No sabés por dónde empezar?',
  texto: 'Respondé 4 preguntas y te decimos qué propuesta va con vos. Te lleva un minuto.',
  boton: 'Quiero saber por dónde empezar',
  datosTitulo: 'Ya tenemos tu recomendación',
  datosTexto: 'Decinos tu nombre y a qué correo te la mandamos. La ves ahora mismo en la pantalla y te queda guardada en tu casilla.',
  datosNombre: 'Tu nombre',
  datosCorreo: 'Tu correo',
  datosLograr: 'Contanos qué te gustaría lograr (opcional)',
  datosBoton: 'Ver mi recomendación',
  datosAviso: 'Usamos tu correo para mandarte tu resultado y novedades del Espacio. Podés darte de baja cuando quieras.',
  otras: 'También puede ir con vos',
  presencialTitulo: '¿Preferís que nos veamos en persona?',
  presencialTexto: 'Mirá las próximas Experiencias',
};

export type Camino = 'mi' | 'terapias' | 'espacios' | 'profesion' | 'nose';
export type Nivel = 'nunca' | 'poco' | 'si';
export type Empezar = 'gratis' | 'casa' | 'persona' | 'formacion';
export type Freno = 'tiempo' | 'dibujo' | 'plata' | 'orden' | 'nada';
export type Respuestas = { c: Camino; n: Nivel; e: Empezar; f: Freno };

export const PREGUNTAS: { id: keyof Respuestas; q: string; opciones: [string, string][] }[] = [
  { id: 'c', q: '¿Qué te trae a la Geometría Sagrada?', opciones: [['mi', 'Quiero algo para mí y para mi casa'], ['terapias', 'Quiero sumarla a mis terapias'], ['espacios', 'Trabajo, o quiero trabajar, con espacios'], ['profesion', 'Quiero que sea mi profesión'], ['nose', 'Todavía no lo sé']] },
  { id: 'n', q: '¿Alguna vez trazaste con compás?', opciones: [['nunca', 'Nunca'], ['poco', 'Un poco, por mi cuenta'], ['si', 'Sí, hice cursos o talleres']] },
  { id: 'e', q: '¿Cómo te gustaría empezar?', opciones: [['gratis', 'Con algo gratis'], ['casa', 'Practicando en casa'], ['persona', 'En persona, con otras personas'], ['formacion', 'Con una formación completa']] },
  { id: 'f', q: '¿Qué es lo que más te frena hoy?', opciones: [['tiempo', 'Tengo poco tiempo'], ['dibujo', 'Siento que no sé dibujar'], ['plata', 'Ahora no puedo gastar mucho'], ['orden', 'Hay tantas opciones que no sé cuál elegir'], ['nada', 'Nada, quiero empezar']] },
];

export type Prod = 'clase' | 'club' | 'ebooks' | 'libro' | 'experiencias' | 'formacion' | 'terapias' | 'armonizacion';
// principal: por qué va con vos (recomendación grande) · texto: el de la tarjeta · entrevista: se entra con entrevista (suma ese botón).
export const PRODS: Record<Prod, { nombre: string; principal?: string; texto: string; cta: string; href: string; img: string; entrevista?: boolean }> = {
  clase: { nombre: 'Clase gratuita mensual', principal: 'Es la manera más simple de probar: una hora en vivo, con compás, regla y lápiz. Terminás la clase con un trazo hecho por vos y con una idea mucho más clara de si querés seguir.', texto: 'Una clase en vivo por mes, un sábado al mediodía. Trazás paso a paso con Monique, sin pagar nada.', cta: 'Reservar mi lugar gratis', href: links.claseGratuita, img: 'qh-prop-clases' },
  club: { nombre: 'Club de Geómetras', principal: 'Tenés un día fijo por semana para trazar con Monique y con un grupo, y los cursos de nuestros 4 pilares para avanzar en casa. Si querés ver cómo es, podés probar una sola clase.', texto: 'Todos los jueves a las 16 h (Argentina) trazás en vivo con Monique. Si no podés, queda grabado.', cta: 'Conocer el Club', href: '/club-de-geometras/', img: 'home-manifiesto' },
  ebooks: { nombre: 'eBooks', principal: 'Nunca trazaste y querés empezar en tu casa, a tu ritmo. El eBook «7 trazos de Geometría Sagrada» arranca desde el primer punto y te enseña también a leer lo que hiciste.', texto: 'Siete trazos explicados desde el primer punto, para hacer en casa cuando quieras. Vienen con regalos.', cta: 'Ver los eBooks', href: links.ebooks, img: 'qh-prop-ebooks' },
  libro: { nombre: 'El libro', texto: 'Los 4 pilares de la Geometría Sagrada en 228 páginas, con ejercicios. No necesitás conocimientos previos.', cta: 'Ver el libro', href: links.libro, img: 'libro-presentacion' },
  experiencias: { nombre: 'Experiencias presenciales', principal: 'Querés vivirlo con otras personas, cara a cara. En las Experiencias trazás, construís y compartís con Monique, Pablo y el equipo. Podés venir sin experiencia y sin conocer a nadie.', texto: 'Encuentros de un día y retiros para trazar, construir y compartir en persona con Monique, Pablo y el equipo.', cta: 'Ver las próximas fechas', href: '/formaciones/experiencias/', img: 'taller-monique' },
  formacion: { nombre: 'Formación Profesional', principal: 'Querés un recorrido completo, con orden y con acompañamiento. La Formación recorre los 4 pilares, es online y tiene tres niveles de certificación: llegás hasta donde vos quieras.', texto: 'El recorrido completo por los 4 pilares, online y con certificación. Para ejercer o enseñar.', cta: 'Conocer la Formación', href: links.formacionInfo, img: 'qh-prop-formacion', entrevista: true },
  terapias: { nombre: 'Especialización en Terapias', principal: 'Querés acompañar a otras personas con una herramienta más. En 9 meses, online, aprendés protocolos de Medicina de las Formas para sumar a tus sesiones, con certificación.', texto: 'Protocolos de Geometría Sagrada para sumar a tus sesiones. 9 meses, online, con certificación.', cta: 'Conocer la Especialización', href: '/formaciones/especializacion-en-terapias/', img: 'home-pilar-medicina', entrevista: true },
  armonizacion: { nombre: 'Armonización de Espacios', principal: 'Querés entender por qué un lugar funciona y otro no. En 9 meses, online, aprendés a leer un plano y a saber qué necesita cada espacio. Hay un camino especial para arquitectos.', texto: 'Aprendés a leer un plano y a saber qué necesita cada lugar. 9 meses, online, con certificación.', cta: 'Conocer la Especialización', href: '/formaciones/armonizacion-de-espacios/', img: 'home-pilar-armonizacion', entrevista: true },
};

// Título del resultado: va después del nombre ("Ana, así podés…")
export const TITULOS: Record<Camino, string> = {
  mi: 'esto es para vos y para tu casa',
  terapias: 'así podés sumarla a tus sesiones',
  espacios: 'así podés llevarla a los espacios',
  profesion: 'este es tu camino para hacerla profesión',
  nose: 'podés empezar por acá',
};
// Va a continuación del texto de la recomendación, según lo que más le frena
export const FRENOS: Record<Freno, string> = {
  tiempo: 'Y si tenés poco tiempo, empezá con un rato: un trazo entra en una tarde tranquila.',
  dibujo: 'Y no hace falta saber dibujar: el compás hace el círculo por vos.',
  plata: 'Y si hoy no es momento de gastar, la clase gratuita te espera un sábado por mes.',
  orden: 'Y no tenés que decidir todo hoy: con el primer paso alcanza.',
  nada: 'Y si ya tenés ganas, este es el momento: buscá el compás.',
};

// ---------- El árbol: [recomendación principal, segunda, tercera] ----------
// Debajo de la principal van SIEMPRE tres (Pablo, 21/12/2026): otra propuesta · el libro (en el medio) · la clase gratuita.
// Si la principal es la clase gratuita, su lugar lo toman las experiencias presenciales.
// Cada casilla puede tener una versión para quien nunca trazó y otra para quien ya trazó algo.
type Terna = [Prod, Prod, Prod];
type Casilla = Terna | { nunca: Terna; traza: Terna };
const ARBOL: Record<Camino, Record<Empezar, Casilla>> = {
  mi: {
    gratis: { nunca: ['clase', 'ebooks', 'libro'], traza: ['clase', 'club', 'libro'] },
    casa: { nunca: ['ebooks', 'club', 'libro'], traza: ['club', 'libro', 'clase'] },
    persona: ['experiencias', 'club', 'libro'],
    formacion: ['formacion', 'club', 'clase'],
  },
  terapias: {
    gratis: ['clase', 'terapias', 'libro'],
    casa: { nunca: ['club', 'terapias', 'libro'], traza: ['terapias', 'club', 'libro'] },
    persona: ['experiencias', 'terapias', 'libro'],
    formacion: ['terapias', 'formacion', 'clase'],
  },
  espacios: {
    gratis: ['clase', 'armonizacion', 'libro'],
    casa: { nunca: ['club', 'armonizacion', 'libro'], traza: ['armonizacion', 'club', 'libro'] },
    persona: ['experiencias', 'armonizacion', 'libro'],
    formacion: ['armonizacion', 'formacion', 'clase'],
  },
  profesion: {
    gratis: ['clase', 'formacion', 'libro'],
    casa: { nunca: ['club', 'formacion', 'libro'], traza: ['formacion', 'club', 'libro'] },
    persona: ['experiencias', 'formacion', 'libro'],
    formacion: ['formacion', 'club', 'clase'],
  },
  nose: {
    gratis: { nunca: ['clase', 'ebooks', 'libro'], traza: ['clase', 'club', 'libro'] },
    casa: { nunca: ['ebooks', 'clase', 'libro'], traza: ['club', 'libro', 'clase'] },
    persona: ['experiencias', 'clase', 'libro'],
    formacion: ['formacion', 'clase', 'club'],
  },
};

// Devuelve [principal, otra, libro, clase gratuita o presenciales]
export function recomendar({ c, n, e }: Respuestas): [Prod, Prod, Prod, Prod] {
  const x = ARBOL[c][e];
  const t = Array.isArray(x) ? x : n === 'nunca' ? x.nunca : x.traza;
  const principal = t[0];
  const delCamino: Prod = c === 'terapias' ? 'terapias' : c === 'espacios' ? 'armonizacion' : c === 'profesion' ? 'formacion' : 'club';
  const fijas: Prod[] = ['libro', 'clase', principal];
  const otra = [t[1], t[2], delCamino, n === 'nunca' ? 'ebooks' : 'formacion', 'club'].find((k) => !fijas.includes(k as Prod)) as Prod;
  return [principal, otra, 'libro', principal === 'clase' ? 'experiencias' : 'clase'];
}

// Lee ?c=&n=&e=&f= de la dirección. Si falta algo o está mal, devuelve null.
export function leerRespuestas(busqueda: string): Respuestas | null {
  const q = new URLSearchParams(busqueda);
  const r: Record<string, string> = {};
  for (const p of PREGUNTAS) {
    const v = q.get(p.id);
    if (!v || !p.opciones.some(([k]) => k === v)) return null;
    r[p.id] = v;
  }
  return r as Respuestas;
}
export const direccionResultado = (r: Respuestas) => `/tu-recomendacion/?c=${r.c}&n=${r.n}&e=${r.e}&f=${r.f}`;
export const textoOpcion = (id: keyof Respuestas, v: string) => PREGUNTAS.find((p) => p.id === id)?.opciones.find(([k]) => k === v)?.[1] ?? '';
