# Espacio de Geometría Sagrada — sitio y plataforma

**Antes de empezar, leé `RESUMEN-PROYECTO.md`, empezando por "ESTADO AL …": ahí está lo último que se hizo, qué falta revisar y qué sigue.**
**Al terminar cada tanda de cambios, actualizá esa sección para que el próximo agente sepa dónde quedó todo.**

Rediseño del sitio espaciodegeometriasagrada.com. Hablá siempre en español (rioplatense), simple y sin tecnicismos: quien pide los cambios no es programador.

## Reglas de trabajo (importantes)
- Hacé SOLO lo que se pide, en la sección o página que se nombra. Si un cambio podría aplicarse también en otras partes del sitio, PREGUNTÁ antes de extenderlo.
- Antes de cambios grandes (rehacer una página, cambiar algo global), contá en 2–3 líneas qué vas a hacer y esperá el OK.
- Al terminar, decí en pocas líneas qué cambió y en qué URL verlo (http://localhost:5173/...).
- No toques `.env.local` ni muestres claves.
- Antes de subir, corré `npm run build` y asegurate de que termine sin errores.
- Subir: lo hace Pablo con `..\..\SUBIR-WEB.bat` (doble clic, queda abierto; escribe SUBI → arma la web, muestra los cambios, pregunta S/N y hace commit + push). Las sesiones de Claude NO suben por su cuenta: dejan los cambios listos, corren `npx tsc -p tsconfig.app.json --noEmit` y le avisan a Pablo qué entra. Vercel publica solo desde `main`.
- Se trabaja en localhost; NO subir nada hasta que Pablo lo pida.
- WEB = lo que vende, muestra y publicita. PLATAFORMA = /ingresar/, /academia/ y lo que pasa adentro.
- REGLA DE FORMULARIOS (12/12/2026): todo formulario usa `FormContacto` y sigue `src/content/formularios.ts` (anti-spam, origen oculto, UTM, Supabase + planilla, aviso a info@, nada de GetResponse).
- Cada página nueva o cambiada: pasarle a Pablo el link de localhost para verla.
- Si pide "lo mismo" o "igual a X", copiar esa estructura tal cual. Si pide ver algo, mostrarlo (no solo listarlo).

## Diseño (decisiones ya tomadas)
- Fondo: blanco puro #FFFFFF en todo el sitio. Nada de grises, sombras de fondo, texturas ni grano.
- Colores: azul #094372 (tinta), verde agua #66CC99 (acento), gris #666666 (texto secundario). Tokens en `src/styles/tokens.css`.
- Tipografías: Montserrat solo en normal (400) o semi negrita (600) para títulos; Roboto para texto; Roboto Mono para etiquetas chicas. Única excepción: "Geometría Sagrada" del hero de la home en Playfair Display.
- Títulos sin punto final.
- El entramado de flor de la vida de fondo va SOLO en la sección Manifiesto de la home (clase `.flor-bg`).
- Ilustraciones: trazos geométricos en SVG (líneas azules, guías verdes, anotaciones en mono), no imágenes genéricas.
- Orden de los sólidos: tetraedro, hexaedro (cubo), octaedro, icosaedro, dodecaedro.
- Montserrat sin negrita en nombres/títulos salvo pedido. Sin <hr> visibles. Sin emojis en tablas. Precios tachados en azul y negrita.
- Sin numeraciones 01/02/03 en ningún lado (solo #NN de News y pasos ordenados).
- Secciones azules: clase `.sec-azul` (index.css).

## Dónde está cada cosa
- Textos de la home: `src/content.ts` · Secciones de la home: `src/components/*.tsx` · Home: `src/pages/Home.tsx`
- Página "Qué hacemos": `src/pages/QueHacemos.tsx` (página propia, no usa la plantilla genérica)
- Página "Formación profesional": `src/pages/FormacionProfesional.tsx` (página propia)
- Página "Quiénes somos": `src/pages/QuienesSomos.tsx` (página propia) · formadores certificados: `src/content/formadores.ts`
- Páginas migradas de WordPress: `src/content/wp/pages/*.json` + plantilla `src/pages/WpPage.tsx`
- Formaciones y precios: `src/content/formaciones.ts`, `src/content/colecciones.ts`, `src/content/precios.json`
- Estilos globales: `src/index.css`, `src/styles/`
- Imágenes del sitio: `public/img/` (usar el componente `Img` de `src/lib/Img.tsx`)

## Técnica
- React 19 + Vite 6 + Tailwind 3 + framer-motion + three.js. Sitio multipágina prerenderizado.
- Comandos: `npm run dev` (local en :5173), `npm run build` (lo mismo que corre Vercel).
- Base de datos: Supabase. Cliente en `src/lib/supabase.ts` (lee `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`). Las reglas de seguridad (RLS) están en la base; nunca usar la service_role key en el sitio.

## Ubicación (31/10/2026)
- Todo el proyecto vive en C:\Users\Pablo\Documents\PROYECTO W\egs-rediseno\ (antes Downloads\Telegram Desktop). Ahí están INICIAR-SITIO.bat, INICIAR-VIDEOS.bat, videos-egs\ (Remotion) y propuestas\.
