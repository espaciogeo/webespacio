// Alta al Club de Geómetras (/club-de-geometras/bienvenida/), 12/12/2026. Sin indexar.
// Reemplaza a los Google Forms de bienvenida. Desde el checkout y la descarga se llega con ?plan=mensual|anual|clase.
import { MaskTitle } from '../components/site/Bits';
import { Img } from '../lib/Img';
import { FormContacto } from '../components/site/FormContacto';
import { FORM_CLUB } from '../content/formularios';

export default function ClubBienvenida() {
  return (
    <section className="wrap grid grid-cols-12 items-start gap-x-4 gap-y-10 pb-20 pt-36">
      <div className="col-span-12 lg:sticky lg:top-32 lg:col-span-5">
        <p className="kicker">Club de Geómetras</p>
        <MaskTitle text="Te damos la bienvenida al Club" className="display mt-5" style={{ fontSize: 'var(--fs-article)' }} />
        <p className="mt-6 max-w-[44ch] text-reading text-ink-2">Contanos un poco de vos para acompañarte mejor y armar tu ficha de socio o socia. Te lleva 2 minutos.</p>
        <div className="mt-8 aspect-[4/3] overflow-hidden rounded-[24px]">
          <Img name="home-clase-gratuita" alt="Monique Dumoulin en un encuentro en vivo con la comunidad" sizes="(min-width: 1024px) 40vw, 100vw" className="h-full w-full object-cover" />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-7">
        <div className="rounded-[24px] bg-paper p-6 ring-1 ring-[var(--hair)] sm:p-8">
          <FormContacto name="Alta al Club" fields={FORM_CLUB} submit="Enviar" tipo="club" />
        </div>
      </div>
    </section>
  );
}
