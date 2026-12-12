// Gracias de la inscripción a la clase gratuita (/clase-gratuita/gracias/), 12/12/2026. Sin indexar.
// Izquierda: mientras esperamos la próxima, mirá la grabación de la última. Derecha: el último video de la lista
// "Clases Gratuitas" de YouTube (lo busca /api/ultima-clase). Abajo: la fecha de la próxima clase.
import { useEffect, useState } from 'react';
import { MaskTitle } from '../components/site/Bits';
import { LISTA_CLASES_GRATUITAS, ULTIMA_CLASE_GRATUITA } from '../content/formularios';
import { ProximaClase } from '../components/site/ProximaClase';

export default function ClaseGracias() {
  const [video, setVideo] = useState<{ id: string; titulo: string } | null>(null);
  const [listo, setListo] = useState(false);
  useEffect(() => {
    if (ULTIMA_CLASE_GRATUITA.id) { setVideo(ULTIMA_CLASE_GRATUITA); setListo(true); return; }
    fetch('/api/ultima-clase').then((r) => r.json()).then((j) => { if (j?.ok && j.id) setVideo({ id: j.id, titulo: j.titulo }); }).catch(() => {}).finally(() => setListo(true));
  }, []);
  // Si no se pudo leer la lista, se muestra la lista entera.
  const src = video ? `https://www.youtube-nocookie.com/embed/${video.id}?rel=0` : `https://www.youtube-nocookie.com/embed/videoseries?list=${LISTA_CLASES_GRATUITAS}&rel=0`;

  return (
    <>
      <section className="wrap grid grid-cols-12 items-center gap-x-4 gap-y-10 pb-12 pt-36">
        <div className="col-span-12 lg:col-span-5">
          <p className="kicker">Clase gratuita · Ya estás anotada/o</p>
          <MaskTitle text="Mirá la grabación de la última clase gratuita" className="display mt-5" style={{ fontSize: 'var(--fs-article)' }} />
          <p className="mt-6 max-w-[44ch] text-reading text-ink-2">Mientras esperamos la próxima, te dejamos la grabación de la última clase. Te avisamos por mail cuando se acerque la fecha.</p>
        </div>
        <div className="col-span-12 lg:col-span-7">
          <div className="relative aspect-video overflow-hidden rounded-[24px] bg-ink">
            {listo && <iframe src={src} title={video?.titulo || 'Última clase gratuita'} allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowFullScreen className="absolute inset-0 h-full w-full border-0" />}
          </div>
          {video?.titulo && <p className="mt-3 text-small text-ink-2">{video.titulo}</p>}
        </div>
      </section>
      <section className="wrap pb-20">
        <ProximaClase />
      </section>
    </>
  );
}
