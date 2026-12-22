# Contexto: rediseño + academia — Espacio de Geometría Sagrada

## CÓMO SE SUBE LA WEB (desde 12/12/2026)
- La carpeta de la compu de Pablo es la única copia de trabajo: todas las sesiones de Claude trabajan sobre ella y ven los cambios al instante.
- Sube SOLO Pablo, con `C:\Users\Pablo\Documents\PROYECTO W\egs-rediseno\SUBIR-WEB.bat` (al lado de INICIAR-SITIO.bat). Queda abierto como consola: escribe SUBI + Enter → arma la web (si hay error no sube nada) → muestra los cambios → pregunta S/N → commit + push a `main`. Vercel publica en 1–3 minutos (https://webespacio.vercel.app).
- Las sesiones de Claude no hacen push: dejan los cambios listos, revisan con tsc y le dicen a Pablo qué entra. Un SUBI sube TODO lo que cambió en la carpeta, también lo de otras sesiones.
- (Igual quedó instalada la Claude GitHub App en espaciogeo/webespacio el 11/12, por si hace falta subir desde la nube.)

## Cambio 22/12/2026 (tarea programada, 12 h) — Clase gratuita a la planilla y nautilus del News #22 · EN LOCAL, NO SUBIDO
- Paso 2 de la clase gratuita (`clase-perfil`): además de Supabase, suma una fila en la pestaña "Clase gratuita" de la planilla "Consultas web". Sin mail a la persona ni aviso a info@ (ya salieron al anotarse). Cambios en `api/contacto.ts` y `scripts/apps-script-consultas.gs` (versión 4).
- FALTA para que funcione: Pablo pega la versión 4 del Apps Script y publica "Nueva versión" (los pasos están arriba de todo en ese archivo). `api/contacto.ts` le pregunta la versión al script: con la 3 no manda el paso 2 (la persona recibiría "Recibimos tu consulta"); sigue solo en Supabase. Se puede subir la web antes o después.
- Probado con datos simulados (sin tocar la planilla ni mandar mails). Falta una inscripción real.
- News #22 (`la-herramienta-que-te-ayuda-a`): nautilus de los 4 que mandó Sere el 14/12, en 2:1 (`public/media/news-22-2`), en la parte del espiral, con su crédito. El artículo ya no tenía foto de Unsplash: la portada y el plano de las estudiantes quedaron igual. ANTES DE SUBIR: confirmar con Sere de dónde es la imagen.

## Cambio 22/12/2026 — Plataforma de alumnos rediseñada (/academia/) · EN LOCAL, NO SUBIDO
- Menú propio (`src/pages/academia/Menu.tsx`): Mis programas, Mi recorrido, Mi perfil, Soporte; "Mapa" solo lo ve el equipo. `SiteLayout.tsx` oculta el menú y el pie del sitio en /academia/. Más chico dentro de un curso o clase.
- Páginas nuevas: `/academia/recorrido/`, `/perfil/`, `/soporte/` (usa `/api/contacto`, igual que los demás formularios) y `/mapa/`. Estilos en `src/styles/academia.css`.
- Las direcciones salen del título del curso o clase (`datos.ts`); las viejas siguen andando. Los slugs de la base no se tocaron.
- `clase-html.ts` limpia el contenido viejo al mostrarlo (saca Gmail, chat, líneas; arma los botones). La base queda igual.
- `src/content/programas.ts`: qué clases y entregas lleva cada programa, según la planilla para formadores. De ahí salen el Mapa y las cajas de abajo de cada clase. NO reordena los programas de la base.
- `src/content/academia.ts`: frases del saludo, "qué necesitás" (la lista general es provisoria) y motivos de soporte.
- Base: se cargaron 39 materiales en `materiales` (27 cursos). Los links de cuadernillos NO van en el código: el repo es público.

## Cambio 21/12/2026 — Home, Club sin fechas, clase del 9/1 y arreglos · EN LOCAL, NO SUBIDO
- Entrada (`Loader.tsx`): un solo compás centrado (antes se veía doble por `svg { max-width: 100% }`); al terminar, los dos círculos se separan y abren la página.
- Home: el Cubo de Metatrón queda a la izquierda y el título de Propuestas entra a la derecha (final de `Hero.tsx`). Clase gratuita con la fecha (sale de `PROXIMA_CLASE_GRATUITA`). Libro más grande. Pilares en tarjetas (sin carrusel), título "La Geometría Sagrada se aprende en 4 pilares". Sólidos: el texto queda quieto y entra completo (tamaños en svh). Manifiesto más bajo, con el sello de 12 años (`Sello.tsx`). En números: 10.000 estudiantes, 1 libro, 100.000 seguidores y 3 fotos propias del workshop 2024. Testimonios blancos y azules. Cierre: los puntos arman vesica, semilla, los 5 sólidos y el Cubo de Metatrón. Botón grande "Conocé al equipo" (solo home, `<Equipo boton />`).
- Encuesta "¿No sabés por dónde empezar?" (21/12, 2.ª tanda): TODO en `src/content/encuesta.ts` (4 preguntas, árbol de recomendaciones, textos). `Encuesta.tsx` pregunta de a una, pide nombre + email y lleva a `/tu-recomendacion/?c=&n=&e=&f=` (`TuRecomendacion.tsx`, una sola página que se arma con las respuestas; sin indexar). Mapa completo solo en localhost: `/tu-recomendacion/?mapa=1`. Con `ENCUESTA.lista = false` se ve solo en localhost y no guarda nada; en `true` guarda en Supabase (tipo `encuesta`). Falta: mail con el resultado (Apps Script) y visto bueno de Pablo.
- Manifiesto: foto del libro en la presentación (`libro-presentacion`) con botón a /libro/ y el sello de 12 años encima. Sello sacado de En números.
- Qué hacemos (`QueHacemos.tsx`): "semilla de la vida" ya no se corta (Trazo.tsx, y otros rótulos largos); Geo + Metría + Sagrada con foto arriba; definición en franja azul con letras blancas; sin el formulario de la clase gratuita; fotos de arte y arquitectura (`qh-arte-*`) con el título a la derecha; "Recordarlos es parte…" y sus textos en una caja azul; los 4 pilares en tarjetas con foto + ícono y el texto que se desliza; fotos de grupo en "Somos una comunidad" (`comunidad-*`). La tapa del disco de Coldplay NO está puesta: es de la banda. Fotos de "Nuestras propuestas" pedidas a Edición de imágenes.
- Quiénes somos: "Ver más" de Monique y Pablo despliega su texto ahí mismo (ya no va a otra página). "Juntos…" arriba con dos estrellas y tres tarjetas (clase gratuita, grupo de WhatsApp de los Vivos, redes con íconos). Formadores del equipo con flechita: el texto que aprobó cada uno por Slack + Instagram (los 12). Secciones nuevas "Terapeutas certificados" y "Especialistas en Armonización de Espacios": listas en `content/formadores.ts` sacadas de Salesforce el 21/12 (campos «Avanzado Esp Medicina» y «Avanzado Esp Armonizacion»): 13 terapeutas y 1 especialista. Formadores: 141 (los 22 que faltaban, de Salesforce). Falta el país de 5 terapeutas y 4 formadores ('Exterior'): se le pregunta a Pato.
- 22/12 01:20 · **7 News cargados desde el doc «NEWS ABRIL + MAYO + AGOSTO + SEPTIEMBRE 2026»**, en borrador, sin subir: «El Santo Grial de la física» (14/6) y «El 100%» (21/6), sin número porque el #16 y el #17 ya son otros; #27; «Volvimos» (29/11, sin número); #28; #29 (versión enviada por mail); #30 (27/12). Se quitaron ofertas vencidas y «respondé este mail». Un News con fecha futura se ve en localhost y sale en la web recién con un SUBI hecho ese día o después (`HOY` en server/data.ts).
- 22/12 00:50 · **News #25, #24 y #21: fotos en BORRADOR, sin subir** (falta el visto bueno de Pablo y el permiso de las estudiantes). #25: portada Estrella Madre de Nancy Bohorquez (horizontal, pedido de Pablo); pentágono de Carla Mariani; Estrella Madre de Cinthia Fusario (Dropbox, Entregas FPGS TP1 y TP2). #24: portada con los 12 formadores (`imageEntera: true` en news-index.json = la portada toma la proporción de la foto y se ve completa). Costado de los artículos: primero Fotos (se desliza con el texto) y después «En este artículo» (queda fijo) y foto del programa de Armonización. #21: imagen de los Vivos Geométricos. #20: espera la foto de Pablo entregando libros. Web subida el 22/12 00:08 (b0b9ec4). Mails: Amazon SES, no Resend.
- 22/12 00:00 · **Zona de lectores del libro** (`/lectores/`, `pages/Lectores.tsx`, `content/lectores.ts`): micrositio de GoHighLevel rehecho con nuestro diseño. Entrada con email y palabra clave (Metatrón), bienvenida y 5 capítulos. PDF propio en `public/descargas/`. `libro.espaciodegeometriasagrada.com` se mantiene (QR impreso): reglas en `LIBRO_LOCAL` (colecciones.ts) → `vercel.json`; actúan cuando el subdominio apunte a Vercel. Contenido igual al online (releído el 22/12, 00:05). OJO: el video de «Campo Electromagnético» es el mismo que el de líneas geopatógenas, también online.
- 22/12 00:00 · **Envío del libro** en el checkout por provincia y código postal (`content/envios.ts`, tarifas de Andreani leídas de la tienda vieja el 21/12). Ebooks viejos: USD 27 y al checkout.
- 23:20 · Libro: volvió el selector «Vivo en Argentina / Vivo fuera de Argentina» y los países con bandera (Pablo no quiere un desplegable); portada sin fondo de color ni sombra.
- 23:10 · **`api/contacto.ts` y `api/pagar.ts` se caían en Vercel** (importaban sin `.js`): por eso ningún formulario online guardaba nada (0 filas). Corregido; se prueba después de subir.
- 23:08 · **Libro** (`pages/Libro.tsx`, nueva): compra propia a lo ancho → `/checkout/?p=libro`; librerías y Buscalibre por país abajo; precio en `productos.ts` (`libro`). Después de pagar, `/pago-confirmado/?p=libro` pide la dirección de envío (formulario tipo `pago`). **Contacto** (`pages/Contacto.tsx`, nueva): sin portada ni dibujo, texto a la izquierda y formulario a la derecha. **Club**: `/club-de-geometras/` va al checkout (`?p=…&r=ar|usd`); la `/carta/` sigue con los links directos (no tocar). **Checkout en localhost**: sin claves no cobra, muestra un recorrido de prueba (`api/pagar.ts` + `scripts/api-local.mjs`). ANTES DE SUBIR: sin MP_ACCESS_TOKEN y STRIPE_SECRET_KEY en Vercel, los botones del Club y del libro no cobran.
- 22:40 · Clase del 9 de enero: tema «Tu trazo para el 2027» (Pablo). La foto de la caja de la clase gratuita (home, artículos y recomendación) pasó a `clase-trazo`; la de Monique se dejó de usar ahí porque se nota que es un dibujo.
- 22:32 · Preguntas frecuentes: en TODAS las páginas cada respuesta lleva un botón a la parte (o página) de la que habla. Destinos en `src/content/enlaces-faq.ts`; si se agrega una pregunta, se agrega su destino ahí. Las de los dos cursos viejos y /experiencia-exclusiva/ pasaron de texto a desplegable. Qué hacemos: quedaron los dibujos en Geo y Metría y el rosetón en Sagrada (reemplaza lo «a prueba»). Clase gratuita: íconos en «Cómo son nuestras clases».
- 22:30 · Tarjeta de la clase en la home más chica (fecha en un recuadrito). `/tu-recomendacion/`: respuestas a la derecha del título; debajo siempre van tres (otra propuesta, el libro en el medio, la clase gratuita; si la principal es la clase, van las presenciales) y una franja de lo presencial. Qué hacemos: dibujos de antes ARRIBA de las fotos en Geo/Metría/Sagrada, a prueba, Pablo elige uno; foto nueva del ADN (Unsplash); pilares con mini descripción y botón chico. Clase gratuita: foto y subtítulo nuevos (el tema quedó definido a las 22:40), "En esta clase vas a aprender" en azul con dibujos, fotos grandes de Monique y Pablo, preguntas propias de la clase y cierre con foto de fondo. Pendiente: agenda de entrevistas propia (hoy GoHighLevel).
- `Constelacion.tsx` (Clase gratuita): al mover el mouse, los puntos cercanos arman figuras chicas ahí mismo (5 sólidos girando + 17 trazos 2D). Sin vesica piscis ni laberinto (Pablo). Sin mouse aparece una cada tanto.
- Fotos provisorias: Experiencias usa `taller-monique`. Pedidas a Edición de imágenes: eBooks + MasterClass, Experiencias y Formaciones.
- Club (`/club-de-geometras/` y `/carta/`): sin ninguna fecha de cierre (Pablo). 10.000 estudiantes. Después de pagar va a `/club-de-geometras/bienvenida/?plan=…` (productos.ts y api/pagar.ts). Los links fijos de Mercado Pago y Stripe siguen yendo a Google Forms hasta que se cambien en cada cuenta.
- Clase gratuita: 9/1/2027, 12 h. El título sigue siendo el de diciembre: falta el tema de enero.
- WhatsApp del Espacio cargado en `/consulta-recibida/`. Formación "desde 9 meses". Silvia Gagliesi Lund. Javier Stocco: Construcciones y Armonización de Espacios.
- Academia: "Olvidé mi contraseña" en `/ingresar/` (el mail vuelve a `/ingresar/?nueva=1`). Falta probar que llegue el mail.

## Cambio 18/12/2026 — Club de Geómetras como carta de venta · SUBIDO (babcbe4)
- Link nuevo `/club-de-geometras/carta/`: el mismo componente `ClubGeometras` (contenido idéntico) pero SIN navbar ni footer (`SiteLayout` prop `sinMenu`). Sin indexar y fuera del sitemap y del menú. `/club-de-geometras/` queda igual que antes.
- Página en `src/content/formaciones.ts` (`clubGeometrasCarta`, sumada a `externas`). Cualquier cambio a la página del Club se ve en las dos.

## Cambio 11/12/2026 — Retiro de Uruguay (/formaciones/experiencias/retiro-maldonado-uruguay/) · página propia · SUBIDO (commit e5b69d2)
- Ahora usa `src/pages/RetiroUruguay.tsx` (diseño propio, aprobado por Pablo; la página de prueba -test se borró). Textos y fotos siguen en `eventoUruguay` (formaciones.ts); el FAQ también sale de ahí.
- Orden: portada (foto del retiro de fondo en toda la caja, video a la derecha, datos: Fechas / Lugar La Federica Eventos, Maldonado / Cupos "Últimos disponibles" / Hoy en vivo) → Un seminario intensivo (texto + foto) → ¿Qué aprenderás? (2 filas de 3 con dibujos) + galería de 5 fotos → Experiencias anteriores (azul) → Monique y Pablo (fotos del equipo a la izquierda) → Cronograma (azul, tarjetas blancas; horarios en negrita, comidas libres en negrita cursiva) → ¿Qué incluye? (cuaderno, cama, plato; camas estilo marinera, habitaciones de hasta 8) → Bonos de regalo (azul: 6 tarjetas 2x3 + "Todo lo que recibís" con inversión y ahorro) → La Federica (azul, info + mapa) → Antes de reservar (8 tarjetas con íconos) → Garantía con sello 12 años → Reservá tu lugar (azul) → Testimonios (azul, video a la izquierda) → Cierre → Preguntas frecuentes. Sin líneas divisorias.
- Estilo de textos pedido por Pablo: Monique siempre antes que Pablo y los dos en negrita cursiva; "Espacio de Geometría Sagrada" en negrita azul.
- TODO lo del precio se actualiza solo desde la planilla "Presupuesto Evento Geometria Sagrada Uruguay", pestaña Web (Apps Script en `SHEET_API`): precio de hoy, etapas y fechas, cupos vendidos (cambio de etapa), cuotas, "Tu inversión hoy" y "Ahorrás". NO cargar precios a mano en el código. Respaldo si la planilla no responde: `ETAPAS_RESPALDO` en `ReservaRetiro.tsx`.
- Reserva (`src/components/site/ReservaRetiro.tsx`): a la izquierda precio y etapas; a la derecha personas (5% desde 4) y país, y al elegir país se reemplaza por los datos de pago con "Volver". Uruguay = Prex US$ de Alicia Zuliani (23798788); Argentina = Prex de Pablo (alias ESPACIOGEO.ARG.PREX, Pablo Eduardo Pettinaroli, CUIT 20306509978); otros países = links de pago de GHL (1 pago / cuotas; montos fijos en GHL, se reemplazan cuando esté el checkout con Stripe). Después de pagar, formulario de GHL (funnelup Otcelj4tlmRRNkd0B0Ry). Cotizaciones del día: open.er-api (UYU) y bluelytics blue (ARS).
- Dibujos estilo Club en `src/components/site/Dibujo.tsx` (compartido con /ebooks/). Sello 12 años: `public/img/sello-12-anios.webp`.
- precios.json → experiencias.uruguay.hoy = U$D 530, pero no se muestra en ninguna página (no hace falta tocarlo).
- PENDIENTE: testimonio real del retiro (el 3.º es de Gema, de la Formación; María F. y Sebastián R. venían de antes); FAQ "medios de pago" y "país que no está en la tabla" todavía nombran la tabla de países; Preventa 4 en la planilla dice "2 pago" (desde el 1/1 ofrece 2 cuotas).
- En GHL (página vieja experiencias.espaciodegeometriasagrada.com/uruguay-0327-321941): se armó la página completa nueva para pegar (retiro-uruguay-pagina-completa.html en "Claude outputs"); hay un 2.º bloque de código con el FAQ del libro que hay que borrar.

## Formularios propios + REGLA DE FORMULARIOS (12/12/2026) · SUBIDO (1c2561a)
- La regla vive en `src/content/formularios.ts` (tipos, página después de enviar, agendas, próxima clase, preguntas de los formularios propios). Todos los formularios usan `src/components/site/FormContacto.tsx`: anti-spam (Turnstile "Formularios web nueva" + campo trampa + 3 s + máx. 2 por hora), origen oculto ("Contacto desde <página>"), UTM, Supabase `formularios_leads` + planilla "Consultas web" (una pestaña por grupo), aviso a info@, nada de GetResponse.
- Servidor: `api/contacto.ts` (Vercel). Localhost: `scripts/api-local.mjs` en vite.config.ts. Claves en `.env.local` (Pablo) y, al publicar, en Vercel: TURNSTILE_SECRET_KEY, SUPABASE_SERVICE_ROLE_KEY, APPS_SCRIPT_URL, APPS_SCRIPT_SECRET, KIT_API_KEY.
- Supabase: cerrada la carga pública de `formularios_leads` (aplicado 12/12, `supabase/2026-12-12-formularios-leads.sql`).
- Planilla: https://docs.google.com/spreadsheets/d/1cKL9YYda033lrnsFfu7VAPmcPohIbCG7Pcq6pyvdT7w (Drive de info@). Apps Script v2: `scripts/apps-script-consultas.gs` (Pablo lo pega y publica "Nueva versión"; la URL no cambia). Mails provisorios: los textos finales los escribe Top Of One (pedido 12/12, M1–M7).
- Qué hace cada formulario: consulta general → `/consulta-recibida/` (+ WhatsApp, número PENDIENTE en `WHATSAPP_NUMERO`); consultas de FP / Terapias / Armonización → `/consulta-recibida/?programa=…` con "¿Querés agendar una entrevista?" y el calendario de FunnelUp; Pago confirmado → mensaje en la misma página; clase gratuita (home, /clase-gratuita/, pie de artículos, Qué hacemos, Cursos) → Kit (form 10321448) + `/clase-gratuita/gracias/` (última grabación vía `api/ultima-clase.ts` + "Próxima clase gratuita", fecha PENDIENTE en `PROXIMA_CLASE_GRATUITA`); Postulá tu espacio, Productores y Retiro Uruguay → formulario propio → `/consulta-recibida/?tipo=…`; Club → `/club-de-geometras/bienvenida/?plan=…` (la descarga ya apunta ahí).
- Sacadas del sitio: Dossier y programa (→ /formaciones/formacion-profesional/) y Presentación del libro (→ /formaciones/experiencias/), vía REPLACED en colecciones.ts. `eventoPresentacion` queda en formaciones.ts como base para próximos eventos.
- 12/12 02:30: páginas propias para Pago confirmado (`PagoConfirmado.tsx`, todo en una caja), Postulá tu espacio (`PostulaEspacio.tsx`) y Productores (`Productores.tsx`); calendario sin doble scroll en /consulta-recibida/?programa= (escucha "highlevel.setHeight"); Club con foto y "ficha de socio o socia". Próxima clase: sábado 19/12, 12 h. La grabación de /clase-gratuita/gracias/ se puede fijar en `ULTIMA_CLASE_GRATUITA` (si no, la más reciente de la lista). Kit: sin mail de confirmación; el mail de la clase lo manda el Apps Script v3 con la fecha.
- 12/12 03:10: Pago confirmado SIN formulario (solo agradecimiento; los datos vienen del checkout). Postulá tu espacio: dos columnas (texto + propuestas a la izquierda, formulario a la derecha). Productores: números en caja azul con la calculadora a la derecha y mapa de Latinoamérica (`public/img/mapa-latam-puntos.svg`). Calendarios de /consulta-recibida/?programa= vuelven a su barra propia (pedido de Pablo). Próxima clase: caja de 3 columnas con horarios por país. Grabación fija en `ULTIMA_CLASE_GRATUITA`. PENDIENTES: foto grupal "manos levantadas" y fotos de experiencias (pedido a Nadia en Pedidos · Equipo, 12/12); landing nueva de la clase gratuita (referencias: Lucian UX/UI #210, #100, #216).
- 12/12 03:40: landing NUEVA de la clase gratuita (`ClaseNueva.tsx`), APROBADA por Pablo: ya es /clase-gratuita/ (la vieja queda en `ClaseGratuita.tsx` sin usar; /clase-gratuita/nueva/ redirige): portada con título, fecha, cuenta regresiva, horarios por país y foto del mes; inscripción en 2 pasos (nombre + email ya anota; después 2 preguntas + WhatsApp para el grupo → tipo `clase-perfil`, solo Supabase); qué vas a aprender (de 3 a 5 cajitas, en `PROXIMA_CLASE_GRATUITA.aprende`, textos PROVISORIOS), quién da la clase, cómo son nuestras clases, preguntas frecuentes e inscripción al final. Caja "Próxima clase" con países abreviados (ARG, URU…, USA Este/Oeste, ESP, ITA).
- PENDIENTES GENERALES (Pablo, 12/12): pasar TODOS los formularios al sistema propio (quedan: agenda de entrevistas en GoHighLevel/FunnelUp) e integrar un sistema propio de entrevistas; textos de "Qué vas a aprender"; el perfil del paso 2 ya va a la planilla (22/12), cuando Pablo publique la versión 4 del Apps Script.
- PENDIENTES PARA VER CON NADIA (web) — no mandarle nada sin que Pablo lo diga: (1) cambiar la foto de Monique de la clase gratuita y del Club (home-clase-gratuita): a Monique no le gusta, siente que se le marcan las manchas de la cara; (2) la foto grupal con todos con las manos levantadas haciendo el gestito, para la portada de Productores; (3) 2 o 3 fotos de experiencias presenciales para "Qué es Experiencias Geométricas" (Productores); (4) foto del mes para la landing de la clase gratuita; (5) PDF de Círculos de Cosecha privado en Drive (ya anotado antes).
- PARA LA SESIÓN DEL CHECKOUT: `productos.ts` sigue mandando el Club a Google Forms (CLUB_FORM). Pasarlo a /club-de-geometras/bienvenida/?plan=… cuando `api/pagar.ts` acepte vueltas internas con "?" (hoy agrega "?sumo=" y trata las internas como descargables).

## Checkout propio (12/12/2026) — PENDIENTE de claves en Vercel
- Catálogo: `src/content/productos.ts` (precio ARS/USD/EUR, `bumps`, `vuelta`). Datos de transferencia en `TRANSFERENCIA` (vacío = no se muestra).
- Página: `/checkout/?p=ID` (`src/pages/Checkout.tsx`). Pide solo email (viaja precargado) + región; el nombre lo carga una sola vez en Mercado Pago/Stripe.
- Función: `api/pagar.ts` (Vercel) → crea preferencia de Mercado Pago (ARS) o Checkout Session de Stripe (USD/EUR) con el precio del catálogo. Variables en Vercel: `MP_ACCESS_TOKEN`, `STRIPE_SECRET_KEY`. En local (npm run dev) /api no existe: probar en webespacio.vercel.app.
- `/pago-pendiente/` para pagos en proceso de Mercado Pago. El link de Stripe creado a mano (buy.stripe.com/3cIbJ1aNHcRs2vJgru0sU2F) quedó sin uso.
- Ebook: botones → /checkout/?p=ebook-7-trazos.
- 12/12 00:30: catálogo con VARIOS precios por producto (`precios.base` + ofertas; `cada: 'mes'|'año'` = suscripción). Producto `club-geometras` (base $57.000 / USD 57 por mes; `oferta-ebook` $47.000 / USD 47 por mes) como order bump del ebook. Stripe: pago único + suscripción en una sola pantalla (modo subscription). Mercado Pago: Checkout Pro no mezcla pago único con suscripción → en pesos el bump del Club se cobra como "primer mes" ($47.000, pago único junto al ebook); después se lo invita a seguir (PENDIENTE: automatización/mail de continuidad). Idea de Pablo: precio de prueba (ej. 37/mes) y después precio completo — Stripe: cupón por N meses; Mercado Pago: primer mes como pago único + suscripción a precio completo desde el mes 2. Descarga con `?sumo=club-geometras` muestra el botón al formulario de ingreso al Club (forms.gle/x19HywzRGmkutog79). /pago-pendiente/ con texto "En cuanto esté acreditado, te mandaremos un correo".
- Club en el checkout (12/12 00:37): `/checkout/?p=club-clase` · `club-geometras` (mensual) · `club-anual`, con selector de plan arriba (`planes`). Mismos precios que la página del Club. En pesos, mensual y anual usan los links fijos de Mercado Pago ya creados (`linkAR`: suscripción mpago.la/2tVDGxs y anual en cuotas mpago.li/24dUi9k); la clase en pesos y todo lo de dólares pasa por /api/pagar. Vuelta: formularios de ingreso al Club. Los botones de la página del Club TODAVÍA apuntan a los links viejos.
- 12/12 00:42: checkout del Club SIN selector de plan (el plan se elige en la página de venta). Bumps: clase y mensual → `pack-3-ebooks` ($27.000 / USD 27, 3 fotitos; vuelve a la descarga del 7 Trazos con ?sumo=ID y botón al formulario del Club); anual → `mentoria-emprendimientos` oferta $97.000 / USD 97 (tachado 197; A CONFIRMAR). Anual en pesos ahora pasa por el checkout con `cuotas: 6` (verificar en la prueba que salgan sin interés). Mensual en pesos sigue con link fijo de suscripción → sin bump.
- 12/12 00:51: foto del producto cuadrada en el checkout. Resaltados en `incluye` y textos de bumps: **negrita** · __negrita cursiva negra__ · [[negrita cursiva azul]] (nombres de productos). Aplicado a todos los productos; usar el mismo criterio en los nuevos.
- 12/12 02:13 (Pablo): mentoría confirmada USD 197 → 107 ($107.000). Workshop Laberinto sacado de `experienciasEventos` (ya no aparece en /formaciones/). Transferencia: los datos ya existen para el retiro (ReservaRetiro.tsx); Uruguay lo arma Pablo después. Botones de la página del Club: los hace otra gente. Link suelto de Stripe USD 27: se deja como está.
- PENDIENTES checkout (cargados también en "Historial RPM · Diciembre 2026", pestaña "Para próximo RPM"): claves en Vercel (MP_ACCESS_TOKEN, STRIPE_SECRET_KEY) + compra de prueba · PDF Círculos de Cosecha privado (Nadia, IMPORTANTE) · foto propia de la mentoría (Nadia) · mail de entrega (Kit pide plan pago) · automatización para que el "primer mes" del Club en pesos siga como suscripción.

## Cambio 11/12/2026 — /ebooks/ (venta de "7 Trazos", `src/pages/Ebooks.tsx`)
- Hero: tapa nueva sacada del PDF de Drive → `public/img/ebook-7-trazos-tapa.webp`.
- "Este ebook es para vos si…" y "Al terminar el ebook vas a poder" (ahora 6 logros, 2 filas de 3): íconos estilo retiro test (`Dibujo`, se sumaron motivos semilla, mandala, nueve, cubo, colores).
- Mandala impreso: foto más grande y corrida al centro; "Este ebook te enseña a hacerlo y a leerlo" en tamaño título.
- Foto de Monique (equipo-monique). Temario: checks / números / +.
- Regalos con imágenes de Drive (`regalo-*.webp`); el 4º ahora es "Pase gratuito al Club de Geómetras" (USD 67).
- Testimonios = `SecTestimonios` (se le agregó prop `cta`, por defecto igual que antes). "Todo lo que te llevás" en azul. FAQ sin cambios.
- 2ª vuelta (11/12/2026, 22:52): hero con título en 3 renglones fijos (`MaskTitle` ahora acepta `lineas`), texto nuevo, línea de datos estilo retiro (Descarga / Regalos / Invitación / Garantía) y tapa en mockup de libro hecho en CSS (`Libro` en Ebooks.tsx). Se SACARON los íconos (no gustaron): PENDIENTE pedirle a Nadia fotos o íconos para "Para vos" y "Vas a poder". Mandala impreso con negritas/cursivas y "hacer consciente tu inconsciente". Monique y Regalos en azul; regalos con mockups sobre tarjeta blanca (libros CSS con tapas de PDF, tablet CSS con la pantalla de audios). Testimonios: solo 4 (`SecTestimonios` prop `max`). Línea blanca antes de "Todo lo que te llevás".
- 3ª vuelta (11/12/2026, 23:14): "No necesitás experiencia…" en un renglón, negrita cursiva. "Vas a poder" con íconos SVG propios (yin-yang, tatetí, pineal, semilla de la vida) + laberinto cretense coloreado sacado del ebook (`public/img/icono-laberinto.webp`) + dibujo-energia. Foto del Club recortada a la altura de la tablet (PENDIENTE: foto nueva del Club, pedir a Nadia). Testimonios en blanco (`SecTestimonios` prop `claro`); se sacó la línea separadora. PENDIENTE pagos: los botones de compra todavía apuntan a /finalizar-compra/ (WooCommerce viejo) → reemplazar por Mercado Pago (AR) y Stripe (resto).
- Página de descarga (modelo) 11/12/2026: `/descarga/7-trazos-gs27/` (`src/pages/DescargaEbook.tsx`, sin indexar). Ebook + 2 ebooks de regalo + 6 audios con links de Drive; bloque del Club con `CLASE_CLUB` (fecha/hora/zoom) para completar cada vez que se crea el Zoom. PENDIENTE: el PDF de Círculos de Cosecha está PRIVADO en Drive (dueña: Nadia) → pasarlo a "cualquier persona con el enlace". Kit: el conector pide plan pago, no se puede usar para mandar el mail. Stripe: ninguna venta de USD 27 del ebook en las últimas 100 → no se encontró el link del ebook; Mercado Pago: el conector no permite listar links de pago. 2ª versión de la descarga (23:41): datos + "En este ebook", regalos en 4 cajas (botones de descarga; audios en botoncitos), clase del Club calculada sola (jueves 16 h AR, banderas, Zoom por fecha en `CLASES`, jueves sin Club en `SIN_CLUB`), ayuda en azul con link a /contacto/?asunto=Problema%20con%20ebooks (el formulario precarga "Asunto: …" en el mensaje, cambio en `WpForm`). Stripe: link nuevo USD 27 https://buy.stripe.com/3cIbJ1aNHcRs2vJgru0sU2F (vuelve a https://webespacio.vercel.app/descarga/7-trazos-gs27/). Mercado Pago: PENDIENTE (en el navegador no hay sesión iniciada); el botón "Comprar en Argentina" queda oculto hasta cargar `PAGO_ARS` en Ebooks.tsx.

## Cambio 11/12/2026 — Experiencias (/formaciones/experiencias/)
- Sacado el Workshop Laberinto de Chartres (no va más) de "Próximas fechas" y de "Propuestas vigentes" (filtro `EVENTOS` en `src/pages/Experiencias.tsx`; el dato sigue en `experienciasEventos`).
- "Próximas fechas" ahora es un bloque solo del Retiro: foto cuadrada a la izquierda, info + botón "Ver detalles y entradas" a la derecha.
- Sacados los bloques "En experiencias anteriores… reportaron" y "Monique y Pablo".
- "Antes de venir" con fondo azul #094372.
- PENDIENTE preguntar a Pablo: el workshop sigue apareciendo en /formaciones/ (Formaciones.tsx usa la misma lista).
- Menú Formaciones (`src/content.ts` → `nav`): agregado Club de Geómetras y nuevo orden: Clase gratuita, Club, Experiencias, Formación Profesional, Esp. Terapias, Armonización. La página del Club sigue con `noindex: true`.

## ⚠️ ESTADO AL 23/10/2026 — LEER PRIMERO
- (12/12/2026, blog) Blog y News Geométricos rediseñados EN LOCAL, sin subir (solo el #19 está en Vercel): página /blog/, plantilla de artículo, cajas de producto (club, libro, terapias), tarjetas de formadores, créditos, sección de música e imágenes nuevas. Reglas en la Ficha · Web y CRM (punto 8, en Drive). Estado de cada News: https://claude.ai/artifact/WYSemwxcH5dTVvFhFG59Yf
- Último deploy: commit ffb5002 (20/10). En Vercel: https://webespacio.vercel.app
- Hay cambios del 21/10 HECHOS EN LOCAL, SIN REVISAR EN EL NAVEGADOR Y SIN SUBIR (ver lista abajo). `npx tsc` pasa sin errores.
- Próximo paso: Pablo abre `INICIAR-SITIO.bat` → revisar cada cambio en http://localhost:5173 (compu y celular) → corregir lo que haga falta → Pablo corre `npm run build` y sube (git add . / commit / push) desde PowerShell. El build NO corre desde la VM de Claude (falta @rollup/rollup-linux-x64-gnu); git commit tampoco (la VM no puede borrar los .lock).
- Cambios del 23/10 (en local, sin subir; `npx tsc` pasa):
  12. Qué hacemos · 4 pilares: título "Te proponemos descubrir…" a todo el ancho; ícono de Trazos ahora es un compás.
  13. Formación profesional: lista de "La Formación" propia (LISTA_FORMACION; negrita solo en 11 cursos y 24 meses; agregadas clases de acompañamiento 2.º y 4.º sábado); foto del alto del texto (PENDIENTE: Pablo pasa la foto); "Con tu certificado podrás" va antes del Dossier; Dossier en fondo azul; Testimonios antes de Cifras. Secciones compartidas exportadas: SecTestimonios, SecExperiencia, SecFormadores, SecDudas, FlorFondo, h2, CONTACTO.
  14. Especialización en Terapias: página propia src/pages/EspecializacionTerapias.tsx con el modelo de Formación profesional (texto de los docs internos del programa). Clave: "aplicar protocolos de Geometría Sagrada en tus terapias"; para todos los públicos; 7 módulos + curso final + mentoría para vender tu servicio; clases 2.º y 4.º sábado; SIN precios, bonos, cupos ni garantía. PENDIENTES: video de presentación y foto propia.
  15. Armonización de Espacios: página propia src/pages/EspecializacionArmonizacion.tsx (modelo FP). Selector "¿Sos arquitecto/a?": Sí → camino 3 (arquitectos), No → camino 2 (especialista). Camino 1 no se muestra. Sin valores, cupos, bonos ni garantía. PENDIENTES: video y foto.
  16. Experiencias: rediseño en src/pages/Experiencias.tsx. Video a la derecha, fotos arriba, "Próximas fechas" con flyers (campo `flyer` en experienciasEventos de formaciones.ts; sin flyer se dibuja uno con los datos), oferta general armada con la info común de los 3 eventos.
  17. Videos: los de Vimeo ahora muestran su miniatura real (VimeoThumb en Bits.tsx, vía oEmbed). Armonización usa el video de Formación (YouTube BiBSGnFBoNY).
  18. Experiencias con elementos Lucian (src/components/site/ExperienciasUx.tsx + lucian.css): #389 paneles de fotos, #213 pestañas "Lo que vas a vivir", #394 filas "+ Foco · + Confianza · + Plenitud", #014 checklist "Antes de venir". La librería Lucian no es accesible desde la VM: se baja de raw.githubusercontent.com/Seokwoooo/lucian-uxui-prompt/main/api/v1/en/e/NNN.txt.
  19. (23/10 tarde) /formaciones/ rediseñada: src/pages/Formaciones.tsx (App la usa en vez de Collection cuando el título es el de formacionesIndex). Cursos online OFF (fuera del menú y de /formaciones/; la ruta sigue viva). Club, Clase gratuita y Admisión quedan.
- Cambios del 26/11 (en local, sin subir; `npx tsc` pasa sin errores):
  20. Home: hero con el texto nuevo (título "Del compás a tu vida", bajada "Aprendé como aplicar Geometría Sagrada…") y animación "Giro + mouse" (FlowerOfLife.tsx reescrito; backup en FlowerOfLife-antes.tsx.txt).
  21. Fotos "Encontrada" del doc de imágenes: 100 versiones web (800/1600 · webp/avif) copiadas a public/img y registradas en src/img-manifest.json (38 entradas). Referencias cambiadas: Home (pilares, eBooks, formaciones, manifiesto, libro), Qué hacemos (3 propuestas), Quienes somos (8 formadores, desde /img/equipo-*-800.webp), Formación profesional (foto del alto y 3 salidas).
  22. Banner "Clase gratuita mensual" (Propuestas.tsx y ClaseGratuita.tsx): foto home-clase-gratuita. Formaciones.tsx: tarjeta Formación profesional → fp-la-formacion. Fotos aprobadas por Pablo el 26/11.
  PENDIENTES de esta tanda: (a) Formaciones.tsx (Terapias: monique-taller) y colecciones.ts (Clase gratuita: vesica-lapiz) siguen con fotos viejas; (c) sección "Tu ADN" en Qué hacemos usa un dibujo, no una foto; (d) Formaciones.tsx y colecciones.ts siguen usando fotos viejas (taller-alumnas, vesica-lapiz); (e) el build de Vite no corre en la VM: correr `npm run build` desde PowerShell.
  20. Experiencias: flyers usan las mismas fotos que /formaciones/ (FOTO_EVENTO en Formaciones.tsx). Quiénes somos: equipo sin filtro blanco y negro. 5 Mentes: más margen arriba y abajo. Terapias: "También incluye" rediseñado (cajas + regalos en azul).
  21. Fotos pendientes: documento para Nadia "Fotos a buscar para la web nueva" (Claude Docs, con tabla y columna Link por página). PENDIENTE de Pablo: qué formadores van en cada especialización.
- Cambios del 02/12 (en local, sin subir; `tsc` pasa):
  22. Equipo de Home/Qué hacemos y fotos de Monique y Pablo en Quiénes somos → retratos nuevos equipo-monique / equipo-pablo.
  23. Qué hacemos · Tu ADN: foto qh-adn en lugar del dibujo de la hélice (Helice() queda sin usar).
  24. Foto grupal B/N de formadores reemplazada en TODO el sitio por la caja src/components/FormadoresEquipo.tsx (8 retratos de Drive, nombre + pilar). Usada en Quiénes somos y SecFormadores (Formación profesional, Terapias, Armonización). PILARES PROVISORIOS inventados: Pablo pasa los reales.
- Cambios del 03/12 y 05/12 (en local, sin subir; tsc -b pasa):
  25. FormadoresEquipo.tsx: pilares confirmados por Pablo (Liliana Colman → Construcciones el 05/12) y segunda fila con Nancy Pujadas, Sandra Oliva Pires, Romina Gayo, Silvia Tasistro y Natividad Ontivero González (recuadro azul con iniciales hasta que manden foto). Quiénes somos: columna de banderas 10% más chica (grid 2fr/3fr).
  26. Club de Geómetras (ClubGeometras.tsx): planes Probá una clase ($27.000 / USD 27) → Mensual ($57.000 / USD 57) → Anual ($597.000 / USD 597). Sin De por vida. Botones con links: ARS → Mercado Pago, USD → Stripe (Brújula 04/12). Sin "Black Friday"; miembro fundador hasta el domingo 20/12. precios.json: nueva clave clubGeometras (la clave club es del Club Formadores, no tocar).
- Cambios del 07/12 (en local, sin subir; tsc -b pasa):
  27. Fotos de Nancy Pujadas, Romina Gayo, Natividad Ontivero González y Silvia Tasistro en FormadoresEquipo.tsx. Falta Sandra Oliva Pires (no está en la carpeta de Drive).
  28. Quiénes somos reordenada: sin la foto grande; arriba Monique y Pablo (más chicos, a la izquierda) con el texto de la fundación a la derecha; los 5 sólidos en fila del mismo tamaño (h-24); bloque azul con clases y comunidad a la izquierda (con "aprender cómo aplicar esta maravillosa filosofía en sus vidas" en negrita cursiva), redes a la derecha y "Juntos, encabezan…" centrado. Caja de formadores: filas centradas (7 + 6).
- Cambios del 21/10 a revisar:
  1. Home · Hero: "Geometría Sagrada" en Playfair Display 400 (clase .hero-playfair, cargada en index.html; ÚNICA excepción a Montserrat), alineado a la izquierda, centrado en vertical con la flor de la vida, que queda a la derecha sin pisarse (texto con lg:max-w-[44vw]). Revisar que la "g" de Sagrada no se corte con la máscara de la animación.
  2. Home · Propuestas: título y texto de cada caja a la izquierda, botón centrado con fondo azul #094372.
  3. Home · Pilares: invertido → kicker "Independientes y complementarios", título "Los 4 pilares".
  4. Home · Sólidos: agregado texto "C · V · A: caras, vértices y aristas…" (content.ts → solidosIntro.cva).
  5. Home · Manifiesto: "Lo que se comparte, se multiplica. Desde 2014 nos propusimos democratizar este *conocimiento ancestral.*" (sin cantidades).
  6. En números (Cifras): cada cifra centrada en su columna (el 12 estaba corrido).
  7. Cierre · videos de YouTube: play chico y discreto, sin velado gris.
  8. Equipo (home y Qué hacemos): título "Monique y Pablo" sin punto; texto "Encabezan un equipo interdisciplinario de personas con pasión por lo que hacen."; debajo de cada foto SOLO el nombre. Sin la línea de Mercè Lobo (Pablo NO la quiere).
  9. Títulos sin punto final en todo el sitio.
  10. Quiénes somos: título "Formadores certificados" 5 px más chico (no tiene que cortar palabras).
  11. Pie: "compartir y multiplicar" más chico y en una sola línea.
  12. Qué hacemos · arriba: primero "En el Espacio enseñamos Geometría Sagrada para que la apliques en tu vida: trazamos, construimos los sólidos, armonizamos espacios y usamos las formas como medicina." y después "La Geometría Sagrada es el lenguaje del universo… la medida es profana… la Proporción es Sagrada." Los párrafos largos de la galaxia quedan COMO ESTÁN.
  13. Qué hacemos · torbellino de la galaxia: viewBox agrandado para que no se corte al girar.
- Esperando fotos/logo de Pablo: Formaciones y eBook (cajas de propuestas), Armonización (Moni con varillas) y Medicina de las formas (Moni con péndulo), foto de Pablo y de Monique de frente, foto de "Conocé al equipo", logo SG para reemplazar la semilla de la vida en Qué hacemos.
- Para después (no tocar por ahora): revisar Formación profesional y Formadores certificados, artículos del blog importados, revisión en celular.
- Pendientes de Formación profesional: el ppt del Dossier (hoy hay una diapositiva de referencia) y el código de la encuesta de precalificación (hoy hay un recuadro). Datos que no coinciden y Pablo tiene que definir: 24 meses (web) vs 9 meses (admisión).
_Actualizado: 20/10/2026_

## Quién y cómo trabajar
- Usuario: Pablo (pablopettinaroli@gmail.com). No es programador: explicarle en español rioplatense, simple, con comandos listos para pegar en PowerShell (Windows).
- Hacer SOLO lo que pide, en la sección que nombra. Si un cambio puede afectar otras partes del sitio, PREGUNTAR antes.
- Nunca mostrar ni pedir la service_role key.
- Separación: WEB = todo lo que vende, muestra y publicita. PLATAFORMA = /ingresar/, /academia/ y todo lo que pasa adentro.
- Los cambios se hacen y se prueban en localhost. NO se sube nada (git push) hasta que Pablo diga "subí".
- Si pide "lo mismo" o "igual a X", copiar exactamente esa estructura, sin reinventar.
- Cuando pide ver archivos o bloques, MOSTRARLOS (abrirlos en el navegador o mandarlos), no solo listarlos.
- Antes de usar cualquier documento del proyecto de claude.ai, preguntarle.
- Si se enoja o insulta: trabajar mejor, sin frenarlo ni discutir.

## Proyecto
- Carpeta (desde 31/10/2026): C:\Users\Pablo\Documents\PROYECTO W\egs-rediseno\egs-rediseno\  (antes estaba en Downloads\Telegram Desktop; se movió y renombró)
  - app\ → el sitio (repo GitHub: github.com/espaciogeo/webespacio, rama main)
  - supabase\ → 01_base_de_datos.sql (esquema) y 02_academia_importacion.sql (cursos del XML; NO va a GitHub)
  - _contenido, _assets, _capturas, _export → material de trabajo (no se suben)
- Stack: React 19 + Vite 6 + Tailwind 3 + framer-motion + three.js, multipágina prerenderizado (scripts/prerender.mjs REGENERA vercel.json en cada build: las rutas nuevas se agregan ahí, no en vercel.json).
- Videos (Remotion): C:\Users\Pablo\Documents\PROYECTO W\egs-rediseno\videos-egs\ → doble clic en INICIAR-VIDEOS.bat (Studio en http://localhost:3000). Propuesta hero con logo: egs-rediseno\propuestas\hero-flor-logo.html
- Correr local: doble clic en egs-rediseno\INICIAR-SITIO.bat (npm run dev --port 5173 --host). Ver en http://localhost:5173.
- Publicar: en app\ → git add . ; git commit -m "..." ; git push → Vercel publica solo en https://webespacio.vercel.app
- CLAUDE.md tiene las reglas de diseño y el mapa de archivos.
- .env.local (no se sube): VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY (las mismas están cargadas en Vercel).

## Diseño (decidido, no cambiar sin pedir)
- Fondo blanco puro #FFFFFF en todo el sitio, sin grises, texturas ni grano.
- Colores: azul #094372, verde agua #66CC99, gris #666666 (src/styles/tokens.css).
- Tipografías: Montserrat solo 400 o 600 para títulos (font-bold = 600 en tailwind.config), Roboto texto, Roboto Mono etiquetas. Excepción: "Geometría Sagrada" del hero de la home en Playfair Display 400 (solo ahí).
- Entramado de flor de la vida (.flor-bg) SOLO en la sección Manifiesto de la home. (Formación profesional tiene una flor de la vida propia en trazo blanco de fondo en su primera sección azul, pedida por Pablo.)
- Títulos SIN punto final.
- Ilustraciones como trazos geométricos SVG en línea.
- Sólidos en orden: tetraedro, hexaedro, octaedro, icosaedro, dodecaedro. Título: "5 Mentes, 5 Consciencias".
- Montserrat SIN negrita en nombres y títulos salvo que lo pida (máximo 600). Nada de líneas divisorias visibles (<hr> con borde). Sin emojis en tablas.
- Precios tachados: azul #094372 y negrita. No agregar puntos/formatos a números que Pablo pasa (CI, montos).
- NADA de numeraciones tipo 01, 02, 03 en kickers, tarjetas, FAQ ni sólidos (se sacaron de todo el sitio; quedan solo los #NN de los News Geométricos y los pasos ordenados).
- Secciones azules: clase .sec-azul (fondo #094372, letras blancas; redefine los tokens de color adentro). Usada en "En números", Cierre (YouTube) y el texto de Quiénes somos.

## Home (src/pages/Home.tsx) — orden actual
1. Hero — "Geometría Sagrada" (Playfair) a la izquierda, flor de la vida a la derecha; "desliza" abajo a la derecha.
2. Propuestas — "Propuestas pensadas para todos los niveles". Clase gratuita en una caja ancha; debajo 4 cajas: El libro, eBooks + MasterClass, Experiencias presenciales, Formaciones (textos de Experiencias y Formaciones redactados por Claude, a validar). Botón de cada caja centrado y azul.
3. Pilares ("Los 4 pilares", kicker "Independientes y complementarios") · 4. Sólidos ("5 Mentes, 5 Consciencias" + C·V·A) · 5. Manifiesto (con flor de la vida).
6. En números (fondo azul, componente Cifras, también usado en Formación profesional): +10.000 estudiantes · +12 años · +100.000 seguidores, centradas; foto del workshop + línea de tiempo 2014/2019/2024/2026.
7. Testimonios · 8. Cierre (fondo azul): "Un sábado al mes, trazamos juntos" + "Clases gratuitas en YouTube".
9. Equipo (componente Equipo, igual en Qué hacemos): texto a la izquierda; fotos de Monique y Pablo a la derecha con solo el nombre. · 10. Blog "Para leer despacio" (4 últimos).
11. Preguntas frecuentes (título 6 pts más chico que el original).
- Scroll fluido: Hero 170svh, Manifiesto 150svh, Sólidos 260svh, slider de Pilares 1.8x, Lenis lerp 0.16.

## Página "Formación profesional" (src/pages/FormacionProfesional.tsx, página propia; ruta en App.tsx)
Orden definido por Pablo: Hero (texto izq + video der, "Inscripciones abiertas") → "Te presentamos la primera Formación…" + "Facilitada por Geómetras" (azul, flor de la vida girando de fondo) → La Formación (foto taller-alumnas) + botón entrevista → Dossier (lugar del ppt) + botón entrevista → "Con tu certificado podrás": 6 cajas con foto, 3 y 3 → Cifras (módulo de la home) → Testimonios reales (azul; 6 citas de admisión con bandera + 6 videos cortos de formacion.espaciodegeometriasagrada.com, 4 por fila en damero; cierre texto izq + botón der) → "¿Querés anotarte?…" (semi negrita) + recuadro de la encuesta → "La experiencia, nuestro mayor orgullo" (texto + 4 bloques de la misión con sólidos girando, en escalera que SUBE para no estirar el bloque) → Nuestro equipo de formadores (formadores-equipo.webp) → ¿Dudas o consultas? (abajo de todo, formulario de contacto de WordPress con nombre, email y mensaje: form d050aec / post 32072).
- Botones de entrevista → /formaciones/admision/#agenda. Se sacaron las preguntas frecuentes de esta página.
- Componente Video (Bits.tsx): sin velado gris; props `vertical` (recorta barras negras de videos cortos) y `chico` (botón "Ver testimonio").

## Pie de página (todo el sitio, src/components/Footer.tsx + content.ts → footer)
- "compartir y multiplicar" chico y en una sola línea (no sacarlo).
- "© 2014 – 2026 Espacio de Geometría Sagrada es una marca registrada por Monique Dumoulin" / debajo "Diseño y desarrollo: Share & Multiply Producciones" (sin link por ahora).

## Página "Quiénes somos" (src/pages/QuienesSomos.tsx, página propia; sin título visible ni símbolo)
1. Foto grande del equipo (media 2024-01-grupales-egs; ideal reemplazar por una de más resolución).
2. Texto en fondo azul, en zigzag (izq/der) con sólidos platónicos girando en los huecos (componente SolidoGira), cierre centrado "Juntos, encabezan…". Datos: +10000 personas, +125000 Facebook, +75000 Instagram.
3. Fotos de Monique (monique-taller) y Pablo (pablo-icosaedro) a la misma altura, más chicas y centradas (max 760px), con "Ver más" a /quienes-somos/monique-dumolin/ y /quienes-somos/pablo-pettinaroli/.
4. Nuestro equipo: 8 personas en 1 fila (Nadia, Serena, Maite, Maru, Ceci, Pato, Lucas, Graciela; SIN Pablo Spoto ni Küntur/Patricia Iacovone). Fotos cargadas desde el CDN de FunnelUp (assets.cdn.filesafe.space); entran en cascada y pasan a color al pasar el mouse.
5. "Formadoras y Formadores del equipo": foto collage public/img/formadores-equipo.webp.
6. Formadores certificados (datos en src/content/formadores.ts, 119 personas, 15 países): arranca en blanco, solo banderas; al hacer clic en un país se despliega la lista. Título 4 pts más chico.
7. Propuestas (igual a la home) · 8. Cierre con YouTube (igual a la home).

## Página "Qué hacemos" (src/pages/QueHacemos.tsx, página propia)
- Mismo orden que la original: ¿Qué es la GS? → Geo + Metría + Sagrada (fotos: brote y escuadra en public/img/qh/; Sagrada usa vesica-lapiz PROVISORIO, falta que Pablo elija foto) → torbellino "del átomo a la galaxia" → clase gratuita (form real) → ADN/doble hélice → 4 pilares (octaedro regular en Medicina de las Formas) → propuestas en tabla de una fila con fotos → Redes con fondo azul + fotos → Blog → Equipo.
- Se sacó la frase de Geo sobre "Métrica… sistemas de información" (error del original). Falta confirmación de Pablo.

## Base de datos (Supabase, ya creada y cargada)
- 63 tablas con RLS: perfiles (con ultimo_ingreso e historial), roles (alumno/formador/admin/soporte/editor), programas, cursos, lecciones, cohortes (con whatsapp_url), inscripciones, progreso, ultima_leccion, entregas TP, encuentros, sesiones 1:1, certificados, productos, precios, pedidos, cuotas, suscripciones, pagos, mensajería interna (conversaciones/mensajes: solo el equipo inicia y el alumno responde → cola_emails al email del equipo), notificaciones, cola_emails, equivalencias_legacy.
- Importados del XML de WordPress, tal cual: 45 programas (grupos LearnDash), 50 cursos, 368 lecciones (contenido literal con iframes de Vimeo), 568 relaciones programa-curso.
- Pablo es admin y está inscripto en los 45 programas (origen 'manual') para probar como alumno.
- Pendiente: los emails NO salen todavía (falta una Edge Function + Resend que procese cola_emails). Cobros (Mercado Pago / Stripe / PayPal) no hechos.

## Academia (src/pages/academia/ + src/lib/auth.ts + src/lib/supabase.ts)
- /ingresar/ → SOLO email + contraseña. Sin link mágico y SIN registro (las cuentas las crea Pablo en Supabase → Authentication → Users → Add user, o se crearán al comprar). Registro público desactivado en Supabase.
- /academia/ → saludo con último ingreso, "Retomá donde dejaste", Mis programas (con botón al WhatsApp de la cohorte); el equipo ve además todos los cursos con buscador.
- /academia/:curso/ → temario con avance. /academia/:curso/:leccion/ → contenido, temario lateral, marcar como vista, anterior/siguiente.
- El botón "Acceso estudiantes" del menú lleva a /ingresar/ (local y Vercel).
- Supabase Auth → URL Configuration: Site URL https://webespacio.vercel.app; Redirect URLs: esa misma y http://localhost:5173/**.

## Próximos pasos pensados
- Emails (Resend + Edge Function), checkout y cobros, panel de admin (crear alumnos, inscribir, cohortes), formadores y TP, certificados.
- Pablo debe definir: tabla de equivalencias (qué copias de cursos por cohorte —ETGS, ESPARM, CLUB, NOV25, A26— se unifican), precios y cohortes activas.

## Actualización 12/12 · 04:05 — Formularios en producción
- Pablo cargó en Vercel (Production) las 5 claves: APPS_SCRIPT_URL, APPS_SCRIPT_SECRET, KIT_API_KEY, TURNSTILE_SECRET_KEY, SUPABASE_SERVICE_ROLE_KEY. VITE_SUPABASE_URL ya estaba.
- Apps Script "Consultas web" actualizado a v3 y publicado como nueva versión.
- Pablo subió la web con SUBIR-WEB.bat (incluye la landing nueva en /clase-gratuita/).
- FALTA: prueba en producción en https://webespacio.vercel.app/clase-gratuita/ (fila en pestaña "Clase gratuita", aviso a info@, mail "Ya estás anotada/o…", alta en Kit).
- Pendientes que siguen: ver secciones PENDIENTES GENERALES y PENDIENTES PARA VER CON NADIA.
