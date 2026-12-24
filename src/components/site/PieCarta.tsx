// Pie para cartas de venta y embudos (Pablo, 24/12/2026): se ve como el de la web, sin los links de navegación.
import { ArrowUpRight } from 'lucide-react';
import { footer, legales, links, redes } from '../../content';
import { abrirCookies } from '../../lib/medicion';
import { IconoRed, type Red } from './IconoRed';

export function PieCarta() {
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap overflow-hidden pb-6 pt-14 lg:pt-16">
        {/* Logo de un lado, contacto del otro y el acceso en el medio. Los botones de arrepentimiento y baja
            están en el pie de la web (Pablo los sacó de acá, 24/12/2026). */}
        <div className="grid items-center gap-10 text-center lg:grid-cols-[1fr_auto_1fr] lg:text-left">
          <div>
            <img src="/img/logo.webp" alt="Espacio de Geometría Sagrada" width={220} height={68} className="mx-auto h-11 w-auto brightness-0 invert lg:mx-0" />
            <p className="mx-auto mt-5 max-w-[38ch] text-[17px] leading-relaxed text-paper/70 lg:mx-0">{footer.comunidad}</p>
          </div>
          <a href={links.acceso} className="btn btn-primary justify-self-center">Acceso estudiantes <ArrowUpRight size={18} aria-hidden /></a>
          <div className="lg:text-right">
            <ul className="flex flex-wrap justify-center gap-2 lg:justify-end">
              {redes.map((r) => <li key={r.label}><a href={r.href} target="_blank" rel="noopener" aria-label={r.label} title={r.label} className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-[var(--accent)] hover:text-[#094372]"><IconoRed red={r.label as Red} size={20} /></a></li>)}
            </ul>
            <p className="mt-4 text-[15px] leading-relaxed text-paper/70"><a href={`mailto:${footer.email}`} className="break-all underline underline-offset-4">{footer.email}</a><br />{footer.horario}</p>
          </div>
        </div>
        <p className="mt-12 select-none text-center lg:text-left whitespace-nowrap font-display font-bold leading-[0.92] tracking-[-0.04em]" style={{ fontSize: 'clamp(18px, 5.4vw, 76px)' }} aria-hidden="true">compartir y multiplicar</p>
        <div className="mt-6 flex flex-col gap-3 border-t border-paper/15 pt-5 text-[14px] text-paper/55 lg:flex-row lg:items-center lg:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {legales.map((l) => <li key={l.label}><a href={l.href} target="_blank" rel="noopener" className="hover:underline">{l.label}</a></li>)}
            <li><button type="button" onClick={abrirCookies} className="font-sans hover:underline">Cookies</button></li>
          </ul>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
