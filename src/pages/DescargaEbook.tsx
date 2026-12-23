// Página de descarga del ebook "7 Trazos de Geometría Sagrada" (modelo, 11/12/2026; 2ª versión 23:41).
// Es la página a la que vuelven Stripe y Mercado Pago después del pago. No se indexa ni aparece en el menú.
// Archivos en Drive ("cualquier persona con el enlace"). Para otro ebook: copiar este archivo y cambiar los datos de arriba.
import { useEffect, useState } from 'react';
import { MONEDA, PRODUCTOS, formatoPrecio, type Region } from '../content/productos';
import { ArrowRight, Check, Download, Headphones, Video } from 'lucide-react';

const drive = (id: string) => `https://drive.google.com/file/d/${id}/view`;

const EBOOK = { t: '7 Trazos de Geometría Sagrada', href: drive('1BLDiDCGUIMsb3EzKQwFt03Acz0gXSF4Y'), img: '/img/ebook-7-trazos-tapa.webp' };
const DATOS: [string, string][] = [['Descarga', 'Inmediata en PDF'], ['Páginas', '45 a todo color'], ['Regalos', '4 incluidos'], ['Invitación', 'A una clase en vivo']];
const INCLUYE = [
  'Los 7 trazos paso a paso: tubo toroide, triángulo, pentágono, hexágono, octógono, yin-yang y laberinto cretense',
  'Cómo leer tu trazo en 9 sectores y estereografiarlo',
  'Qué dicen los números y los colores que usaste',
  'El ejercicio para reconocer tu campo de energía',
];

const REGALOS = [
  { t: 'Los secretos de los Sólidos Platónicos', x: 'Ebook en PDF · más de 70 páginas', href: drive('19oYUXFKKvurmpGTVelbtm9SQgME97kgR'), img: '/img/ebook-solidos-tapa.webp',
    aprende: ['El origen de los Sólidos Platónicos y el Cubo de Metatrón', 'A construir paso a paso el tetraedro, el cubo, el octaedro, el icosaedro y el dodecaedro', 'El campo Merkaba, el vector equilibrio y la orientación de los chakras'] },
  // PENDIENTE: en Drive este PDF está como "privado" → pasarlo a "cualquier persona con el enlace" (lo tiene Nadia).
  { t: 'Trazos de Círculos de Cosecha', x: 'Ebook en PDF', href: drive('16U7G1zoftW39Oy5n9raEw5PNoVyAq5jC'), img: '/img/ebook-cosecha-tapa.webp',
    aprende: ['Qué son los círculos de cosecha y de dónde vienen', 'A reproducir sus diseños trazándolos con compás', 'A convertirlos en tus propios mandalas'] },
];

const AUDIOS: [string, string][] = [
  ['Meditación de anclaje', '1RIA-dvcp1k8EqVXUXjZ0NV2kFpCJ9cwK'],
  ['Tetraedro', '1Tj7ZXQkWqiQ76SnVrbaU-Oavat_okEPN'],
  ['Cubo', '1RmmomlOudhEIIEptJsWBLl-e2_FpjPhV'],
  ['Octaedro', '1v__slXBS5gEX9We5xOHHK9xuMgFdWwIH'],
  ['Icosaedro', '114VmF9DF_AWeaV2eXEGMjuU40q6aIJi5'],
  ['Dodecaedro', '1Y8bu91zulYtJ9nYc8oMj_GAsqpjyRUZ6'],
];

/* ---------- Clase en vivo del Club: todos los jueves 16 h (Argentina) ----------
   La página calcula sola el próximo jueves. Si esa fecha está en CLASES, muestra su Zoom.
   Cada vez que se crea un Zoom nuevo, sumar una línea acá (fuente: doc "Club de Geómetras · Clases" en Drive). */
