import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { IconoRed } from './site/IconoRed';

// Formadoras y Formadores del equipo: misma caja que "Nuestro equipo" de Quiénes somos.
// Se usa en Quiénes somos, Formación profesional, Especialización en Terapias y Armonización de Espacios.
// Formadoras y Formadores del equipo. Pilares confirmados por Pablo el 03/12.
// Las que no tienen `img` todavía no mandaron foto: se muestra un recuadro azul con sus iniciales.
// Lo que va entre ** se ve en azul y negrita: nombre, pilar y lo que tiene a cargo (Pablo, 24/12/2026).
// texto: la descripción que aprobó cada formador por Slack (15 al 21/12/2026). ig: sus cuentas de Instagram.
// Datos de base: https://docs.google.com/document/d/1qmpuDf4m1P5c5QS7TbQUWcTaM-SMTzAN2EhLwsqNIfs
export const formadoresEquipo: { nombre: string; rol?: string; img?: string; lugar?: string; texto?: string; ig?: string[] }[] = [
  { nombre: 'Patricia Altamir', rol: 'Medicina de las Formas', img: '/img/formador-patricia-altamir-800.webp',
    lugar: 'Cañada de Gómez, Argentina', texto: '**Patricia** es formadora en el pilar de **Medicina de las Formas**. Está a cargo de la **Especialización en Terapias con Geometría Sagrada**. Además, acompaña procesos de transformación con esencias florales, sonoterapia con diapasones y como Guía de Transformación Consciente.', ig: ['patrilunaviajera'] },
  { nombre: 'Javier Stocco', rol: 'Construcciones y Armonización de Espacios', img: '/img/formador-javier-stocco-800.webp',
    lugar: 'Buenos Aires, Argentina', texto: '**Javier** es arquitecto y formador en los pilares de **Construcciones** y **Armonización de Espacios**. Además, lleva adelante un proyecto de Oráculo de Geometría Sagrada.', ig: ['espacioconsciente.369'] },
  { nombre: 'Silvia Gagliesi Lund', rol: 'Armonización de Espacios', img: '/img/formador-silvia-glagliessi-800.webp',
    lugar: 'Pinamar, Argentina', texto: '**Silvia** es arquitecta y artista, formadora y mentora en **Armonización de Espacios**. Une arquitectura, arte y Geometría Sagrada: entiende que el espacio que habitamos refleja nuestro momento interior, y que armonizarlo es también una forma de conocernos.', ig: ['amareljuego', 'arquitecta.silviagagliessi'] },
  { nombre: 'Liliana Colman', rol: 'Construcciones', img: '/img/formador-liliana-colman-800.webp',
    lugar: 'Lanús Oeste, Argentina', texto: '**Liliana** es formadora en el pilar de **Construcciones**: Sólidos Platónicos, Estrella Madre y Vector Equilibrio. Además, aplica en lo cotidiano la filosofía de la Geometría Sagrada y la comparte desde su propia experiencia.' },
  { nombre: 'Marisa Balducci', rol: 'Trazos', img: '/img/formador-marisa-balducci-800.webp',
    lugar: 'Girona, España', texto: '**Marisa** es formadora en el pilar de **Trazos** y acompaña a estudiantes de la Formación. Además, pinta mandalas, une los trazos de Geometría Sagrada con la música y da talleres presenciales.', ig: ['marisabalducci'] },
  { nombre: 'Zunilda Brussa', rol: 'Construcciones', img: '/img/formador-zunilda-brussa-800.webp',
    lugar: 'San Justo, Argentina', texto: '**Zunilda** es formadora en el pilar de **Construcciones**. Además, brinda encuentros y experiencias donde la Geometría Sagrada, la respiración y el movimiento consciente se integran para despertar la curiosidad, descubrir conexiones y nuevas maneras de mirar.', ig: ['zunildabrussa'] },
  { nombre: 'Marcela Corti', rol: 'Trazos', img: '/img/formador-marcela-corti-800.webp',
    lugar: 'Escobar, Argentina', texto: '**Marcela** es formadora en el pilar de **Trazos** y formadora auxiliar en las **clases de acompañamiento**. Además, trabaja con una terapia que mueve la energía que se estancó en el cuerpo por emociones que nos condicionan.', ig: ['marcelacuario'] },
  { nombre: 'Graciela Castro', rol: 'Trazos', img: '/img/formador-graciela-castro-800.webp',
    lugar: 'Ciudad Madero, Argentina', texto: '**Graciela** es formadora en el pilar de **Trazos**. Acompaña a estudiantes de la Formación, da clases del **curso de Trazos** e integra el equipo de **Admisión**. Además, es terapeuta, trabaja con ángeles, da sesiones de Reiki y clases particulares de Geometría Sagrada, y cursos presenciales y online.', ig: ['gadla_terapias'] },
  // Sin foto todavía (pedidas a Nadia el 03/12). Pilares confirmados por Pablo el 03/12.
  { nombre: 'Nancy Pujadas', rol: 'Armonización de Espacios', img: '/img/formador-nancy-pujadas-800.webp',
    lugar: 'Adrogué, Argentina', texto: '**Nancy** es formadora en el pilar de **Armonización de Espacios** y **mentora de estudiantes de Armonización**. Acompaña en cada paso a quienes empiezan.' },
  { nombre: 'Sandra Oliva Pires', rol: 'Medicina de las Formas', img: '/img/formador-sandra-oliva-pires-800.webp',
    lugar: 'San Antonio de Padua, Argentina', texto: '**Sandra** es formadora en el pilar de **Medicina de las Formas** y mentora de estudiantes de la **Especialización en Terapias**. Además, es psicopedagoga y neuropsicóloga, y trabaja con consultantes de la tercera edad.' },
  { nombre: 'Romina Gayo Streinzer', rol: 'Construcciones', img: '/img/formador-romina-gayo-800.webp',
    lugar: 'Capilla del Monte, Argentina', texto: '**Romina** es formadora en el pilar de **Construcciones** y acompaña a estudiantes de la Formación.' },
  { nombre: 'Natividad Ontivero González', rol: 'Trazos y Construcciones', img: '/img/formador-natividad-ontivero-gonzalez-800.webp',
    lugar: 'Sax, España', texto: '**Natividad** es formadora en los pilares de **Trazos** y **Construcciones**.', ig: ['mandalamimundointerior'] },
];

