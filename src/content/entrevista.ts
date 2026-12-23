// Entrevista de admisión en formato encuesta (Pablo, 23/12/2026): las mismas preguntas que los formularios de FunnelUp,
// una por pantalla y con barra de avance. Al final se abre el calendario de FunnelUp con todo ya completado:
// la persona solo aprieta "Continuar" y elige día y hora.
//   clave = nombre del campo en FunnelUp · v = valor EXACTO de la opción allá (con sus errores: no corregir) · t = lo que se lee acá.
// Si en FunnelUp cambian una pregunta u opción, hay que cambiarla también acá; si no, ese dato llega sin completar.
import type { Programa } from './formularios';

export type Opcion = { v: string; t: string };
export type Pregunta = { clave: string; q: string; ayuda?: string; nota?: string; tipo: 'una' | 'varias' | 'texto'; opciones?: Opcion[] };

const igual = (v: string): Opcion => ({ v, t: v });

const EDAD: Pregunta = { clave: 'tu_edad', q: '¿Qué edad tenés?', tipo: 'una', opciones: [igual('18 - 25'), igual('26 - 38'), igual('39 - 45'), igual('46 - 59'), igual('60 - 75'), { v: '75 o +', t: '75 o más' }] };
const ACTUALMENTE: Pregunta = {
  clave: 'actualmente', q: '¿Cuál es tu situación hoy?', tipo: 'una', opciones: [
    { v: 'Tienes disponible el tiempo para comenzar la Formación hoy mismo', t: 'Tengo tiempo disponible para comenzar hoy mismo' },
    { v: 'Estas realizando otra capacitación y quieres complementar estudiando Geometría Sagrada', t: 'Estoy haciendo otra capacitación y quiero complementarla con Geometría Sagrada' },
    { v: 'Estas averiguando para hacerlo más adelante (sólo abrimos inscripciones una vez al año)', t: 'Estoy averiguando para hacerlo más adelante (solo abrimos inscripciones una vez al año)' },
  ],
};
const INVERSION: Opcion[] = [
  { v: 'Hice mi presupuesto y dispongo del total de la Inversión para comenzar', t: 'Hice mi presupuesto y dispongo del total de la inversión para comenzar' },
  { v: 'Tengo o puedo conseguir U$D 500.- y financiar el resto', t: 'Tengo o puedo conseguir USD 500 y financiar el resto' },
  { v: 'No dispongo de ese monto ni lo dispondré en un futuro cercano. (El equipo evaluara la solicitud)', t: 'No dispongo de ese monto ni lo voy a tener en un futuro cercano (el equipo evalúa tu solicitud)' },
];
const CONOCERTE: Pregunta = { clave: 'cuentanos_un_poco_de_ti_para_que_podamos_conocerte_nos_encanta_leer_a_nuestros_futuros_estudiantes', q: 'Contanos un poco de vos para que podamos conocerte', ayuda: '¡Nos encanta leer a nuestros futuros estudiantes!', tipo: 'texto' };

