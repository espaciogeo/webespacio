// Limpia al vuelo el contenido que vino de WordPress. El texto original de la base NO se toca.
// Saca: líneas separadoras, estilos a mano, chat de YouTube, avisos de Gmail y los carteles repetidos de "Soporte" y
// "Marcar como completado" (ahora son botones de la plataforma).
const VIDEO = /player\.vimeo\.com|youtube(-nocookie)?\.com\/embed/i;
const limpio = (e: Element) => (e.textContent ?? '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();

function textoBoton(t: string): string {
  let s = t.replace(/^(haz |hace |hacé )?cli[ck]+ (aqu[ií] )?para /i, '');
  const letras = s.replace(/[^a-záéíóúñ]/gi, '');
  const mayus = letras.replace(/[^A-ZÁÉÍÓÚÑ]/g, '').length / (letras.length || 1);
  if (mayus > 0.6) s = s.toLowerCase().replace(/\bzoom\b/g, 'Zoom').replace(/whatsapp/g, 'WhatsApp').replace(/\betgs\b/g, 'ETGS').replace(/\besparm\b/g, 'ESPARM').replace(/trabajos? pr[aá]cticos?/g, 'Trabajo Práctico').replace(/ebook/g, 'eBook').replace(/n° ?(\d)/g, 'N° $1').replace(/s[oó]lidos plat[oó]nicos/g, 'Sólidos Platónicos').replace(/geometr[ií]a sagrada/g, 'Geometría Sagrada');
  s = s.replace(/\bqueres\b/gi, 'querés').replace(/,?\s*\??\s*hac[eé] click aqu[ií]\.?$/i, (m) => (m.includes('?') ? '?' : '')).replace(/^(¿?)(.)/, (_, a: string, b: string) => a + b.toUpperCase());
  return s.trim();
}

function preparar(html: string, rutas: { curso: string; soporte: string }): Document {
  const d = new DOMParser().parseFromString(html.replace(/<!--[\s\S]*?-->/g, ''), 'text/html');
  // Agenda de Calendly: el original usa un script que acá no corre; se muestra la agenda directo.
  d.querySelectorAll('.calendly-inline-widget').forEach((e) => {
    const f = d.createElement('iframe'); f.src = e.getAttribute('data-url') ?? ''; f.className = 'ac-agenda'; f.title = 'Agenda'; e.replaceWith(f);
  });
  d.querySelectorAll('script,style,hr').forEach((e) => e.remove());
  d.querySelectorAll('iframe').forEach((f) => {
    if (/live_chat/i.test(f.src)) { f.remove(); return; }
    f.removeAttribute('width'); f.removeAttribute('height'); f.removeAttribute('frameborder');
    if (!f.className) f.className = VIDEO.test(f.src) ? 'ac-video-f' : 'ac-embed';
  });
  d.querySelectorAll('a').forEach((a) => {
    const h = a.getAttribute('href') ?? '';
    if (/\/mi-cuenta\/ayuda/i.test(h)) { a.setAttribute('href', rutas.soporte); a.removeAttribute('target'); }
    else if (/espaciodegeometriasagrada\.com\/mi-cuenta/i.test(h)) { a.setAttribute('href', '/academia/perfil/'); a.removeAttribute('target'); }
    else if (/espaciodegeometriasagrada\.com\/courses\//i.test(h)) { a.setAttribute('href', rutas.curso); a.removeAttribute('target'); }
    const boton = a.classList.contains('wp-block-button__link') || !!a.closest('.wp-block-button');
    a.removeAttribute('class');
    if (boton) { a.className = 'ac-boton'; a.textContent = textoBoton(limpio(a)); }
  });
  d.querySelectorAll('p,h2,h3,h4').forEach((p) => {
    const t = limpio(p);
    if (!t && !p.querySelector('img,iframe')) { p.remove(); return; }
    if ((/marcar como completad/i.test(t) && t.length < 150) || (/secci[oó]n de soporte/i.test(t) && t.length < 140) || /cuenta de gmail/i.test(t)) { p.remove(); return; }
    if (/^\(?te abrir[aá] una nueva ventana/i.test(t)) { p.textContent = 'Se abre en una ventana nueva, en la lista de YouTube'; p.setAttribute('data-nota', ''); }
  });
  d.body.querySelectorAll('*').forEach((e) => {
    e.removeAttribute('style');
    const centro = e.classList.contains('has-text-align-center') || e.classList.contains('aligncenter');
    const deja = [...e.classList].filter((c) => c.startsWith('ac-') || c === 'wp-block-buttons');
    if (e.classList.contains('wp-block-buttons')) deja.push('ac-botones');
    if (centro) deja.push('ac-centro');
    if (e.hasAttribute('data-nota')) { deja.push('ac-nota'); e.removeAttribute('data-nota'); }
    if (deja.length) e.className = deja.join(' '); else e.removeAttribute('class');
  });
  return d;
}

// Clase: el primer video va arriba de todo y el resto queda en su orden.
export function limpiarClase(html: string, rutas: { curso: string; soporte: string }): { video: string | null; html: string } {
  const d = preparar(html, rutas);
  const f = d.querySelector<HTMLIFrameElement>('iframe.ac-video-f');
  const video = f?.getAttribute('src') ?? null;
  f?.remove();
  d.querySelectorAll('iframe.ac-video-f').forEach((v) => { const c = d.createElement('div'); c.className = 'ac-video'; v.replaceWith(c); c.appendChild(v); });
  return { video, html: d.body.innerHTML.trim() };
}

// Portada del curso: el video de presentación, y lo que quede del texto (sin lo que ya muestra la plataforma).
export function limpiarCurso(html: string, rutas: { curso: string; soporte: string }, sinTabla: boolean): { video: string | null; html: string } {
  const d = preparar(html, rutas);
  const f = d.querySelector<HTMLIFrameElement>('iframe.ac-video-f');
  const video = f?.getAttribute('src') ?? null;
  f?.remove();
  d.querySelectorAll('p').forEach((p) => {
    const t = limpio(p);
    if (/te invitamos a ver este video|descargar el cuadernillo de la secci[oó]n|una vez terminado el video/i.test(t)) p.remove();
    else if (sinTabla && /trabajos? (ser[aá]n )?requeridos|trazos ser[aá]n requeridos|seg[uú]n el nivel de trabajo/i.test(t)) p.remove();
  });
  if (sinTabla) d.querySelectorAll('table').forEach((t) => t.remove());
  return { video, html: limpio(d.body) || d.querySelector('img,iframe') ? d.body.innerHTML.trim() : '' };
}
