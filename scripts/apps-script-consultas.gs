/**
 * Formularios de la web → planilla "Consultas web" (una pestaña por grupo) + aviso a info@ + mail a la persona.
 * Espacio de Geometría Sagrada · versión 5 · 23/12/2026 (mail con la recomendación de la encuesta, código de arrepentimiento, aviso de ventas y textos finales de Top Of One)
 *
 * PARA ACTUALIZAR (ya instalado):
 *  1. Abrí el proyecto "Consultas web" en script.google.com (con info@).
 *  2. Borrá todo el código, pegá este archivo entero y guardá (Ctrl+S).
 *  3. Implementar → Gestionar implementaciones → lápiz (Editar) → Versión: "Nueva versión" → Implementar.
 *     La URL /exec y la palabra secreta NO cambian.
 *
 * Los textos de los mails los escribe Top Of One.
 * Regla de seguridad: los mails a la persona son de texto FIJO. Nunca repiten lo que escribió (ni el nombre).
 */

const AVISO_A = 'info@espaciodegeometriasagrada.com';
const NOMBRE_REMITENTE = 'Espacio de Geometría Sagrada';
const WEB = 'https://espaciodegeometriasagrada.com';
// La web pregunta este número antes de mandar el paso 2 de la clase: con la versión 3 le llegaría a la persona un mail equivocado.
const VERSION = 5;
// Estos tipos solo suman la fila: sin aviso a info@ ni mail a la persona (ya los recibió al anotarse).
const SOLO_PLANILLA = ['clase-perfil', 'ficha', 'lista-espera'];
const ENCABEZADOS = ['Fecha', 'Origen (desde dónde escribió)', 'Nombre', 'Email', 'Mensaje', 'Otros datos', 'Página', 'Formulario', 'Estado'];

// Pestaña de la planilla según el tipo de formulario.
const PESTANA = {
  'consulta': 'Consultas',
  'consulta-programa': 'Consultas',
  'pago': 'Pagos',
  'clase': 'Clase gratuita',
  'clase-perfil': 'Clase gratuita',
  'postulacion-espacio': 'Postulaciones',
  'postulacion-productor': 'Postulaciones',
  'inscripcion-retiro': 'Retiro Uruguay',
  'club': 'Club',
  'encuesta': 'Encuesta',
  'arrepentimiento': 'Arrepentimientos',
  'venta': 'Pagos',
  'ficha': 'Fichas de workshops',
  'lista-espera': 'Listas de espera',
};
// La encuesta suma la fila y manda el mail a la persona, sin avisar a info@ cada vez.
const SIN_AVISO = ['encuesta'];

const PROGRAMAS = {
  'formacion-profesional': 'la Formación Profesional',
  'especializacion-en-terapias': 'la Especialización en Terapias',
  'armonizacion-de-espacios': 'la Especialización en Armonización de Espacios',
};

// Links de los mails. Mientras el dominio principal siga con la web anterior, apuntan a la web nueva en Vercel.
// Cuando el dominio pase a la web nueva: SITIO = WEB y publicar una versión nueva.
const SITIO = 'https://webespacio.vercel.app';
const CIERRE = '\n\nCualquier duda o consulta, estamos para ayudarte.\n\nCordial saludo,\n\nEspacio de Geometría Sagrada';
const PIE = CIERRE + '\n\nSi no fuiste vos quien completó el formulario, podés ignorar este mensaje.';
const PIE_ENCUESTA = CIERRE + '\n\nSi no fuiste vos quien completó la encuesta, podés ignorar este mensaje.';

