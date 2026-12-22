// Botones de las preguntas frecuentes: cada respuesta lleva a la parte de la página (o a la página) de la que habla.
// REGLA (Pablo, 21/12/2026): toda pregunta frecuente lleva su enlace. Si agregás una pregunta, agregale acá su destino.
// Destinos: '~Título' = baja o sube hasta ese título de la misma página · '#id' = a esa sección · '/ruta/' = otra página.
export type EnlaceFaq = [texto: string, destino: string];
const RETIRO = '/contacto/?asunto=Retiro%20de%20Uruguay';
const EBOOK = '/contacto/?asunto=Consulta%20por%20los%20eBooks';
const FORMADORES = '/contacto/?asunto=Club%20Formadores%20Ge%C3%B3metras';
const YOUTUBE = 'https://www.youtube.com/channel/UCOziyLMsnP2cumt1ZUr1wpA';

const ebook: Record<string, EnlaceFaq[]> = {
  '¿Cuándo y cómo recibiré mi eBook?': [['Ver los eBooks', '/ebooks/#comprar']],
  '¿Qué necesito para ver el eBook?': [['Ver los eBooks', '/ebooks/#comprar']],
  '¿Cómo accedo a los regalos?': [['Ver los regalos', '/ebooks/#regalos']],
  '¿Cómo realizo mi compra?': [['Comprar el eBook', '/ebooks/#comprar'], ['Escribinos', EBOOK]],
};
const curso: Record<string, EnlaceFaq[]> = {
  '¿Requiero de algún conocimiento previo para hacer este curso?': [['Ver el temario', '~Temario']],
  '¿Cuanto dura este curso?': [['Ver cómo se estudia', '~¿Cómo es la modalidad de estudio?']],
  '¿Este curso cuenta con certificado?': [['Ver la Formación Profesional', '/formaciones/formacion-profesional/']],
  '¿Cómo es el medio de pago?': [['Ver los precios', '~La inversión real de este curso']],
  'Vivo fuera de Argentina, y no tengo tarjeta de crédito: ¿Qué puedo hacer?': [['Escribinos', '/contacto/?asunto=Pago%20de%20un%20curso']],
};

