// Gracias de la inscripción a la clase gratuita (/clase-gratuita/gracias/). Sin indexar.
// 12/12/2026: grabación de la última clase. 22/12/2026 (Pablo): se suma la próxima clase con lo de la landing y dos cajas
// de venta (libro y Club). Es el primer paso del embudo: las cajas se cambian mes a mes, preguntando antes qué se activa.
import { useEffect, useState } from 'react';
import { MaskTitle } from '../components/site/Bits';
import { LISTA_CLASES_GRATUITAS, PROXIMA_CLASE_GRATUITA as C, ULTIMA_CLASE_GRATUITA } from '../content/formularios';
import { Horarios, momento, textoProximaClase } from '../components/site/ProximaClase';
import { CajaClub, CajaLibro } from '../components/site/CajasVenta';
import { CuentaRegresiva, Dibujito } from './ClaseNueva';

const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.04 } as const;

export default function ClaseGracias() {
  const [video, setVideo] = useState<{ id: string; titulo: string } | null>(null);
  const [listo, setListo] = useState(false);
  useEffect(() => {
    if (ULTIMA_CLASE_GRATUITA.id) { setVideo(ULTIMA_CLASE_GRATUITA); setListo(true); return; }
    fetch('/api/ultima-clase').then((r) => r.json()).then((j) => { if (j?.ok && j.id) setVideo({ id: j.id, titulo: j.titulo }); }).catch(() => {}).finally(() => setListo(true));
  }, []);
  // Si no se pudo leer la lista, se muestra la lista entera.
  const src = video ? `https://www.youtube-nocookie.com/embed/${video.id}?rel=0` : `https://www.youtube-nocookie.com/embed/videoseries?list=${LISTA_CLASES_GRATUITAS}&rel=0`;
  const d = momento();

  return (
    <>
      <section className="tope">
        <div className="wrap relative grid grid-cols-12 items-center gap-x-4 gap-y-10 pb-[8svh]">
          <div className="col-span-12 lg:col-span-5">
            <p className="kicker"><span className="rounded-full bg-[#66cc99] px-3 py-1 text-[#094372]">Ya estás anotada/o</span></p>
            <MaskTitle text="Mirá la grabación de la última clase gratuita" lineas={['Mirá la grabación', 'de la última', 'clase gratuita']} className="display mt-6" style={{ fontSize: 'clamp(38px, 4.1vw, 72px)', lineHeight: 1.06 }} />
            <p className="mt-6 max-w-[44ch] text-reading text-ink-2">Mientras esperamos la próxima, te dejamos la grabación de la última clase. Te avisamos por mail cuando se acerque la fecha.</p>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <div className="relative aspect-video overflow-hidden rounded-[24px] bg-[#094372]">
              {listo && <iframe src={src} title={video?.titulo || 'Última clase gratuita'} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full border-0" />}
            </div>
            {video?.titulo && <p className="mt-3 text-small text-ink-2">{video.titulo}</p>}
          </div>
        </div>
      </section>

      {/* La próxima clase, con la información de la landing */}
      <section className="sec-azul py-[var(--section-y)]">
        <div className="wrap">
          <div className="grid grid-cols-12 items-center gap-x-4 gap-y-10">
            <div className="col-span-12 lg:col-span-6">
              <p className="kicker">Próxima clase gratuita · En vivo</p>
              <h2 className="mt-4 font-display font-semibold tracking-[-0.03em] text-white" style={{ fontSize: 'clamp(38px, 4.4vw, 76px)', lineHeight: 1 }}>{d ? C.titulo : 'Muy pronto te avisamos la fecha'}</h2>
              {d && C.subtitulo && <p className="mt-4 font-display text-[clamp(20px,1.9vw,28px)] font-medium leading-snug text-[var(--ochre)]">{C.subtitulo}</p>}
              {d && <p className="mt-6 font-display text-[20px] font-semibold text-white">{textoProximaClase()}</p>}
              {d && <div className="mt-5"><CuentaRegresiva claro /></div>}
            </div>
            {d && <div className="col-span-12 rounded-[24px] bg-white/10 p-6 ring-1 ring-white/15 sm:p-8 lg:col-span-5 lg:col-start-8">
              <p className="mb-5 font-display text-[20px] font-semibold text-white">A qué hora es en tu país</p>
              <Horarios d={d} />
            </div>}
          </div>
          {d && (<>
            <h3 className="mt-[9svh] font-display font-medium tracking-[-0.03em] text-white" style={{ fontSize: 'clamp(28px, 2.8vw, 46px)' }}>Qué vas a hacer</h3>
            <div className={`mt-8 grid gap-4 sm:grid-cols-2 ${C.aprende.length >= 5 ? 'lg:grid-cols-5' : C.aprende.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
              {C.aprende.map((a, i) => (
                <div key={a.t} className="flex flex-col items-center rounded-[22px] bg-white/10 px-5 py-7 text-center ring-1 ring-white/15">
                  <Dibujito n={i} />
                  <p className="mt-5 font-display text-[20px] font-semibold leading-tight text-white">{a.t}</p>
                  <p className="mt-2 text-[16px] leading-relaxed text-white/80">{a.d}</p>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-reading text-white/85"><b className="text-white">Tené a mano:</b> hojas blancas, compás, regla y lápiz.</p>
          </>)}
        </div>
      </section>

      {/* Cajas de venta */}
      <section className="wrap py-[var(--section-y)]">
        <p className="kicker">Mientras tanto</p>
        <h2 className="mt-3 max-w-[20ch] font-display font-medium tracking-[-0.03em] text-ink" style={h2}>Dos formas de empezar antes de la clase</h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <CajaLibro />
          <CajaClub />
        </div>
      </section>
    </>
  );
}