// Mail de la encuesta. Textos: Top Of One, https://docs.google.com/document/d/1MrQdU4gD1vMVZiVEl9Ng99MxNoIMslFm0z1180GVnjc/edit
// En los textos, **así** va en negrita y [esto](link) es un link.
const PRIMERA_LINEA = {
  mi: 'Nos contaste que buscás algo para vos y para tu casa.',
  terapias: 'Nos contaste que querés sumar la Geometría Sagrada a tus terapias.',
  espacios: 'Nos contaste que lo tuyo son los espacios.',
  profesion: 'Nos contaste que querés que la Geometría Sagrada sea tu profesión.',
  nose: 'Nos contaste que todavía no sabés bien qué buscás. Está muy bien empezar así.',
};
const Y_SI_ANTES = '\n\nY si antes querés probar, un sábado por mes damos una clase gratuita en vivo: [reservá tu lugar](' + SITIO + '/clase-gratuita/).';
const ENCUESTA = {
  clase: { asunto: 'Tu primer paso: una clase gratuita', cuerpo: 'Para empezar, te recomendamos la **clase gratuita**. Es una vez por mes, un sábado, en vivo con Monique. Trazás paso a paso y terminás con una figura hecha por vos.\n\nSolo necesitás compás, regla, lápiz y hojas. No hace falta saber dibujar.\n\n[Reservar mi lugar gratis](' + SITIO + '/clase-gratuita/)\n\nY si querés ir leyendo mientras tanto, el libro «Geometría Sagrada» reúne los 4 pilares que enseñamos: [conocé el libro](' + SITIO + '/libro/).' },
  ebooks: { asunto: 'Tu primer paso: siete trazos para hacer en casa', cuerpo: 'Para empezar en casa y a tu ritmo, te recomendamos el **eBook «7 trazos de Geometría Sagrada»**. Son siete trazos explicados desde el primer punto, y una guía para leer lo que hiciste.\n\nViene con dos eBooks más, seis audios y un pase a una clase en vivo del Club de Geómetras.\n\n[Ver los eBooks](' + SITIO + '/ebooks/)' + Y_SI_ANTES },
  club: { asunto: 'Tu primer paso: el Club de Geómetras', cuerpo: 'Para practicar en casa sin hacerlo en soledad, te recomendamos el **Club de Geómetras**:\n\n· **Todos los jueves a las 16 h (Argentina)** trazás en vivo por Zoom con Monique. Si no podés, la clase queda grabada.\n· **Los cursos de nuestros 4 pilares**, para avanzar a tu ritmo.\n· **Podés probar una sola clase** por $27.000 en Argentina o US$ 27 desde otro país.\n\nEl Club es para tu práctica personal y no certifica. Si más adelante querés certificarte, eso está en la Formación y en las Especializaciones.\n\n[Conocer el Club](' + SITIO + '/club-de-geometras/carta/)' + Y_SI_ANTES },
  experiencias: { asunto: 'Tu primer paso: encontrarnos en persona', cuerpo: 'Para vivirlo con otras personas, te recomendamos las **Experiencias presenciales**: encuentros de un día y retiros con Monique, Pablo y el equipo.\n\nLa próxima fecha es el **retiro «Activando tu Campo de Potencial», del 19 al 21 de marzo en Maldonado, Uruguay**. Son dos noches en la naturaleza, con alojamiento y comidas. No necesitás experiencia, y mucha gente llega sin conocer a nadie.\n\n[Ver las próximas fechas](' + SITIO + '/formaciones/experiencias/)' + Y_SI_ANTES },
  formacion: { asunto: 'Tu primer paso: conocer la Formación', cuerpo: 'Para hacer un recorrido completo, te recomendamos la **Formación Profesional en Geometría Sagrada**:\n\n· **Los 4 pilares:** Trazos, Construcciones, Armonización de Espacios y Medicina de las Formas.\n· **Online y con acompañamiento.**\n· **Tres niveles de certificación:** Geómetra Iniciado, Geómetra Avanzado y Formador Geómetra.\n\nSe empieza con una entrevista, sin compromiso, para ver qué nivel va con vos y contarte los valores.\n\n[Conocer la Formación](' + SITIO + '/formaciones/formacion-profesional/)' + Y_SI_ANTES },
  terapias: { asunto: 'Tu primer paso: la Especialización en Terapias', cuerpo: 'Para acompañar a otras personas, te recomendamos la **Especialización en Terapias con Geometría Sagrada**. Son 9 meses, online, y al terminar recibís tu certificación.\n\nAprendés protocolos de Medicina de las Formas para sumar a tus sesiones, con trazos, sólidos y símbolos. Es un complemento de tu práctica y no reemplaza ninguna consulta médica.\n\nSe empieza con una entrevista, sin compromiso, para ver si es para vos y contarte los valores.\n\n[Conocer la Especialización](' + SITIO + '/formaciones/especializacion-en-terapias/)' + Y_SI_ANTES },
  armonizacion: { asunto: 'Tu primer paso: Armonización de Espacios', cuerpo: 'Para trabajar con casas, locales o consultorios, te recomendamos la **Especialización en Armonización de Espacios**. Son 9 meses, online, y al terminar recibís tu certificación.\n\nAprendés a leer un plano, a detectar las líneas geopatógenas y a saber qué necesita cada lugar. Si estudiaste arquitectura, hay un camino especial para vos.\n\nSe empieza con una entrevista, sin compromiso, para ver si es para vos y contarte los valores.\n\n[Conocer la Especialización](' + SITIO + '/formaciones/armonizacion-de-espacios/)' + Y_SI_ANTES },
};

