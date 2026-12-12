// Última grabación de la clase gratuita (12/12/2026): lee la lista de YouTube "Clases Gratuitas" y devuelve el
// video publicado más reciente. La usa /clase-gratuita/gracias/. Vercel guarda la respuesta 1 hora.
const LISTA = 'PLuzKGq9hd5JbHClSSt1AFJC6VmHh1BMFO';

const json = (status: number, body: Record<string, unknown>, cache = true) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': cache ? 'public, s-maxage=3600, stale-while-revalidate=86400' : 'no-store' },
  });

const decodificar = (s: string) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

export async function GET(): Promise<Response> {
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?playlist_id=${LISTA}`, { headers: { 'user-agent': 'Mozilla/5.0 (espaciodegeometriasagrada.com)' } });
    if (!r.ok) throw new Error(`youtube ${r.status}`);
    const xml = await r.text();
    const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
      const e = m[1];
      return {
        id: /<yt:videoId>([^<]+)<\/yt:videoId>/.exec(e)?.[1] ?? '',
        titulo: decodificar(/<title>([^<]*)<\/title>/.exec(e)?.[1] ?? ''),
        publicado: /<published>([^<]+)<\/published>/.exec(e)?.[1] ?? '',
      };
    }).filter((v) => /^[\w-]{6,20}$/.test(v.id));
    if (!videos.length) throw new Error('sin videos');
    videos.sort((a, b) => b.publicado.localeCompare(a.publicado));
    return json(200, { ok: true, ...videos[0] });
  } catch (err) {
    console.error('[ultima-clase]', err);
    return json(200, { ok: false, lista: LISTA }, false);
  }
}
