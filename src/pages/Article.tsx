import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { PostCard, TocItem } from '../types';
import { MaskTitle, MediaImg } from '../components/site/Bits';
import { Toc } from '../components/site/Toc';
import { Figura } from '../components/Blog';
import { Trazo, type TrazoTipo } from '../components/site/Trazo';
import { links } from '../content';
import { ClaseCard } from '../components/ClaseCard';
import { MediaImgLocal } from './shared';

const fecha = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' });

// Créditos de las fotos: de quién es cada una, sea nuestra o de internet (Pablo, 23/12/2026). Se cargan en `fotos` de cada artículo.
function Fotos({ titulo, fotos }: { titulo?: string; fotos: string[] }) {
  return (
    <>
      <p className="kicker mb-3">{titulo || 'Fotos'}</p>
      <ol className="grid gap-2.5 text-[14px] leading-snug text-ink-3">
        {fotos.map((f, i) => <li key={i} className="flex gap-2"><span className="mono text-ink">{i + 1}.</span><span className="[&_a]:text-ink [&_a]:underline [&_a]:decoration-[var(--ochre)] [&_a]:underline-offset-2 [&_strong]:text-ink" dangerouslySetInnerHTML={{ __html: f }} /></li>)}
      </ol>
    </>
  );
}

type Full = PostCard & { html: string; toc: TocItem[]; modified: string; subtitle?: string; aboutBook?: boolean; substackUrl?: string; imageTint?: boolean; imageEntera?: boolean; fotos?: string[]; trazo?: string; creditosTitulo?: string; tema?: { titulo: string; artista: string; youtube: string } };
const nn = (n?: number) => String(n ?? 0).padStart(2, '0');
// Título del artículo a lo ancho: renglones de hasta ~30 letras (el genérico corta cada 16)
const renglones = (t: string, max: number) => t.split(/\s+/).reduce<string[]>((acc, w) => { const l = acc[acc.length - 1]; if (l && (l + ' ' + w).length <= max) acc[acc.length - 1] = l + ' ' + w; else acc.push(w); return acc; }, []);