function cuandoEsLaClase(c) {
  if (!c || !c.fecha) return 'Muy pronto te avisamos la fecha.';
  const f = new Date(c.fecha + 'T12:00:00-03:00');
  const dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  return 'La próxima clase es el **' + dias[f.getDay()] + ' ' + f.getDate() + ' de ' + meses[f.getMonth()] + (c.hora ? ' a las ' + c.hora + ' h (hora de Argentina)' : '') + '**.';
}

// Mail a la persona por tipo. Textos M1 a M7: Top Of One, https://docs.google.com/document/d/1kMqtf0w--qYiT0sJq67cpbqKaNH1saVqZmv5eMjG9Tw/edit
function mailParaLaPersona(tipo, programa, claseInfo, extra) {
  const x = extra || {};
  switch (tipo) {
    case 'venta': return null; // pago confirmado por Mercado Pago o Stripe: solo avisa a info@ y suma la fila
    case 'encuesta': {
      const r = ENCUESTA[x.recomendacion], linea = PRIMERA_LINEA[x.camino];
      return r && linea ? { asunto: r.asunto, cuerpo: 'Hola,\n\nGracias por responder la encuesta. ' + linea + '\n\n' + r.cuerpo + PIE_ENCUESTA } : null;
    }
    case 'arrepentimiento': {
      // El código lo crea la web; acá se controla la forma antes de mandarlo.
      if (!/^(ARR|BAJA)-\d{6}-[A-Z0-9]{5}$/.test(x.codigo || '')) return null;
      const baja = x.codigo.indexOf('BAJA') === 0;
      return { asunto: 'Recibimos tu pedido · ' + x.codigo, cuerpo: 'Hola,\n\nRecibimos tu pedido de ' + (baja ? 'baja de servicio' : 'arrepentimiento de compra') + '.\n\nTu código es **' + x.codigo + '**. Guardalo: es tu comprobante.\n\nVamos a revisar tu compra y te escribimos a este mismo correo para seguir.' + PIE };
    }
    case 'consulta-programa': {
      const nombre = PROGRAMAS[programa] || 'nuestras formaciones';
      const asunto = { 'formacion-profesional': 'Recibimos tu consulta sobre la Formación Profesional', 'especializacion-en-terapias': 'Recibimos tu consulta sobre la Especialización en Terapias', 'armonizacion-de-espacios': 'Recibimos tu consulta sobre Armonización de Espacios' }[programa] || 'Recibimos tu consulta';
      let t = 'Hola,\n\nGracias por tu interés en ' + nombre + '. Tu consulta ya nos llegó y te respondemos en menos de 48 horas hábiles.\n\n' +
        'Si preferís hablarlo con una persona, podés elegir un horario para una entrevista. Es una charla tranquila para que resuelvas tus dudas:\n\n[Agendar mi entrevista](' + SITIO + '/consulta-recibida/' + (programa ? '?programa=' + programa : '') + ')';
      if (programa === 'formacion-profesional') t += '\n\nY si querés volver a mirar el Dossier y el Programa completo, [los tenés acá](' + SITIO + '/formaciones/formacion-profesional/).';
      return { asunto: asunto, cuerpo: t + PIE };
    }
    case 'pago':
      return { asunto: 'Recibimos tu notificación de pago', cuerpo: 'Hola,\n\nHemos recibido tu notificación de pago, haremos unas verificaciones técnicas y te escribimos con el acceso a la brevedad.\n\nGracias por la confianza. Nos alegra mucho que empieces este camino con nosotros.' + PIE };
    case 'clase': {
      const c = claseInfo || {};
      return { asunto: 'Ya tenés tu lugar en la clase gratuita', cuerpo: 'Hola,\n\n¡Te damos la bienvenida! Ya tenés tu lugar en la próxima clase gratuita del Espacio de Geometría Sagrada.' + (c.titulo ? '\n\n**' + c.titulo + '**' : '') + '\n\n' + cuandoEsLaClase(c) + ' Unos días antes te mandamos el link para entrar.\n\nMientras esperás, te dejamos [la grabación de la última clase](' + SITIO + '/clase-gratuita/gracias/). Es un buen primer paso para empezar a mirar las formas de otra manera.\n\nSomos una comunidad de más de 10.000 estudiantes en 30 países, y nos encanta que te sumes.' + PIE };
    }
    case 'postulacion-espacio':
      return { asunto: 'Recibimos tu postulación', cuerpo: 'Hola,\n\nGracias por postular tu espacio para recibir una experiencia del Espacio de Geometría Sagrada. Tu postulación ya nos llegó.\n\nLa vamos a revisar con atención y te escribimos para contarte cómo seguimos.' + PIE };
    case 'postulacion-productor':
      return { asunto: 'Recibimos tu postulación como productor', cuerpo: 'Hola,\n\nGracias por querer llevar las experiencias del Espacio de Geometría Sagrada a tu ciudad. Tu postulación ya nos llegó.\n\nLa vamos a revisar con atención y te escribimos para contarte cómo seguimos.' + PIE };
    case 'inscripcion-retiro':
      return { asunto: 'Recibimos tu inscripción al retiro', cuerpo: 'Hola,\n\n¡Qué alegría! Recibimos tu inscripción al retiro «Activando tu Campo de Potencial», del 19 al 21 de marzo en Maldonado, Uruguay.\n\nAhora verificamos tu pago y, apenas esté confirmado, te sumamos a la comunidad de WhatsApp del retiro. Ahí vas a recibir toda la información para el viaje y vas a conocer a quienes van a compartir estos días con vos.' + PIE };
    case 'club':
      return { asunto: 'Te damos la bienvenida al Club de Geómetras', cuerpo: 'Hola,\n\n¡Te damos la bienvenida al Club de Geómetras! Desde hoy sos parte de una comunidad que se encuentra cada semana a trazar, aprender y llevar la Geometría Sagrada a la vida diaria.\n\nNos vemos todos los jueves a las 16 h (Argentina), en vivo por Zoom. Te escribimos por WhatsApp con el link para entrar.\n\nAgendalo y tené a mano hoja, lápiz y compás.' + PIE };
    default:
      return { asunto: 'Recibimos tu consulta', cuerpo: 'Hola,\n\nGracias por escribirnos. Tu consulta ya nos llegó y la estamos leyendo.\n\nTe respondemos en menos de 48 horas hábiles, a este mismo correo.\n\nMientras tanto, si querés conocer más sobre lo que hacemos, podés [recorrer la web](' + SITIO + ').' + PIE };
  }
}

