// "¿No sabés por dónde empezar?" (21/12/2026): preguntas, árbol de recomendaciones y textos de /tu-recomendacion/.
// Método ASK: preguntas fáciles de una por vez → en qué camino está la persona → qué la frena → nombre y correo → recomendación.
// La página de resultado es UNA sola y se arma con lo que viene en la dirección: ?c=camino&n=nivel&e=empezar&f=freno
// Mientras lista = false: la encuesta se ve solo en localhost y no guarda nada. Al aprobarla Pablo, pasar a true.
import { links } from '../content';

export const ENCUESTA = {
  lista: false,
  titulo: '¿No sabés por dónde empezar?',
  texto: 'Respondé 4 preguntas cortas y te decimos qué propuesta va con vos.',
  boton: 'Hacé clic acá',
};

export type Camino = 'mi' | 'terapias' | 'espacios' | 'profesion' | 'nose';
export type Nivel = 'nunca' | 'poco' | 'si';
export type Empezar = 'gratis' | 'casa' | 'persona' | 'formacion';
export type Freno = 'tiempo' | 'dibujo' | 'plata' | 'orden' | 'nada';
export type Respuestas = { c: Camino; n: Nivel; e: Empezar; f: Freno };

export const PREGUNTAS: { id: keyof Respuestas; q: string; opciones: [string, string][] }[] = [
  { id: 'c', q: '¿Qué te trae a la Geometría Sagrada?', opciones: [['mi', 'Quiero algo para mí y para mi casa'], ['terapias', 'Quiero sumarla a mis terapias'], ['espacios', 'Trabajo con espacios o arquitectura'], ['profesion', 'Quiero que sea mi profesión'], ['nose', 'Todavía no lo sé']] },
  { id: 'n', q: '¿Ya trazaste alguna vez?', opciones: [['nunca', 'Nunca'], ['poco', 'Un poco, por mi cuenta'], ['si', 'Sí, hice cursos o talleres']] },
  { id: 'e', q: '¿Cómo te gustaría empezar?', opciones: [['gratis', 'Gratis, para conocer'], ['casa', 'Practicando en casa'], ['persona', 'En persona, con otras personas'], ['formacion', 'Con una formación completa']] },
  { id: 'f', q: '¿Qué es lo que más te frena hoy?', opciones: [['tiempo', 'No tengo mucho tiempo'], ['dibujo', 'Creo que no sé dibujar'], ['plata', 'No puedo gastar mucho ahora'], ['orden', 'Hay tanto que no sé por dónde ir'], ['nada', 'Nada, quiero empezar ya']] },
];

