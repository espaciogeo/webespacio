// Barra del micrositio temporal: siempre arriba, con el acceso de estudiantes. El menú va solo en la portada; las cartas no llevan.
import { useEffect, useState } from 'react';
import { links } from '../../content';
import { useReady } from '../../lib/ready';
import { INICIO, MENU_TEMPORAL } from '../../lib/micrositio';

export function BarraTemporal({ menu }: { menu: boolean }) {
  const ready = useReady();
  const [solida, setSolida] = useState(false);
  useEffect(() => {
    const on = () => setSolida(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const item = 'flex min-h-[44px] items-center whitespace-nowrap rounded-full px-3 font-display text-[16px] font-medium text-ink-2 transition-colors hover:bg-ink/5 hover:text-ink lg:px-5 lg:text-[17px]';
  const lista = (cls: string) => <ul className={cls}>{MENU_TEMPORAL.map((m) => <li key={m.href}><a href={m.href} className={item}>{m.label}</a></li>)}</ul>;
  return (
    <header className="fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow] duration-500"
      style={{ transform: ready ? 'none' : 'translateY(-110%)', background: solida ? '#fff' : 'transparent', boxShadow: solida ? '0 1px 0 var(--line)' : undefined }}>
      <div className="wrap flex h-[72px] items-center justify-between gap-4 lg:h-20">
        <a href={INICIO} className="flex shrink-0 items-center" aria-label="Espacio de Geometría Sagrada, inicio">
          <img src="/img/logo.webp" alt="Espacio de Geometría Sagrada" width={220} height={68} className="h-8 w-auto sm:h-9 lg:h-10" />
        </a>
        {menu && <nav aria-label="Principal" className="hidden md:block">{lista('flex items-center gap-1')}</nav>}
        <a href={links.acceso} className="btn btn-ghost !min-h-[44px] whitespace-nowrap !px-4 !text-[14px] sm:!px-5 sm:!text-[15px]">Acceso estudiantes</a>
      </div>
      {menu && <nav aria-label="Principal" className="wrap pb-2 md:hidden">{lista('-mx-2 flex items-center justify-between')}</nav>}
    </header>
  );
}
