import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { OBMEP_ASSETS } from '../data/editions';

interface HeaderProps {
  onNavigateHome: (sectionId?: string) => void;
  onOpenEditionPicker: () => void;
}

const NAV_LINKS = [
  { label: 'Edições', sectionId: 'edicoes' },
  { label: 'Prêmios', sectionId: 'categorias' },
  { label: 'Níveis', sectionId: 'niveis' },
  { label: 'Sobre', sectionId: 'sobre' },
] as const;

export function Header({ onNavigateHome, onOpenEditionPicker }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E6E9] bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick();
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-[#1A1A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 rounded-sm"
        >
          <img
            src={OBMEP_ASSETS.symbolLogo}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="h-7 w-7 object-contain mix-blend-multiply"
          />
          <span className="font-display text-lg font-bold tracking-tight">
            OBMEP Abre Campo
          </span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.sectionId}
              href={`#${item.sectionId}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.sectionId);
              }}
              className="whitespace-nowrap shrink-0 text-sm font-medium text-[#4A4F55] transition-colors hover:text-[#1A1A1A] hover:underline underline-offset-4 decoration-[#1B365D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenEditionPicker}
            className="hidden sm:inline-flex items-center justify-center whitespace-nowrap shrink-0 rounded-md bg-[#1B365D] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#142A49] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] focus-visible:ring-offset-2 cursor-pointer"
          >
            Selecionar edição
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-[#1A1A1A] transition-colors hover:bg-[#F3F5F6] md:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile collapsible navigation panel */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-[#E2E6E9] bg-white px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Navegação móvel" className="flex flex-col divide-y divide-[#E2E6E9]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.sectionId}
                href={`#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.sectionId);
                }}
                className="flex min-h-[44px] items-center text-sm font-medium text-[#1A1A1A] transition-colors hover:text-[#1B365D]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenEditionPicker();
            }}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#1B365D] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#142A49] cursor-pointer"
          >
            Selecionar edição
          </button>
        </div>
      )}
    </header>
  );
}
