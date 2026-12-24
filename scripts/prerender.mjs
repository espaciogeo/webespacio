// Prerender estático: genera un HTML real por ruta (con head SEO y datos embebidos), 404, sitemap,
// robots y las reglas de redirección/proxy para Vercel y Netlify.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = path.resolve('dist');
const ORIGIN = 'https://espaciodegeometriasagrada.com';
// WordPress (plataforma de alumnos y tienda) pasa a campus. (Pablo, 24/12/2026). Cuando el dominio apunte al
// sitio nuevo, las direcciones viejas de los alumnos se redirigen a la misma página en este origen.
const LEGACY = process.env.LEGACY_ORIGIN || 'https://campus.espaciodegeometriasagrada.com';
// false = temporales (307), para poder corregir sin que el navegador las recuerde. Pasar a true cuando esté todo probado.
const LEGACY_PERMANENTE = false;

const { routes, render, notFoundData, movedRedirects, subdomainRedirects, libroLocal } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);
const template = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const json = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

function page(url, data) {
  const { html } = render(url, data);
  const h = data.head;
  const head = [
    `<title>${esc(h.title)}</title>`,
    `<meta name="description" content="${esc(h.description)}" />`,
    `<link rel="canonical" href="${esc(h.canonical)}" />`,
    h.noindex ? '<meta name="robots" content="noindex, follow" />' : '',
    `<meta property="og:type" content="${h.type}" />`,
    `<meta property="og:site_name" content="Espacio de Geometría Sagrada" />`,
    `<meta property="og:locale" content="es_AR" />`,
    `<meta property="og:title" content="${esc(h.title)}" />`,
    `<meta property="og:description" content="${esc(h.description)}" />`,
    `<meta property="og:url" content="${esc(h.canonical)}" />`,
    `<meta property="og:image" content="${esc(h.image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    h.jsonld ? `<script type="application/ld+json">${json(h.jsonld)}</script>` : '',
  ].filter(Boolean).join('\n    ');
  return template
    .replace('<!--egs-head-->', head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>\n    <script>window.__EGS__=${json(data)}</script>`);
}

const all = routes();
const written = [];
for (const r of all) {
  const data = r.data();
  const file = path.join(DIST, r.path, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page(r.path, data));
  written.push({ path: r.path, type: data.type, noindex: data.head.noindex });
}
fs.writeFileSync(path.join(DIST, '404.html'), page('/404/', notFoundData()));