export type Prod = 'clase' | 'club' | 'ebooks' | 'libro' | 'experiencias' | 'formacion' | 'terapias' | 'armonizacion';
// tiempo: respuesta a "no tengo mucho tiempo". entrevista: se entra con entrevista (suma ese botón).
export const PRODS: Record<Prod, { nombre: string; texto: string; cta: string; href: string; img: string; tiempo: string; entrevista?: boolean }> = {
  clase: { nombre: 'Clase gratuita mensual', texto: 'Un sábado al mes trazamos en vivo con Monique y Pablo. Es la forma más simple de conocernos.', cta: 'Reservar mi lugar', href: links.claseGratuita, img: 'clase-trazo', tiempo: 'Es una sola clase por mes, y después queda en nuestro canal de YouTube.' },
  club: { nombre: 'Club de Geómetras', texto: 'Todos los jueves trazás en vivo con Monique, por Zoom y con una comunidad que practica con vos. Podés probar con una clase suelta.', cta: 'Conocer el Club', href: '/club-de-geometras/', img: 'home-manifiesto', tiempo: 'Es una clase por semana y queda grabada.' },
  ebooks: { nombre: 'eBooks + MasterClass', texto: 'Tres eBooks de Monique para hacer tus primeros trazos en casa, paso a paso, con 6 audios y una MasterClass de regalo.', cta: 'Ver los eBooks', href: links.ebooks, img: 'home-ebooks-masterclass', tiempo: 'Los hacés cuando podés, sin horarios.' },
  libro: { nombre: 'El libro', texto: '12 años de enseñanza en 228 páginas, con los 4 pilares, ejercicios y láminas. No pide conocimientos previos.', cta: 'Quiero mi ejemplar', href: links.libro, img: 'libro-presentacion', tiempo: 'Lo leés y lo practicás a tu ritmo.' },
  experiencias: { nombre: 'Experiencias presenciales', texto: 'Un día o un fin de semana para trazar, construir y compartir en persona, con Monique y Pablo.', cta: 'Ver las próximas fechas', href: '/formaciones/experiencias/', img: 'taller-monique', tiempo: 'Es un solo día o un fin de semana.' },
  formacion: { nombre: 'Formación Profesional', texto: '11 cursos online que recorren los 4 pilares, desde 9 meses, con acompañamiento personalizado y Certificado Internacional.', cta: 'Ver la Formación', href: links.formacionInfo, img: 'home-formaciones', tiempo: 'Las primeras 6 materias se cursan a tu ritmo y las otras 5, en vivo.', entrevista: true },
  terapias: { nombre: 'Especialización en Terapias', texto: 'Aprendés a aplicar los protocolos de la Medicina de las Formas y a integrarlos a lo que ya hacés en tu consulta, sin dejarlo.', cta: 'Ver la Especialización', href: '/formaciones/especializacion-en-terapias/', img: 'home-pilar-medicina', tiempo: 'En la entrevista vemos juntos cuánto tiempo lleva y si es para vos ahora.', entrevista: true },
  armonizacion: { nombre: 'Armonización de Espacios', texto: '7 módulos en 9 meses, con tres caminos: para tu casa, para sumarlo a tu actividad o para tu estudio.', cta: 'Comparar los 3 caminos', href: '/formaciones/armonizacion-de-espacios/', img: 'home-pilar-armonizacion', tiempo: 'En la entrevista vemos juntos cuánto tiempo lleva y si es para vos ahora.', entrevista: true },
};

export const CAMINOS: Record<Camino, { titulo: string; texto: string }> = {
  mi: { titulo: 'Geometría Sagrada para vos y para tu casa', texto: 'Buscás algo propio: un rato con el compás, el papel y vos.' },
  terapias: { titulo: 'Geometría Sagrada para tus terapias', texto: 'Ya acompañás a otras personas y querés sumar una herramienta a tu consulta.' },
  espacios: { titulo: 'Geometría Sagrada para los espacios', texto: 'Mirás los lugares con otros ojos y querés trabajar con sus formas y proporciones.' },
  profesion: { titulo: 'Geometría Sagrada como profesión', texto: 'No buscás un pasatiempo: querés formarte y trabajar de esto.' },
  nose: { titulo: 'Tu primer encuentro con la Geometría Sagrada', texto: 'Todavía no sabés para qué la querés, y no hace falta saberlo para empezar.' },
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

export function porQue({ n, f }: Respuestas, prod: Prod): { nivel: string; freno: string } {
  const p = PRODS[prod];
  const nivel = n === 'nunca'
    ? (p.entrevista ? 'Nunca trazaste: en la entrevista te contamos cómo se empieza desde cero.' : 'Nunca trazaste, así que arrancás por algo simple.')
    : n === 'poco' ? 'Ya trazaste por tu cuenta: ahora te suma tener una guía.' : 'Ya hiciste cursos o talleres: con esto seguís avanzando.';
  const freno = {
    tiempo: p.tiempo,
    dibujo: 'No hace falta saber dibujar: alcanza con compás, regla y lápiz.',
    plata: prod === 'clase' ? 'No tiene costo.' : 'Si hoy preferís no gastar, empezá por la clase gratuita, que está acá abajo.',
    orden: 'Por eso te lo ordenamos: empezá por acá y dejá lo demás para después.',
    nada: 'Tenés ganas y ya sabés por dónde: este es tu primer paso.',
  }[f];
  return { nivel, freno };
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
