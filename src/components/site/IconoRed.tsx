// Iconitos de redes en trazo (lucide ya no trae los de marcas).
export type Red = 'Instagram' | 'Facebook' | 'YouTube' | 'TikTok';
export function IconoRed({ red, size = 20 }: { red: Red; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {red === 'Instagram' && <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.2 6.8h.01" /></>}
      {red === 'Facebook' && <path d="M17 3h-2.5A4.5 4.5 0 0 0 10 7.5V10H7v4h3v7h4v-7h3l1-4h-4V7.5a1 1 0 0 1 1-1h2z" />}
      {red === 'YouTube' && <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9 5 3-5 3z" /></>}
      {red === 'TikTok' && <path d="M14 3v11.5a4 4 0 1 1-4-4M14 3a5.5 5.5 0 0 0 5.5 5.5" />}
    </svg>
  );
}
