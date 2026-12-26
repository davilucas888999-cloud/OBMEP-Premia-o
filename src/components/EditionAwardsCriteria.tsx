import {
  OBMEP_2017_CRITERIA_ROWS,
  OBMEP_2017_CUTOFF_SCORES,
} from '../data/awardsCriteria2017';

export function EditionAwardsCriteria() {
  return (
    <div className="mt-8 w-full space-y-8 sm:mt-10">
      {/* PRÊMIOS OBMEP 2017 */}
      <div className="w-full">
        <h2 className="mb-2 font-display text-[1.2rem] font-normal tracking-tight text-[#111111] sm:text-[1.4rem]">
          PRÊMIOS OBMEP 2017
        </h2>

        {/* Desktop Table matching official gray header + white/e7e7e7 rows + dark horizontal rules */}
        <div className="hidden w-full overflow-x-auto sm:block">
          <table className="w-full min-w-[780px] table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[14%]" />
              <col className="w-[23%]" />
              <col className="w-[63%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-[#555555] bg-[#C4C4C4]">
                <th
                  scope="col"
                  className="border-r-[3px] border-white px-2.5 py-1.5 text-[13px] font-bold text-[#000000]"
                >
                  Premiados
                </th>
                <th
                  scope="col"
                  className="border-r-[3px] border-white px-2.5 py-1.5 text-[13px] font-bold text-[#000000]"
                >
                  Premiação
                </th>
                <th
                  scope="col"
                  className="px-2.5 py-1.5 text-[13px] font-bold text-[#000000]"
                >
                  Critério
                </th>
              </tr>
            </thead>
            <tbody>
              {OBMEP_2017_CRITERIA_ROWS.map((row, idx) => (
                <tr
                  key={`${row.award}-${idx}`}
                  className={`border-b border-[#666666] align-top select-text ${
                    row.isAlt ? 'bg-[#e7e7e7]' : 'bg-white'
                  }`}
                >
                  <td className="border-r-[3px] border-white px-2.5 py-2 text-[13.5px] font-normal leading-[1.35] text-[#000000]">
                    {row.groupLabel ?? ''}
                  </td>
                  <td className="border-r-[3px] border-white px-2.5 py-2 text-[13.5px] font-normal leading-[1.35] text-[#000000]">
                    {row.award}
                  </td>
                  <td className="px-2.5 py-2 text-[13.5px] font-normal leading-[1.38] text-[#000000]">
                    <div className="space-y-0.5">
                      {row.descriptionParagraphs.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>
                    {row.levelBreakdown && (
                      <div className="mt-2.5 space-y-0.5">
                        {row.levelBreakdown.map((lvl) => (
                          <p key={lvl.label}>
                            <span className="font-bold">{lvl.label}</span> {lvl.text}
                          </p>
                        ))}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Blocks (square sharp corners, glued together) */}
        <div className="w-full sm:hidden">
          <div className="w-full border-b border-[#555555] bg-[#C4C4C4] px-3 py-1.5 text-[13.5px] font-bold text-[#000000]">
            Premiação e Critérios
          </div>
          <div className="w-full select-text">
            {OBMEP_2017_CRITERIA_ROWS.map((row, idx) => {
              const activeGroup =
                row.groupLabel ??
                [...OBMEP_2017_CRITERIA_ROWS]
                  .slice(0, idx)
                  .reverse()
                  .find((r) => r.groupLabel)?.groupLabel ??
                '';
              return (
                <article
                  key={`${row.award}-${idx}`}
                  className={`rounded-none border-b border-[#666666] px-3.5 py-3 text-[13px] leading-[1.4] text-[#000000] ${
                    row.isAlt ? 'bg-[#e7e7e7]' : 'bg-white'
                  }`}
                >
                  {activeGroup && (
                    <p className="text-[11.5px] text-[#4B5563]">{activeGroup}</p>
                  )}
                  <p className="font-bold text-[#000000]">{row.award}</p>
                  <div className="mt-1 space-y-0.5">
                    {row.descriptionParagraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>
                  {row.levelBreakdown && (
                    <div className="mt-1.5 space-y-0.5">
                      {row.levelBreakdown.map((lvl) => (
                        <p key={lvl.label}>
                          <span className="font-bold">{lvl.label}</span> {lvl.text}
                        </p>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Notas Mínimas para cada premiação e nível */}
      <div className="w-full">
        <h2 className="mb-2 font-display text-[1.1rem] font-normal tracking-tight text-[#111111] sm:text-[1.25rem]">
          Notas Mínimas para cada premiação e nível da dependência administrativa das escolas
        </h2>
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[460px] table-fixed border-collapse text-center">
            <colgroup>
              <col className="w-[20%]" />
              <col className="w-[20%]" />
              <col className="w-[20%]" />
              <col className="w-[20%]" />
              <col className="w-[20%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-[#555555] bg-[#C4C4C4]">
                <th
                  scope="col"
                  className="border-r-[3px] border-white px-2 py-1.5 text-[13px] font-bold text-[#000000]"
                >
                  Nível
                </th>
                <th
                  scope="col"
                  className="border-r-[3px] border-white px-2 py-1.5 text-[13px] font-bold text-[#000000]"
                >
                  Nota mínima Ouro
                </th>
                <th
                  scope="col"
                  className="border-r-[3px] border-white px-2 py-1.5 text-[13px] font-bold text-[#000000]"
                >
                  Nota mínima Prata
                </th>
                <th
                  scope="col"
                  className="border-r-[3px] border-white px-2 py-1.5 text-[13px] font-bold text-[#000000]"
                >
                  Nota mínima Bronze
                </th>
                <th
                  scope="col"
                  className="px-2 py-1.5 text-[13px] font-bold text-[#000000]"
                >
                  Nota mínima Menção Honrosa
                </th>
              </tr>
            </thead>
            <tbody>
              {OBMEP_2017_CUTOFF_SCORES.map((row, idx) => (
                <tr
                  key={row.level}
                  className={`border-b border-[#666666] select-text ${
                    idx % 2 === 0 ? 'bg-white' : 'bg-[#e7e7e7]'
                  }`}
                >
                  <td className="border-r-[3px] border-white px-2 py-2 text-[13.5px] font-normal text-[#000000]">
                    {row.level}
                  </td>
                  <td className="border-r-[3px] border-white px-2 py-2 font-mono text-[13.5px] font-normal tabular-nums text-[#000000]">
                    {row.gold}
                  </td>
                  <td className="border-r-[3px] border-white px-2 py-2 font-mono text-[13.5px] font-normal tabular-nums text-[#000000]">
                    {row.silver}
                  </td>
                  <td className="border-r-[3px] border-white px-2 py-2 font-mono text-[13.5px] font-normal tabular-nums text-[#000000]">
                    {row.bronze}
                  </td>
                  <td className="px-2 py-2 font-mono text-[13.5px] font-normal tabular-nums text-[#000000]">
                    {row.mention}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
