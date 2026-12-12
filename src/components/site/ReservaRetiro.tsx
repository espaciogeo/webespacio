// Reserva del retiro de Uruguay: precio de hoy y etapas (desde la planilla), cantidad de personas,
// país y forma de pago. Uruguay y Argentina: datos para transferir y después el formulario de GHL.
// Otros países: link de pago de GHL (un pago o cuotas) y después el formulario. Pasado del bloque de GHL (10/12/2026).
import { FormContacto } from './FormContacto';
import { FORM_RETIRO } from '../../content/formularios';
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Minus, Plus } from 'lucide-react';

export const SHEET_API = 'https://script.google.com/macros/s/AKfycbw8r3EKFhAD99Y2ETFrwEmCcclQ-vVhsVv05K8wHCecod3T-1ZZsG_8DXVlwnmq7KPn/exec';
// Inscripción después de pagar: formulario propio desde el 12/12/2026 (antes encuesta de FunnelUp Otcelj4tlmRRNkd0B0Ry).
const PAGO_1 = 'https://api.funnelup.io/payment-link/6b1b1f9da7530328f08358be';
const PAGO_CUOTAS = 'https://api.funnelup.io/payment-link/6b1b2012a7530328f08358c0';
const MAIL = 'info@espaciodegeometriasagrada.com';
const RECARGO = 0.1;
const DESCUENTO = 0.05;
const DESCUENTO_DESDE = 4;
const DATOS: Record<'UY' | 'AR', [string, string][]> = {
  UY: [['Institución', 'PREX (cuenta en US$)'], ['Titular', 'Alicia Zuliani'], ['Número de cuenta', '23798788']],
  AR: [['Institución', 'PREX'], ['Alias', 'ESPACIOGEO.ARG.PREX'], ['Titular', 'Pablo Eduardo Pettinaroli'], ['CUIT', '20306509978']],
};

export type Etapa = { etapa: string; valor: number; fechaLimite: string | null; cuposAcumulados: number | string; planDePagos?: string };
// Respaldo si la planilla no responde (pestaña Web al 10/12/2026).
export const ETAPAS_RESPALDO: Etapa[] = [
  { etapa: 'Preventa 1', valor: 430, fechaLimite: '30/09/2026', cuposAcumulados: 10, planDePagos: '3 pagos' },
  { etapa: 'Preventa 2', valor: 470, fechaLimite: '20/10/2026', cuposAcumulados: 20, planDePagos: '3 pagos' },
  { etapa: 'Preventa 3', valor: 530, fechaLimite: '31/12/2026', cuposAcumulados: 30, planDePagos: '3 pagos' },
  { etapa: 'Preventa 4', valor: 650, fechaLimite: '01/02/2027', cuposAcumulados: 'Hasta agotar', planDePagos: '3 pagos' },
  { etapa: 'Venta General', valor: 750, fechaLimite: '28/02/2027', cuposAcumulados: 'Hasta agotar', planDePagos: '1 pago' },
];

