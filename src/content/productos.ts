// Catálogo de productos del checkout propio (/checkout/?p=ID). 12/12/2026.
// La función /api/pagar lee ESTA lista para crear el pago: el precio nunca sale del navegador.
// Cada producto tiene uno o más PRECIOS (ofertas). `base` es el precio normal.
//   Cambiar un precio = cambiar el número. Oferta nueva = otra línea en `precios`. Producto nuevo = copiar un bloque.
// Order bump = { producto, precio, texto } dentro de `bumps` del producto principal.
// Precio con `cada` = suscripción (se cobra todos los meses/años).
//   · Stripe (dólares/euros): se cobra todo junto en una sola pantalla (pago único + suscripción).
//   · Mercado Pago (pesos): Checkout Pro NO mezcla pago único con suscripción → en pesos el bump con suscripción
//     se cobra como PRIMER MES (pago único, junto con el producto). Después se lo invita a seguir con la suscripción
//     (PENDIENTE: automatización / mail para que continúe). Decisión de Pablo, 12/12/2026.
// Resaltados en `incluye` y en el `texto` de los bumps:
//   **texto** = negrita · __texto__ = negrita cursiva (negro) · [[texto]] = negrita cursiva azul (nombres de productos)
// Regiones: ar → pesos/Mercado Pago · usd → dólares/Stripe · eur → euros/Stripe (si hay precio en EUR).

export type Region = 'ar' | 'usd' | 'eur';
export type Moneda = 'ARS' | 'USD' | 'EUR';
export type Precio = { ARS?: number; USD?: number; EUR?: number; cada?: 'mes' | 'año' };
export type Bump = { producto: string; precio: string; texto?: string; textoAfuera?: string; nombre?: string; envioIncluido?: boolean }; // envioIncluido: producto físico con el envío ya dentro del precio; la dirección se pide después de pagar
export type Producto = {
  id: string;
  nombre: string;           // así aparece en el checkout y en el comprobante
  img: string;
  incluye: string[];
  precios: { base: Precio } & Record<string, Precio>;
  vuelta: string;           // página a la que vuelve después de pagar (aprobado). Puede ser un link externo (formulario).
  bumps?: Bump[];
  imgs?: string[];          // varias fotitos (ej.: pack de ebooks en un order bump)
  cuotas?: number;          // Mercado Pago: cuotas máximas (las "sin interés" dependen de la configuración de la cuenta)
  envio?: boolean;          // producto físico: el checkout pide provincia y código postal y suma el envío (content/envios.ts)
  detalle?: string;         // línea corta debajo del precio (ej.: "15 meses de Club · hasta 6 cuotas sin interés")
  primerMesAR?: boolean;    // suscripción sin link propio en Mercado Pago: en pesos se cobra el primer mes (pago único), como en los bumps
  cerrado?: boolean;        // no se vende: el checkout avisa y /api/pagar no cobra (en localhost se puede recorrer igual)
  linkAR?: string;          // link fijo de Mercado Pago para pesos (suscripciones o cuotas sin interés ya configuradas en MP)
};

// Después de pagar, el Club va a la bienvenida propia (21/12/2026; antes, Google Forms).
const CLUB_BIENVENIDA = (plan: string) => `/club-de-geometras/bienvenida/?plan=${plan}`;
// El plan se elige ANTES, en la página de venta del Club: el checkout llega con el plan fijo (sin selector).
const BUMP_EBOOKS: Bump = { producto: 'pack-3-ebooks', precio: 'base', texto: 'Llevate también los **3 ebooks**: [[7 Trazos de Geometría Sagrada]], [[Los secretos de los Sólidos Platónicos]] y [[Trazos de Círculos de Cosecha]].' };

// Datos para transferencia bancaria (vacío = no se muestra la opción). PENDIENTE: cargar cuando Pablo lo pida.
export const TRANSFERENCIA: Partial<Record<'ar' | 'eur', { titular: string; banco: string; cuenta: string; alias?: string; comprobante: string }>> = {};