const CLASES: Record<string, string> = {
  '2026-12-17': 'https://us02web.zoom.us/j/86802773734',
};
const SIN_CLUB = ['2026-12-24', '2026-12-31']; // jueves sin clase en vivo
const ZONAS: [string, string, string][] = [
  ['Argentina', 'ar', 'America/Argentina/Buenos_Aires'], ['Uruguay', 'uy', 'America/Montevideo'], ['Chile', 'cl', 'America/Santiago'],
  ['Paraguay', 'py', 'America/Asuncion'], ['Brasil', 'br', 'America/Sao_Paulo'], ['Bolivia', 'bo', 'America/La_Paz'],
  ['Venezuela', 've', 'America/Caracas'], ['Colombia', 'co', 'America/Bogota'], ['Perú', 'pe', 'America/Lima'], ['Ecuador', 'ec', 'America/Guayaquil'],
  ['México', 'mx', 'America/Mexico_City'], ['EE. UU. (Este)', 'us', 'America/New_York'], ['España', 'es', 'Europe/Madrid'], ['Italia', 'it', 'Europe/Rome'],
];
function proximaClase(ahora: Date) {
  // 16:00 de Buenos Aires = 19:00 UTC. Una clase "sigue vigente" hasta 2 h después de empezar.
  const d = new Date(Date.UTC(ahora.getUTCFullYear(), ahora.getUTCMonth(), ahora.getUTCDate(), 19, 0, 0));
  d.setUTCDate(d.getUTCDate() + ((4 - d.getUTCDay() + 7) % 7));
  for (let i = 0; i < 8; i++) {
    const clave = d.toISOString().slice(0, 10);
    if (d.getTime() + 2 * 3600e3 > ahora.getTime() && !SIN_CLUB.includes(clave)) return { fecha: new Date(d), zoom: CLASES[clave] ?? '' };
    d.setUTCDate(d.getUTCDate() + 7);
  }
  return null;
}

function ClaseClub() {
  const [clase, setClase] = useState<ReturnType<typeof proximaClase>>(null);
  useEffect(() => { setClase(proximaClase(new Date())); }, []);
  if (!clase) return <p className="mt-3 text-body text-[#444]">Todos los jueves a las 16 h (Argentina).</p>;
  const dia = new Intl.DateTimeFormat('es', { timeZone: 'America/Argentina/Buenos_Aires', weekday: 'long', day: 'numeric', month: 'long' }).format(clase.fecha);
  const grupos = new Map<string, [string, string][]>();
  for (const [pais, cod, zona] of ZONAS) {
    const h = new Intl.DateTimeFormat('es', { timeZone: zona, hour: '2-digit', minute: '2-digit', hour12: false }).format(clase.fecha);
    const otroDia = new Intl.DateTimeFormat('es', { timeZone: zona, weekday: 'short' }).format(clase.fecha);
    const k = otroDia.startsWith('jue') ? `${h} h` : `${h} h (${otroDia})`;
    grupos.set(k, [...(grupos.get(k) ?? []), [pais, cod]]);
  }
  return (
    <>
      <p className="mt-3 text-body text-[#444]">Próxima clase: <b className="text-[#094372] first-letter:uppercase">{dia}</b></p>
      <ul className="mt-4 grid gap-2 text-small text-[#444]">
        {[...grupos.entries()].map(([hora, paises]) => (
          <li key={hora} className="flex items-start gap-3">
            <b className="w-[74px] flex-none text-[#094372]">{hora}</b>
            <span className="flex flex-wrap gap-x-3 gap-y-1">{paises.map(([p, c]) => <span key={c} className="inline-flex items-center gap-1"><img src={`https://flagcdn.com/w40/${c}.png`} alt="" width={16} height={12} loading="lazy" className="rounded-[2px]" />{p}</span>)}</span>
          </li>
        ))}
      </ul>
      {clase.zoom
        ? <a href={clase.zoom} target="_blank" rel="noopener" className="btn btn-primary mt-6 inline-flex self-start"><Video size={18} aria-hidden /> Entrar a la clase por Zoom</a>
        : <p className="mt-6 rounded-[12px] bg-[#f4f7fa] px-4 py-3 text-small text-[#444]">El link de Zoom de esta clase aparece acá unos días antes.</p>}
    </>
  );
}

