import Link from 'next/link';
import { getWhatsAppUrl } from '@/config/data';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-paper-light px-4 font-sans text-ink-black">
      <div className="text-center max-w-2xl flex flex-col items-center">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-secondary mb-3">
          Erro 404
        </span>
        <h1 className="font-serif text-8xl md:text-9xl font-bold mb-4 text-ink-black">404</h1>
        <div className="w-16 h-[2px] rose-gradient-line mb-6" aria-hidden="true" />
        <h2 className="font-sans text-2xl md:text-3xl font-medium mb-6 uppercase tracking-wider text-ink-black">
          Página não encontrada
        </h2>
        <p className="font-sans font-light text-ink-secondary text-sm md:text-base leading-relaxed tracking-wide mb-10 max-w-md mx-auto">
          A página que você está procurando não existe, foi movida ou está temporariamente
          indisponível.
        </p>

        <div className="flex flex-col md:flex-row gap-4">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-ink-black text-white px-8 py-4 font-sans text-xs uppercase tracking-widest font-bold hover:bg-ink-hover transition-colors whitespace-nowrap"
          >
            Voltar para o início
          </Link>
          <a
            href={getWhatsAppUrl('Olá, encontrei um link quebrado no seu site.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-black/25 text-ink-black px-8 py-4 font-sans text-xs uppercase tracking-widest font-bold hover:border-ink-black hover:bg-ink-black hover:text-white transition-colors whitespace-nowrap"
          >
            Reportar Erro (WhatsApp)
          </a>
        </div>
      </div>
    </div>
  );
}
