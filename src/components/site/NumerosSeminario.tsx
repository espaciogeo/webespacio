// Los números del seminario para productores. Se carga recién cuando la persona deja sus datos (Pablo, 22/12/2026):
// no poner estos números en ningún otro lugar de la web.
import { useId, useState } from 'react';

const h2 = { fontSize: 'var(--fs-h2)', lineHeight: 1.02 } as const;
const NUMEROS = [
  { v: 'USD 200–250', l: 'valor de la entrada' },
  { v: '40 a 90', l: 'alumnos por edición' },
  { v: '~22', l: 'inscriptos para cubrir costos' },
  { v: '~USD 13.500', l: 'recaudación con 60 alumnos' },
];
// Dentro de la sección azul los colores de texto se invierten: la calculadora (caja blanca) vuelve a los colores normales.
const CLARO = { '--c-ink': '9 67 114', '--c-gray': '102 102 102', '--c-accent-ink': '28 117 79', '--ink': '#094372', '--ink-2': '#666666', '--ink-3': '#666666', '--hair': 'rgb(9 67 114 / 0.14)', '--line': 'rgb(9 67 114 / 0.12)', '--line-2': 'rgb(9 67 114 / 0.2)', color: '#094372' } as React.CSSProperties;

function Calculadora() {
  const [precio, setPrecio] = useState(225);
  const [alumnos, setAlumnos] = useState(60);
  const inversion = 4750;
  const usd = (n: number) => `USD ${n.toLocaleString('es-AR')}`;
  const id = useId();
  return (
    <div className="mx-auto max-w-[560px] rounded-[24px] bg-paper p-6 text-center sm:p-8" style={CLARO}>
      <h3 className="font-display text-[24px] font-semibold text-ink">Hacé tu cuenta</h3>
      <p className="mt-1 text-small text-ink-2">Elegí el valor de la entrada y mové la barra.</p>
      <div role="radiogroup" aria-label="Valor de la entrada" className="mt-5 flex flex-wrap justify-center gap-2">
        {[200, 225, 250].map((n) => (
          <button key={n} type="button" role="radio" aria-checked={precio === n} onClick={() => setPrecio(n)}
            className={`min-h-[44px] rounded-full px-5 text-body font-medium ring-1 transition-colors ${precio === n ? 'bg-ink text-paper ring-ink' : 'bg-paper text-ink ring-[var(--hair)] hover:ring-ink'}`}>USD {n}</button>
        ))}
      </div>
      <label htmlFor={id} className="mt-6 block text-body font-medium text-ink">Alumnos inscriptos: <output htmlFor={id} className="font-display text-[28px] font-bold">{alumnos}</output></label>
      <input id={id} type="range" min={40} max={90} step={1} value={alumnos} onChange={(e) => setAlumnos(Number(e.target.value))} className="mx-auto mt-3 block h-2 w-full max-w-[460px] cursor-pointer accent-[#094372]" style={{ accentColor: '#094372' }} />
      <dl className="mt-6 grid gap-3 sm:grid-cols-3">
        <div className="rounded-[16px] bg-[var(--paper-2)] p-3"><dt className="text-small text-ink-2">Recaudación</dt><dd className="font-display text-[20px] font-bold text-ink">{usd(precio * alumnos)}</dd></div>
        <div className="rounded-[16px] bg-[var(--paper-2)] p-3"><dt className="text-small text-ink-2">Inversión estimada</dt><dd className="font-display text-[20px] font-bold text-ink">{usd(inversion)}</dd></div>
        <div className="rounded-[16px] bg-[var(--paper-2)] p-3"><dt className="text-small text-ink-2">Margen</dt><dd className="font-display text-[20px] font-bold text-accent-ink">{usd(precio * alumnos - inversion)}</dd></div>
      </dl>
    </div>
  );
}

export default function NumerosSeminario() {
  return (
    <div className="fc-abre grid grid-cols-12 items-center gap-x-10 gap-y-10">
          <div className="col-span-12 lg:col-span-6">
            <p className="kicker text-paper/70">Los números del seminario</p>
            <h2 className="mt-3 max-w-[22ch] font-display font-medium tracking-[-0.03em] text-paper" style={h2}>Así se ve el negocio para vos antes de hablar de nada más</h2>
            <div className="mt-8 grid max-w-[560px] grid-cols-2 gap-3">
              {NUMEROS.map((n) => (
                <div key={n.l} className="rounded-[16px] bg-paper/10 px-4 py-4">
                  <p className="font-display text-[22px] font-bold leading-none text-paper">{n.v}</p>
                  <p className="mt-2 text-small text-paper/75">{n.l}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 max-w-[52ch] text-small text-paper/65">Estimación con una inversión total de producción de USD 4.500 a 5.000 (honorarios, viajes, alojamiento, sala y publicidad). Los valores finales se definen en el acuerdo.</p>
          </div>
          <div className="col-span-12 lg:col-span-6"><Calculadora /></div>
        </div>
  );
}

