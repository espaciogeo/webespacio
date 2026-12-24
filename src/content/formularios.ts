// REGLA DE FORMULARIOS (12/12/2026, aprobada por Pablo). Todos los formularios de la web:
// anti-spam (Turnstile + campo trampa + 3 s + máx. 2 por hora), origen oculto, UTM, se guardan en Supabase y en la
// planilla "Consultas web" (una pestaña por grupo), avisan a info@ y NO van a GetResponse.
// Acá se decide, por tipo, a qué página va la persona después de enviar. El mail que recibe lo manda el Apps Script
// (scripts/apps-script-consultas.gs) o Kit (clase gratuita). Los textos finales de los mails los escribe Top Of One.

export type TipoFormulario =
  | 'consulta'              // Contacto general
  | 'consulta-programa'     // "¿Dudas o consultas?" de Formación profesional, Terapias, Armonización
  | 'pago'                  // Pago confirmado (datos después de pagar)
  | 'clase'                 // Inscripción a la clase gratuita (también va a Kit)
  | 'clase-perfil'          // Paso 2 de la landing nueva: preguntas + WhatsApp (Supabase + planilla, sin mail)
  | 'postulacion-espacio'   // Postulá tu espacio
  | 'postulacion-productor' // Productores
  | 'newsletter'            // Suscripción al newsletter (propio: queda en Supabase, no va a Kit)
  | 'entrevista'            // Entrevista de admisión en formato encuesta (Supabase; el turno se toma en el calendario de FunnelUp)
  | 'productor-numeros'     // Productores: deja sus datos para ver los números (Supabase + planilla y aviso como consulta)
  | 'inscripcion-retiro'    // Retiro de Uruguay, después de pagar
  | 'lectores'              // Entrada a la zona de lectores del libro (/lectores/): solo Supabase, sin mail
  | 'encuesta'              // "¿No sabés por dónde empezar?" (home): por ahora solo Supabase, sin mail
  | 'ficha'                 // Embudos: preguntas después de pagar un workshop, masterclass, etc. (Supabase + planilla)
  | 'lista-espera'          // Embudos: aviso de la próxima fecha (Supabase + planilla)
  | 'arrepentimiento'       // Botón de arrepentimiento y de baja de servicio (Supabase + planilla + aviso, con código)
  | 'club';                 // Alta al Club de Geómetras, después de comprar

export type Programa = 'formacion-profesional' | 'especializacion-en-terapias' | 'armonizacion-de-espacios';

// Página de cada programa → su programa (para la agenda de entrevistas después de la consulta).
export const PROGRAMA_POR_PAGINA: Record<string, Programa> = {
  '/formaciones/formacion-profesional/': 'formacion-profesional',
  '/formaciones/especializacion-en-terapias/': 'especializacion-en-terapias',
  '/formaciones/armonizacion-de-espacios/': 'armonizacion-de-espacios',
};

// Calendarios de entrevistas de admisión (GoHighLevel / FunnelUp). Se siguen usando hasta tener agenda propia.
export const AGENDA: Record<Programa, { nombre: string; calendario: string }> = {
  'formacion-profesional': { nombre: 'Formación Profesional', calendario: 'https://api.funnelup.io/widget/booking/6wlej1Q1EM4ZdUji7igb' },
  'especializacion-en-terapias': { nombre: 'Especialización en Terapias', calendario: 'https://api.funnelup.io/widget/booking/vKrYFwznvlz2uC9PqPAZ' },
  'armonizacion-de-espacios': { nombre: 'Especialización en Armonización de Espacios', calendario: 'https://api.funnelup.io/widget/booking/C0WqQeVDKhLOlLNVtxxj' },
};

export const GRACIAS = '/consulta-recibida/';
export const GRACIAS_CLASE = '/clase-gratuita/gracias/';

// Adónde va la persona después de enviar.
export function paginaDespues(tipo: TipoFormulario, programa?: Programa | null): string | null {
  switch (tipo) {
    case 'consulta': return GRACIAS;
    case 'consulta-programa': return programa ? `${GRACIAS}?programa=${programa}` : GRACIAS;
    case 'clase': case 'clase-perfil': return GRACIAS_CLASE;
    case 'postulacion-espacio': case 'postulacion-productor': return `${GRACIAS}?tipo=postulacion`;
    case 'inscripcion-retiro': return `${GRACIAS}?tipo=retiro`;
    case 'club': return `${GRACIAS}?tipo=club`;
    case 'lectores': return '/lectores/bienvenida/';
    case 'encuesta': return '/tu-recomendacion/';
    case 'entrevista': return null; // sigue el calendario en la misma página
    case 'newsletter': return null; // el gracias se ve en la misma página
    case 'ficha': case 'lista-espera': return null; // sigue en el mismo embudo (pages/Embudo.tsx)
    case 'arrepentimiento': return null; // el código se ve en la misma página
    case 'productor-numeros': return null; // se abre la calculadora en la misma página
    case 'pago': return null; // se queda en la página con el mensaje
  }
}

