// Lo que se ve online en /ingresar/ y /academia/ mientras la plataforma nueva no está abierta (ver PLATAFORMA_ABIERTA en App.tsx).
import { ArrowRight } from 'lucide-react';

export default function PlataformaCerrada() {
  return (
    <section className="wrap flex min-h-[70svh] flex-col items-center justify-center py-[var(--section-y)] text-center">
      <h1 className="font-display text-[clamp(30px,4vw,56px)] font-medium leading-tight tracking-[-0.03em] text-ink">Tus cursos siguen en la plataforma de siempre</h1>
      <p className="mt-5 max-w-[48ch] text-reading leading-relaxed text-ink-2">Estamos preparando una nueva. Por ahora, entrá como siempre.</p>
      <a href="https://espaciodegeometriasagrada.com/acceso/" className="btn btn-primary mt-8">Entrar a mis cursos <ArrowRight size={18} aria-hidden /></a>
    </section>
  );
}