export const ENTREVISTA: Record<Programa, { corto: string; id: string; preguntas: Pregunta[] }> = {
  'formacion-profesional': {
    corto: 'Formación Profesional', id: 'formacion', preguntas: [
      { clave: 'con_que_fines_deseas_formarte', q: '¿Con qué fines querés formarte?', ayuda: 'Podés elegir más de una.', tipo: 'varias', opciones: [igual('Autoconocimiento y desarrollo personal'), igual('Usarlo en mis terapias complementarias'), igual('Para armonizar espacios de otras personas'), igual('Dar talleres y cursos'), igual('Complementar mi trabajo')] },
      ACTUALMENTE,
      EDAD,
      CONOCERTE,
      { clave: 'sobre_la_inversion', q: 'Sobre la inversión', nota: 'La inversión total de la Formación, por los 9 meses de estudio, es de USD 2477. La mínima para comenzar es de USD 500. En la entrevista te contamos los planes de financiación y los bonos por inscripción temprana.', tipo: 'una', opciones: INVERSION },
    ],
  },
  'especializacion-en-terapias': {
    corto: 'Especialización en Terapias', id: 'terapias', preguntas: [
      { clave: '¿tienes_estudios_previos_en_estas_u_otras_disciplinas?_no_los_necesitas,_sólamente__necesitamos_conocer_más_de_ti', q: '¿Tenés estudios previos en estas u otras disciplinas?', ayuda: 'No los necesitás, solamente queremos conocer más de vos.', tipo: 'una', opciones: [
        { v: 'Si, tengo estudios realizados en Geometría Sagrada', t: 'Sí, estudié Geometría Sagrada' },
        { v: 'Tengo certificación en: Reiki, Bioenergética y/o Flores de Bach', t: 'Tengo certificación en Reiki, Bioenergética o Flores de Bach' },
        { v: 'Tengo titulo de matricula profesional en Medicina o Psicología', t: 'Tengo título o matrícula profesional en Medicina o Psicología' },
        { v: 'Tengo certificación en Coaching, PNL, Biodecodificasión', t: 'Tengo certificación en Coaching, PNL o Biodecodificación' },
        igual('Tengo otros tipos de conocimientos'),
        igual('No tengo conocimientos previos'),
      ] },
      ACTUALMENTE,
      EDAD,
      CONOCERTE,
      { clave: 'sobre_la_inversion', q: 'Sobre la inversión', nota: 'Con el descuento incluido, la inversión para comenzar la Especialización es de USD 1700 o el equivalente en tu moneda local. En la entrevista te contamos los planes de financiación, las opciones de pago en tu moneda y los bonos de regalo.', tipo: 'una', opciones: INVERSION },
    ],
  },
  'armonizacion-de-espacios': {
    corto: 'Especialización en Armonización de Espacios', id: 'armonizacion', preguntas: [
      { clave: 'tienes_estudios_previos_en_estas_u_otras_disciplinas_no_los_necesitas_slamente_necesitamos_conocer_ms_de_ti_lud_copy', q: '¿Cuál de estas frases te representa mejor hoy?', tipo: 'una', opciones: [
        igual('Quiero entender y armonizar mi propia casa. No busco convertir esto en una actividad profesional.'),
        igual('Estoy en un momento de replantearme mi actividad laboral y busco una nueva profesión con propósito e ingresos propios.'),
        igual('Soy interiorista / arquitecta / decoradora / terapeuta y quiero sumar esta especialidad a lo que ya ofrezco, aunque todavía no tenga un estudio consolidado con cartera activa.'),
        igual('Tengo estudio propio y cartera de clientes activa. Busco integrar esto como un servicio premium diferenciador y subir mi ticket.'),
      ] },
      ACTUALMENTE,
      EDAD,
      { clave: 'cuentanos_un_poco_de_ti_para_que_podamos_conocerte_nos_encanta_leer_a_nuestros_futuros_estudiantes_1wl_copy', q: 'Contanos en 2 o 3 líneas qué te trajo hasta acá hoy', tipo: 'texto' },
      { clave: 'cuentanos_en_2_3_lineas_que_te_trajo_hasta_aqui_hoy_0ji_copy', q: 'Si este programa funciona al 100%, ¿qué cambia en tu vida o en tu negocio dentro de 9 meses?', tipo: 'texto' },
      { clave: 'sobre_la_inversion', q: '¿Cuál de estos niveles sentís coherente con una formación certificada de 9 meses?', tipo: 'una', opciones: INVERSION },
    ],
  },
};

export const PROGRAMAS_ENTREVISTA = Object.keys(ENTREVISTA) as Programa[];
// ?programa=formacion | terapias | armonizacion (o el nombre largo)
export const programaDe = (q: string | null): Programa | null => PROGRAMAS_ENTREVISTA.find((k) => k === q || ENTREVISTA[k].id === q) ?? null;
