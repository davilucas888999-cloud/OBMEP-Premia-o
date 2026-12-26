import { MUNICIPALITY, OBMEP_ASSETS } from '../data/editions';
import { Edition } from '../types/obmep';
import { InstitutionalLogos } from './InstitutionalLogos';

interface FooterProps {
  editions: Edition[];
  onSelectHome: () => void;
  onSelectEdition: (slug: string) => void;
}

export function Footer({ editions, onSelectHome, onSelectEdition }: FooterProps) {
  const recentEditions = editions.slice(0, 5);

  return (
    <footer className="border-t border-[#E2E6E9] bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md space-y-4">
            <button
              type="button"
              onClick={onSelectHome}
              className="flex min-h-[44px] items-center gap-2.5 text-[#1A1A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] rounded-sm cursor-pointer"
            >
              <img
                src={OBMEP_ASSETS.symbolLogo}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="h-8 w-8 object-contain mix-blend-multiply"
              />
              <span className="font-display text-lg font-bold">
                OBMEP Abre Campo
              </span>
            </button>

            <p className="text-sm leading-relaxed text-[#646B73]">
              Portal de registro das edições de premiação da Olimpíada Brasileira de Matemática das Escolas Públicas no {MUNICIPALITY.fullLabel}.
            </p>

            <div className="pt-1">
              <InstitutionalLogos compact />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-14">
            {recentEditions.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-[#1A1A1A]">
                  Edições cadastradas
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {recentEditions.map((edition) => (
                    <li key={edition.slug}>
                      <a
                        href={`#/edicao/${edition.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onSelectEdition(edition.slug);
                        }}
                        className="inline-flex min-h-[36px] items-center text-sm text-[#4A4F55] transition-colors hover:text-[#1B365D] hover:underline underline-offset-4"
                      >
                        {edition.displayLabel} ({edition.year})
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="text-xs font-semibold text-[#1A1A1A]">Referência</h3>
              <ul className="mt-3 space-y-2 text-sm text-[#4A4F55]">
                <li>{MUNICIPALITY.cityHall}</li>
                <li>{MUNICIPALITY.educationDepartment}</li>
                <li>Somando novos talentos para o Brasil</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E2E6E9] pt-5 text-xs text-[#646B73]">
          Premiação Municipal da OBMEP · {MUNICIPALITY.fullLabel}
        </div>
      </div>
    </footer>
  );
}
