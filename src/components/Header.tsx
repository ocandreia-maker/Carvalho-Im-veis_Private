import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onConsultClick: () => void;
}

const NAV_LINKS = [
  { href: '#acervo', label: 'Acervo' },
  { href: '#tour-virtual', label: 'Tour Virtual' },
  { href: '#curadoria', label: 'Curadoria' },
  { href: '#atendimento', label: 'Atendimento' },
];

export function Header({ onConsultClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#133A2B] focus:text-white focus:px-4 focus:py-2.5 focus:rounded-md focus:text-sm focus:font-medium"
      >
        Ir para o conteúdo principal
      </a>

      <header className="md:sticky md:top-0 z-40 bg-[#F8F8F6]/95 backdrop-blur-md border-b border-[#E2E2DC]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#"
            className="font-display text-2xl font-semibold tracking-tight text-[#141615] whitespace-nowrap shrink-0"
          >
            Carvalho Imóveis Private
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A504C]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-[#141615] hover:underline underline-offset-4 decoration-[#133A2B] transition-colors whitespace-nowrap shrink-0 py-2"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary CTA + Mobile toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onConsultClick}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 min-h-[40px] text-sm font-medium text-white bg-[#133A2B] rounded-md hover:bg-[#0D291E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Falar com Consultor
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="menu-mobile"
              aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E2E2DC] text-[#141615] bg-white hover:bg-[#EFEFEA] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav
            id="menu-mobile"
            aria-label="Menu móvel"
            className="md:hidden border-t border-[#E2E2DC] bg-[#F8F8F6] px-4 py-4 space-y-1"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center min-h-[44px] px-3 text-base font-medium text-[#141615] rounded-md hover:bg-[#EFEFEA]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onConsultClick();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 text-sm font-medium text-white bg-[#133A2B] rounded-md hover:bg-[#0D291E] transition-colors cursor-pointer"
              >
                Falar com Consultor
              </button>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
