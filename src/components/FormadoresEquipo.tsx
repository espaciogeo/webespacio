// Formadoras y Formadores del equipo: misma caja que "Nuestro equipo" de Quiénes somos.
// Se usa en Quiénes somos, Formación profesional, Especialización en Terapias y Armonización de Espacios.
// Formadoras y Formadores del equipo. PILARES PROVISORIOS: Pablo pasa los reales.
export const formadoresEquipo = [
  { nombre: 'Patricia Altamir', rol: 'Trazos', img: '/img/formador-patricia-altamir-800.webp' },
  { nombre: 'Javier Stocco', rol: 'Construcciones', img: '/img/formador-javier-stocco-800.webp' },
  { nombre: 'Silvia Glagliessi', rol: 'Armonización de Espacios', img: '/img/formador-silvia-glagliessi-800.webp' },
  { nombre: 'Liliana Colman', rol: 'Medicina de las Formas', img: '/img/formador-liliana-colman-800.webp' },
  { nombre: 'Marisa Balducci', rol: 'Trazos', img: '/img/formador-marisa-balducci-800.webp' },
  { nombre: 'Zunilda Brussa', rol: 'Construcciones', img: '/img/formador-zunilda-brussa-800.webp' },
  { nombre: 'Marcela Corti', rol: 'Armonización de Espacios', img: '/img/formador-marcela-corti-800.webp' },
  { nombre: 'Graciela Castro', rol: 'Medicina de las Formas', img: '/img/formador-graciela-castro-800.webp' },
];

export function FormadoresEquipo({ className = 'mt-10' }: { className?: string }) {
  return (
    <ul className={`${className} grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-8`}>
      {formadoresEquipo.map((p, i) => (
        <li key={p.nombre} data-rv className="rv eq-card group" style={{ ['--d' as string]: `${i * 70}ms` }}>
          <div className="aspect-[4/5] overflow-hidden rounded-[16px] bg-[#eee]">
            <img src={p.img} alt={p.nombre} loading="lazy" className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.06] group-hover:grayscale-0" />
          </div>
          <p className="mt-3 font-display text-[16px] font-semibold leading-tight text-ink">{p.nombre}</p>
          <p className="mt-1 text-[13px] leading-snug text-ink-2">{p.rol}</p>
        </li>
      ))}
    </ul>
  );
}