export const PRODUCTOS: Record<string, Producto> = {
  'ebook-7-trazos': {
    id: 'ebook-7-trazos',
    nombre: 'Ebook 7 Trazos de Geometría Sagrada + 4 regalos',
    img: '/img/ebook-7-trazos-tapa.webp',
    incluye: [
      '**Ebook** [[7 Trazos de Geometría Sagrada]] (PDF, 45 páginas)',
      '**Ebook** [[Los secretos de los Sólidos Platónicos]]',
      '**Ebook** [[Trazos de Círculos de Cosecha]]',
      '**6 audios** [[Meditando con los Sólidos Platónicos]]',
      'Invitación a una __clase en vivo__ del [[Club de Geómetras]]',
    ],
    precios: { base: { ARS: 27000, USD: 27 } },
    vuelta: '/descarga/7-trazos-gs27/',
    bumps: [
      { producto: 'club-geometras', precio: 'oferta-ebook', texto: '**Clases en vivo** __todos los jueves con Monique__, __los 6 cursos de los 4 pilares__ y __la comunidad__. Precio especial solo por ahora, con tu ebook.' },
    ],
  },

  // Libro impreso: solo pesos y envíos dentro de Argentina (afuera se compra en Buscalibre).
  // Después de pagar, /pago-confirmado/?p=libro pide la dirección de envío.
  libro: {
    id: 'libro',
    nombre: 'Libro Geometría Sagrada',
    img: '/img/libro-800.webp',
    incluye: ['**1 ejemplar** de [[Geometría Sagrada]], 228 páginas', '__Regalos sorpresa__', '**Envío por Andreani** a todo el país. Después de pagar te pedimos la dirección'],
    precios: { base: { ARS: 35000 }, 'con-envio': { ARS: 45000, USD: 47 } }, // con-envio: sumado al workshop. ARS: a sucursal de Andreani. USD: a cualquier país, lo manda el Espacio (Pablo, 24/12/2026)
    envio: true,
    detalle: 'Envíos dentro de Argentina',
    vuelta: '/pago-confirmado/?p=libro',
  },

  // ---------- Club de Geómetras: 3 planes (mismos precios y links que la página del Club, 04/12/2026) ----------
  'club-clase': {
    id: 'club-clase',
    nombre: 'Club de Geómetras · una clase en vivo',
    img: '/img/regalo-club.webp',
    incluye: ['Una __clase en vivo__ del [[Club de Geómetras]], **un jueves a las 16 h** (Argentina)', 'Trazás __paso a paso con Monique__, con tu compás y tu papel', 'Si te gusta, seguís con el **mensual** o el **anual**'],
    precios: { base: { ARS: 27000, USD: 27 } },
    detalle: 'Pago único',
    vuelta: CLUB_BIENVENIDA('clase'),
    bumps: [BUMP_EBOOKS],
  },
  'club-geometras': {
    id: 'club-geometras',
    nombre: 'Club de Geómetras · mensual',
    img: '/img/regalo-club.webp',
    incluye: ['Trazás __en vivo con Monique__ **todos los jueves**, con grabación', 'Arrancás con [[Trazos I]] y **cada 2 meses** se habilita el siguiente curso de tu camino', '[[La Travesía]] de regalo el primer mes', '__Comunidad de geómetras__, grupo privado de WhatsApp', '**Cancelás cuando quieras**'],
    precios: {
      base: { ARS: 57000, USD: 57, cada: 'mes' },
      'oferta-ebook': { ARS: 47000, USD: 47, cada: 'mes' }, // order bump del ebook 7 Trazos (12/12/2026)
    },
    vuelta: CLUB_BIENVENIDA('mensual'),
    linkAR: 'https://mpago.la/2tVDGxs', // suscripción mensual en pesos ya creada en Mercado Pago (con link fijo no se pueden sumar bumps)
    bumps: [BUMP_EBOOKS],
  },
  // Oferta para quien acaba de comprar el ebook (página de descarga, 23/12/2026): mismo Club mensual a precio de ebook.
  'club-mensual-ebook': {
    id: 'club-mensual-ebook',
    nombre: 'Club de Geómetras · mensual',
    img: '/img/regalo-club.webp',
    incluye: ['Trazás __en vivo con Monique__ **todos los jueves**, con grabación', 'Arrancás con [[Trazos I]] y **cada 2 meses** se habilita el siguiente curso de tu camino', '[[La Travesía]] de regalo el primer mes', '__Comunidad de geómetras__, grupo privado de WhatsApp', '**Cancelás cuando quieras**'],
    precios: { base: { ARS: 47000, USD: 47, cada: 'mes' } },
    detalle: 'Precio especial por haber comprado tu eBook',
    vuelta: CLUB_BIENVENIDA('mensual'),
    primerMesAR: true,
  },
  'club-anual': {
    id: 'club-anual',
    nombre: 'Club de Geómetras · anual (15 meses)',
    img: '/img/regalo-club.webp',
    incluye: ['__Todo lo del plan mensual__, con [[La Travesía]] incluida', '__Los 6 cursos habilitados desde el primer día__', 'Seminario virtual en vivo [[Activando tu Campo de Potencial]] **de regalo**', '**3 meses extra sin costo**: 15 meses de Club, sin aumentos', '**Primeras 10 personas:** el libro [[Geometría Sagrada]] de regalo, con envío gratis'],
    precios: { base: { ARS: 597000, USD: 597 } },
    detalle: '15 meses de Club · Ahorrás un 30% · en Argentina, hasta 6 cuotas sin interés',
    vuelta: CLUB_BIENVENIDA('anual'),
    cuotas: 6, // pasa por el checkout (para poder sumar el bump); antes: link fijo mpago.li/24dUi9k
    bumps: [{ producto: 'mentoria-emprendimientos', precio: 'oferta-anual', texto: 'Para llevar __la Geometría Sagrada a tu trabajo o tu emprendimiento__. **Solo por hoy**, con tu plan anual.' }],
  },

  // Embudos (content/embudos.ts). Para venderlo: cerrado: false acá y estado: 'abierto' allá.
  'workshop-3-campos': {
    id: 'workshop-3-campos',
    nombre: 'Workshop Los 3 Campos · Geometría Sagrada para terapeutas',
    img: '/img/prog-camilla-800.webp',
    cerrado: true,
    incluye: [
      '**2 encuentros en vivo** por Zoom, de __2 horas cada uno__',
      '**La grabación** por __7 días__',
      '**eBooks** [[7 Trazos de Geometría Sagrada]] y [[Los secretos de los Sólidos Platónicos]]',
      '**6 audios** [[Meditando con los Sólidos Platónicos]]',
      '**Certificado de asistencia**, con un trabajo práctico y una entrevista final',
      '**Garantía:** si después del primer encuentro no es para vos, te devolvemos el 100%',
    ],
    precios: { base: { ARS: 47000, USD: 47 } }, // Preventa 1 (Pablo, 24/12/2026: 47 dólares). Edición de junio: $77.997 / USD 77
    vuelta: '/workshop/los-3-campos/gracias/',
    bumps: [{ producto: 'libro', precio: 'con-envio', envioIncluido: true, nombre: 'Libro Geometría Sagrada, con envío', texto: 'El libro impreso de Monique, **228 páginas**, __con el envío incluido a la sucursal de Andreani más cercana__.', textoAfuera: 'El libro impreso de Monique, **228 páginas**, __con el envío incluido a tu país__. Lo despachamos en **15 a 25 días**.' }],
  },

  // ---------- Productos que hoy se ofrecen solo como order bump ----------
  'pack-3-ebooks': {
    id: 'pack-3-ebooks',
    nombre: 'Pack de 3 ebooks',
    img: '/img/ebook-7-trazos-tapa.webp',
    imgs: ['/img/ebook-7-trazos-tapa.webp', '/img/ebook-solidos-tapa.webp', '/img/ebook-cosecha-tapa.webp'],
    incluye: ['**Ebook** [[7 Trazos de Geometría Sagrada]]', '**Ebook** [[Los secretos de los Sólidos Platónicos]]', '**Ebook** [[Trazos de Círculos de Cosecha]]'],
    precios: { base: { ARS: 27000, USD: 27 } },
    vuelta: '/descarga/7-trazos-gs27/', // la descarga del 7 Trazos ya tiene los 3 ebooks
  },
  'mentoria-emprendimientos': {
    id: 'mentoria-emprendimientos',
    nombre: 'Mentoría "Geometría Sagrada para potenciar tu emprendimiento"',
    img: '/img/regalo-club.webp',
    incluye: ['__Mentoría con Pablo__'],
    // Confirmado por Pablo (12/12/2026): normal USD 197 → oferta USD 107; pesos con la regla de siempre (USD 1 = $1.000).
    precios: { base: { ARS: 197000, USD: 197 }, 'oferta-anual': { ARS: 107000, USD: 107 } },
    vuelta: '/formaciones/mentoria-emprendimientos/',
  },
};

