// Arma el micrositio temporal en micrositio/dist: portada + cartas de Club, Libro y Retiro + lo que hace falta para comprar + legales.
// Usa el mismo código de la web. No toca dist/ ni el vercel.json de la web.   →  npm run build:micrositio
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

process.env.VITE_MICROSITIO = '1';
const DIST = path.resolve('micrositio/dist'), SSR = path.resolve('dist-ssr/micrositio');
await build({ build: { outDir: DIST, emptyOutDir: true } });
await build({ build: { outDir: SSR, emptyOutDir: true, ssr: 'src/entry-server.tsx' } });

const ORIGIN = 'https://espaciodegeometriasagrada.com';
const RETIRO = '/formaciones/experiencias/retiro-maldonado-uruguay/';
const CARTAS = { '/club-de-geometras/': '/club-de-geometras/carta/', '/libro/': '/libro/carta/', [RETIRO]: `${RETIRO}carta/` };
const OTRAS = ['/checkout/', '/pago-pendiente/', '/pago-confirmado/', '/club-de-geometras/bienvenida/', '/consulta-recibida/', '/descarga/7-trazos-gs27/',
  '/contacto/', '/arrepentimiento/', '/politica-de-privacidad/', '/descargo-de-responsabilidad/', '/responsabilidad-empresarial/'];

const { routes, render, notFoundData } = await import(pathToFileURL(path.join(SSR, 'entry-server.js')).href);
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');
function page(url, data) {
  const h = data.head;
  const head = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<link rel="canonical" href="${esc(h.canonical)}" />`,
    h.noindex ? '<meta name="robots" content="noindex, follow" />' : '',
    `<meta property="og:type" content="${h.type}" />`,
    '<meta property="og:site_name" content="Espacio de Geometría Sagrada" />', '<meta property="og:locale" content="es_AR" />',
    `<meta property="og:title" content="${esc(h.title)}" />`, `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${esc(h.canonical)}" />`, `<meta property="og:image" content="${esc(h.image)}" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    h.jsonld ? `<script type="application/ld+json">${json(h.jsonld)}</script>` : '',
  ].filter(Boolean).join('\n    ');
  return template.replace('<!--egs-head-->', () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${render(url, data).html}</div>\n    <script>window.__EGS__=${json(data)}</script>`);
}
const todas = new Map(routes().map((r) => [r.path, r]));
// La portada, el libro y el retiro se indexan (ya estaban en Google); el resto queda como en la web.
const lista = [['/', '/temporal/', true], ...Object.values(CARTAS).map((p) => [p, p, p !== CARTAS['/club-de-geometras/']]), ...OTRAS.map((p) => [p, p, false])];
for (const [ruta, origen, indexar] of lista) {
  const r = todas.get(origen);
  if (!r) throw new Error(`Falta la página ${origen}`);
  const data = r.data();
  if (indexar) data.head = { ...data.head, noindex: false };
  const file = path.join(DIST, ruta, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(ruta, data));
}
fs.writeFileSync(path.join(DIST, '404.html'), page('/404/', notFoundData()));
fs.rmSync(path.join(DIST, 'sitemap.xml'), { force: true });
fs.writeFileSync(path.join(DIST, 'robots.txt'), 'User-agent: *\nAllow: /\n');

// Direcciones: las de alumnos y tienda van a campus. (mismas reglas que la web); las viejas de Club, Libro y Retiro, a su carta;
// cualquier otra página vieja, a la portada. Todas temporales (307): cuando se publique la web nueva, vuelven a su lugar.
const web = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
const aCampus = (r) => r.destination.startsWith('https://campus.');
const temporal = (source, destination) => ({ source, destination, permanent: false });
const viejas = web.redirects.filter((r) => !r.has && CARTAS[r.destination]).map((r) => temporal(r.source, CARTAS[r.destination]));
const propias = lista.map(([p]) => p.slice(1, -1)).filter(Boolean).map((p) => `${p}(?:/|$)`);
const vercel = {
  installCommand: 'cd .. && npm install',
  buildCommand: 'cd .. && npm run build:micrositio',
  outputDirectory: 'dist',
  framework: null,
  trailingSlash: true,
  cleanUrls: false,
  redirects: [
    ...web.redirects.filter(aCampus),
    ...Object.entries(CARTAS).map(([a, b]) => temporal(a, b)),
    ...viejas,
    temporal(`/:resto((?!api/|_vercel/|wp-|wc-api|${propias.join('|')})[^.]+)`, '/'),
  ],
  rewrites: web.rewrites.filter(aCampus),
};
fs.writeFileSync(path.resolve('micrositio/vercel.json'), JSON.stringify(vercel, null, 2) + '\n');
console.log('micrositio:', lista.length, 'páginas ·', vercel.redirects.length, 'redirecciones');
