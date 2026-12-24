// El micrositio temporal (carpeta micrositio/) no tiene claves propias: le pide pagos y formularios a este servidor (Pablo, 24/12/2026).
// Solo se atiende a estas direcciones, y el comprador vuelve a la misma en la que estaba.
const PERMITIDOS = new Set(['https://espaciodegeometriasagrada.com', 'https://www.espaciodegeometriasagrada.com', 'https://webespacio-temporal.vercel.app']);

export function origenPermitido(req: Request): string {
  const o = req.headers.get('origin') ?? '';
  return PERMITIDOS.has(o) ? o : '';
}

export function conPermiso(atender: (req: Request) => Promise<Response>) {
  return async (req: Request): Promise<Response> => {
    const r = await atender(req);
    const o = origenPermitido(req);
    if (o) { r.headers.set('access-control-allow-origin', o); r.headers.append('vary', 'Origin'); }
    return r;
  };
}