const finDelDia = (s: string | null) => {
  if (!s) return null;
  const p = String(s).split('/');
  if (p.length !== 3) return null;
  return new Date(+(p[2].length === 2 ? `20${p[2]}` : p[2]), +p[1] - 1, +p[0], 23, 59, 59);
};
export const ddmm = (s: string | null | undefined) => { const p = String(s || '').split('/'); return p.length >= 2 ? `${+p[0]}/${+p[1]}` : ''; };
const diaSiguiente = (s: string | null | undefined) => { const d = finDelDia(s ?? null); if (!d) return ''; const n = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1); return `${n.getDate()}/${n.getMonth() + 1}`; };
const esGeneral = (e: Etapa) => /general/i.test(e.etapa);
const cuotasDe = (e: Etapa) => { const n = parseInt(String(e.planDePagos || '1'), 10); return Number.isNaN(n) || n < 1 ? 1 : n; };
const usd = (n: number) => `U$D ${(Math.round(n * 100) / 100).toLocaleString('es-AR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const local = (n: number, m: string) => `$ ${Math.round(n).toLocaleString('es-AR')} ${m}`;

export function etapaActual(etapas: Etapa[], vendidos: number) {
  const hoy = new Date();
  return etapas.find((e) => { const l = finDelDia(e.fechaLimite); return (!l || hoy <= l) && (typeof e.cuposAcumulados !== 'number' || vendidos < e.cuposAcumulados); }) ?? etapas[etapas.length - 1];
}

// Etapas y cupos vendidos en vivo desde la planilla (los usa también la portada y "Todo lo que recibís").
export function useEtapas() {
  const [d, setD] = useState<{ etapas: Etapa[]; vendidos: number }>({ etapas: ETAPAS_RESPALDO, vendidos: 8 });
  useEffect(() => {
    let ok = true;
    fetch(SHEET_API).then((r) => r.json()).then((j) => { if (ok && j?.etapas?.length) setD({ etapas: j.etapas, vendidos: j.cuposVendidos || 0 }); }).catch(() => {});
    return () => { ok = false; };
  }, []);
  return { ...d, actual: etapaActual(d.etapas, d.vendidos) };
}

function useCotizaciones() {
  const [tc, setTc] = useState({ UYU: 41.3, ARS: 1550 });
  useEffect(() => {
    fetch('https://open.er-api.com/v6/latest/USD').then((r) => r.json()).then((j) => { if (j?.rates?.UYU) setTc((t) => ({ ...t, UYU: j.rates.UYU })); }).catch(() => {});
    fetch('https://api.bluelytics.com.ar/v2/latest').then((r) => r.json()).then((j) => { if (j?.blue?.value_sell) setTc((t) => ({ ...t, ARS: j.blue.value_sell })); }).catch(() => {});
  }, []);
  return tc;
}

function Opcion({ activa, onClick, children }: { activa: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={activa}
      className={`min-h-[56px] flex-1 basis-[200px] rounded-[14px] border-2 px-4 py-3 font-display text-reading font-bold transition-colors ${activa ? 'border-[#66CC99] bg-[#66CC99] text-[#094372]' : 'border-white bg-transparent text-white hover:bg-white/10'}`}>
      {children}
    </button>
  );
}

function Formulario({ titulo }: { titulo: string }) {
  const [abierto, setAbierto] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setAbierto(true)} className="btn mx-auto mt-6 flex w-full max-w-[380px] justify-center bg-[#66CC99] text-[#094372] hover:bg-white">{titulo}</button>
      {abierto && <div className="mt-6 rounded-[16px] bg-white p-6 text-left sm:p-8"><FormContacto name="Inscripción al retiro" fields={FORM_RETIRO} submit="Enviar inscripción" tipo="inscripcion-retiro" /></div>}
    </>
  );
}

export function ReservaRetiro() {
  const { etapas, actual } = useEtapas();
  const tc = useCotizaciones();
  const [personas, setPersonas] = useState(1);
  const [pais, setPais] = useState<'UY' | 'AR' | 'OT' | null>(null);
  const [plan, setPlan] = useState<'1' | 'C' | null>(null);
  const [copiado, setCopiado] = useState('');
  const general = etapas.find(esGeneral);
  const idx = etapas.indexOf(actual);

  const m = useMemo(() => {
    const desc = personas >= DESCUENTO_DESDE ? DESCUENTO : 0;
    const contado = actual.valor * personas * (1 - desc);
    const cuotas = cuotasDe(actual);
    const financiado = contado * (1 + RECARGO);
    return { contado, cuotas, financiado, cuota: financiado / cuotas };
  }, [actual, personas]);

  const copiar = (t: string) => { navigator.clipboard?.writeText(t).then(() => { setCopiado(t); setTimeout(() => setCopiado(''), 1500); }).catch(() => {}); };
  const tasa = pais === 'UY' ? { v: tc.UYU, m: 'UYU', n: 'pesos uruguayos' } : pais === 'AR' ? { v: tc.ARS, m: 'ARS', n: 'pesos argentinos' } : null;
  const paso = 'font-display text-h4 font-bold leading-tight tracking-[-0.02em] text-white';
  const num = 'mr-2 inline-grid h-8 w-8 place-items-center rounded-full bg-[#66CC99] align-middle text-[15px] text-[#094372]';

  const NOMBRE: Record<'UY' | 'AR' | 'OT', string> = { UY: 'Uruguay', AR: 'Argentina', OT: 'otro país' };
  const volver = () => { setPais(null); setPlan(null); };

  return (
    <div className="grid grid-cols-12 items-start gap-x-10 gap-y-10 text-white">
      {/* Izquierda: precio de hoy y etapas */}
      <div className="col-span-12 lg:col-span-6">
        <h2 className="font-display font-bold tracking-[-0.03em] text-white" style={{ fontSize: 'var(--fs-h2)', lineHeight: 1.02 }}>Reservá tu lugar</h2>
        <p className="mono mt-2 text-small uppercase tracking-[0.08em] text-[#66CC99]">{actual.etapa}</p>
        <div className="mt-6 rounded-[18px] bg-white px-6 py-7 text-[#094372]">
          <p className="text-small text-[#64748b]">Valor de tu entrada hoy</p>
          <p className="mt-1 font-display text-[clamp(40px,5vw,56px)] font-bold leading-none">{usd(actual.valor)}</p>
          {general && general !== actual && <p className="mt-2 text-body text-[#64748b]">Valor general: <s className="font-bold">{usd(general.valor)}</s></p>}
          {actual.fechaLimite && !esGeneral(actual) && <p className="mt-3 text-small font-bold text-[#66a37f]">Válido hasta el {ddmm(actual.fechaLimite)} o hasta agotar los lugares de esta etapa.</p>}
        </div>
        <div className="mt-4 grid gap-3">
          {etapas.slice(idx).map((e, i) => (
            <div key={e.etapa} className={`flex items-center justify-between gap-4 rounded-[14px] border-2 px-4 py-3 ${e === actual ? 'border-[#66CC99] bg-[#eafff4] text-[#094372]' : 'border-white/20 bg-white/10 text-white'}`}>
              <div>
                <p className="text-small font-bold">{e === actual ? 'HOY · ' : ''}{e.etapa}</p>
                <p className={`text-[13px] ${e === actual ? 'text-[#64748b]' : 'text-white/70'}`}>{e === actual ? (e.fechaLimite ? `hasta el ${ddmm(e.fechaLimite)}` : '') : `del ${diaSiguiente(etapas[idx + i - 1]?.fechaLimite)}${e.fechaLimite ? ` al ${ddmm(e.fechaLimite)}` : ''}`}</p>
              </div>
              <p className="font-display text-h4 font-bold">{usd(e.valor)}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-small text-white/70">Cada etapa vale hasta la fecha indicada o hasta agotar sus lugares, lo que ocurra primero.</p>
      </div>

      {/* Derecha: va cambiando según lo que se elige */}
      <div className="col-span-12 rounded-[22px] bg-white/10 p-6 sm:p-8 lg:col-span-6">
        {!pais ? (
          <>
            <div className="text-center">
              <p className={paso}><span className={num}>1</span>¿Cuántas personas inscribís?</p>
              <div className="mt-4 flex items-center justify-center gap-5">
                <button type="button" aria-label="Una persona menos" onClick={() => setPersonas((n) => Math.max(1, n - 1))} className="grid h-11 w-11 place-items-center rounded-full border-2 border-white text-white hover:bg-white hover:text-[#094372]"><Minus size={18} aria-hidden /></button>
                <span className="min-w-[2ch] font-display text-[32px] font-bold text-white">{personas}</span>
                <button type="button" aria-label="Una persona más" onClick={() => setPersonas((n) => Math.min(10, n + 1))} className="grid h-11 w-11 place-items-center rounded-full border-2 border-white text-white hover:bg-white hover:text-[#094372]"><Plus size={18} aria-hidden /></button>
              </div>
              <p className="mt-2 text-small text-[#66CC99]">{personas >= DESCUENTO_DESDE ? 'Descuento grupal del 5% aplicado' : 'Desde 4 personas tenés 5% de descuento (una sola persona gestiona el pago)'}</p>
            </div>
            <div className="mt-10 text-center">
              <p className={paso}><span className={num}>2</span>¿Desde dónde te inscribís?</p>
              <div className="mt-4 grid gap-3">
                <Opcion activa={false} onClick={() => setPais('UY')}>Uruguay</Opcion>
                <Opcion activa={false} onClick={() => setPais('AR')}>Argentina</Opcion>
                <Opcion activa={false} onClick={() => setPais('OT')}>Otro país</Opcion>
              </div>
            </div>
          </>
        ) : (
          <>
            <button type="button" onClick={volver} className="inline-flex min-h-[44px] items-center gap-2 text-small font-bold text-white/85 hover:text-white"><ArrowLeft size={16} aria-hidden /> Volver</button>
            <p className={`${paso} mt-2`}>{pais === 'OT' ? 'Pagá online' : 'Transferí y completá tu inscripción'}</p>
            <p className="mt-1 text-small text-white/75">Desde {NOMBRE[pais]} · {personas} {personas === 1 ? 'persona' : 'personas'}{personas >= DESCUENTO_DESDE ? ' · 5% de descuento' : ''}</p>
            <div className="mt-5 grid gap-3">
              <div className="rounded-[14px] bg-white p-4 text-[#334155]">
                <p className="font-bold text-[#094372]">Un solo pago</p>
                <p className="mt-2 flex justify-between gap-2 text-body"><span>Total</span><b className="text-[#094372]">{usd(m.contado)}</b></p>
                {tasa && <p className="flex justify-between gap-2 text-body"><span>En {tasa.n}</span><b className="text-[#094372]">{local(m.contado * tasa.v, tasa.m)}</b></p>}
              </div>
              {m.cuotas > 1 && (
                <div className="rounded-[14px] bg-white p-4 text-[#334155]">
                  <p className="font-bold text-[#094372]">En {m.cuotas} cuotas (10% de recargo)</p>
                  <p className="mt-2 flex justify-between gap-2 text-body"><span>Total con recargo</span><b className="text-[#094372]">{usd(m.financiado)}</b></p>
                  <p className="flex justify-between gap-2 text-body"><span>{m.cuotas} cuotas de</span><b className="text-[#094372]">{usd(m.cuota)}</b></p>
                  {tasa && <p className="flex justify-between gap-2 text-body"><span>1.ª cuota en pesos</span><b className="text-[#094372]">{local(m.cuota * tasa.v, tasa.m)}</b></p>}
                </div>
              )}
            </div>
            {m.cuotas > 1 && <p className="mt-2 text-[13px] italic text-white/70">Si pagás en cuotas, cada cuota se recalcula con la cotización del dólar del día en que la pagás.</p>}

            {pais !== 'OT' ? (
              <>
                <div className="mt-5 rounded-[14px] bg-[#eafff4] p-5 text-[#334155]">
                  <p className="font-bold text-[#094372]">Datos para transferir desde {NOMBRE[pais]}</p>
                  <dl className="mt-2">
                    {DATOS[pais].map(([k, v]) => (
                      <div key={k} className="flex items-center justify-between gap-3 border-b border-[#094372]/10 py-2 last:border-0">
                        <dt className="text-body">{k}</dt>
                        <dd className="flex items-center gap-2 text-right font-bold text-[#094372]">{v}
                          <button type="button" onClick={() => copiar(v)} aria-label={`Copiar ${k}`} className="grid h-8 w-8 flex-none place-items-center rounded-full border border-[#094372]/30 text-[#094372] hover:bg-white">{copiado === v ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}</button>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <p className="mt-3 text-[13px] italic text-white/70">Hacé la transferencia (el total o la primera cuota) y después completá el formulario con tus datos y el comprobante. Tu lugar queda confirmado cuando recibimos el pago.</p>
                <Formulario titulo="Ya transferí: completar inscripción" />
              </>
            ) : (
              <>
                <p className={`${paso} mt-8`}>¿Cómo querés pagar?</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <Opcion activa={plan === '1'} onClick={() => setPlan('1')}>Un solo pago<span className="block text-small font-normal">{usd(m.contado)}</span></Opcion>
                  {m.cuotas > 1 && <Opcion activa={plan === 'C'} onClick={() => setPlan('C')}>{m.cuotas} cuotas<span className="block text-small font-normal">{m.cuotas} × {usd(m.cuota)}</span></Opcion>}
                </div>
                {plan && (
                  <div className="mt-6 text-center">
                    {personas > 1 && <p className="text-[13px] italic text-white/70">El pago online es por persona: repetilo una vez por cada inscripto. Para grupos de 4 o más con descuento, escribinos a <a href={`mailto:${MAIL}`} className="underline text-white">{MAIL}</a>.</p>}
                    <a href={plan === '1' ? PAGO_1 : PAGO_CUOTAS} target="_blank" rel="noopener" className="btn mx-auto mt-4 flex w-full max-w-[380px] justify-center bg-white text-[#094372]">Ir al pago seguro <ArrowUpRight size={18} aria-hidden /></a>
                    <p className="mt-2 text-[13px] italic text-white/70">El pago se abre en una pestaña nueva. Cuando termines, volvé acá y completá tu inscripción.</p>
                    <Formulario titulo="Ya pagué: completar inscripción" />
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