// sitemap + robots
const today = new Date().toISOString().slice(0, 10);
const urls = written.filter((w) => !w.noindex && !/\/page\/\d+\/$/.test(w.path));
fs.writeFileSync(path.join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${ORIGIN}${u.path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /wp-admin/\nDisallow: /mi-cuenta/\nDisallow: /carrito/\nDisallow: /finalizar-compra/\n\nSitemap: ${ORIGIN}/sitemap.xml\n`);

// redirecciones 301 y proxy hacia WordPress
const site = JSON.parse(fs.readFileSync(path.resolve('src/content/wp/site.json'), 'utf8'));
const redirects = [
  ['/inicio/', '/'], ['/inicio-nuevo/', '/'], ['/clase-gratuita-1/', '/clase-gratuita/'],
  ...site.categories.map((c) => [`/category/blog/${c.slug}/`, `/category/${c.slug}/`]),
  ...site.oldSlugs,
  ...JSON.parse(fs.readFileSync(path.resolve('src/content/substack/news-redirects.json'), 'utf8')),
  ...movedRedirects,
];
// sin cadenas: si un destino también fue mudado, se apunta directo a la ruta final
const finalOf = Object.fromEntries(movedRedirects);
for (const r of redirects) { let d = r[1]; for (let i = 0; i < 5 && finalOf[d]; i++) d = finalOf[d]; r[1] = d; }
const seen = new Set();
for (let i = redirects.length - 1; i >= 0; i--) { if (seen.has(redirects[i][0])) redirects.splice(i, 1); else seen.add(redirects[i][0]); }
const prerendered = new Set(written.map((w) => w.path));
const clash = redirects.filter(([a]) => prerendered.has(a));
if (clash.length) console.warn('redirecciones que pisan rutas prerenderizadas:', clash);
const sinBarra = (p) => p.replace(/\/$/, '');
// Se atienden sin cambiar la dirección: los usan programas (avisos de pago de WooCommerce), que pueden no seguir una redirección.
const legacyProxy = ['/wp-json', '/wc-api'];
// wp-admin va aparte: admin-ajax.php (formularios viejos de la web) no se puede redirigir.
const legacyMovidas = [...new Set([...site.legacyPrefixes, ...site.legacyPages, '/course-category/', '/categoria-producto/'].map(sinBarra))]
  .filter((p) => p !== '/wp-admin' && !legacyProxy.includes(p));
const aLegacy = (source, destination, has) => ({ source, ...(has && { has }), destination: `${LEGACY}${destination}`, permanent: LEGACY_PERMANENTE });
const legacyRedirects = [
  // enlaces y avisos de WooCommerce sobre la portada (?compra_directa=, ?add-to-cart=, ?wc-api=). Van como redirección: en Vercel la portada le gana a un rewrite.
  ...['compra_directa', 'add-to-cart', 'wc-api'].map((key) => aLegacy('/', '/', [{ type: 'query', key }])),
  aLegacy('/wp-admin', '/wp-admin/'), aLegacy('/wp-admin/', '/wp-admin/'),
  aLegacy('/wp-admin/:archivo((?!admin-ajax)[^/]+\\.php)', '/wp-admin/:archivo'),
  // Con y sin barra final: la regla sin barra no agarra /acceso/ ni las clases, que en WordPress terminan en barra.
  ...legacyMovidas.flatMap((p) => (p.endsWith('.php') ? [aLegacy(p, p)] : [`${p}/:path*/`, `${p}/:path*`].map((ruta) => aLegacy(ruta, ruta)))),
];
// Subdominios traídos al sitio: solo actúan cuando ese host apunte a este deploy (cambio de dominio).
const hostRules = subdomainRedirects.map((r) => ({ ...r, source: r.from === '/*' ? '/:path*' : r.from === '/' ? '/' : r.from, destination: ORIGIN + r.to }));
const vercel = {
  trailingSlash: true,
  cleanUrls: false,
  redirects: [
    // Zona de lectores del libro: se queda en su subdominio (destino sin dominio). Con y sin barra final.
    ...libroLocal.reglas.flatMap(([de, a]) => (de === '/' ? ['/'] : [de, `${de}/`]).map((source) => ({ source, has: [{ type: 'host', value: libroLocal.host }], destination: a, permanent: false }))),
    ...hostRules.map((r) => ({ source: r.source, has: [{ type: 'host', value: r.host }], destination: r.destination, permanent: true })),
    ...redirects.map(([source, destination]) => ({ source, destination, permanent: true })),
    // Plataforma de alumnos y tienda → campus. Van al final: las mudanzas propias de la web tienen prioridad.
    ...legacyRedirects,
  ],
  rewrites: [
    ...legacyProxy.flatMap((p) => [`${p}/:path*/`, `${p}/:path*`].map((ruta) => ({ source: ruta, destination: `${LEGACY}${ruta}` }))),
    { source: '/wp-admin/admin-ajax.php', destination: `${LEGACY}/wp-admin/admin-ajax.php` },
    // Academia: las rutas internas (curso, lección) se resuelven en el navegador
    { source: '/academia/:path+', destination: '/academia/index.html' },
    { source: '/ingresar/:path+', destination: '/ingresar/index.html' },
  ],
};
fs.writeFileSync(path.resolve('vercel.json'), JSON.stringify(vercel, null, 2) + '\n');
fs.writeFileSync(path.join(DIST, '_redirects'), [
  '# 301: subdominios traídos al sitio (activos cuando el host apunte a este deploy)',
  ...hostRules.map((r) => `https://${r.host}${r.from === '/*' ? '/*' : r.from}  ${r.destination}  301!`),
  '',
  '# Checkout directo de WooCommerce',
  `/ compra_directa=:id  ${LEGACY}/?compra_directa=:id  302`,
  '',
  '# 301: rutas viejas',
  ...redirects.map(([a, b]) => `${a}  ${b}  301`),
  '',
  '# Plataforma de alumnos y tienda: siguen en WordPress, en campus.',
  `/wp-admin/admin-ajax.php  ${LEGACY}/wp-admin/admin-ajax.php  200`,
  ...legacyProxy.map((p) => `${p}/*  ${LEGACY}${p}/:splat  200`),
  ...['/wp-admin', ...legacyMovidas].map((p) => (p.endsWith('.php') ? `${p}  ${LEGACY}${p}  302` : `${p}/*  ${LEGACY}${p}/:splat  302`)),
  '',
].join('\n'));
fs.writeFileSync(path.resolve('dist-ssr/routes.json'), JSON.stringify(written, null, 1));

const byType = written.reduce((a, w) => ((a[w.type] = (a[w.type] || 0) + 1), a), {});
console.log('prerenderizadas', written.length, 'rutas', byType, '· sitemap', urls.length, '· redirecciones', redirects.length, '+', hostRules.length, 'de subdominio · a campus', legacyRedirects.length);
