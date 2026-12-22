import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { PostCard, RouteData } from '../types';
import { MaskTitle, MediaImg } from '../components/site/Bits';
import { Figura } from '../components/Blog';
import { links } from '../content';

type Data = Extract<RouteData, { type: 'archive' }>;
const FIG = ['metatron', 'tetraedro', 'cubo', 'numeros'] as const;
const fig = (s: string) => FIG[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % FIG.length];
const fecha = (d: string) => new Date(d + 'T12:00:00').toLocaleDateString('es-AR', { day: 'numeric', month: 'short', year: 'numeric' });

function Thumb({ p, className, sizes }: { p: PostCard; className: string; sizes: string }) {
  return (
    <div className={`relative overflow-hidden rounded-[20px] border hairline bg-[var(--ux-surface)] ${className}`}>
      {p.number != null && <span className="mono absolute left-4 top-4 z-[1] rounded-full bg-paper/95 px-3 py-1 text-mono text-ink">News #{String(p.number).padStart(2, '0')}</span>}
      {p.image ? <MediaImg m={p.image} sizes={sizes} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
        : <Figura tipo={fig(p.slug)} className="absolute inset-[10%] transition-transform duration-1000 group-hover:rotate-[20deg]" />}
    </div>
  );
}
export const authorNames = (p: PostCard) => p.authors.map((a) => a.name).join(' y ');
function Meta({ p }: { p: PostCard }) {
  return (
    <p className="mono text-mono text-ink-3">
      {p.number != null && <span className="mr-2 inline-block rounded-full bg-ink px-2 py-0.5 text-paper">#{String(p.number).padStart(2, '0')}</span>}
      {fecha(p.date)} · {authorNames(p)}{p.categories[0] && ` · ${p.categories[0].name}`}
    </p>
  );
}

// Archivo del blog, categorías y autores. Arriba: título y texto a la izquierda; etiquetas y newsletter a la derecha.
// Abajo: el destacado y después filas de una tarjeta grande y dos chicas que alternan de lado, todas a la misma altura.
export default function Archive({ data }: { data: Data }) {
  const [lead, ...rest] = data.posts;
  const chips: { key: string; href: string; label: string; count?: number }[] = [{ key: 'todos', href: '/blog/', label: 'Todos' }, ...data.categories.map((c) => ({ key: c.slug, href: `/category/${c.slug}/`, label: c.name, count: c.count }))];
  const active = data.active ?? 'todos';
  const pageHref = (n: number) => (n === 1 ? data.basePath : `${data.basePath}page/${n}/`);
  const rows: PostCard[][] = [];
  for (let i = 0; i < rest.length; i += 3) rows.push(rest.slice(i, i + 3));
  return (
    <>
      <section className="wrap grid grid-cols-12 items-start gap-x-4 gap-y-8 pb-10 pt-32 lg:pt-40">
        <div className="col-span-12 lg:col-span-7">
          <p className="kicker">{data.kicker}{data.page > 1 && ` · página ${data.page} de ${data.pages}`}</p>
          <MaskTitle text={data.title} className="display mt-4" style={{ fontSize: 'var(--fs-hero)', lineHeight: 0.95 }} />
          <p className="mt-6 max-w-[54ch] text-reading text-ink-2">{data.description}</p>
        </div>
        <div className="col-span-12 flex flex-col items-start gap-6 lg:col-span-5 lg:items-end lg:pt-10">
          {!data.author && (
            <nav aria-label="Categorías del blog" className="flex flex-wrap gap-2 lg:justify-end">
              {chips.map((c) => (
                <a key={c.key} href={c.href} aria-current={c.key === active ? 'page' : undefined}
                  className={`inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-small font-medium transition-colors ${c.key === active ? 'bg-ink text-paper' : 'text-ink-2 shadow-[inset_0_0_0_1px_var(--hair)] hover:text-ink'}`}>
                  {c.label}{c.count != null && <span className="mono text-mono opacity-60">{c.count}</span>}
                </a>
              ))}
            </nav>
          )}
          <a href={links.blog} className="btn btn-ghost">Suscribite al newsletter <ArrowUpRight size={18} aria-hidden /></a>
        </div>
      </section>

      <section className="wrap border-t hairline py-12">
        {lead && (
          <article className="grid grid-cols-12 items-start gap-x-4 gap-y-6">
            <a href={lead.path} className="group col-span-12 lg:col-span-7">
              <Thumb p={lead} className="aspect-[16/10]" sizes="(min-width:1024px) 56vw, 100vw" />
            </a>
            <div className="col-span-12 flex flex-col items-start lg:col-span-5">
              <Meta p={lead} />
              <h2 className="mt-3 font-display font-bold tracking-[-0.03em]" style={{ fontSize: 'var(--fs-h2)', lineHeight: 1.02 }}>
                <a href={lead.path} className="hover:underline hover:decoration-2 hover:underline-offset-8">{lead.title}</a>
              </h2>
              <p className="mt-4 text-body leading-relaxed text-ink-2">{lead.intro || lead.excerpt}</p>
              <a href={lead.path} className="btn btn-primary mt-6">Leer artículo <ArrowRight size={18} aria-hidden /></a>
            </div>
          </article>
        )}

        <div className="mt-16 space-y-14">
          {rows.map((row, r) => {
            const bigRight = r % 2 === 1;
            return (
              <ol key={r} className="grid grid-cols-12 items-start gap-x-4 gap-y-14">
                {row.map((p, k) => {
                  const big = k === 0;
                  const order = bigRight ? (big ? 'lg:order-3' : k === 1 ? 'lg:order-1' : 'lg:order-2') : '';
                  return (
                    <li key={p.slug} data-rv className={`rv ${order} ${big ? 'col-span-12 lg:col-span-6' : 'col-span-12 sm:col-span-6 lg:col-span-3'}`}>
                      <a href={p.path} className="group block">
                        <Thumb p={p} className={big ? 'aspect-[16/10]' : 'aspect-[4/5]'} sizes={big ? '(min-width:1024px) 46vw, 100vw' : '(min-width:1024px) 23vw, 50vw'} />
                        <div className="mt-4"><Meta p={p} /></div>
                        <h3 className={`mt-2 font-display font-bold leading-tight tracking-[-0.02em] group-hover:underline group-hover:underline-offset-4 ${big ? 'text-h3' : 'text-lead'}`}>{p.title}</h3>
                        <p className={`mt-2 text-body text-ink-2 ${big ? 'line-clamp-3' : 'line-clamp-4'}`}>{p.intro || p.excerpt}</p>
                        <span className="link-arrow mt-3">Leer más <ArrowRight size={18} aria-hidden /></span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            );
          })}
        </div>

        {data.pages > 1 && (
          <nav aria-label="Paginación" className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t hairline pt-8">
            {data.page > 1 ? <a href={pageHref(data.page - 1)} className="btn btn-ghost"><ArrowLeft size={18} aria-hidden /> Anteriores</a> : <span />}
            <ol className="flex flex-wrap gap-2">
              {Array.from({ length: data.pages }, (_, i) => i + 1).map((n) => (
                <li key={n}><a href={pageHref(n)} aria-current={n === data.page ? 'page' : undefined} className={`grid h-12 w-12 place-items-center rounded-full font-display font-bold ${n === data.page ? 'bg-ink text-paper' : 'shadow-[inset_0_0_0_1px_var(--hair)]'}`}>{n}</a></li>
              ))}
            </ol>
            {data.page < data.pages ? <a href={pageHref(data.page + 1)} className="btn btn-ghost">Siguientes <ArrowRight size={18} aria-hidden /></a> : <span />}
          </nav>
        )}
      </section>
    </>
  );
}
