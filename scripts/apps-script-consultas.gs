/**
 * Formularios de la web → planilla "Consultas web" (una pestaña por grupo) + aviso a info@ + mail a la persona.
 * Espacio de Geometría Sagrada · versión 4 · 22/12/2026 (el paso 2 de la clase gratuita también llega a la planilla)
 *
 * PARA ACTUALIZAR (ya instalado):
 *  1. Abrí el proyecto "Consultas web" en script.google.com (con info@).
 *  2. Borrá todo el código, pegá este archivo entero y guardá (Ctrl+S).
 *  3. Implementar → Gestionar implementaciones → lápiz (Editar) → Versión: "Nueva versión" → Implementar.
 *     La URL /exec y la palabra secreta NO cambian.
 *
 * Los textos de los mails son provisorios: los reemplaza Top Of One (pedido del 12/12, mails M1 a M7).
 * Regla de seguridad: los mails a la persona son de texto FIJO. Nunca repiten lo que escribió (ni el nombre).
 */

const AVISO_A = 'info@espaciodegeometriasagrada.com';
const NOMBRE_REMITENTE = 'Espacio de Geometría Sagrada';
const WEB = 'https://espaciodegeometriasagrada.com';
// La web pregunta este número antes de mandar el paso 2 de la clase: con la versión 3 le llegaría a la persona un mail equivocado.
const VERSION = 4;
// Estos tipos solo suman la fila: sin aviso a info@ ni mail a la persona (ya los recibió al anotarse).
const SOLO_PLANILLA = ['clase-perfil'];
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
};

const PROGRAMAS = {
  'formacion-profesional': 'la Formación Profesional',
  'especializacion-en-terapias': 'la Especialización en Terapias',
  'armonizacion-de-espacios': 'la Especialización en Armonización de Espacios',
};

const PIE = '\n\nSi no fuiste vos quien completó el formulario, podés ignorar este mensaje.\n\nEspacio de Geometría Sagrada\n' + WEB;

// Mail a la persona por tipo (provisorio). La clase gratuita usa la fecha que manda la web (PROXIMA_CLASE_GRATUITA).
function mailParaLaPersona(tipo, programa, claseInfo) {
  switch (tipo) {
    case 'consulta-programa': {
      const nombre = PROGRAMAS[programa] || 'nuestras formaciones';
      let t = 'Hola,\n\nRecibimos tu consulta sobre ' + nombre + '. En menos de 48 horas hábiles te responderemos.\n\n' +
        'Si querés, podés agendar una entrevista y hablarlo con una persona. Elegí el horario acá:\n' + WEB + '/consulta-recibida/?programa=' + (programa || '');
      if (programa === 'formacion-profesional') t += '\n\nY si querés volver a ver el Dossier y el Programa de estudios:\n' + WEB + '/formaciones/formacion-profesional/';
      return { asunto: 'Recibimos tu consulta · Espacio de Geometría Sagrada', cuerpo: t + PIE };
    }
    case 'pago':
      return { asunto: 'Recibimos tu notificación de pago · Espacio de Geometría Sagrada', cuerpo: 'Hola,\n\nHemos recibido tu notificación de pago, haremos unas verificaciones técnicas y te escribimos con el acceso a la brevedad.' + PIE };
    case 'clase': {
      const c = claseInfo || {};
      let cuando = 'Muy pronto te avisamos la fecha.';
      if (c.fecha) {
        const f = new Date(c.fecha + 'T12:00:00-03:00');
        const dias = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
        const meses = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
        cuando = 'La próxima clase es el ' + dias[f.getDay()] + ' ' + f.getDate() + ' de ' + meses[f.getMonth()] + (c.hora ? ' a las ' + c.hora + ' h (hora de Argentina)' : '') + '.';
      }
      return { asunto: 'Ya estás anotada/o a la clase gratuita · Espacio de Geometría Sagrada', cuerpo: 'Hola,\n\nYa estás anotada/o a la clase gratuita del Espacio de Geometría Sagrada.' + (c.titulo ? '\n\n' + c.titulo : '') + '\n' + cuando + ' Unos días antes te mandamos el link para entrar.\n\nMientras tanto, podés mirar la grabación de la última clase:\n' + WEB + '/clase-gratuita/gracias/' + PIE };
    }
    case 'postulacion-espacio':
    case 'postulacion-productor':
      return { asunto: 'Recibimos tu postulación · Espacio de Geometría Sagrada', cuerpo: 'Hola,\n\nRecibimos tu postulación. La revisamos y te escribimos.' + PIE };
    case 'inscripcion-retiro':
      return { asunto: 'Recibimos tu inscripción al retiro · Espacio de Geometría Sagrada', cuerpo: 'Hola,\n\nRecibimos tu inscripción al retiro. Verificamos tu pago y te sumamos a la comunidad de WhatsApp del retiro.' + PIE };
    case 'club':
      return { asunto: 'Te damos la bienvenida al Club de Geómetras', cuerpo: 'Hola,\n\nTe damos la bienvenida al Club de Geómetras. Nos encontramos los jueves a las 16 h (hora de Argentina). Te escribimos por WhatsApp con el link del Zoom.' + PIE };
    default:
      return { asunto: 'Recibimos tu consulta · Espacio de Geometría Sagrada', cuerpo: 'Hola,\n\nRecibimos tu consulta en la web del Espacio de Geometría Sagrada.\nEn menos de 48 horas hábiles te responderemos.' + PIE };
  }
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
  ['Consultas', 'Clase gratuita', 'Pagos', 'Postulaciones', 'Retiro Uruguay', 'Club'].forEach(function (n) { pestana(ss, n); });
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
    'Nuevo formulario desde la web',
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
  GmailApp.sendEmail(AVISO_A, 'Web · ' + origen, cuerpo, valido ? { name: 'Web · ' + NOMBRE_REMITENTE, replyTo: email } : { name: 'Web · ' + NOMBRE_REMITENTE });

  // 3) Mail a la persona (texto fijo por tipo)
  const clase = d.clase && typeof d.clase === 'object' ? { fecha: corto(d.clase.fecha, 10), hora: corto(d.clase.hora, 5), titulo: corto(d.clase.titulo, 120) } : null;
  const m = mailParaLaPersona(tipo, programa, clase);
  if (m && valido) GmailApp.sendEmail(email, m.asunto, m.cuerpo, { name: NOMBRE_REMITENTE, replyTo: AVISO_A });

  return respuesta({ ok: true });
}

function respuesta(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
