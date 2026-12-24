// En localhost (npm run dev) atiende /api/* con los mismos archivos que usa Vercel (carpeta api/).
// /api/pagar sin claves no cobra: devuelve un recorrido de prueba (ver api/pagar.ts).
// Sin claves cargadas usa la verificación de prueba de Cloudflare y no guarda en Supabase ni manda mails.
import { loadEnv } from 'vite';

const RUTAS = { '/api/contacto': '/api/contacto.ts', '/api/pagar': '/api/pagar.ts', '/api/avisos-pago': '/api/avisos-pago.ts', '/api/evento': '/api/evento.ts', '/api/ultima-clase': '/api/ultima-clase.ts' };

/** @returns {import('vite').Plugin} */
export function apiLocal() {
  return {
    name: 'api-local',
    apply: 'serve',
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.root, '');
      for (const [k, v] of Object.entries(env)) if (!(k in process.env)) process.env[k] = v;
      process.env.CONTACTO_DEV = '1';
      for (const [ruta, archivo] of Object.entries(RUTAS)) {
        server.middlewares.use(ruta, async (req, res) => {
          try {
            const chunks = [];
            for await (const c of req) chunks.push(c);
            const mod = await server.ssrLoadModule(archivo);
            const headers = new Headers();
            for (const [k, v] of Object.entries(req.headers)) if (typeof v === 'string') headers.set(k, v);
            headers.set('x-forwarded-for', req.socket.remoteAddress ?? '127.0.0.1');
            const request = new Request(`http://${req.headers.host ?? 'localhost'}${req.originalUrl ?? ruta}`, { method: req.method, headers, body: req.method === 'POST' ? Buffer.concat(chunks) : undefined });
            const fn = mod[req.method ?? 'GET'];
            const r = fn ? await fn(request) : new Response('{"ok":false}', { status: 405 });
            res.statusCode = r.status;
            r.headers.forEach((v, k) => res.setHeader(k, v));
            res.end(await r.text());
          } catch (err) {
            console.error('[api-local]', err);
            res.statusCode = 500;
            res.end('{"ok":false,"error":"servidor"}');
          }
        });
      }
    },
  };
}