// Tema musical que acompaña la lectura (YouTube sin cookies, se carga solo al tocar play)
function Tema({ t }: { t: { titulo: string; artista: string; youtube: string } }) {
  const [on, setOn] = useState(false);
  return (
    <div>
      <p className="kicker mb-3">Acompañá la lectura</p>
      <p className="mb-3 text-[13px] leading-snug text-ink-3">Leé este artículo escuchando <strong className="text-ink">{t.titulo}</strong>, de {t.artista}.</p>
      <div className="relative aspect-video overflow-hidden rounded-[12px] bg-ink">
        {on ? (
          <iframe className="absolute inset-0 h-full w-full border-0" src={`https://www.youtube-nocookie.com/embed/${t.youtube}?autoplay=1&rel=0&modestbranding=1&playsinline=1`} title={`${t.titulo}, de ${t.artista}`} allow="autoplay; encrypted-media" />
        ) : (
          <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 grid place-items-center" aria-label={`Escuchar ${t.titulo}`}>
            <img src={`https://i.ytimg.com/vi/${t.youtube}/hqdefault.jpg`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80" />
            <span className="relative grid h-12 w-12 place-items-center rounded-full bg-[var(--ochre)] transition-transform group-hover:scale-105"><span className="ml-1 border-y-[9px] border-l-[14px] border-y-transparent border-l-ink" /></span>
          </button>
        )}
      </div>
    </div>
  );
}

export default function Article({ post, related, prev, next }: { post: Full; related: PostCard[]; prev?: PostCard | null; next?: PostCard | null }) {
  const bar = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);

  // Barra de progreso de lectura
  useEffect(() => {
    let raf = 0;
    const draw = () => {
      raf = 0;
      const el = body.current;
      if (!el || !bar.current) return;
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (window.innerHeight * 0.4 - r.top) / Math.max(1, r.height - window.innerHeight * 0.4)));
      bar.current.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(draw); };
    window.addEventListener('scroll', on, { passive: true });
    draw();
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);

  // Videos de YouTube livianos dentro del cuerpo
  useEffect(() => {
    const els = body.current?.querySelectorAll<HTMLElement>('.yt-lite') ?? [];
    const off: (() => void)[] = [];
    els.forEach((el) => {
      const go = () => { el.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${el.dataset.yt}?autoplay=1&rel=0" title="Video" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`; };
      el.addEventListener('click', go, { once: true });
      off.push(() => el.removeEventListener('click', go));
    });
    return () => off.forEach((f) => f());
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[55] h-[3px]" aria-hidden="true"><div ref={bar} className="h-full origin-left scale-x-0 bg-[var(--ochre)]" /></div>
      <article>
        <header className="wrap relative grid grid-cols-12 gap-x-4 pb-10 tope">
          {/* Dibujo de la cabecera según el tema del artículo (campo trazo en news-index.json) */}
          <Trazo tipo={(post.trazo as TrazoTipo) || (post.kind === 'news' ? 'vesica' : 'semilla')} className="pointer-events-none absolute right-[var(--gutter)] top-24 hidden w-40 opacity-90 lg:block xl:w-44" />
          <div className="col-span-12 lg:col-span-10 lg:col-start-2">
            {post.number != null && <p className="mono mb-3 text-small text-ink"><span className="rounded-full bg-ink px-3 py-1 text-paper">News Geométrico #{nn(post.number)}</span></p>}
            <p className="kicker">
              {post.categories.map((c, i) => <span key={c.slug}>{i > 0 && ' · '}<a href={`/category/${c.slug}/`} className="underline-offset-4 hover:underline">{c.name}</a></span>)}
              {post.categories.length > 0 && ' · '}{post.readingMinutes} min de lectura
            </p>
            <MaskTitle text={post.title} lineas={renglones(post.title, 30)} className="display mt-5" style={{ fontSize: 'var(--fs-article)', lineHeight: 1 }} />
            {post.subtitle && <p className="mt-5 max-w-[46ch] text-lead leading-snug text-ink-2">{post.subtitle}</p>}
            <p className="mt-7 text-body text-ink-2">
              Por {post.authors.map((a, i) => <span key={a.slug}>{i > 0 && ' y '}<a href={`/author/${a.slug}/`} className="font-medium text-ink underline underline-offset-4">{a.name}</a></span>)} · <time dateTime={post.date}>{fecha(post.date)}</time>
            </p>
          </div>
        </header>

        <div className="wrap">
          <div className={`relative mx-auto ${post.imageEntera && post.image ? '' : 'aspect-[4/3] sm:aspect-[21/9]'} overflow-hidden rounded-[24px] border hairline bg-[var(--ux-surface)] lg:w-10/12`} style={post.imageEntera && post.image ? { aspectRatio: `${post.image.w} / ${post.image.h}` } : undefined}>
            {post.image ? <MediaImg m={post.image} eager sizes="(min-width:1024px) 80vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
              : <Figura tipo="metatron" className="absolute inset-y-[8%] left-1/2 aspect-square -translate-x-1/2" />}
            {/* Velo de color sobre la portada (news con imageTint en news-index.json), como en Retiro Uruguay */}
            {post.image && post.imageTint && <div className="absolute inset-0 bg-gradient-to-r from-[#094372]/45 via-[#094372]/15 to-[#66CC99]/30" aria-hidden="true" />}
          </div>
        </div>

        <div className="wrap grid grid-cols-12 gap-x-4 py-14">
          {post.tema && <div className="col-span-12 mb-8 rounded-[20px] bg-[#EEF4F9] p-5 lg:hidden"><Tema t={post.tema} /></div>}
          <div ref={body} className="prose-egs prose-article col-span-12 lg:col-span-7 lg:col-start-2" dangerouslySetInnerHTML={{ __html: post.html }} />
          {(post.toc.length > 1 || (post.fotos?.length ?? 0) > 0 || post.tema) && (
            <aside className="col-span-3 col-start-9 hidden lg:block">
              {/* Primero las fotos, que pasan con el texto; el índice queda a la vista y, si no entra en la pantalla, se desliza solo. */}
              {(post.fotos?.length ?? 0) > 0 && (
                <div className="mb-4 rounded-[20px] bg-[#EEF4F9] px-6 py-7"><Fotos titulo={post.creditosTitulo} fotos={post.fotos!} /></div>
              )}
              {(post.toc.length > 1 || post.tema) && (
                <div data-lenis-prevent className="sticky top-28 max-h-[calc(100svh-8.5rem)] overflow-y-auto rounded-[20px] bg-[#EEF4F9] px-6 py-7">
                  {post.toc.length > 1 && <Toc items={post.toc} />}
                  {post.tema && <div className={post.toc.length > 1 ? 'mt-8 border-t hairline pt-6' : ''}><Tema t={post.tema} /></div>}
                </div>
              )}
            </aside>
          )}
          {/* En el celular no hay columna: los créditos de las fotos van al final del texto */}
          {(post.fotos?.length ?? 0) > 0 && <div className="col-span-12 mt-10 rounded-[20px] bg-[#EEF4F9] px-6 py-7 lg:hidden"><Fotos titulo={post.creditosTitulo} fotos={post.fotos!} /></div>}
          <div data-article-end />
        </div>

        {post.kind === 'news' && (
          <>
            {/* Clase gratuita mensual: corta el artículo, en azul, con la foto y el formulario para anotarse ahí mismo */}
            <section className="bg-ink" aria-label="Clase gratuita mensual">
              <div className="wrap grid lg:grid-cols-12">
                <div className="py-10 sm:py-12 lg:col-span-7 lg:py-16 lg:pr-10"><ClaseCard /></div>
                <div className="relative hidden min-h-[420px] lg:col-span-5 lg:block">
                  <MediaImgLocal name="clase-trazo" alt="Manos que trazan con compás sobre una hoja" />
                </div>
              </div>
            </section>
            <div className="wrap grid grid-cols-12 gap-x-4 gap-y-6 py-10">
              <div className="col-span-12 flex flex-col gap-4 lg:col-span-7 lg:col-start-2">
                <p className="text-body text-ink-2">
                  ¿Querés recibir el próximo news en tu correo? <a href={links.blog} className="font-medium text-ink underline decoration-[var(--ochre)] decoration-2 underline-offset-4">Suscribite al newsletter</a>.
                </p>
              </div>
            </div>
          </>
        )}

        {(prev || next) && (
          <nav aria-label="News anterior y siguiente" className="wrap grid gap-4 border-t hairline py-10 md:grid-cols-2">
            {[prev, next].map((q, k) => q ? (
              <a key={k} href={q.path} className={`group flex gap-5 rounded-[20px] border hairline p-4 transition-colors hover:bg-[var(--paper-2)] ${k === 1 ? 'md:flex-row-reverse md:text-right' : ''}`}>
                <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-[14px] bg-[var(--ux-surface)] sm:w-36">
                  {q.image ? <MediaImg m={q.image} sizes="144px" className="absolute inset-0 h-full w-full object-cover" /> : <Figura tipo={k ? 'cubo' : 'tetraedro'} className="absolute inset-[12%]" />}
                </div>
                <div className="flex min-w-0 flex-col">
                  <span className={`mono inline-flex items-center gap-2 text-mono text-ink-3 ${k === 1 ? 'md:justify-end' : ''}`}>
                    {k === 0 && <ArrowLeft size={16} aria-hidden />}{k === 0 ? 'Anterior' : 'Siguiente'}{q.number != null && ` · #${nn(q.number)}`} · {fecha(q.date)}{k === 1 && <ArrowRight size={16} aria-hidden />}
                  </span>
                  <span className="mt-2 font-display text-h4 font-bold leading-tight group-hover:underline group-hover:underline-offset-4">{q.title}</span>
                  <span className="mt-2 line-clamp-2 text-small text-ink-2">{q.intro || q.excerpt}</span>
                </div>
              </a>
            ) : <span key={k} />)}
          </nav>
        )}
      </article>

      {related.length > 0 && (
        <section className="wrap border-t hairline py-[10svh]">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="h-section" style={{ fontSize: 'var(--fs-h2)' }}>Seguí leyendo</h2>
            <a href="/blog/" className="link-arrow">Todos los artículos <ArrowRight size={18} aria-hidden /></a>
          </div>
          <ol className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p, i) => (
              <li key={p.slug}>
                <a href={p.path} className="group flex h-full flex-col">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] border hairline bg-[var(--ux-surface)]">
                    {p.number != null && <span className="mono absolute left-3 top-3 z-[1] rounded-full bg-paper/95 px-2.5 py-0.5 text-mono text-ink">News #{nn(p.number)}</span>}
                    {p.image ? <MediaImg m={p.image} sizes="(min-width:1024px) 23vw, (min-width:640px) 50vw, 100vw" className="absolute inset-0 h-full w-full object-cover" /> : <Figura tipo={(['tetraedro', 'cubo', 'numeros', 'metatron'] as const)[i % 4]} className="absolute inset-[10%]" />}
                  </div>
                  <p className="mono mt-4 text-mono text-ink-3">{fecha(p.date)}</p>
                  <h3 className="mt-1 font-display text-lead font-bold leading-tight group-hover:underline group-hover:underline-offset-4">{p.title}</h3>
                  <p className="mt-2 line-clamp-3 text-small text-ink-2">{p.intro || p.excerpt}</p>
                  <span className="link-arrow mt-auto pt-3 text-small">Leer más <ArrowRight size={16} aria-hidden /></span>
                </a>
              </li>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}
