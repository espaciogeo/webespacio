// Micrositio temporal (Pablo, 24/12/2026): portada mínima + Club, Libro y Retiro en formato carta, mientras se prueba la web nueva.
//   · En la web de prueba se ve en /temporal/ y en las direcciones que terminan en /carta/.
//   · En el dominio se publica solo eso, con el proyecto aparte de la carpeta micrositio/ (ver micrositio/LEEME.md).
export const MICROSITIO = import.meta.env.VITE_MICROSITIO === '1';
export const INICIO = MICROSITIO ? '/' : '/temporal/';
export const MENU_TEMPORAL = [
  { label: 'Club', href: '/club-de-geometras/carta/' },
  { label: 'Libro', href: '/libro/carta/' },
  { label: 'Próximo retiro', href: '/formaciones/experiencias/retiro-maldonado-uruguay/carta/' },
];
export const esCarta = (ruta: string) => ruta.endsWith('/carta/');