// El mismo texto en dos formatos: simple (por si el correo no muestra diseño) y con negritas y links.
function aTexto(t) { return t.replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[(.+?)\]\((.+?)\)/g, '$1: $2'); }
function aHtml(t) {
  const h = t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" style="color:#094372;font-weight:bold">$1</a>');
  return '<div style="font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#333;max-width:560px">' +
    h.split('\n\n').map(function (p) { return '<p style="margin:0 0 16px">' + p.replace(/\n/g, '<br>') + '</p>'; }).join('') + '</div>';
}

function configurar() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('HOJA_ID');
  if (!id) {
    const ss = SpreadsheetApp.create('Consultas web');
    ss.getSheets()[0].setName('Consultas');
    id = ss.getId();
    props.setProperty('HOJA_ID', id);
  }
  const ss = SpreadsheetApp.openById(id);
  ['Consultas', 'Clase gratuita', 'Pagos', 'Postulaciones', 'Retiro Uruguay', 'Club', 'Encuesta', 'Arrepentimientos'].forEach(function (n) { pestana(ss, n); });
  let secreto = props.getProperty('SECRETO');
  if (!secreto) {
    secreto = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, '');
    props.setProperty('SECRETO', secreto);
  }
  Logger.log('Planilla: https://docs.google.com/spreadsheets/d/' + id);
  Logger.log('Palabra secreta (APPS_SCRIPT_SECRET en Vercel): ' + secreto);
}