const iniciales = (n: string) => n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

// Monique abre la lista en Formación y en las dos especializaciones, con la tarjeta del mismo tamaño que las demás (Pablo, 23/12/2026).
// En Quiénes somos no va: ya está arriba de todo. Texto tomado de su presentación de esa página.
const MONIQUE: Persona = { nombre: 'Monique Dumoulin', rol: 'Fundadora y Facilitadora Geómetra', img: '/img/equipo-monique-800.webp',
  texto: '**Monique** es arquitecta egresada de la Universidad de Buenos Aires y **Formadora Geómetra**. Desde hace más de 20 años trabaja en la misión de compartir y multiplicar este conocimiento, y en 2014 fundó el **Espacio de Geometría Sagrada**.' };
type Persona = (typeof formadoresEquipo)[number];
const Negrita = ({ t = '' }: { t?: string }) => <>{t.split('**').map((x, i) => (i % 2 ? <b key={i} className="font-bold text-ink">{x}</b> : x))}</>;
const Redes = ({ p }: { p: Persona }) => <>{p.ig?.map((u) => <a key={u} href={`https://www.instagram.com/${u}/`} target="_blank" rel="noopener" aria-label={`Instagram de ${p.nombre}: ${u}`} className="mt-3 flex items-start gap-1.5 text-[12px] font-medium leading-[18px] tracking-tight text-ink underline underline-offset-4 lg:text-[14px]"><IconoRed red="Instagram" size={18} /><span className="min-w-0 break-all">@{u}</span></a>)}</>;
const Foto = ({ p }: { p: Persona }) => (p.img
  ? <img src={p.img} alt={p.nombre} loading="lazy" className="h-full w-full object-cover object-[50%_25%] transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
  : <div className="flex h-full w-full items-center justify-center bg-[#094372] font-display text-[clamp(28px,3vw,44px)] font-semibold tracking-[-0.02em] text-white" aria-hidden>{iniciales(p.nombre)}</div>);

