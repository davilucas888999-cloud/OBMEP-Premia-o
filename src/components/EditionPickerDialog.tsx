import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { OBMEP_ASSETS } from '../data/editions';
import { Edition } from '../types/obmep';
import { formatEditionStatus } from '../utils/editionUtils';

interface EditionPickerDialogProps {
  open: boolean;
  editions: Edition[];
  activeSlug: string | null;
  onClose: () => void;
  onSelectEdition: (slug: string) => void;
  onSelectHome: () => void;
}

const SWATCH_BG_CLASS: Record<string, string> = {
  '#A2C72E': 'bg-[#A2C72E]',
  '#DCDCDF': 'bg-[#DCDCDF]',
  '#A35E7F': 'bg-[#A35E7F]',
  '#9C6D44': 'bg-[#9C6D44]',
  '#14713B': 'bg-[#14713B]',
  '#F05A16': 'bg-[#F05A16]',
  '#A64133': 'bg-[#A64133]',
  '#00A5E6': 'bg-[#00A5E6]',
  '#F6DB17': 'bg-[#F6DB17]',
  '#1D3557': 'bg-[#1D3557]',
};

export function EditionPickerDialog({
  open,
  editions,
  activeSlug,
  onClose,
  onSelectEdition,
  onSelectHome,
}: EditionPickerDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      aria-labelledby="edition-picker-title"
      className="m-auto w-[min(94vw,38rem)] rounded-lg border border-[#E2E6E9] bg-white p-0 text-[#1A1A1A] shadow-xl"
    >
      <div className="flex items-center justify-between gap-4 border-b border-[#E2E6E9] px-5 py-4 sm:px-6">
        <div>
          <h2 id="edition-picker-title" className="font-display text-xl font-bold">
            Edições da OBMEP
          </h2>
          <p className="mt-0.5 text-sm text-[#4A4F55]">
            Selecione uma edição municipal de Abre Campo / MG
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar seletor de edições"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-[#4A4F55] transition-colors hover:bg-[#F3F5F6] hover:text-[#1A1A1A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1B365D] cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="max-h-[62vh] overflow-y-auto px-5 py-2 sm:px-6">
        {editions.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-base font-semibold text-[#1A1A1A]">
              Nenhuma edição cadastrada ainda
            </p>
            <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-[#4A4F55]">
              Assim que as edições de Abre Campo / MG forem cadastradas, elas aparecerão aqui para seleção rápida.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-[#E2E6E9]">
            {editions.map((edition) => {
              const isActive = activeSlug === edition.slug;
              const swatchClass = SWATCH_BG_CLASS[edition.tileColor] ?? 'bg-[#1D3557]';
              const symbolClass =
                edition.symbolVariant === 'light'
                  ? 'invert mix-blend-screen'
                  : 'mix-blend-multiply';

              return (
                <button
                  key={edition.slug}
                  type="button"
                  onClick={() => {
                    onSelectEdition(edition.slug);
                    onClose();
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`group flex min-h-[56px] w-full items-center justify-between gap-4 py-3 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1B365D] cursor-pointer ${
                    isActive ? 'text-[#1B365D]' : 'text-[#1A1A1A] hover:text-[#1B365D]'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`flex h-9 w-12 shrink-0 items-center justify-center rounded ${swatchClass}`}
                      aria-hidden="true"
                    >
                      <img
                        src={OBMEP_ASSETS.symbolLogo}
                        alt=""
                        referrerPolicy="no-referrer"
                        className={`h-6 w-6 object-contain ${symbolClass}`}
                      />
                    </span>
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-display text-base font-bold text-[#0A4D2A] group-hover:text-[#1B365D]">
                          {edition.displayLabel}
                        </span>
                        <span className="font-mono-tabular text-xs text-[#646B73]">
                          {edition.year}
                        </span>
                      </div>
                      <p className="text-xs text-[#646B73]">
                        {formatEditionStatus(edition.status)}
                        {isActive && ' · Aberta agora'}
                        {edition.awardees.length > 0 &&
                          ` · ${edition.awardees.length} ${
                            edition.awardees.length === 1 ? 'premiado' : 'premiados'
                          }`}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#646B73] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#1B365D]" />
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-[#E2E6E9] bg-[#F8F9FA] px-6 py-3.5">
        <button
          type="button"
          onClick={() => {
            onSelectHome();
            onClose();
          }}
          className="text-sm font-medium text-[#4A4F55] transition-colors hover:text-[#1A1A1A] hover:underline underline-offset-4 cursor-pointer"
        >
          Ir para a página inicial
        </button>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md px-3 py-1.5 text-sm font-medium text-[#1A1A1A] transition-colors hover:bg-[#E8ECEE] cursor-pointer"
        >
          Fechar
        </button>
      </div>
    </dialog>
  );
}