// Devuelve la pestaña; si no existe, la crea con los títulos.
function pestana(ss, nombre) {
  let h = ss.getSheetByName(nombre);
  if (!h) {
    h = ss.insertSheet(nombre);
    h.appendRow(ENCABEZADOS);
    h.setFrozenRows(1);
    h.getRange(1, 1, 1, ENCABEZADOS.length).setFontWeight('bold');
  }
  return h;
}

function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  let d;
  try { d = JSON.parse(e.postData.contents); } catch (err) { return respuesta({ ok: false }); }
  if (!d || !props.getProperty('SECRETO') || d.secreto !== props.getProperty('SECRETO')) return respuesta({ ok: false, version: VERSION });

  const corto = (v, n) => String(v == null ? '' : v).slice(0, n);
  const tipo = corto(d.tipo, 40) || 'consulta';
  const programa = corto(d.programa, 60);
  const nombre = corto(d.nombre, 120);
  const email = corto(d.email, 160);
  const origen = corto(d.origen, 160) || 'Contacto desde la web';
  const mensaje = corto(d.mensaje, 4000);
  const campos = (Array.isArray(d.campos) ? d.campos : []).slice(0, 15).map(function (c) { return corto(c.etiqueta, 200) + ': ' + corto(c.valor, 600); });
  const fecha = d.fecha ? new Date(d.fecha) : new Date();

  // 1) Planilla, en la pestaña del grupo (con candado para que dos envíos simultáneos no se pisen)
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const hoja = pestana(SpreadsheetApp.openById(props.getProperty('HOJA_ID')), PESTANA[tipo] || 'Consultas');
    // Un apóstrofo adelante evita que la planilla interprete fórmulas que alguien escriba en el formulario.
    const seguro = (v) => { const s = String(v == null ? '' : v); return /^[=+\-@]/.test(s) ? "'" + s : s; };
    hoja.appendRow([fecha, seguro(origen), seguro(nombre), seguro(email), seguro(mensaje), seguro(campos.join('\n')), seguro(corto(d.pagina, 300)), seguro(corto(d.formulario, 80)), 'Nuevo']);
  } finally {
    lock.releaseLock();
  }

  if (SOLO_PLANILLA.indexOf(tipo) !== -1) return respuesta({ ok: true });

  // 2) Aviso a info@ (el asunto dice qué y desde dónde; "Responder" va directo a la persona)
  const cuerpo = [
    tipo === 'venta' ? 'Pago confirmado en la web' : 'Nuevo formulario desde la web',
    '',
    'Origen: ' + origen,
    'Nombre: ' + nombre,
    'Email: ' + email,
    '',
    'Mensaje:',
    mensaje || '(sin mensaje)',
    campos.length ? '\nOtros datos:\n' + campos.join('\n') : '',
    '',
    'Página: ' + corto(d.pagina, 300),
    'Fecha: ' + Utilities.formatDate(fecha, 'America/Argentina/Buenos_Aires', 'dd/MM/yyyy HH:mm') + ' (hora de Argentina)',
  ].join('\n');
  const valido = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email);
  if (SIN_AVISO.indexOf(tipo) === -1) GmailApp.sendEmail(AVISO_A, 'Web · ' + origen, cuerpo, valido ? { name: 'Web · ' + NOMBRE_REMITENTE, replyTo: email } : { name: 'Web · ' + NOMBRE_REMITENTE });

  // 3) Mail a la persona (texto fijo por tipo)
  const clase = d.clase && typeof d.clase === 'object' ? { fecha: corto(d.clase.fecha, 10), hora: corto(d.clase.hora, 5), titulo: corto(d.clase.titulo, 120) } : null;
  const m = mailParaLaPersona(tipo, programa, clase, { recomendacion: corto(d.recomendacion, 20), camino: corto(d.camino, 20), codigo: corto(d.codigo, 30) });
  if (m && valido) GmailApp.sendEmail(email, m.asunto, aTexto(m.cuerpo), { name: NOMBRE_REMITENTE, replyTo: AVISO_A, htmlBody: aHtml(m.cuerpo) });

  return respuesta({ ok: true });
}

function respuesta(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
