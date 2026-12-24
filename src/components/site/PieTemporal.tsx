// Pie del micrositio temporal y de las cartas: redes, acceso y links chicos. Sin navegación (Pablo, 24/12/2026).
import { ArrowUpRight } from 'lucide-react';
import { footer, legales, links, redes } from '../../content';
import { abrirCookies } from '../../lib/medicion';
import { IconoRed, type Red } from './IconoRed';

const CHICOS = [...legales, { label: 'Botón de arrepentimiento', href: '/arrepentimiento/' }, { label: 'Botón de baja de servicio', href: '/arrepentimiento/?pedido=baja' }];

export function PieTemporal() {
  return (
    <footer className="relative z-10 bg-ink text-paper">
      <div className="wrap pb-6 pt-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <ul className="flex flex-wrap justify-center gap-2">
            {redes.map((r) => <li key={r.label}><a href={r.href} target="_blank" rel="noopener" aria-label={r.label} title={r.label} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-[var(--accent)] hover:text-[#094372]"><IconoRed red={r.label as Red} size={20} /></a></li>)}
          </ul>
          <a href={links.acceso} className="btn btn-primary">Acceso estudiantes <ArrowUpRight size={18} aria-hidden /></a>
        </div>
        <div className="mt-8 flex flex-col items-center gap-3 border-t border-paper/15 pt-5 text-center text-[14px] text-paper/70 lg:flex-row lg:justify-between lg:text-left">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1 lg:justify-start">
            {CHICOS.map((l) => <li key={l.label}><a href={l.href} className="inline-block py-1.5 hover:underline">{l.label}</a></li>)}
            <li><button type="button" onClick={abrirCookies} className="py-1.5 font-sans hover:underline">Cookies</button></li>
            <li><a href={`mailto:${footer.email}`} className="inline-block break-all py-1.5 hover:underline">{footer.email}</a></li>
          </ul>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
