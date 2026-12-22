import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { IconoRed } from './site/IconoRed';

// Formadoras y Formadores del equipo: misma caja que "Nuestro equipo" de Quiénes somos.
// Se usa en Quiénes somos, Formación profesional, Especialización en Terapias y Armonización de Espacios.
// Formadoras y Formadores del equipo. Pilares confirmados por Pablo el 03/12.
// Las que no tienen `img` todavía no mandaron foto: se muestra un recuadro azul con sus iniciales.
// texto: la descripción que aprobó cada formador por Slack (15 al 21/12/2026). ig: sus cuentas de Instagram.
// Datos de base: https://docs.google.com/document/d/1qmpuDf4m1P5c5QS7TbQUWcTaM-SMTzAN2EhLwsqNIfs
export const formadoresEquipo: { nombre: string; rol?: string; img?: string; lugar?: string; texto?: string; ig?: string[] }[] = [
  { nombre: 'Patricia Altamir', rol: 'Medicina de las Formas', img: '/img/formador-patricia-altamir-800.webp',
    lugar: 'Cañada de Gómez, Argentina', texto: 'Patricia es formadora en el pilar de Medicina de las Formas. Está a cargo de la Especialización en Terapias con Geometría Sagrada. Además, acompaña procesos de transformación con esencias florales, sonoterapia con diapasones y como Guía de Transformación Consciente.', ig: ['patrilunaviajera'] },
  { nombre: 'Javier Stocco', rol: 'Construcciones y Armonización de Espacios', img: '/img/formador-javier-stocco-800.webp',
    lugar: 'Buenos Aires, Argentina', texto: 'Javier es arquitecto y formador en los pilares de Construcciones y Armonización de Espacios. Además, lleva adelante un proyecto de Oráculo de Geometría Sagrada.', ig: ['espacioconsciente.369'] },
  { nombre: 'Silvia Gagliesi Lund', rol: 'Armonización de Espacios', img: '/img/formador-silvia-glagliessi-800.webp',
    lugar: 'Pinamar, Argentina', texto: 'Silvia es arquitecta y artista, formadora y mentora en Armonización de Espacios. Une arquitectura, arte y Geometría Sagrada: entiende que el espacio que habitamos refleja nuestro momento interior, y que armonizarlo es también una forma de conocernos.', ig: ['amareljuego', 'arquitecta.silviagagliessi'] },
  { nombre: 'Liliana Colman', rol: 'Construcciones', img: '/img/formador-liliana-colman-800.webp',
    lugar: 'Lanús Oeste, Argentina', texto: 'Liliana es formadora en el pilar de Construcciones: Sólidos Platónicos, Estrella Madre y Vector Equilibrio. Además, aplica en lo cotidiano la filosofía de la Geometría Sagrada y la comparte desde su propia experiencia.' },
  { nombre: 'Marisa Balducci', rol: 'Trazos', img: '/img/formador-marisa-balducci-800.webp',
    lugar: 'Girona, España', texto: 'Marisa es formadora en el pilar de Trazos y acompaña a estudiantes de la Formación. Además, pinta mandalas, une los trazos de Geometría Sagrada con la música y da talleres presenciales.', ig: ['marisabalducci'] },
  { nombre: 'Zunilda Brussa', rol: 'Construcciones', img: '/img/formador-zunilda-brussa-800.webp',
    lugar: 'San Justo, Argentina', texto: 'Zunilda es formadora en el pilar de Construcciones. Además, brinda encuentros y experiencias donde la Geometría Sagrada, la respiración y el movimiento consciente se integran para despertar la curiosidad, descubrir conexiones y nuevas maneras de mirar.', ig: ['zunildabrussa'] },
  { nombre: 'Marcela Corti', rol: 'Trazos', img: '/img/formador-marcela-corti-800.webp',
    lugar: 'Escobar, Argentina', texto: 'Marcela es formadora en el pilar de Trazos y formadora auxiliar en las clases de acompañamiento. Además, trabaja con una terapia que mueve la energía que se estancó en el cuerpo por emociones que nos condicionan.', ig: ['marcelacuario'] },
  { nombre: 'Graciela Castro', rol: 'Trazos', img: '/img/formador-graciela-castro-800.webp',
    lugar: 'Ciudad Madero, Argentina', texto: 'Graciela es formadora en el pilar de Trazos. Acompaña a estudiantes de la Formación, da clases del curso de Trazos e integra el equipo de Admisión. Además, es terapeuta, trabaja con ángeles, da sesiones de Reiki y clases particulares de Geometría Sagrada, y cursos presenciales y online.', ig: ['gadla_terapias'] },
  // Sin foto todavía (pedidas a Nadia el 03/12). Pilares confirmados por Pablo el 03/12.
  { nombre: 'Nancy Pujadas', rol: 'Armonización de Espacios', img: '/img/formador-nancy-pujadas-800.webp',
    lugar: 'Adrogué, Argentina', texto: 'Nancy es formadora en el pilar de Armonización de Espacios y mentora de estudiantes de Armonización. Acompaña en cada paso a quienes empiezan.' },
  { nombre: 'Sandra Oliva Pires', rol: 'Medicina de las Formas', img: '/img/formador-sandra-oliva-pires-800.webp',
    lugar: 'San Antonio de Padua, Argentina', texto: 'Sandra es formadora en el pilar de Medicina de las Formas y mentora de estudiantes de la Especialización en Terapias. Además, es psicopedagoga y neuropsicóloga, y trabaja con consultantes de la tercera edad.' },
  { nombre: 'Romina Gayo Streinzer', rol: 'Construcciones', img: '/img/formador-romina-gayo-800.webp',
    lugar: 'Capilla del Monte, Argentina', texto: 'Romina es formadora en el pilar de Construcciones y acompaña a estudiantes de la Formación.' },
  { nombre: 'Natividad Ontivero González', rol: 'Trazos y Construcciones', img: '/img/formador-natividad-ontivero-gonzalez-800.webp',
    lugar: 'Sax, España', texto: 'Natividad es formadora en los pilares de Trazos y Construcciones.', ig: ['mandalamimundointerior'] },
];