export const MONEDA: Record<Region, Moneda> = { ar: 'ARS', usd: 'USD', eur: 'EUR' };

export function regiones(p: Producto): Region[] {
  return (['ar', 'usd', 'eur'] as Region[]).filter((r) => p.precios.base[MONEDA[r]] != null);
}

// Bumps que se ofrecen en esa región. En pesos, una suscripción se ofrece como "primer mes" (pago único).
export function bumpsDe(p: Producto, region: Region) {
  return (p.bumps ?? []).flatMap((b) => {
    const prod = PRODUCTOS[b.producto];
    const precio = prod?.precios[b.precio];
    const monto = precio?.[MONEDA[region]];
    if (!prod || !precio || monto == null) return [];
    if (region === 'ar' && p.linkAR) return []; // pesos con link fijo de Mercado Pago: no se pueden sumar bumps
    const primerMes = region === 'ar' && !!precio.cada;
    const nombre = b.nombre ?? (primerMes ? `${prod.nombre.split(' · ')[0]} · primer ${precio.cada}` : prod.nombre);
    return [{ ...b, texto: region !== 'ar' && b.textoAfuera ? b.textoAfuera : b.texto, prod, nombre, monto, cada: primerMes ? undefined : precio.cada, primerMes, normal: prod.precios.base[MONEDA[region]] }];
  });
}

export function formatoPrecio(monto: number, moneda: Moneda, cada?: 'mes' | 'año') {
  const m = moneda === 'ARS' ? `$${monto.toLocaleString('es-AR')}` : `${moneda} ${monto.toLocaleString('es-AR')}`;
  return cada ? `${m} por ${cada}` : m;
}
