// Formadoras y Formadores del equipo: misma caja que "Nuestro equipo" de Quiénes somos.
// Se usa en Quiénes somos, Formación profesional, Especialización en Terapias y Armonización de Espacios.
// Formadoras y Formadores del equipo. Pilares confirmados por Pablo el 03/12.
// Las que no tienen `img` todavía no mandaron foto: se muestra un recuadro azul con sus iniciales.
export const formadoresEquipo: { nombre: string; rol?: string; img?: string }[] = [
  { nombre: 'Patricia Altamir', rol: 'Medicina de las Formas', img: '/img/formador-patricia-altamir-800.webp' },
  { nombre: 'Javier Stocco', rol: 'Construcciones y Medicina de las Formas', img: '/img/formador-javier-stocco-800.webp' },
  { nombre: 'Silvia Glagliessi', rol: 'Armonización de Espacios', img: '/img/formador-silvia-glagliessi-800.webp' },
  { nombre: 'Liliana Colman', rol: 'Construcciones', img: '/img/formador-liliana-colman-800.webp' },
  { nombre: 'Marisa Balducci', rol: 'Trazos', img: '/img/formador-marisa-balducci-800.webp' },
  { nombre: 'Zunilda Brussa', rol: 'Construcciones', img: '/img/formador-zunilda-brussa-800.webp' },
  { nombre: 'Marcela Corti', rol: 'Trazos', img: '/img/formador-marcela-corti-800.webp' },
  { nombre: 'Graciela Castro', rol: 'Trazos', img: '/img/formador-graciela-castro-800.webp' },
  // Sin foto todavía (pedidas a Nadia el 03/12). Pilares confirmados por Pablo el 03/12.
  { nombre: 'Nancy Pujadas', rol: 'Armonización de Espacios', img: '/img/formador-nancy-pujadas-800.webp' },
  { nombre: 'Sandra Oliva Pires', rol: 'Medicina de las Formas' },
  { nombre: 'Romina Gayo', rol: 'Construcciones', img: '/img/formador-romina-gayo-800.webp' },
  { nombre: 'Silvia Tasistro', rol: 'Asistente de programación', img: '/img/formador-silvia-tasistro-800.webp' },
  { nombre: 'Natividad Ontivero González', rol: 'Trazos y Construcciones', img: '/img/formador-natividad-ontivero-gonzalez-800.webp' },
];

const iniciales = (n: string) => n.split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase();

export function FormadoresEquipo({ className = 'mt-10' }: { className?: string }) {
  return (
    // Filas centradas: con 13 personas quedan 7 arriba y 6 abajo, la de abajo al centro.
    <ul className={`${className} flex flex-wrap justify-center gap-x-4 gap-y-8`}>
      {formadoresEquipo.map((p, i) => (
        <li key={p.nombre} data-rv className="rv eq-card group w-[calc((100%-1rem)/2)] sm:w-[calc((100%-3rem)/4)] lg:w-[calc((100%-6rem)/7)]" style={{ ['--d' as string]: `${i * 70}ms` }}>
          <div className="aspect-[4/5] overflow-hidden rounded-[16px] bg-[#eee]">
            {p.img
              ? <img src={p.img} alt={p.nombre} loading="lazy" className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] group-hover:grayscale-0" />
              : <div className="flex h-full w-full items-center justify-center bg-[#094372] font-display text-[clamp(28px,3vw,44px)] font-semibold tracking-[-0.02em] text-white" aria-hidden>{iniciales(p.nombre)}</div>}
          </div>
          <p className="mt-3 font-display text-[16px] font-semibold leading-tight text-ink">{p.nombre}</p>
          {p.rol && <p className="mt-1 text-[13px] leading-snug text-ink-2">{p.rol}</p>}
        </li>
      ))}
    </ul>
  );
}