// En compu (Pablo, 22/12/2026): al tocar una tarjeta se abre a lo ancho y corre a las demás de su fila,
// apiladas a los costados. En celular el texto se despliega debajo de la foto.
export function FormadoresEquipo({ className = 'mt-10', nombres, conMonique }: { className?: string; nombres?: string[]; conMonique?: boolean }) {
  const [abierto, setAbierto] = useState<string | null>(null);
  const equipo = nombres ? nombres.map((n) => formadoresEquipo.find((p) => p.nombre === n)).filter((p): p is Persona => !!p) : formadoresEquipo;
  const gente = conMonique ? [MONIQUE, ...equipo] : equipo;
  const n = conMonique ? 7 : 6; // tarjetas por fila
  const filas = Array.from({ length: Math.ceil(gente.length / n) }, (_, k) => gente.slice(k * n, (k + 1) * n));
  return (
    <div className={`fe-cont ${className} flex flex-wrap justify-center gap-x-4 gap-y-8 lg:block lg:space-y-8`}>
      {filas.map((fila, k) => {
        const sel = fila.findIndex((p) => p.nombre === abierto);
        const hay = sel >= 0;
        return (
          <ul key={k} className={`fe-fila contents lg:flex lg:justify-center ${hay ? 'hay' : ''}`} style={{ ['--n' as string]: n }}>
            {fila.map((p, i) => {
              const on = i === sel, id = `fe-${k}-${i}`;
              const tocar = () => setAbierto(on ? null : p.nombre);
              return (
                <li key={p.nombre} className={`fe-card w-[calc((100%-1rem)/2)] sm:w-[calc((100%-3rem)/4)] ${on ? 'on' : ''}`} style={{ zIndex: on ? 20 : 10 - Math.abs(i - (hay ? sel : i)) }}>
                  <div data-rv className="rv eq-card group" style={{ ['--d' as string]: `${i * 70}ms` }}>
                    <div className="fe-caja">
                      <button type="button" onClick={tocar} aria-expanded={on} aria-label={`${p.nombre}: ${on ? 'cerrar' : 'ver más'}`} className="fe-foto block aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-[#eee]"><Foto p={p} /></button>
                      <div className="fe-panel hidden lg:block" inert={!on}>
                        <div className="fe-texto">
                          <button type="button" onClick={tocar} aria-label="Cerrar" className="float-right grid h-9 w-9 place-items-center rounded-full bg-[#094372] text-white"><ChevronDown size={18} className="rotate-90" aria-hidden /></button>
                          <p className="font-display text-[24px] font-bold leading-tight tracking-[-0.02em] text-ink">{p.nombre}</p>
                          {p.rol && <p className="mt-1 text-[15px] font-bold text-ink">{p.rol}</p>}
                          {p.lugar && <p className="mono mt-3 text-[12px] text-accent-ink">{p.lugar}</p>}
                          <p className="mt-3 text-[16px] leading-relaxed text-ink-2"><Negrita t={p.texto} /></p>
                          <Redes p={p} />
                        </div>
                      </div>
                    </div>
                    <div className="fe-pie">
                      <button type="button" onClick={tocar} aria-expanded={on} aria-controls={id} className="mt-3 flex w-full items-start justify-between gap-2 text-left">
                        <span>
                          <span className="block font-display text-[16px] font-semibold leading-tight text-ink">{p.nombre}</span>
                          {p.rol && <span className="mt-1 block text-[13px] leading-snug text-ink-2">{p.rol}</span>}
                        </span>
                        <span className="grid h-8 w-8 flex-none place-items-center rounded-full bg-[#094372] text-white"><ChevronDown size={18} className={`transition-transform duration-300 lg:-rotate-90 ${on ? 'rotate-180' : ''}`} aria-hidden /></span>
                      </button>
                    </div>
                    <div id={id} className="grid transition-[grid-template-rows] duration-500 lg:hidden" style={{ gridTemplateRows: on ? '1fr' : '0fr' }} inert={!on}>
                      <div className="overflow-hidden text-[15px] leading-relaxed text-ink-2">
                        <p className="mono pt-4 text-[12px] text-accent-ink">{p.lugar}</p>
                        <p className="mt-2"><Negrita t={p.texto} /></p>
                        <Redes p={p} />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        );
      })}
    </div>
  );
}
