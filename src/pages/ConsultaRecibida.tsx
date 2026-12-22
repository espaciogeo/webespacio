// Página de gracias de los formularios (/consulta-recibida/), 12/12/2026. Sin indexar. Ver REGLA en content/formularios.ts.
// Variantes por la dirección:
//   (sin nada)                 consulta general: recibida + WhatsApp
//   ?programa=formacion-…      consulta de un programa: recibida + "¿Querés agendar una entrevista?" con el calendario
//   ?tipo=postulacion|retiro|club
import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { MaskTitle } from '../components/site/Bits';
import { AGENDA, type Programa } from '../content/formularios';

// Número de WhatsApp del Espacio, solo dígitos con código de país (ej.: 5491112345678). PENDIENTE: Pablo lo pasa.
export const WHATSAPP_NUMERO = '5491154602756';
const WHATSAPP_TEXTO = 'Hola, les escribí desde el formulario de la web.';

const TEXTOS: Record<string, { kicker: string; titulo: string; texto: string }> = {
  consulta: { kicker: 'Consulta recibida', titulo: 'Tu consulta ya fue recibida', texto: 'En menos de 48 horas hábiles te responderemos.' },
  postulacion: { kicker: 'Postulación recibida', titulo: 'Recibimos tu postulación', texto: 'La revisamos y te escribimos.' },
  retiro: { kicker: 'Inscripción recibida', titulo: 'Recibimos tu inscripción', texto: 'Verificamos tu pago y te sumamos a la comunidad de WhatsApp del retiro.' },
  club: { kicker: 'Club de Geómetras', titulo: 'Te damos la bienvenida al Club', texto: 'Te escribimos por mail y por WhatsApp con el día, la hora y el link del Zoom.' },
};

export default function ConsultaRecibida() {
  const [tipo, setTipo] = useState('consulta');
  const [programa, setPrograma] = useState<Programa | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const p = q.get('programa') as Programa | null;
    if (p && AGENDA[p]) setPrograma(p);
    const t = q.get('tipo');
    if (t && TEXTOS[t]) setTipo(t);
  }, []);
  const tx = TEXTOS[tipo];
  const wa = WHATSAPP_NUMERO ? `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_TEXTO)}` : '';

  // Consulta de un programa: a la izquierda "recibida" + invitación a la entrevista; a la derecha el calendario.
  if (programa) {
    const ag = AGENDA[programa];
    return (
      <section className="wrap grid grid-cols-12 items-start gap-x-4 gap-y-10 pb-20 pt-36">
        <div className="col-span-12 lg:sticky lg:top-32 lg:col-span-5">
          <p className="kicker">Consulta recibida · {ag.nombre}</p>
          <MaskTitle text="Tu consulta ya fue recibida" className="display mt-5" style={{ fontSize: 'var(--fs-article)' }} />
          <p className="mt-6 max-w-[44ch] text-reading text-ink-2">En menos de 48 horas hábiles te responderemos.</p>
          <p className="mt-10 max-w-[30ch] text-[26px] font-semibold leading-snug text-ink">¿Querés agendar una entrevista y hablarlo con una persona?</p>
          <p className="mt-3 text-reading text-ink-2">Elegí el horario que te quede cómodo.</p>
        </div>
        <div className="col-span-12 lg:col-span-7">
          <div className="overflow-hidden rounded-[24px] bg-white ring-1 ring-[var(--hair)]">
            <iframe src={ag.calendario} title={`Agenda de entrevistas · ${ag.nombre}`} className="block min-h-[900px] w-full border-0" loading="lazy" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="wrap grid min-h-[80svh] grid-cols-12 items-center gap-x-4 gap-y-12 pb-20 pt-36">
      <div className="col-span-12 lg:col-span-6">
        <p className="kicker">{tx.kicker}</p>
        <MaskTitle text={tx.titulo} className="display mt-5" style={{ fontSize: 'var(--fs-hero)' }} />
        <p className="mt-6 max-w-[44ch] text-reading text-ink-2">{tx.texto}</p>
      </div>
      {/* Sin número cargado: en la web publicada no se muestra el recuadro; en localhost se ve con un aviso. */}
      {(wa || import.meta.env.DEV) && (
        <div className="col-span-12 lg:col-span-5 lg:col-start-8">
          <div className="sec-azul rounded-[28px] p-8 sm:p-10">
            <p className="text-[22px] font-semibold leading-snug text-paper">¿Querés? También podés escribirnos por WhatsApp</p>
            <a href={wa || '#'} target="_blank" rel="noopener" className="btn btn-primary mt-8 inline-flex items-center gap-2"><MessageCircle size={18} aria-hidden="true" />Escribinos por WhatsApp</a>
            {!wa && <p className="mt-4 text-small text-paper/70">(Solo en localhost: falta cargar el número en WHATSAPP_NUMERO.)</p>}
          </div>
        </div>
      )}
    </section>
  );
}
