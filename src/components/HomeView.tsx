import { INSTITUTIONAL_LOGOS, MUNICIPALITY, OBMEP_ASSETS } from '../data/editions';
import { Edition } from '../types/obmep';

interface HomeViewProps {
  editions: Edition[];
  onSelectEdition: (slug: string) => void;
}

const TILE_BG_CLASS: Record<string, string> = {
  '#A2C72E': 'bg-[#94C929]',
  '#DCDCDF': 'bg-[#DCDCDE]',
  '#A35E7F': 'bg-[#A6427C]',
  '#9C6D44': 'bg-[#B17436]',
  '#14713B': 'bg-[#08773B]',
  '#F05A16': 'bg-[#F85609]',
  '#A64133': 'bg-[#BD2F29]',
  '#00A5E6': 'bg-[#00A3EE]',
  '#F6DB17': 'bg-[#FFD80E]',
  '#1D3557': 'bg-[#003C8C]',
};

export function HomeView({ editions, onSelectEdition }: HomeViewProps) {
  return (
    <main className="flex min-h-screen w-full flex-col bg-white">
      {/* Top Curved Blue / Yellow / Ice-Blue Official Banner */}
      <section className="relative w-full overflow-hidden bg-[#EEF4FA]">
        {/* Desktop & Tablet curved background waves SVG (exact match to reference) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 212"
          preserveAspectRatio="none"
          className="pointer-events-none hidden h-full w-full sm:absolute sm:inset-0 sm:block"
        >
          <defs>
            <linearGradient id="topBlueGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#004496" />
              <stop offset="62%" stopColor="#003E8C" />
              <stop offset="100%" stopColor="#003273" />
            </linearGradient>
          </defs>

          {/* Main deep royal-blue left & center shape */}
          <path
            d="M0 0 L1085 0 C965 122, 795 198, 490 198 C280 198, 120 184, 0 164 Z"
            fill="url(#topBlueGrad)"
          />

          {/* Main golden yellow sweeping ribbon separating blue from pale right area */}
          <path
            d="M0 164 C120 184, 280 198, 490 198 C795 198, 965 122, 1085 0 L1128 0 C1000 138, 822 210, 490 209 C275 208, 115 194, 0 176 Z"
            fill="#FFD100"
          />

          {/* Clean white bottom-left corner under yellow curve */}
          <path
            d="M0 176 C115 194, 275 208, 490 212 L0 212 Z"
            fill="#FFFFFF"
          />

          {/* Lower-right swooping yellow & royal-blue wave */}
          <path
            d="M840 212 C1060 208, 1260 184, 1440 136 L1440 212 Z"
            fill="#FFD100"
          />
          <path
            d="M915 212 C1115 210, 1295 190, 1440 152 L1440 212 Z"
            fill="#003B89"
          />

          {/* Subtle mathematical sketches on blue & pale regions */}
          <g stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1.6" fill="none">
            <path d="M18 112 L52 34 L108 86 Z" />
            <text
              x="76"
              y="148"
              fill="#FFFFFF"
              fillOpacity="0.2"
              stroke="none"
              fontSize="32"
              fontFamily="Barlow, sans-serif"
              fontStyle="italic"
              fontWeight="600"
            >
              π
            </text>
            <text
              x="795"
              y="66"
              transform="rotate(-17 795 66)"
              fill="#FFFFFF"
              fillOpacity="0.18"
              stroke="none"
              fontSize="24"
              fontFamily="Plus Jakarta Sans, sans-serif"
              fontStyle="italic"
              fontWeight="600"
            >
              a² + b² = c²
            </text>
          </g>
          <g stroke="#004496" strokeOpacity="0.08" strokeWidth="1.4" fill="none">
            <line x1="1335" y1="12" x2="1335" y2="86" />
            <line x1="1295" y1="60" x2="1395" y2="38" />
            <line x1="975" y1="128" x2="975" y2="180" />
            <line x1="955" y1="158" x2="1025" y2="148" />
          </g>
        </svg>

        {/* Banner Foreground Content */}
        <div className="relative flex w-full flex-col sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pt-5 sm:pb-7 lg:px-14 lg:pt-6 lg:pb-8">
          {/* Left: On mobile, full deep-blue top band with yellow curved edge for crisp contrast */}
          <div className="relative flex w-full items-center justify-center gap-3.5 bg-gradient-to-r from-[#004496] to-[#003273] px-4 pt-5 pb-7 sm:w-auto sm:justify-start sm:gap-6 sm:bg-none sm:p-0">
            <img
              src={OBMEP_ASSETS.symbolLogo}
              alt="Símbolo da OBMEP"
              referrerPolicy="no-referrer"
              className="h-16 w-16 shrink-0 object-contain invert mix-blend-screen sm:h-24 sm:w-24 lg:h-[112px] lg:w-[112px]"
            />

            <span
              className="h-16 w-[2.5px] shrink-0 bg-white/90 sm:h-24 lg:h-[108px]"
              aria-hidden="true"
            />

            <div className="min-w-0 text-left leading-tight">
              <p className="font-display text-[13px] font-bold uppercase tracking-wide text-white sm:text-lg lg:text-[1.48rem] lg:leading-[1.12]">
                OLIMPÍADA BRASILEIRA DE
                <br />
                MATEMÁTICA DAS ESCOLAS PÚBLICAS
              </p>
              <p className="mt-0.5 font-display text-[2rem] font-bold leading-none tracking-tight text-[#FFD100] sm:text-5xl lg:text-[3.55rem]">
                OBMEP
              </p>
              <div className="mt-1 flex items-center gap-2 sm:gap-3">
                <span className="h-[2px] w-6 bg-white/90 sm:w-14" aria-hidden="true" />
                <span className="whitespace-nowrap font-display text-[11px] font-bold uppercase tracking-wider text-white sm:text-base lg:text-lg">
                  ABRE CAMPO-MG
                </span>
                <span className="h-[2px] w-6 bg-white/90 sm:w-14" aria-hidden="true" />
              </div>
            </div>

            {/* Mobile-only yellow curve transitioning into pale crest strip */}
            <svg
              aria-hidden="true"
              viewBox="0 0 390 22"
              preserveAspectRatio="none"
              className="pointer-events-none absolute right-0 -bottom-px left-0 block h-4 w-full sm:hidden"
            >
              <path d="M0 4 Q195 24 390 2 L390 22 L0 22 Z" fill="#FFD100" />
              <path d="M0 10 Q195 28 390 8 L390 22 L0 22 Z" fill="#EEF4FA" />
            </svg>
          </div>

          {/* Right: Prefeitura Municipal de Abre Campo crest & text (blends directly into #EEF4FA) */}
          <div className="flex w-full shrink-0 items-center justify-center gap-3 bg-[#EEF4FA] px-4 pt-2 pb-4 sm:w-auto sm:justify-end sm:bg-transparent sm:p-0 sm:pb-2">
            {INSTITUTIONAL_LOGOS.prefeitura && (
              <img
                src={INSTITUTIONAL_LOGOS.prefeitura}
                alt={MUNICIPALITY.cityHall}
                referrerPolicy="no-referrer"
                className="h-14 w-auto object-contain mix-blend-multiply sm:h-24 lg:h-[124px]"
              />
            )}
            <div className="leading-tight text-[#003C8C]">
              <span className="block font-display text-[11px] font-bold uppercase tracking-tight sm:text-xs lg:text-sm">
                PREFEITURA MUNICIPAL DE
              </span>
              <span className="block font-display text-base font-bold uppercase tracking-tight sm:text-lg lg:text-[1.4rem]">
                ABRE CAMPO
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area — "Premiados da OBMEP" */}
      <section className="w-full flex-1 bg-white px-4 pt-5 pb-10 sm:px-7 sm:pt-6 sm:pb-12">
        <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-[#00315F] sm:text-[2.35rem]">
          Premiados da OBMEP
        </h1>
        <p className="mt-0.5 font-display text-base font-semibold text-[#00315F] sm:text-[1.2rem]">
          Selecione a edição para ver a lista completa dos premiados de Abre Campo:
        </p>

        {/* Rounded Pale Blue-Gray Editions Container */}
        <div className="mt-4 w-full rounded-xl bg-[#F0F4F8] px-4 py-8 sm:mt-5 sm:px-8 sm:py-10">
          {editions.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-display text-lg font-bold text-[#00315F]">
                Nenhuma edição cadastrada ainda
              </p>
              <p className="mt-1 text-sm text-[#4A5568]">
                As edições cadastradas aparecerão neste painel.
              </p>
            </div>
          ) : (
            <div className="mx-auto flex max-w-[1220px] flex-wrap justify-center gap-4 sm:gap-5">
              {editions.map((edition) => {
                const bgClass = TILE_BG_CLASS[edition.tileColor] ?? 'bg-[#00A3EE]';
                const symbolBlendClass =
                  edition.symbolVariant === 'light'
                    ? 'invert mix-blend-screen'
                    : 'mix-blend-multiply';

                return (
                  <button
                    key={edition.slug}
                    type="button"
                    onClick={() => onSelectEdition(edition.slug)}
                    aria-label={`${edition.displayLabel} (${edition.year})`}
                    className="group flex w-[calc(50%-0.5rem)] max-w-[220px] cursor-pointer flex-col overflow-hidden rounded-xl bg-white shadow-[0_3px_10px_rgba(0,49,95,0.12)] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[0_6px_16px_rgba(0,49,95,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#003C8C] sm:w-[196px] lg:w-[222px]"
                  >
                    <div
                      className={`flex h-[82px] w-full items-center justify-center sm:h-[90px] ${bgClass}`}
                    >
                      <img
                        src={OBMEP_ASSETS.symbolLogo}
                        alt=""
                        aria-hidden="true"
                        referrerPolicy="no-referrer"
                        className={`h-[64px] w-[64px] object-contain sm:h-[72px] sm:w-[72px] ${symbolBlendClass}`}
                      />
                    </div>
                    <div className="flex h-[38px] w-full items-center justify-center bg-white px-2">
                      <span className="font-display text-sm font-bold text-[#00315F] sm:text-[15px]">
                        {edition.displayLabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Bottom Curved Yellow & Deep Blue Wave Decoration */}
      <div className="mt-auto w-full overflow-hidden leading-none">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="block h-14 w-full sm:h-20 lg:h-24"
        >
          {/* Yellow upper wave on both edges */}
          <path
            d="M0 10 C220 2, 420 90, 740 86 C1030 82, 1260 28, 1440 16 L1440 96 L0 96 Z"
            fill="#FFD100"
          />
          {/* Deep blue lower wave */}
          <path
            d="M0 44 C260 52, 480 96, 760 88 C1050 80, 1270 36, 1440 28 L1440 96 L0 96 Z"
            fill="#003B89"
          />
        </svg>
      </div>
    </main>
  );
}