// Oferta del Club después de pagar (Pablo, 23/12/2026): las dos opciones, una al lado de la otra. Precios: content/productos.ts.
function OfertaClub() {
  const [region, setRegion] = useState<Region>('ar');
  useEffect(() => { if (!/Argentina|Buenos_Aires/.test(Intl.DateTimeFormat().resolvedOptions().timeZone ?? '')) setRegion('usd'); }, []);
  const m = MONEDA[region];
  const precio = (id: string) => formatoPrecio(PRODUCTOS[id].precios.base[m]!, m);
  const plan = 'flex flex-col rounded-[24px] bg-white p-7 text-[#094372] sm:p-8';
  const item = (x: string) => <li key={x} className="flex gap-2.5"><Check size={19} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" /><span>{x}</span></li>;
  return (
    <section className="wrap pb-[var(--section-y)]">
      <div className="rounded-[28px] bg-[#094372] p-6 text-white sm:p-10 lg:p-12">
        <h2 className="font-display font-bold tracking-[-0.03em] text-white" style={h2}>Seguí trazando con Monique en el Club</h2>
        <p className="mt-4 max-w-[60ch] text-[18px] leading-relaxed text-white">Todos los jueves trazás en vivo y avanzás con los cursos de los 4 pilares. Por haber comprado tu eBook, tenés un precio especial.</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <article className={plan}>
            <h3 className="font-display text-[22px] font-bold">Mes a mes</h3>
            <p className="mt-4 text-[17px] text-[#666]"><s>{precio('club-geometras')}</s></p>
            <p className="font-display text-[clamp(34px,3.4vw,52px)] font-bold leading-none tracking-[-0.03em]">Solo {precio('club-mensual-ebook')}</p>
            <p className="mt-2 text-[16px] text-[#444]">por mes</p>
            <ul className="mb-7 mt-6 grid gap-2.5 text-[17px] leading-snug text-[#444]">{['Una clase en vivo todos los jueves, con grabación', 'Un curso nuevo cada 2 meses', 'Cancelás cuando quieras'].map(item)}</ul>
            <a href={`/checkout/?p=club-mensual-ebook&r=${region}`} className="btn btn-primary mt-auto self-start">Quiero el mensual <ArrowRight size={18} aria-hidden /></a>
          </article>
          <article className={plan}>
            <h3 className="font-display text-[22px] font-bold">El año completo</h3>
            <p className="mt-4 text-[17px] text-[#666]">15 meses de Club</p>
            <p className="font-display text-[clamp(34px,3.4vw,52px)] font-bold leading-none tracking-[-0.03em]">{precio('club-anual')}</p>
            <p className="mt-2 text-[16px] text-[#444]">{region === 'ar' ? 'hasta 6 cuotas sin interés' : 'pago único'}</p>
            <ul className="mb-7 mt-6 grid gap-2.5 text-[17px] leading-snug text-[#444]">{['Una clase en vivo todos los jueves, con grabación', 'Los 6 cursos habilitados desde el primer día', '3 meses extra sin costo'].map(item)}</ul>
            <a href={`/checkout/?p=club-anual&r=${region}`} className="btn btn-primary mt-auto self-start">Quiero el año completo <ArrowRight size={18} aria-hidden /></a>
          </article>
        </div>
        <button type="button" onClick={() => setRegion(region === 'ar' ? 'usd' : 'ar')} className="mt-5 min-h-[44px] text-[16px] text-white underline underline-offset-4">{region === 'ar' ? 'Ver los precios en dólares' : 'Ver los precios en pesos argentinos'}</button>
      </div>
    </section>
  );
}

const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.02 } as const;
const caja = 'flex flex-col rounded-[22px] border hairline bg-white p-6 text-[#094372]';

// Si compró el Club como order bump, la vuelta trae ?sumo=club-geometras → aviso para completar el ingreso
// (mismo formulario al que mandan los links del Club en Stripe).
const FORM_CLUB = '/club-de-geometras/bienvenida/?plan=mensual';  // formulario propio (antes Google Forms)
const FORM_CLUB_ANUAL = '/club-de-geometras/bienvenida/?plan=anual';

