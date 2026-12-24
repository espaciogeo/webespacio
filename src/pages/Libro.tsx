// El libro (/libro/), rediseñada el 21/12/2026 a pedido de Pablo.
// La compra propia va primero y a todo el ancho (checkout nuevo); las librerías quedan abajo, en una fila de botones.
// Precio: PRODUCTOS.libro (content/productos.ts). Librerías y países: content/formaciones.ts.
import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import type { Block, PageData, PostCard } from '../types';
import { MediaImg, Video } from '../components/site/Bits';
import { Segmented } from '../components/site/Blocks';
import { PRODUCTOS, formatoPrecio } from '../content/productos';
import { scrollToId } from '../lib/scroll';
import { Img } from '../lib/Img';

const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.04 } as const;
const COMPRAR = '/checkout/?p=libro';
const PILARES = [
  { t: 'Trazos', x: 'Compás, regla y lápiz para hacer consciente lo que está en tu inconsciente.', img: 'trazo-compas', cta: 'Trazá en vivo en el Club', href: '/club-de-geometras/' },
  { t: 'Construcciones', x: 'Armás las formas en 3D con tus manos y las llevás a tu vida diaria.', img: 'construccion-manos', cta: 'Ver la Formación', href: '/formaciones/formacion-profesional/' },
  { t: 'Armonización de Espacios', x: 'Volvé a la relación entre vos, tu casa y tu entorno.', img: 'home-pilar-armonizacion', cta: 'Ver Armonización', href: '/formaciones/armonizacion-de-espacios/' },
  { t: 'Medicina de las Formas', x: 'Las formas, en 2D y 3D, aplicadas a la práctica.', img: 'home-pilar-medicina', cta: 'Ver la Especialización', href: '/formaciones/especializacion-en-terapias/' },
];

const VIDEOS = [
  { id: 'fDCDorwiRZw', t: 'El día de la presentación', x: 'Noviembre de 2026, en Belgrano, Buenos Aires.' },
  { id: '4i1a0a3rvEA', t: 'El anuncio del libro', x: 'Julio de 2026, en los 12 años del Espacio.' },
];

// Banderas (flagcdn), por nombre de país.
const BANDERA: Record<string, string> = {
  Brasil: 'br', Canadá: 'ca', Chile: 'cl', Colombia: 'co', 'Costa Rica': 'cr', Ecuador: 'ec', 'El Salvador': 'sv', 'Estados Unidos': 'us', México: 'mx', Perú: 'pe', 'República Dominicana': 'do', Uruguay: 'uy',
  Alemania: 'de', Austria: 'at', Bélgica: 'be', Croacia: 'hr', Dinamarca: 'dk', España: 'es', Francia: 'fr', Grecia: 'gr', Inglaterra: 'gb', Irlanda: 'ie', Italia: 'it', Noruega: 'no', 'Países Bajos': 'nl', Portugal: 'pt', 'República Checa': 'cz', Suecia: 'se',
  'Emiratos Árabes': 'ae', Egipto: 'eg', Sudáfrica: 'za', 'Nueva Zelanda': 'nz',
};

