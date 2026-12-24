// Textos legales (24/12/2026). Reemplazan a los importados de WordPress en estas tres páginas.
import terminos from './legales/terminos.html?raw';
import privacidad from './legales/privacidad.html?raw';
import responsabilidad from './legales/responsabilidad.html?raw';

export const LEGALES: Record<string, { titulo: string; fecha: string; html: string }> = {
  '/descargo-de-responsabilidad/': { titulo: 'Términos y condiciones, descargo de responsabilidad y aviso legal', fecha: '24 de diciembre de 2026', html: terminos },
  '/politica-de-privacidad/': { titulo: 'Política de privacidad y protección de datos', fecha: '24 de diciembre de 2026', html: privacidad.replace('<h2>5. Cookies', '<h2 id="cookies">5. Cookies') },
  '/responsabilidad-empresarial/': { titulo: 'Responsabilidad empresarial', fecha: '5 de marzo de 2024', html: responsabilidad },
};