export const ENLACES_FAQ: Record<string, Record<string, EnlaceFaq[]>> = {
  general: {
    '¿Necesito saber dibujar?': [['Ver el eBook', '/ebooks/'], ['Ver el libro', '/libro/']],
    '¿Cuándo es la clase gratuita?': [['Ver la próxima clase', '/clase-gratuita/']],
    '¿Cómo es la Formación Profesional?': [['Ver la Formación', '/formaciones/formacion-profesional/']],
    '¿Por dónde empiezo?': [['Clase gratuita', '/clase-gratuita/'], ['eBook 7 Trazos', '/ebooks/']],
  },
  clase: {
    '¿Tiene algún costo?': [['Reservar mi lugar', '#inscripcion']],
    '¿Necesito saber dibujar o tener experiencia?': [['Ver qué vas a aprender', '#aprender']],
    '¿Qué materiales tengo que tener?': [['Ver cómo son las clases', '#clases']],
    '¿Cómo entro a la clase?': [['Ir al formulario', '#inscripcion']],
    '¿A qué hora es en mi país?': [['Ver los horarios', '#horarios']],
    '¿Y si no puedo ese día?': [['Ir a nuestro canal de YouTube', YOUTUBE]],
    'Me gustó, ¿cómo sigo?': [['Conocer el Club de Geómetras', '/club-de-geometras/']],
  },
  club: {
    '¿Necesito experiencia o saber dibujar?': [['Ver por dónde empezar', '~Elegí por dónde empezar']],
    '¿Qué materiales necesito?': [['Ver los 6 cursos', '~Los 4 pilares, en 6 cursos']],
    '¿Cómo son las clases?': [['Ver los horarios', '#horarios']],
    '¿Qué es La Travesía?': [['Ver los planes', '#precios']],
    '¿El Club me certifica?': [['Ver la Formación Profesional', '/formaciones/formacion-profesional/']],
    '¿Puedo empezar directo por Armonización o por Medicina?': [['Ver por dónde empezar', '~Elegí por dónde empezar']],
    '¿Cómo se habilitan los cursos?': [['Ver los 6 cursos', '~Los 4 pilares, en 6 cursos']],
    '¿Cuánto tiempo por semana necesito?': [['Ver cómo es tu jueves', '~Tu jueves con Monique']],
    '¿Puedo cancelar?': [['Ver los planes', '#precios']],
    '¿Cómo pago desde fuera de Argentina?': [['Ver los precios', '#precios']],
  },
  ebooks: {
    '¿Cuándo recibo el ebook?': [['Ver todo lo que te llevás', '#comprar']],
    '¿Dónde lo puedo ver?': [['Mirar el ebook por dentro', '~45 páginas a todo color']],
    '¿Cómo accedo a los regalos?': [['Ver los regalos', '#regalos']],
    '¿Necesito saber dibujar o tener experiencia?': [['Ver qué vas a poder hacer', '~Al terminar el ebook']],
    '¿Qué materiales necesito?': [['Mirar el ebook por dentro', '~45 páginas a todo color']],
    '¿Cuándo es la clase en vivo?': [['Ver los regalos', '#regalos']],
    '¿Y si no me gusta?': [['Escribinos', EBOOK]],
  },
  '/ebooks/7-trazos-de-geometria-sagrada/': { ...ebook, '¿Cómo accedo a los regalos?': [['Ver los regalos', '~Además, con la compra de tu eBook']] },
  '/ebooks/los-secretos-de-los-solidos-platonicos/': ebook,
  '/ebooks/trazos-de-circulos-de-cosecha/': ebook,
  '/formaciones/club-formadores/': {
    '¿Pierdo el acceso a la plataforma y a los videos de mi formación?': [['Ver lo que no cambia', '~Lo que no cambia']],
    '¿Qué pasa con los encuentros de los jueves?': [['Ver los planes', '#planes']],
    '¿Cuándo son las clases con Monique?': [['Ver qué es el Club', '~Qué es el Club Formadores']],
    '¿Cuánto dura la mentoría del plan anual?': [['Ver la mentoría', '~Mentoría grupal con Pablo']],
    '¿Por qué ahora tiene costo?': [['Ver por qué existe', '~Por qué existe']],
    'En el plan mensual, ¿cuándo queda validado mi certificado?': [['Ver los planes', '#planes']],
    '¿Puedo cancelar?': [['Ver los planes', '#planes']],
    '¿Y si cancelo antes del tercer mes?': [['Ver la opción gratuita', '#planes']],
    '¿Qué pasa si no valido mi certificado?': [['Ver las opciones', '#planes']],
    '¿Hasta cuándo puedo entregar los trabajos de la opción gratuita?': [['Escribinos', FORMADORES]],
    '¿En qué moneda pago?': [['Elegir mi país', '#planes']],
  },
  '/formaciones/experiencias/buenos-aires-28-de-noviembre/': {
    '¿Cuáles son los medios de pago?': [['Ver las entradas', '#entradas']],
    '¿Qué materiales necesito?': [['Ver el cronograma', '~Cronograma']],
    '¿Está incluido el almuerzo?': [['Ver el cronograma', '~Cronograma']],
    '¿Este workshop cuenta con certificado?': [['Ver la Formación Profesional', '/formaciones/formacion-profesional/']],
    '¿Este es uno de los talleres habituales que ofrece el Espacio de Geometría Sagrada?': [['Ver las experiencias', '/formaciones/experiencias/']],
    '¿Qué pasa si adquiero mi entrada y luego no puedo asistir?': [['Escribinos', '/contacto/?asunto=Cambio%20de%20entrada']],
  },
  '/formaciones/experiencias/productores/': {
    '¿Quién cobra las entradas?': [['Hacer la cuenta', '~Hacé tu cuenta']],
    '¿Qué pasa si no se llega al cupo mínimo?': [['Ver los cuatro pasos', '~Cuatro pasos']],
    '¿Se puede combinar con otra ciudad?': [['Ir al formulario', '#formulario']],
    '¿Qué espacio necesito?': [['Ver qué pone cada uno', '~Vos conocés tu ciudad']],
    '¿Tengo que tener experiencia produciendo eventos?': [['Postular mi ciudad', '#formulario']],
  },
  '/formaciones/experiencias/retiro-maldonado-uruguay/': {
    '¿Vale la pena hacer este retiro?': [['Ver qué vas a aprender', '~¿Qué aprenderás en este Seminario?']],
    '¿Por qué presencial y no online?': [['Ver lo que vivieron otras personas', '~Mirá lo que vivieron']],
    '¿Cuáles son los medios de pago?': [['Ver los precios', '#reservar']],
    '¿Qué materiales necesito?': [['Ver qué incluye tu entrada', '~¿Qué incluye tu entrada?']],
    '¿Necesito conocimientos previos?': [['Ver qué vas a aprender', '~¿Qué aprenderás en este Seminario?']],
    '¿Este retiro cuenta con certificado?': [['Ver la Formación Profesional', '/formaciones/formacion-profesional/']],
    '¿Qué pasa si adquiero mi entrada y luego no puedo asistir?': [['Ver antes de reservar', '~Antes de reservar'], ['Escribinos', RETIRO]],
    '¿Puedo ir solo/a?': [['Ver el cronograma', '~Cronograma']],
    '¿Hay opciones para alimentación especial (vegetariana, vegana, sin gluten, celíaca)?': [['Ver qué incluye tu entrada', '~¿Qué incluye tu entrada?']],
    '¿Cómo llego hasta el predio?': [['Ver el lugar', '~La Federica Eventos']],
    '¿Qué pasa si el clima está muy malo?': [['Ver el lugar', '~La Federica Eventos']],
    '¿Qué pasa si el evento se cancela o se pospone por parte de la organización?': [['Ver antes de reservar', '~Antes de reservar']],
    '¿Hay edad mínima o restricciones de salud para participar?': [['Escribinos', RETIRO]],
    '¿Qué debo llevar? (ropa, calzado, abrigo)': [['Ver antes de reservar', '~Antes de reservar']],
    '¿Puedo elegir con quién comparto habitación?': [['Ver el hospedaje', '~Hospedaje']],
    '¿Puedo pagar en cuotas?': [['Ver los precios', '#reservar']],
    'Vivo en un país que no está en la tabla de precios, ¿puedo participar?': [['Escribinos', RETIRO]],
    '¿El retiro es exigente físicamente?': [['Ver el cronograma', '~Cronograma']],
    'Después de pagar, ¿qué pasa?': [['Reservar mi lugar', '#reservar']],
    '¿Hay señal de wifi o celular en el predio?': [['Ver el lugar', '~La Federica Eventos']],
    '¿El retiro es solo en español?': [['Ver el cronograma', '~Cronograma']],
    '¿Se toman fotos o videos durante el retiro?': [['Escribinos', RETIRO]],
  },
  // Preguntas cargadas adentro del texto de la página (cursos y congreso)
  texto: {
    ...curso,
    '¿Cómo puedo ver la trasmisión del Congreso?': [['Ver las grabaciones', '~Las grabaciones de todo el Congreso']],
    '¿Necesito pagar algo?': [['Ver las grabaciones', '~Las grabaciones de todo el Congreso']],
    'No puedo asistir, ¿el Congreso quedará grabado?': [['Ver las grabaciones', '~Las grabaciones de todo el Congreso']],
    'Tengo algunas dudas, ¿cómo puedo resolverlas?': [['Escribinos', '/contacto/']],
  },
};