export default function DescargaEbook() {
  const [club, setClub] = useState('');
  useEffect(() => {
    const sumo = new URLSearchParams(location.search).get('sumo') ?? '';
    setClub(sumo.includes('club-anual') ? FORM_CLUB_ANUAL : /club-(geometras|clase)/.test(sumo) ? FORM_CLUB : '');
  }, []);
  return (
    <>
      {club && (
        <div className="wrap tope">
          <div className="flex flex-col gap-4 rounded-[22px] bg-[#eafff4] p-6 text-[#094372] sm:flex-row sm:items-center sm:justify-between">
            <p className="text-reading"><b>¡Te damos la bienvenida al Club de Geómetras!</b> Completá tu ingreso para que te demos acceso a las clases y los cursos.</p>
            <a href={club} className="btn btn-primary inline-flex flex-none">Completar mi ingreso al Club <ArrowRight size={18} aria-hidden /></a>
          </div>
        </div>
      )}
      {/* 1 · Gracias + descarga + todo lo que incluye */}
      <section className={`wrap grid grid-cols-12 items-center gap-x-4 gap-y-10 pb-[8svh] ${club ? 'pt-12' : 'tope'}`}>
        <div className="col-span-12 min-w-0 lg:col-span-7">
          <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">Compra confirmada</span></p>
          <h1 className="display mt-6" style={{ fontSize: 'clamp(34px, 4.2vw, 64px)', lineHeight: 1.02 }}>¡Gracias! Tu ebook ya es tuyo</h1>
          <a href={EBOOK.href} target="_blank" rel="noopener" className="btn btn-primary mt-8 inline-flex"><Download size={18} aria-hidden /> Descargar {EBOOK.t}</a>
          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t hairline pt-5 sm:grid-cols-4">
            {DATOS.map(([l, v]) => (
              <div key={l} className="min-w-0"><dt className="kicker">{l}</dt><dd className="mt-1.5 font-display text-reading font-bold leading-snug text-ink">{v}</dd></div>
            ))}
          </dl>
          <p className="mt-6 kicker">En este ebook</p>
          <ul className="mt-3 grid gap-2 text-small leading-relaxed text-ink-2 sm:grid-cols-2">
            {INCLUYE.map((x) => <li key={x} className="flex gap-2"><Check size={16} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" /><span>{x}</span></li>)}
          </ul>
          <p className="mt-5 text-small text-ink-3">Los archivos se abren en Google Drive: desde ahí los descargás. Guardá esta página en favoritos para volver cuando quieras.</p>
        </div>
        <div className="col-span-12 lg:col-span-4 lg:col-start-8">
          <img src={EBOOK.img} alt={`Tapa del ebook ${EBOOK.t}`} className="mx-auto w-full max-w-[320px] rounded-[6px] shadow-[0_34px_60px_-30px_rgb(9_67_114/0.65)]" />
        </div>
      </section>

      {!club && <OfertaClub />}

      {/* 2 · Regalos: fondo blanco, línea arriba, cajas una al lado de la otra */}
      <section className="wrap pb-[var(--section-y)]">
        <div className="border-t hairline pt-[var(--section-y)]">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={h2}>Descargá tus 4 regalos</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1.15fr_1.25fr]">
            {REGALOS.map((r) => (
              <article key={r.t} className={caja}>
                <img src={r.img} alt="" loading="lazy" className="mx-auto w-[58%] rounded-[4px] shadow-[0_20px_34px_-18px_rgb(9_67_114/0.55)]" />
                <h3 className="mt-6 font-display text-h4 font-bold leading-tight">{r.t}</h3>
                <p className="mt-1 text-small text-[#666]">{r.x}</p>
                <p className="mt-4 text-small font-bold">En este vas a aprender:</p>
                <ul className="mb-6 mt-2 grid gap-1.5 text-small leading-snug text-[#444]">
                  {r.aprende.map((a) => <li key={a} className="flex gap-2"><Check size={15} aria-hidden className="mt-0.5 flex-none text-[#66CC99]" /><span>{a}</span></li>)}
                </ul>
                <a href={r.href} target="_blank" rel="noopener" className="btn btn-primary mt-auto inline-flex self-start"><Download size={18} aria-hidden /> Descargar</a>
              </article>
            ))}

            <article className={caja}>
              <img src="/img/audios-pantalla.webp" alt="" loading="lazy" className="mx-auto w-[52%] rounded-[6px] shadow-[0_20px_34px_-18px_rgb(9_67_114/0.55)]" />
              <h3 className="mt-6 flex items-start gap-2 font-display text-h4 font-bold leading-tight"><Headphones size={22} aria-hidden className="mt-0.5 flex-none" /> 6 audios "Meditando con los Sólidos Platónicos"</h3>
              <ul className="mt-4 grid gap-2">
                {AUDIOS.map(([t, id]) => (
                  <li key={id}><a href={drive(id)} target="_blank" rel="noopener" className="flex items-center justify-between gap-3 rounded-full bg-[#094372] px-4 py-2 text-small font-medium text-white hover:bg-[#0b5590]"><span>{t}</span><Download size={15} aria-hidden className="flex-none" /></a></li>
                ))}
              </ul>
            </article>

            <article className={caja}>
              <img src="/img/regalo-club.webp" alt="" loading="lazy" className="mx-auto aspect-[4/3] w-full rounded-[14px] object-cover object-[50%_35%]" />
              <h3 className="mt-6 flex items-start gap-2 font-display text-h4 font-bold leading-tight"><Video size={22} aria-hidden className="mt-0.5 flex-none" /> Tu pase a una clase en vivo del Club de Geómetras</h3>
              <ClaseClub />
            </article>
          </div>
        </div>
      </section>

      {/* 3 · Ayuda (azul) */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap text-center">
          <h2 className="font-display font-bold tracking-[-0.03em]" style={{ fontSize: 'clamp(28px, 3vw, 44px)', lineHeight: 1.1 }}>¿No se abre algún archivo? ¿Tenés alguna duda?</h2>
          <p className="mx-auto mt-5 max-w-[56ch] text-[clamp(19px,1.5vw,23px)] leading-relaxed">Escribinos a <a href="mailto:info@espaciodegeometriasagrada.com?subject=Problema%20con%20ebooks" className="font-bold underline underline-offset-4">info@espaciodegeometriasagrada.com</a> y te ayudamos.</p>
          <a href="/contacto/?asunto=Problema%20con%20ebooks#formulario" className="btn btn-primary mt-8 inline-flex">O escribinos por acá <ArrowRight size={18} aria-hidden /></a>
        </div>
      </section>
    </>
  );
}