const iniciales = (n: string) => n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export function FormadoresEquipo({ className = 'mt-10' }: { className?: string }) {
  const [abierto, setAbierto] = useState<string | null>(null);
  return (
    // Filas centradas: con 12 personas quedan 6 arriba y 6 abajo.
    <ul className={`${className} flex flex-wrap justify-center gap-x-4 gap-y-8`}>
      {formadoresEquipo.map((p, i) => (
        <li key={p.nombre} data-rv className="rv eq-card group w-[calc((100%-1rem)/2)] sm:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-5rem)/6)]" style={{ ['--d' as string]: `${i * 70}ms` }}>
          <div className="aspect-[4/5] overflow-hidden rounded-[16px] bg-[#eee]">
            {p.img
              ? <img src={p.img} alt={p.nombre} loading="lazy" className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] group-hover:grayscale-0" />
              : <div className="flex h-full w-full items-center justify-center bg-[#094372] font-display text-[clamp(28px,3vw,44px)] font-semibold tracking-[-0.02em] text-white" aria-hidden>{iniciales(p.nombre)}</div>}
          </div>
          {p.texto ? (
            <>
              <button type="button" onClick={() => setAbierto(abierto === p.nombre ? null : p.nombre)} aria-expanded={abierto === p.nombre} aria-controls={`fe-${i}`}
                className="mt-3 flex w-full items-start justify-between gap-2 text-left">
                <span>
                  <span className="block font-display text-[16px] font-semibold leading-tight text-ink">{p.nombre}</span>
                  {p.rol && <span className="mt-1 block text-[13px] leading-snug text-ink-2">{p.rol}</span>}
                </span>
                <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#094372] text-white"><ChevronDown size={18} className={`transition-transform duration-300 ${abierto === p.nombre ? 'rotate-180' : ''}`} aria-hidden /></span>
              </button>
              <div id={`fe-${i}`} className="grid transition-[grid-template-rows] duration-500" style={{ gridTemplateRows: abierto === p.nombre ? '1fr' : '0fr' }} inert={abierto !== p.nombre}>
                <div className="overflow-hidden text-[15px] leading-relaxed text-ink-2">
                  <p className="mono pt-4 text-[12px] text-accent-ink">{p.lugar}</p>
                  <p className="mt-2">{p.texto}</p>
                  {p.ig?.map((u) => <a key={u} href={`https://www.instagram.com/${u}/`} target="_blank" rel="noopener" aria-label={`Instagram de ${p.nombre}: ${u}`} className="mt-3 flex items-start gap-1.5 text-[12px] font-medium leading-[18px] tracking-tight text-ink underline underline-offset-4"><IconoRed red="Instagram" size={18} /><span className="min-w-0 break-all">@{u}</span></a>)}
                </div>
              </div>
            </>
          ) : (
            <>
              <p className="mt-3 font-display text-[16px] font-semibold leading-tight text-ink">{p.nombre}</p>
              {p.rol && <p className="mt-1 text-[13px] leading-snug text-ink-2">{p.rol}</p>}
            </>
          )}
        </li>
      ))}
    </ul>
  );
}