// Mensaje que queda en la misma página cuando no hay redirección.
export const MENSAJE_EN_PAGINA: Partial<Record<TipoFormulario, { titulo: string; texto: string }>> = {
  pago: {
    titulo: 'Tu notificación de pago fue recibida',
    texto: 'Hemos recibido tu notificación de pago, haremos unas verificaciones técnicas y te escribimos con el acceso a la brevedad.',
  },
};

// Próxima clase gratuita: se completa cada mes y se ve en /clase-gratuita/ y en /clase-gratuita/gracias/.
// fecha: AAAA-MM-DD · hora: hora de Argentina (ej. '11:00') · titulo: el tema de la clase.
// Si fecha está vacía se muestra "Muy pronto te avisamos la fecha".
export const PROXIMA_CLASE_GRATUITA = {
  fecha: '2027-01-09', // Pablo, 21/12/2026
  hora: '12:00',
  titulo: 'Tu trazo para el 2027', // Pablo, 21/12/2026
  subtitulo: 'Trazá con una intención para tu año',
  // Foto de la portada de la landing (nombre en public/img, ver img-manifest). Se cambia cada mes.
  foto: 'clase-trazo',
  // "Qué vas a aprender": de 3 a 5 cajitas. El tema lo eligió Pablo; estos textos los confirma Top Of One con la presentación de la clase.
  aprende: [
    { t: 'Elegir tu intención', d: 'Qué querés para tu 2027. Es el centro desde donde nace tu trazo.' },
    { t: 'Trazar paso a paso', d: 'Tu trazo del año, con compás, regla y lápiz. No hace falta saber dibujar.' },
    { t: 'Leer tu trazo', d: 'Qué significa la forma que trazaste y qué te muestra de vos.' },
    { t: 'Llevarlo a tu año', d: 'Dónde ponerlo en tu casa y cómo volver a él durante el 2027.' },
    { t: 'Trazar en comunidad', d: 'En vivo, con personas de todo el mundo trazando al mismo tiempo.' },
  ],
};

// Lista de YouTube con las grabaciones de las clases gratuitas.
export const LISTA_CLASES_GRATUITAS = 'PLuzKGq9hd5JbHClSSt1AFJC6VmHh1BMFO';
// Grabación que se muestra en /clase-gratuita/gracias/. Después de cada clase: poner acá el id del video (lo que va
// después de "v="). Si se deja vacío, se busca el más reciente de la lista (api/ultima-clase.ts; YouTube a veces no responde).
// Página de gracias de la clase gratuita: hoy muestra la grabación de la última clase (Pablo, 22/12/2026). Más adelante va a ser un embudo con videos de bajo precio (USD 7, 17 o 27) que cambia mes a mes: antes de cada cambio, preguntarle qué se activa y qué se desactiva.
export const ULTIMA_CLASE_GRATUITA = { id: 'wwIV4tt35uM', titulo: 'Todo empieza en el centro: trazá tu primera Flor de la Vida' }; // clase del 19/12/2026

// Formularios propios que reemplazan a los de FunnelUp y Google Forms (preguntas copiadas de los originales).
type Campo = { label: string; type: string; required: boolean; id: string; options: string[] };
const c = (id: string, label: string, type = 'text', required = true, options: string[] = []): Campo => ({ id, label, type, required, options });