export default function Libro({ page, latest = [], carta = false }: { page: PageData; latest?: PostCard[]; carta?: boolean }) {
  const compra = page.sections.flatMap((s) => s.blocks).find((b) => b.t === 'bookbuy') as Extract<Block, { t: 'bookbuy' }> | undefined;
  const [vive, setVive] = useState<'ar' | 'mundo'>('ar');
  const paises = compra?.world.countries ?? [];
  const regiones = [...new Set(paises.map((c) => c.region))];
  const precio = formatoPrecio(PRODUCTOS.libro.precios.base.ARS!, 'ARS');
  return (
    <>
      {/* Portada */}
      <section className="overflow-hidden">
        <div className="wrap grid grid-cols-12 items-start gap-x-4 gap-y-8 pb-[8svh] tope">
          <div className="col-span-12 lg:col-span-6">
            <p className="kicker">El libro</p>
            <h1 className="display mt-5" style={{ fontSize: 'clamp(48px, 7vw, 118px)', lineHeight: 0.94 }}>Geometría Sagrada</h1>
            <p className="mt-5 font-display text-[clamp(22px,2vw,30px)] font-medium leading-snug text-ink-2">Un camino de re-descubrimiento personal</p>
            <p className="mt-3 text-[17px] text-ink-2">Monique Dumoulin, con la colaboración de Pablo Pettinaroli</p>
            <a href="#comprar" onClick={(e) => { e.preventDefault(); scrollToId('comprar', 100); }} className="btn btn-primary mt-8 inline-flex">Adquirí tu ejemplar</a>
            <p className="mt-4 max-w-[46ch] text-[14px] leading-relaxed text-ink-2"><b className="font-bold text-ink">Debut histórico:</b> entre los 10 más vendidos de la editorial en Argentina y puesto número 1 en España. ¡Gracias a todos!</p>
          </div>
          <div className="col-span-12 lg:col-span-6">
            <Img name="libro-tapa" alt="Tapa del libro Geometría Sagrada, de Monique Dumoulin" eager sizes="(min-width:1024px) 60vw, 130vw" className="relative left-1/2 w-[150%] max-w-none -translate-x-1/2" />
          </div>
        </div>
      </section>

      {/* Compra propia, a lo ancho */}
      <section id="comprar" className="wrap scroll-mt-24 pb-[7svh] pt-[7svh]">
        <h2 className="text-center font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Hacé clic en el botón para adquirir tu ejemplar</h2>
        <div className="mb-10 mt-7 flex justify-center"><Segmented label="¿Dónde vivís?" value={vive} onChange={(v) => setVive(v as 'ar' | 'mundo')} options={[{ id: 'ar', label: 'Vivo en Argentina' }, { id: 'mundo', label: 'Vivo fuera de Argentina' }]} /></div>

        {vive === 'ar' ? (<>
        <div className="grid grid-cols-12 items-center gap-x-4 gap-y-6 overflow-hidden rounded-[28px] bg-[#094372] p-6 text-white sm:p-10">
          <div className="col-span-4 sm:col-span-3 lg:col-span-2">
            <img src="/img/libro-800.webp" alt="" width={632} height={885} loading="lazy" className="w-full rounded-[12px] bg-white" />
          </div>
          <div className="col-span-8 sm:col-span-9 lg:col-span-6 lg:pl-6">
            <h3 className="font-display text-[clamp(24px,2.6vw,42px)] font-semibold leading-tight tracking-[-0.02em] text-white">Comprá tu libro acá, en el Espacio</h3>
            <ul className="mt-4 grid gap-2 text-[17px] text-white/90">
              {['1 ejemplar del libro, 228 páginas', 'Regalos sorpresa, que no están en las librerías', 'Envío por Andreani a todo el país'].map((x) => <li key={x} className="flex gap-2"><Check size={18} aria-hidden className="mt-1 flex-none text-[#66CC99]" />{x}</li>)}
            </ul>
          </div>
          <div className="col-span-12 lg:col-span-4 lg:border-l lg:border-white/20 lg:pl-10">
            <p className="font-display text-[clamp(40px,4vw,64px)] font-bold leading-none tracking-[-0.04em]">{precio}</p>
            <a href={COMPRAR} className="btn btn-primary mt-5 w-full justify-center">Quiero este pack <ArrowRight size={18} aria-hidden /></a>
            <p className="mt-3 text-[14px] text-white/75">El envío se suma al pagar: a tu domicilio o a una sucursal de Andreani. No tenemos puntos de retiro.</p>
          </div>
        </div>

        {/* Librerías, chiquitas y en fila */}
        {compra && (
          <div className="mt-8">
            <h3 className="font-display text-[20px] font-semibold text-ink">¿Preferís comprarlo en otro lado?</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {compra.stores.items.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 text-[16px] font-medium text-ink shadow-[inset_0_0_0_1px_var(--line-2)] transition-colors hover:bg-ink hover:text-paper">{s.name} <ArrowUpRight size={16} aria-hidden /></a>)}
            </div>
            <p className="mt-5 text-[14px] leading-relaxed text-ink-3">Las compras en librerías son independientes del Espacio: no incluyen dedicatorias, firmas ni regalos, y el envío, el stock, los cambios y la garantía se consultan con cada comercio.</p>
          </div>
        )}
        </>) : (
          <div>
            <h3 className="font-display text-[clamp(24px,2.2vw,36px)] font-semibold leading-tight text-ink">Buscá el libro en tu país</h3>
            <p className="mt-3 max-w-[70ch] text-body leading-relaxed text-ink-2">Hacé clic en la bandera de tu país. Acordamos con Buscalibre para que puedas hacer tu compra y el envío llegue más rápido.</p>
            {regiones.map((rg) => (
              <div key={rg} className="mt-7">
                <p className="kicker">{rg}</p>
                <ul className="mt-3 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                  {paises.filter((c) => c.region === rg).map((c) => (
                    <li key={c.name}><a href={c.href} target="_blank" rel="noopener" className="country">
                      <span className="flex min-w-0 items-center gap-3">{BANDERA[c.name] && <img src={`https://flagcdn.com/w80/${BANDERA[c.name]}.png`} alt="" width={30} height={20} loading="lazy" className="h-5 w-[30px] flex-none rounded-[3px] object-cover shadow-[0_0_0_1px_rgb(9_67_114/0.15)]" />}{c.name}</span>
                      <ArrowUpRight size={18} className="flex-none" aria-hidden />
                    </a></li>
                  ))}
                </ul>
              </div>
            ))}
            <p className="mt-6 text-[14px] leading-relaxed text-ink-3">Estas compras son independientes del Espacio: los libros no están firmados ni incluyen regalos, y el envío, el stock, los cambios y la garantía se consultan con el comercio.</p>
          </div>
        )}
      </section>

      {/* Qué tiene adentro */}
      <section className="bg-[var(--paper-2)] py-[var(--section-y)]">
        <div className="wrap">
          <h2 className="font-display font-medium tracking-[-0.03em] text-ink lg:whitespace-nowrap" style={{ fontSize: 'clamp(30px, 3.5vw, 66px)', lineHeight: 1.04 }}>12 años de enseñanza condensados en 228 páginas</h2>
          <div className="mt-10 grid grid-cols-12 items-center gap-x-4 gap-y-8">
            <div className="col-span-12 aspect-[4/3] overflow-hidden rounded-[24px] lg:col-span-6"><Img name="libro-presentacion" alt="Monique Dumoulin con el libro Geometría Sagrada" sizes="(min-width:1024px) 48vw, 100vw" className="h-full w-full object-cover object-[50%_62%]" /></div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <p className="text-reading leading-relaxed text-ink-2">Un libro sobre Geometría Sagrada escrito para todo el mundo. Solo necesitás disposición a redescubrirte.</p>
              <ul className="mt-6 grid gap-3 text-reading text-ink">
                {['No necesitás conocimientos previos', 'No hace falta saber dibujar', 'Trae ejercicios y láminas', 'Incluye acceso a un micrositio con material complementario'].map((x) => <li key={x} className="flex gap-3"><Check size={20} aria-hidden className="mt-1 flex-none text-[var(--accent-ink)]" />{x}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Los 4 pilares */}
      <section className="wrap py-[var(--section-y)]">
        <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>{carta ? 'Los 4 pilares del libro' : 'Los 4 pilares del libro, y dónde seguir'}</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILARES.map((p) => { const Caja = carta ? 'div' : 'a'; return (
            <Caja key={p.t} {...(carta ? {} : { href: p.href })} className="group flex flex-col overflow-hidden rounded-[22px] bg-paper shadow-[inset_0_0_0_1px_var(--line-2)]">
              <span className="relative block aspect-[4/3] overflow-hidden"><Img name={p.img} alt="" sizes="(min-width:1024px) 24vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></span>
              <span className="flex flex-1 flex-col p-6">
                <b className="font-display text-[22px] font-semibold leading-tight text-ink">{p.t}</b>
                <span className="mt-2 flex-1 text-[16px] leading-relaxed text-ink-2">{p.x}</span>
                {!carta && <span className="link-arrow mt-5 self-start">{p.cta} <ArrowRight size={16} aria-hidden /></span>}
              </span>
            </Caja>
          ); })}
        </div>
      </section>

      {/* Las dos presentaciones del libro (YouTube). Pedido de Pablo, 22/12/2026. */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <p className="kicker">En video</p>
          <h2 className="mt-3 font-display font-medium tracking-[-0.03em] text-white" style={h2}>Mirá nuestra presentación del libro</h2>
          <div className="mt-10 grid gap-x-5 gap-y-10 lg:grid-cols-2">
            {VIDEOS.map((v) => (
              <div key={v.id}>
                <Video provider="youtube" id={v.id} title={v.t} />
                <h3 className="mt-5 font-display text-[clamp(22px,1.8vw,28px)] font-semibold leading-tight tracking-[-0.02em] text-white">{v.t}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-white/80">{v.x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Artículos del News que hablan del libro */}
      {latest.length > 0 && (
        <section className="wrap py-[var(--section-y)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Seguí leyendo sobre el libro</h2>
            <a href="/blog/" className="btn btn-ghost">Ver todos los artículos <ArrowRight size={18} aria-hidden /></a>
          </div>
          <div className="mt-10 grid gap-x-4 gap-y-10 md:grid-cols-3">
            {latest.map((a) => (
              <a key={a.path} href={a.path} className="group block">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-[22px] bg-[var(--paper-2)]">{a.image && <MediaImg m={a.image} sizes="(min-width:768px) 32vw, 100vw" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />}</span>
                <b className="mt-5 block font-display text-[24px] font-semibold leading-tight tracking-[-0.02em] text-ink group-hover:underline group-hover:underline-offset-4">{a.title}</b>
                <span className="mt-2 line-clamp-3 block text-[16px] leading-relaxed text-ink-2">{a.excerpt}</span>
              </a>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
