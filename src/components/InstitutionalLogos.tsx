import { INSTITUTIONAL_LOGOS, MUNICIPALITY } from '../data/editions';

interface InstitutionalLogosProps {
  compact?: boolean;
}

export function InstitutionalLogos({ compact = false }: InstitutionalLogosProps) {
  const heightClass = compact ? 'h-14 sm:h-16' : 'h-16 sm:h-20';
  const boxPadding = compact ? 'px-3 py-2' : 'px-4 py-2.5';

  return (
    <div className="flex flex-wrap items-center gap-4 sm:gap-6">
      {INSTITUTIONAL_LOGOS.prefeitura ? (
        <div className="flex items-center gap-3">
          <img
            src={INSTITUTIONAL_LOGOS.prefeitura}
            alt={MUNICIPALITY.cityHall}
            referrerPolicy="no-referrer"
            className={`${heightClass} w-auto object-contain mix-blend-multiply`}
          />
          {!compact && (
            <div className="leading-tight">
              <span className="block text-xs font-semibold text-[#1A1A1A] sm:text-sm">
                Prefeitura Municipal
              </span>
              <span className="block text-xs text-[#646B73]">
                Abre Campo · MG
              </span>
            </div>
          )}
        </div>
      ) : (
        <div
          className={`flex items-center rounded-md border border-dashed border-[#CDD3D8] bg-[#F8F9FA] ${boxPadding}`}
        >
          <div className="leading-tight">
            <span className="block text-[11px] font-semibold text-[#1A1A1A] sm:text-xs">
              Prefeitura Municipal
            </span>
            <span className="block text-[11px] text-[#646B73]">
              Abre Campo · MG
            </span>
          </div>
        </div>
      )}

      <span className="hidden h-12 w-px bg-[#E2E6E9] sm:block" aria-hidden="true" />

      {INSTITUTIONAL_LOGOS.secretaria ? (
        <img
          src={INSTITUTIONAL_LOGOS.secretaria}
          alt={MUNICIPALITY.educationDepartment}
          referrerPolicy="no-referrer"
          className={`${heightClass} w-auto object-contain mix-blend-multiply`}
        />
      ) : (
        <div
          className={`flex items-center rounded-md border border-dashed border-[#CDD3D8] bg-[#F8F9FA] ${boxPadding}`}
        >
          <div className="leading-tight">
            <span className="block text-[11px] font-semibold text-[#1A1A1A] sm:text-xs">
              Secretaria Municipal
            </span>
            <span className="block text-[11px] text-[#646B73]">
              de Educação
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