export const FORM_POSTULA_ESPACIO: Campo[] = [
  c('name', 'Nombre y apellido'),
  c('whatsapp', 'Tu WhatsApp (con código de país)', 'tel'),
  c('email', 'Tu email', 'email'),
  c('direccion', 'Dirección del lugar'),
  c('pais', 'País'),
  c('ciudad', 'Ciudad o pueblo'),
  c('provincia', 'Provincia (región / estado)'),
  c('web', 'Sitio web', 'url', false),
  c('instagram', '¿Tenés Instagram? Pasanos el usuario', 'text', false),
  c('capacidad_sin_mesa', 'Capacidad máxima: personas sentadas sin mesa', 'number'),
  c('capacidad_con_mesa', 'Capacidad máxima: personas sentadas con mesa de trabajo', 'number'),
  c('medidas', 'Medidas del salón'),
  c('servicios', '¿Qué servicios incluye el salón?', 'checkbox', true, ['WiFi', 'WiFi diferenciado para producción', 'Sonido', 'Proyector / pantalla', 'Escenario o tarima', 'Iluminación de escenario', 'Estacionamiento', 'Salón para producción', 'Café / agua continuo', 'Servicio de comidas', 'Personal de atención técnica', 'Personal de atención al público', 'Baños únicos', 'Baños diferenciados por género', 'Seguro para asistentes', 'Emergencias médicas', 'Otro']),
  c('servicios_extra', '¿Qué servicios adicionales brindás o podés tercerizar?', 'checkbox', true, ['Traslados desde/hacia aeropuerto o terminal', 'Recepción y entrega de encomiendas', 'Hospedaje', 'Asistencia de producción', 'Fotografía o filmación', 'Difusión, venta y cobro de entradas', 'Otro']),
  c('aclaraciones', 'Usá este espacio para aclarar', 'textarea', false),
  c('message', 'Contanos, ¿cómo trabajás?', 'textarea'),
  c('fotos', 'Link con fotos del lugar (Google Drive, Google Fotos o Instagram)', 'url', false),
];

export const FORM_PRODUCTORES: Campo[] = [
  c('name', 'Nombre y apellido'),
  c('whatsapp', 'Teléfono / WhatsApp (con código de país)', 'tel'),
  c('email', 'Email', 'email'),
  c('ciudad', 'Ciudad'),
  c('pais', 'País'),
  c('message', 'Contanos con qué contás: espacio, alumnos o comunidad, eventos que hayas hecho', 'textarea'),
  c('inversion', 'Producir el seminario lleva una inversión inicial. ¿Podés asumirla?', 'radio', true, ['Sí', 'Lo quiero conversar', 'No por ahora']),
];

export const FORM_RETIRO: Campo[] = [
  c('name', 'Nombre y apellido'),
  c('email', 'Tu email', 'email'),
  c('whatsapp', 'Tu WhatsApp (con código de país)', 'tel'),
  c('personas', '¿A cuántas personas querés inscribir?', 'radio', true, ['Yo sola/o', 'Yo + 1', 'Yo + 2', 'Grupo de 4', 'Más de 4 personas']),
  c('desde', '¿Desde qué lugar hacés tu inscripción?', 'radio', true, ['Uruguay', 'Argentina', 'Otros países']),
  c('plan', 'Plan de pagos', 'radio', true, ['Único pago por el total de las entradas elegidas', 'Plan de 3 pagos mensuales (10% de recargo)']),
  c('message', 'Si inscribís a otras personas, escribí sus nombres y emails. Si pagaste por transferencia, el número de operación', 'textarea', false),
];

export const FORM_CLUB: Campo[] = [
  c('name', 'Nombre'),
  c('email', 'Mail con el que te inscribiste', 'email'),
  c('whatsapp', 'WhatsApp, con el código de país (para sumarte al grupo y mandarte los recordatorios)', 'tel'),
  c('pais_ciudad', 'País y ciudad'),
  c('motivo', '¿Qué te trajo al Club? (podés elegir más de una)', 'checkbox', true, ['Darme un rato para mí', 'Volver a crear, hacer algo con las manos', 'Armonizar mi casa', 'Sumarlo a mi trabajo', 'Aprender Geometría Sagrada desde cero', 'Otro']),
  c('experiencia', '¿Cuánta experiencia tenés trazando?', 'radio', true, ['Ninguna', 'Alguna vez, por mi cuenta', 'Hice cursos o clases del Espacio', 'Soy estudiante o egresada/o de la Formación']),
  c('en_vivo', '¿Vas a poder estar en vivo los jueves a las 16 h (Argentina)?', 'radio', true, ['Sí, casi siempre', 'A veces', 'No, veo las grabaciones']),
  c('message', '¿Qué te gustaría trazar o aprender en el Club?', 'textarea', false),
  c('a_fondo', '¿Te interesa ir más a fondo más adelante? (podés elegir más de una)', 'checkbox', true, ['Formación en Geometría Sagrada', 'Especialización en Terapias', 'Especialización en Armonización de Espacios', 'Por ahora, solo el Club']),
  c('como_conociste', '¿Cómo nos conociste?', 'radio', true, ['Instagram', 'YouTube', 'El libro', 'Una clase gratuita', 'Me lo recomendó alguien', 'Otro']),
  c('materiales', 'Para las clases necesitás compás, regla, lápiz y hojas blancas', 'checkbox', false, ['Ya lo tengo']),
];
