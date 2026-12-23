// Teléfono con selector de país: banderita + código, y al lado el número (Pablo, 22/12/2026).
// El país se adivina por la zona horaria del navegador y se puede cambiar. Se envía junto: "+54 11 2345 6789".
import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const PAISES: [string, string, string][] = [
  ['ar', 'Argentina', '54'], ['bo', 'Bolivia', '591'], ['br', 'Brasil', '55'], ['cl', 'Chile', '56'], ['co', 'Colombia', '57'], ['cr', 'Costa Rica', '506'],
  ['cu', 'Cuba', '53'], ['ec', 'Ecuador', '593'], ['sv', 'El Salvador', '503'], ['es', 'España', '34'], ['us', 'Estados Unidos', '1'], ['gt', 'Guatemala', '502'],
  ['hn', 'Honduras', '504'], ['mx', 'México', '52'], ['ni', 'Nicaragua', '505'], ['pa', 'Panamá', '507'], ['py', 'Paraguay', '595'], ['pe', 'Perú', '51'],
  ['pr', 'Puerto Rico', '1'], ['do', 'República Dominicana', '1'], ['uy', 'Uruguay', '598'], ['ve', 'Venezuela', '58'],
  ['de', 'Alemania', '49'], ['ad', 'Andorra', '376'], ['au', 'Australia', '61'], ['at', 'Austria', '43'], ['be', 'Bélgica', '32'], ['ca', 'Canadá', '1'],
  ['dk', 'Dinamarca', '45'], ['fi', 'Finlandia', '358'], ['fr', 'Francia', '33'], ['gr', 'Grecia', '30'], ['ie', 'Irlanda', '353'], ['il', 'Israel', '972'], ['it', 'Italia', '39'],
  ['jp', 'Japón', '81'], ['lu', 'Luxemburgo', '352'], ['no', 'Noruega', '47'], ['nz', 'Nueva Zelanda', '64'], ['nl', 'Países Bajos', '31'], ['pl', 'Polonia', '48'],
  ['pt', 'Portugal', '351'], ['gb', 'Reino Unido', '44'], ['cz', 'República Checa', '420'], ['ro', 'Rumania', '40'], ['se', 'Suecia', '46'], ['ch', 'Suiza', '41'],
];
const ZONA: [RegExp, string][] = [
  [/Argentina|Buenos_Aires/, 'ar'], [/La_Paz/, 'bo'], [/Sao_Paulo|Bahia|Fortaleza|Recife|Manaus|Belem|Cuiaba|Campo_Grande|Maceio|Porto_Velho/, 'br'], [/Santiago|Punta_Arenas/, 'cl'], [/Bogota/, 'co'],
  [/Costa_Rica/, 'cr'], [/Havana/, 'cu'], [/Guayaquil/, 'ec'], [/El_Salvador/, 'sv'], [/Madrid|Canary|Ceuta/, 'es'], [/New_York|Chicago|Denver|Phoenix|Los_Angeles|Detroit/, 'us'], [/Guatemala/, 'gt'],
  [/Tegucigalpa/, 'hn'], [/Mexico_City|Monterrey|Tijuana|Cancun|Merida|Hermosillo|Chihuahua|Mazatlan/, 'mx'], [/Managua/, 'ni'], [/Panama/, 'pa'], [/Asuncion/, 'py'], [/Lima/, 'pe'], [/Puerto_Rico/, 'pr'],
  [/Santo_Domingo/, 'do'], [/Montevideo/, 'uy'], [/Caracas/, 've'], [/Berlin/, 'de'], [/Paris/, 'fr'], [/Rome/, 'it'], [/Lisbon/, 'pt'], [/London/, 'gb'], [/Zurich/, 'ch'], [/Toronto|Vancouver/, 'ca'], [/Sydney|Melbourne/, 'au'],
];

export function Telefono({ name, className, required = true, alto = 'h-12' }: { name: string; className: string; required?: boolean; alto?: string }) {
  const [pais, setPais] = useState('ar');
  const [numero, setNumero] = useState('');
  useEffect(() => {
    const z = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
    const p = ZONA.find(([re]) => re.test(z))?.[1];
    if (p) setPais(p);
  }, []);
  const codigo = PAISES.find(([c]) => c === pais)![2];
  return (
    <span className="flex gap-2">
      <span className={`relative flex ${alto} flex-none items-center gap-2 rounded-[14px] bg-[var(--paper-2)] px-3 text-body text-ink ring-1 ring-[var(--hair)] focus-within:ring-2 focus-within:ring-[var(--ochre)]`}>
        <img src={`https://flagcdn.com/w40/${pais}.png`} alt="" width={24} height={16} className="h-4 w-6 rounded-[3px] object-cover" />
        <span className="whitespace-nowrap">+{codigo}</span><ChevronDown size={16} aria-hidden />
        <select value={pais} onChange={(e) => setPais(e.target.value)} aria-label="País de tu WhatsApp" className="absolute inset-0 h-full w-full cursor-pointer opacity-0">
          {PAISES.map(([c, n, k]) => <option key={c} value={c}>{n} (+{k})</option>)}
        </select>
      </span>
      <input type="tel" required={required} inputMode="tel" autoComplete="tel-national" value={numero} onChange={(e) => setNumero(e.target.value)} placeholder={pais === 'ar' ? 'Tu número, sin 0 ni 15' : 'Tu número'} pattern="[0-9 ()\-]{6,20}" title="Solo el número, sin el código de país" maxLength={20} aria-label="Tu número de WhatsApp" className={`${className} min-w-0`} />
      <input type="hidden" name={name} value={numero.trim() ? `+${codigo} ${numero.trim()}` : ''} />
    </span>
  );
}
