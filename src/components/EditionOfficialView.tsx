import { useMemo } from 'react';
import { ArrowLeft } from 'lucide-react';
import { OBMEP_ASSETS } from '../data/editions';
import {
  AwardCategory,
  Awardee,
  CompetitionLevel,
  Edition,
  EditionSubPage,
  HonoredSchool,
  HonoredTeacher,
  MedalTier,
  RankedAwardee,
  SchoolAwardItem,
  TeacherAwardItem,
} from '../types/obmep';
import {
  matchesMedalTier,
  rankAwardeesByScore,
  sortByNamePtBR,
} from '../utils/editionUtils';
import { EditionAwardsCriteria } from './EditionAwardsCriteria';

interface EditionOfficialViewProps {
  edition: Edition;
  subPage: EditionSubPage | null;
  onNavigateSubPage: (subPage: EditionSubPage | null) => void;
  onBackHome: () => void;
}

const BANNER_BG_CLASS: Record<string, string> = {
  '#A2C72E': 'bg-[#A2C72E]',
  '#DCDCDF': 'bg-[#DCDCDF]',
  '#A35E7F': 'bg-[#A35E7F]',
  '#9C6D44': 'bg-[#9C6D44]',
  '#14713B': 'bg-[#14713B]',
  '#F05A16': 'bg-[#F05A16]',
  '#A64133': 'bg-[#A64133]',
  '#00A5E6': 'bg-[#00AEEF]',
  '#F6DB17': 'bg-[#F6DB17]',
  '#1D3557': 'bg-[#1D3557]',
};

const SECTION_BAR_BG_CLASS: Record<string, string> = {
  '#CBE07E': 'bg-[#CBE07E]',
  '#E5E5E8': 'bg-[#E5E5E8]',
  '#C998B0': 'bg-[#C998B0]',
  '#C9A98C': 'bg-[#C9A98C]',
  '#6EB489': 'bg-[#6EB489]',
  '#F79D74': 'bg-[#F79D74]',
  '#CF8E84': 'bg-[#CF8E84]',
  '#7ED4F0': 'bg-[#74CFEF]',
  '#FAE973': 'bg-[#FAE973]',
  '#7B94B5': 'bg-[#7B94B5]',
};

const LEFT_CATEGORY_BUTTONS: Array<{ id: EditionSubPage; label: string }> = [
  { id: 'nivel-1', label: 'Alunos Premiados em Ordem Alfabética - Nível\u00a01' },
  { id: 'nivel-2', label: 'Alunos Premiados em Ordem Alfabética - Nível\u00a02' },
  { id: 'nivel-3', label: 'Alunos Premiados em Ordem Alfabética - Nível\u00a03' },
  { id: 'professores', label: 'Professores Premiados em Ordem Alfabética' },
  { id: 'escolas', label: 'Escolas Premiadas em Ordem Alfabética' },
  {
    id: 'secretarias',
    label: 'Secretarias Municipais de Educação Premiadas em Ordem Alfabética',
  },
];

const RIGHT_CATEGORY_BUTTONS: Array<{ id: EditionSubPage; label: string }> = [
  { id: 'medalha-ouro', label: 'Alunos Premiados - Medalha de Ouro' },
  { id: 'medalha-prata', label: 'Alunos Premiados - Medalha de Prata' },
  { id: 'medalha-bronze', label: 'Alunos Premiados - Medalha de Bronze' },
  { id: 'mencao-nivel-1', label: 'Alunos Premiados - Menção Honrosa - Nível\u00a01' },
  { id: 'mencao-nivel-2', label: 'Alunos Premiados - Menção Honrosa - Nível\u00a02' },
  { id: 'mencao-nivel-3', label: 'Alunos Premiados - Menção Honrosa - Nível\u00a03' },
];

const EMPTY_LEVEL_MESSAGE = 'Não existem registros de alunos neste Nível.';
const EMPTY_TEACHERS_MESSAGE = 'Não há professores premiados.';
const EMPTY_SCHOOLS_MESSAGE = 'Não há escolas premiadas.';
const EMPTY_DEPARTMENTS_MESSAGE = 'Não há secretarias premiadas.';
const COMPETITION_LEVELS_LIST: readonly CompetitionLevel[] = [1, 2, 3];

const MEDAL_TIER_LABELS: Record<MedalTier, string> = {
  ouro: 'Ouro',
  prata: 'Prata',
  bronze: 'Bronze',
};

const TEACHER_SECTIONS: Array<{
  item: TeacherAwardItem;
  showStatePrefix?: boolean;
  lines: string[];
}> = [
  {
    item: '15.8.1',
    showStatePrefix: true,
    lines: [
      'a. Participação em Encontro de Professores Premiados, na cidade do Rio de Janeiro, em data a ser divulgada,',
      'b. diploma de homenagem e',
      'c. livro de apoio à formação matemática. - item 15.8.1',
    ],
  },
  {
    item: '15.8.2.a',
    lines: [
      'a. 1 (um) diploma de homenagem e',
      'b. um livro de apoio à formação matemática - item 15.8.2.a',
    ],
  },
  {
    item: '15.8.2.b',
    lines: [
      'a. 1 (um) diploma de homenagem e',
      'b. um livro de apoio à formação matemática - item 15.8.2.b',
    ],
  },
  {
    item: '15.8.2.c',
    lines: [
      'a. 1 (um) diploma de homenagem e',
      'b. um livro de apoio à formação matemática - item 15.8.2.c',
    ],
  },
];

const SCHOOL_SECTIONS: Array<{
  item: SchoolAwardItem;
  showStateLine?: boolean;
  prizeText: string;
}> = [
  {
    item: '16.4',
    showStateLine: true,
    prizeText: 'Prêmio: Kit com material esportivo - item 16.4',
  },
  {
    item: '16.5',
    prizeText: 'Prêmio: Kit com material didático - item 16.5',
  },
  {
    item: '16.9',
    prizeText: 'Prêmio: Troféu - escolas premiadas nos anos anteriores - item 16.9',
  },
  {
    item: '16.6',
    prizeText: 'Prêmio: Troféu - escolas seletivas - item 16.6',
  },
];

function sortByUfCityName<T extends { uf?: string; city?: string; name: string }>(
  items: T[],
): T[] {
  return [...items].sort((a, b) => {
    const ufDiff = (a.uf ?? 'MG').localeCompare(b.uf ?? 'MG', 'pt-BR', {
      sensitivity: 'base',
    });
    if (ufDiff !== 0) return ufDiff;
    const cityDiff = (a.city ?? 'ABRE CAMPO').localeCompare(
      b.city ?? 'ABRE CAMPO',
      'pt-BR',
      { sensitivity: 'base' },
    );
    if (cityDiff !== 0) return cityDiff;
    return a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' });
  });
}

function getSchoolTypeCode(network: Awardee['network']): string {
  switch (network) {
    case 'Estadual':
      return 'E';
    case 'Municipal':
      return 'M';
    case 'Federal':
      return 'F';
    case 'Privada':
      return 'P';
  }
}

function getMedalLabel(category: AwardCategory): string {
  switch (category) {
    case 'ouro_nacional':
    case 'ouro_regional':
      return 'Ouro';
    case 'prata_nacional':
    case 'prata_regional':
      return 'Prata';
    case 'bronze_nacional':
    case 'bronze_regional':
      return 'Bronze';
    case 'mencao_honrosa':
      return '---';
  }
}

function getMentionLabel(category: AwardCategory): string {
  return category === 'mencao_honrosa' ? 'Sim' : '---';
}

function getMedalTierFromSubPage(subPage: EditionSubPage | null): MedalTier | null {
  if (subPage === 'medalha-ouro') return 'ouro';
  if (subPage === 'medalha-prata') return 'prata';
  if (subPage === 'medalha-bronze') return 'bronze';
  return null;
}

function getMentionLevelFromSubPage(
  subPage: EditionSubPage | null,
): CompetitionLevel | null {
  if (subPage === 'mencao-nivel-1') return 1;
  if (subPage === 'mencao-nivel-2') return 2;
  if (subPage === 'mencao-nivel-3') return 3;
  return null;
}

interface RankedTableBlockProps {
  title: string;
  sectionBarBg: string;
  mode: 'medal' | 'mention';
  rows: RankedAwardee[];
}

function RankedDesktopTable({
  title,
  sectionBarBg,
  mode,
  rows,
}: RankedTableBlockProps) {
  const lastColLabel = mode === 'medal' ? 'Medalha' : 'Menção';

  return (
    <table className="w-full min-w-[820px] table-fixed border-collapse text-left">
      <colgroup>
        <col className="w-[4.5%]" />
        <col className="w-[29%]" />
        <col className="w-[34%]" />
        <col className="w-[5%]" />
        <col className="w-[16%]" />
        <col className="w-[4.5%]" />
        <col className="w-[7%]" />
      </colgroup>
      <thead>
        <tr className={`hidden sm:table-row ${sectionBarBg}`}>
          <th
            colSpan={7}
            scope="colgroup"
            className="py-1.5 text-center text-[20px] font-bold leading-tight text-black sm:text-[23px]"
          >
            {title}
          </th>
        </tr>
        <tr className={sectionBarBg}>
          <th
            scope="col"
            aria-label="Posição"
            className="border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
          />
          <th
            scope="col"
            className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
          >
            Nome
          </th>
          <th
            scope="col"
            className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
          >
            Escola
          </th>
          <th
            scope="col"
            className="border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
          >
            Tipo
          </th>
          <th
            scope="col"
            className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
          >
            Município
          </th>
          <th
            scope="col"
            className="border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
          >
            UF
          </th>
          <th
            scope="col"
            className="px-2 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
          >
            {lastColLabel}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr className="bg-[#fafafa] select-text">
            <td
              colSpan={7}
              className="px-3 py-[7px] text-left text-[13px] font-normal leading-[1.35] text-[#000000] sm:text-[14.5px]"
            >
              {EMPTY_LEVEL_MESSAGE}
            </td>
          </tr>
        ) : (
          rows.map(({ awardee, rankLabel }, idx) => (
            <tr
              key={awardee.id}
              className={
                idx % 2 === 0 ? 'bg-[#fafafa] select-text' : 'bg-[#e7e7e7] select-text'
              }
            >
              <td className="border-r-[6px] border-white px-1.5 py-[6px] text-center font-mono text-[13px] font-normal tabular-nums leading-[1.35] text-[#000000] sm:text-[14px]">
                {rankLabel}
              </td>
              <td className="border-r-[6px] border-white px-3 py-[6px] text-left text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                {awardee.name}
              </td>
              <td className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                {awardee.school}
              </td>
              <td className="whitespace-nowrap border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                {getSchoolTypeCode(awardee.network)}
              </td>
              <td className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                {awardee.city ?? 'ABRE CAMPO'}
              </td>
              <td className="whitespace-nowrap border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                {awardee.uf ?? 'MG'}
              </td>
              <td className="whitespace-nowrap px-2 py-[6px] text-center text-[13px] font-normal leading-[1.35] text-[#000000] sm:text-[14.5px]">
                {mode === 'medal'
                  ? getMedalLabel(awardee.category)
                  : getMentionLabel(awardee.category)}
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

function RankedMobileBlocks({
  title,
  sectionBarBg,
  mode,
  rows,
}: RankedTableBlockProps) {
  return (
    <div className="w-full">
      <div
        className={`w-full px-3.5 py-2 text-left text-[21px] font-bold leading-tight text-[#000000] ${sectionBarBg}`}
      >
        {title}
      </div>

      <div className="w-full select-text">
        {rows.length === 0 ? (
          <div className="rounded-none bg-[#fafafa] px-3.5 py-3 text-[13.5px] leading-[1.45] text-[#000000]">
            {EMPTY_LEVEL_MESSAGE}
          </div>
        ) : (
          rows.map(({ awardee, rankLabel }, idx) => (
            <article
              key={awardee.id}
              data-mobile-awardee-card=""
              className={`rounded-none px-3.5 py-3 text-[13.5px] leading-[1.45] text-[#000000] ${
                idx % 2 === 0 ? 'bg-[#fafafa]' : 'bg-[#e7e7e7]'
              }`}
            >
              {rankLabel !== '' && (
                <p>
                  <span className="text-[12px] text-[#4B5563]">Posição: </span>
                  <span className="font-mono font-bold tabular-nums">{rankLabel}</span>
                </p>
              )}
              <p>
                <span className="text-[12px] text-[#4B5563]">Nome: </span>
                <span className="font-bold uppercase">{awardee.name}</span>
              </p>
              <p>
                <span className="text-[12px] text-[#4B5563]">Escola: </span>
                <span className="uppercase">{awardee.school}</span>
              </p>
              <p>
                <span className="text-[12px] text-[#4B5563]">Tipo: </span>
                <span className="uppercase">{getSchoolTypeCode(awardee.network)}</span>
              </p>
              <p>
                <span className="text-[12px] text-[#4B5563]">Município: </span>
                <span className="uppercase">{awardee.city ?? 'ABRE CAMPO'}</span>
              </p>
              <p>
                <span className="text-[12px] text-[#4B5563]">UF: </span>
                <span className="uppercase">{awardee.uf ?? 'MG'}</span>
              </p>
              {mode === 'medal' ? (
                <p>
                  <span className="text-[12px] text-[#4B5563]">Medalha: </span>
                  <span className="font-bold">{getMedalLabel(awardee.category)}</span>
                </p>
              ) : (
                <p>
                  <span className="text-[12px] text-[#4B5563]">Menção: </span>
                  <span>{getMentionLabel(awardee.category)}</span>
                </p>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}

interface TeacherSectionProps {
  section: (typeof TEACHER_SECTIONS)[number];
  sectionBarBg: string;
  rows: HonoredTeacher[];
}

function TeacherSectionHeader({
  section,
}: {
  section: (typeof TEACHER_SECTIONS)[number];
}) {
  return (
    <div className="mb-2 text-left leading-[1.35]">
      <p className="text-[13.5px] sm:text-[15px]">
        {section.showStatePrefix && (
          <span className="font-normal text-[#000000]">Estado: MG </span>
        )}
        <span className="font-bold text-[#001F6B]">Prêmios:</span>
      </p>
      {section.lines.map((line) => (
        <p
          key={line}
          className="text-[13.5px] font-bold text-[#001F6B] sm:text-[15px]"
        >
          {line}
        </p>
      ))}
      <p className="text-[13.5px] font-bold text-[#000000] sm:text-[15px]">
        Listagem em ordem alfabética de UF, Município e Nome do Professor.
      </p>
    </div>
  );
}

function TeacherSectionDesktop({ section, sectionBarBg, rows }: TeacherSectionProps) {
  return (
    <div className="w-full">
      <TeacherSectionHeader section={section} />
      <table className="w-full min-w-[820px] table-fixed border-collapse text-left">
        <colgroup>
          <col className="w-[5%]" />
          <col className="w-[16%]" />
          <col className="w-[31%]" />
          <col className="w-[33%]" />
          <col className="w-[5%]" />
          <col className="w-[10%]" />
        </colgroup>
        <thead>
          <tr className={sectionBarBg}>
            <th
              scope="col"
              className="border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
            >
              UF
            </th>
            <th
              scope="col"
              className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
            >
              Município
            </th>
            <th
              scope="col"
              className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
            >
              Professor
            </th>
            <th
              scope="col"
              className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
            >
              Escola(s)
            </th>
            <th
              scope="col"
              className="border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
            >
              Tipo
            </th>
            <th
              scope="col"
              className="px-2 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
            >
              Grupo
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr className="bg-[#fafafa] select-text">
              <td
                colSpan={6}
                className="px-3 py-[7px] text-left text-[13px] font-normal leading-[1.35] text-[#000000] sm:text-[14.5px]"
              >
                {EMPTY_TEACHERS_MESSAGE}
              </td>
            </tr>
          ) : (
            rows.map((teacher, idx) => (
              <tr
                key={teacher.id}
                className={
                  idx % 2 === 0
                    ? 'bg-[#fafafa] select-text'
                    : 'bg-[#e7e7e7] select-text'
                }
              >
                <td className="whitespace-nowrap border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                  {teacher.uf ?? 'MG'}
                </td>
                <td className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                  {teacher.city ?? 'ABRE CAMPO'}
                </td>
                <td className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                  {teacher.name}
                </td>
                <td className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                  {teacher.school}
                </td>
                <td className="whitespace-nowrap border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                  {teacher.network ? getSchoolTypeCode(teacher.network) : '---'}
                </td>
                <td className="whitespace-nowrap px-2 py-[6px] text-center text-[13px] font-normal leading-[1.35] text-[#000000] sm:text-[14.5px]">
                  {teacher.group ?? '---'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function TeacherSectionMobile({ section, sectionBarBg, rows }: TeacherSectionProps) {
  return (
    <div className="w-full">
      <TeacherSectionHeader section={section} />
      <div
        className={`w-full px-3.5 py-2 text-left text-[15px] font-bold leading-tight text-[#000000] ${sectionBarBg}`}
      >
        Professores Premiados
      </div>
      <div className="w-full select-text">
        {rows.length === 0 ? (
          <div className="rounded-none bg-[#fafafa] px-3.5 py-3 text-[13.5px] leading-[1.45] text-[#000000]">
            {EMPTY_TEACHERS_MESSAGE}
          </div>
        ) : (
          rows.map((teacher, idx) => (
            <article
              key={teacher.id}
              data-mobile-awardee-card=""
              className={`rounded-none px-3.5 py-3 text-[13.5px] leading-[1.45] text-[#000000] ${
                idx % 2 === 0 ? 'bg-[#fafafa]' : 'bg-[#e7e7e7]'
              }`}
            >
              <p>
                <span className="text-[12px] text-[#4B5563]">UF: </span>
                <span className="font-bold uppercase">{teacher.uf ?? 'MG'}</span>
              </p>
              <p>
                <span className="text-[12px] text-[#4B5563]">Município: </span>
                <span className="uppercase">{teacher.city ?? 'ABRE CAMPO'}</span>
              </p>
              <p>
                <span className="text-[12px] text-[#4B5563]">Professor: </span>
                <span className="font-bold uppercase">{teacher.name}</span>
              </p>
              <p>
                <span className="text-[12px] text-[#4B5563]">Escola(s): </span>
                <span className="uppercase">{teacher.school}</span>
              </p>
              {teacher.network && (
                <p>
                  <span className="text-[12px] text-[#4B5563]">Tipo: </span>
                  <span className="uppercase">{getSchoolTypeCode(teacher.network)}</span>
                </p>
              )}
              {teacher.group && (
                <p>
                  <span className="text-[12px] text-[#4B5563]">Grupo: </span>
                  <span>{teacher.group}</span>
                </p>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}

interface SchoolSectionProps {
  section: (typeof SCHOOL_SECTIONS)[number];
  sectionBarBg: string;
  rows: HonoredSchool[];
}

function SchoolSectionHeader({
  section,
}: {
  section: (typeof SCHOOL_SECTIONS)[number];
}) {
  return (
    <div className="mb-2 text-left leading-[1.35]">
      {section.showStateLine && (
        <p className="text-[13.5px] font-bold text-[#000000] sm:text-[15px]">
          Estado: MG
        </p>
      )}
      <p className="text-[13.5px] font-bold text-[#001F6B] sm:text-[15px]">
        {section.prizeText}
      </p>
      <p className="text-[13.5px] font-bold text-[#000000] sm:text-[15px]">
        Listagem em ordem alfabética de UF, Município e Nome da Escola.
      </p>
    </div>
  );
}

function SchoolSectionDesktop({ section, sectionBarBg, rows }: SchoolSectionProps) {
  return (
    <div className="w-full">
      <SchoolSectionHeader section={section} />
      <table className="w-full min-w-[780px] table-fixed border-collapse text-left">
        <colgroup>
          <col className="w-[6%]" />
          <col className="w-[22%]" />
          <col className="w-[46%]" />
          <col className="w-[10%]" />
          <col className="w-[16%]" />
        </colgroup>
        <thead>
          <tr className={sectionBarBg}>
            <th
              scope="col"
              className="border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
            >
              UF
            </th>
            <th
              scope="col"
              className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
            >
              Município
            </th>
            <th
              scope="col"
              className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
            >
              Nome Escola
            </th>
            <th
              scope="col"
              className="border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
            >
              Tipo
            </th>
            <th
              scope="col"
              className="px-2 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
            >
              Grupo
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr className="bg-[#fafafa] select-text">
              <td
                colSpan={5}
                className="px-3 py-[7px] text-left text-[13px] font-normal leading-[1.35] text-[#000000] sm:text-[14.5px]"
              >
                {EMPTY_SCHOOLS_MESSAGE}
              </td>
            </tr>
          ) : (
            rows.map((school, idx) => (
              <tr
                key={school.id}
                className={
                  idx % 2 === 0
                    ? 'bg-[#fafafa] select-text'
                    : 'bg-[#e7e7e7] select-text'
                }
              >
                <td className="whitespace-nowrap border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                  {school.uf ?? 'MG'}
                </td>
                <td className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                  {school.city ?? 'ABRE CAMPO'}
                </td>
                <td className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                  {school.name}
                </td>
                <td className="whitespace-nowrap border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                  {getSchoolTypeCode(school.network)}
                </td>
                <td className="whitespace-nowrap px-2 py-[6px] text-center text-[13px] font-normal leading-[1.35] text-[#000000] sm:text-[14.5px]">
                  {school.group ?? '---'}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function SchoolSectionMobile({ section, sectionBarBg, rows }: SchoolSectionProps) {
  return (
    <div className="w-full">
      <SchoolSectionHeader section={section} />
      <div
        className={`w-full px-3.5 py-2 text-left text-[15px] font-bold leading-tight text-[#000000] ${sectionBarBg}`}
      >
        Escolas Premiadas
      </div>
      <div className="w-full select-text">
        {rows.length === 0 ? (
          <div className="rounded-none bg-[#fafafa] px-3.5 py-3 text-[13.5px] leading-[1.45] text-[#000000]">
            {EMPTY_SCHOOLS_MESSAGE}
          </div>
        ) : (
          rows.map((school, idx) => (
            <article
              key={school.id}
              data-mobile-awardee-card=""
              className={`rounded-none px-3.5 py-3 text-[13.5px] leading-[1.45] text-[#000000] ${
                idx % 2 === 0 ? 'bg-[#fafafa]' : 'bg-[#e7e7e7]'
              }`}
            >
              <p>
                <span className="text-[12px] text-[#4B5563]">UF: </span>
                <span className="font-bold uppercase">{school.uf ?? 'MG'}</span>
              </p>
              <p>
                <span className="text-[12px] text-[#4B5563]">Município: </span>
                <span className="uppercase">{school.city ?? 'ABRE CAMPO'}</span>
              </p>
              <p>
                <span className="text-[12px] text-[#4B5563]">Nome Escola: </span>
                <span className="font-bold uppercase">{school.name}</span>
              </p>
              <p>
                <span className="text-[12px] text-[#4B5563]">Tipo: </span>
                <span className="uppercase">{getSchoolTypeCode(school.network)}</span>
              </p>
              {school.group && (
                <p>
                  <span className="text-[12px] text-[#4B5563]">Grupo: </span>
                  <span>{school.group}</span>
                </p>
              )}
            </article>
          ))
        )}
      </div>
    </div>
  );
}

export function EditionOfficialView({
  edition,
  subPage,
  onNavigateSubPage,
  onBackHome,
}: EditionOfficialViewProps) {
  const bannerBg = BANNER_BG_CLASS[edition.tileColor] ?? 'bg-[#00AEEF]';
  const sectionBarBg = SECTION_BAR_BG_CLASS[edition.sectionBarColor] ?? 'bg-[#74CFEF]';

  const isStudentLevel =
    subPage === 'nivel-1' || subPage === 'nivel-2' || subPage === 'nivel-3';
  const activeLevel = isStudentLevel
    ? (Number(subPage.replace('nivel-', '')) as CompetitionLevel)
    : null;

  const activeMedalTier = getMedalTierFromSubPage(subPage);
  const activeMentionLevel = getMentionLevelFromSubPage(subPage);

  const isMedalPage = activeMedalTier !== null;
  const isMentionPage = activeMentionLevel !== null;
  const isTeachersPage = subPage === 'professores';
  const isSchoolsPage = subPage === 'escolas';
  const isDepartmentsPage = subPage === 'secretarias';
  const isInstitutionalPage = isTeachersPage || isSchoolsPage || isDepartmentsPage;

  const studentRows = useMemo(() => {
    if (!activeLevel) return [];
    return sortByNamePtBR(edition.awardees.filter((a) => a.level === activeLevel));
  }, [edition.awardees, activeLevel]);

  const medalRowsByLevel = useMemo(() => {
    if (!activeMedalTier) return null;
    return COMPETITION_LEVELS_LIST.map((level) => ({
      level,
      rows: rankAwardeesByScore(
        edition.awardees.filter(
          (a) => a.level === level && matchesMedalTier(a.category, activeMedalTier),
        ),
      ),
    }));
  }, [edition.awardees, activeMedalTier]);

  const mentionRows = useMemo(() => {
    if (!activeMentionLevel) return [];
    return rankAwardeesByScore(
      edition.awardees.filter(
        (a) => a.level === activeMentionLevel && a.category === 'mencao_honrosa',
      ),
    );
  }, [edition.awardees, activeMentionLevel]);

  const teacherSectionsData = useMemo(() => {
    if (!isTeachersPage) return null;
    return TEACHER_SECTIONS.map((section) => ({
      section,
      rows: sortByUfCityName(
        edition.honoredTeachers.filter((t) => t.awardItem === section.item),
      ),
    }));
  }, [edition.honoredTeachers, isTeachersPage]);

  const schoolSectionsData = useMemo(() => {
    if (!isSchoolsPage) return null;
    return SCHOOL_SECTIONS.map((section) => ({
      section,
      rows: sortByUfCityName(
        edition.honoredSchools.filter((s) => s.awardItem === section.item),
      ),
    }));
  }, [edition.honoredSchools, isSchoolsPage]);

  const departmentRows = useMemo(
    () => (isDepartmentsPage ? sortByUfCityName(edition.honoredDepartments) : []),
    [edition.honoredDepartments, isDepartmentsPage],
  );

  const subPageHeading =
    isStudentLevel || isMedalPage || isMentionPage
      ? `Alunos Premiados de Escolas Públicas - ${edition.displayLabel}`
      : isTeachersPage
        ? `Professores Premiados de Escolas Públicas - ${edition.displayLabel}`
        : isSchoolsPage
          ? `Escolas Públicas Premiadas - ${edition.displayLabel}`
          : `Secretarias Municipais de Educação Premiadas - ${edition.displayLabel}`;

  const subPageMetaLine = isStudentLevel
    ? `Estado: MG - Nível: ${activeLevel}`
    : isMentionPage
      ? `Estado: MG - Nível: ${activeMentionLevel}`
      : 'Estado: MG';

  const subPageDescription = isStudentLevel
    ? 'Listagem dos alunos de escolas públicas por ordem alfabética de nome.'
    : isMedalPage || isMentionPage
      ? 'Listagem dos alunos de escolas públicas por ordem decrescente de nota.'
      : 'Listagem em ordem alfabética de UF e Município.';

  const tableGroupTitle = isStudentLevel
    ? `Nível ${activeLevel}`
    : 'Secretarias Municipais de Educação';

  const prizesLine = isStudentLevel
    ? 'Prêmios: Medalha de Ouro - Medalha de Prata - Medalha de Bronze - Certificado de Menção Honrosa'
    : isMedalPage
      ? `Prêmio: Medalha de ${MEDAL_TIER_LABELS[activeMedalTier]}`
      : isMentionPage
        ? 'Prêmio: Certificado de Menção Honrosa'
        : 'Prêmio: Troféu';

  return (
    <main className="flex min-h-screen w-full flex-col bg-white">
      {/* Official Edition Banner — Edge-to-Edge */}
      <section className={`relative w-full overflow-hidden ${bannerBg}`}>
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 220"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full text-[#00598C]/25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <ellipse cx="145" cy="95" rx="68" ry="26" transform="rotate(-24 145 95)" />
          <path d="M55 180 L195 25 L235 165" />
          <ellipse cx="135" cy="145" rx="78" ry="30" transform="rotate(-12 135 145)" />
          <line x1="90" y1="15" x2="215" y2="205" strokeDasharray="5 5" />
          <text
            x="48"
            y="42"
            fill="currentColor"
            stroke="none"
            fontSize="18"
            fontStyle="italic"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            y² = 2px
          </text>
          <path d="M720 225 Q770 115 840 225" />
          <path d="M890 225 Q995 60 1120 225" />
          <ellipse cx="1115" cy="110" rx="108" ry="40" transform="rotate(24 1115 110)" />
          <ellipse cx="1215" cy="120" rx="95" ry="34" transform="rotate(-16 1215 120)" />
          <path d="M1000 185 L1295 30" />
          <path d="M1085 15 L1245 205" strokeDasharray="5 5" />
          <ellipse cx="1415" cy="120" rx="66" ry="32" transform="rotate(-18 1415 120)" />
          <text
            x="1040"
            y="168"
            fill="currentColor"
            stroke="none"
            fontSize="17"
            fontStyle="italic"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            x²/a² + y²/b² = 1
          </text>
          <text
            x="1325"
            y="40"
            fill="currentColor"
            stroke="none"
            fontSize="18"
            fontStyle="italic"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            y² = 2px
          </text>
        </svg>

        <div className="relative flex w-full flex-col items-start gap-4 px-5 py-5 sm:flex-row sm:items-center sm:gap-9 sm:pl-[20%] sm:pr-8 sm:py-6">
          <img
            src={OBMEP_ASSETS.symbolLogo}
            alt="Símbolo OBMEP"
            referrerPolicy="no-referrer"
            className="h-20 w-20 shrink-0 object-contain invert mix-blend-screen sm:h-28 sm:w-28 md:h-[132px] md:w-[132px]"
          />

          <div className="min-w-0 leading-tight">
            <p className="font-display text-lg font-bold uppercase tracking-tight text-white sm:text-2xl md:text-[2rem] md:leading-[1.12]">
              {edition.number}ª OLIMPÍADA BRASILEIRA DE
              <br />
              MATEMÁTICA DAS ESCOLAS PÚBLICAS
            </p>
            <p className="mt-1 font-display text-2xl font-bold tracking-tight text-[#002855] sm:text-3xl md:text-[2.2rem] md:leading-[1.08]">
              {edition.displayLabel}
            </p>
            <p className="mt-0.5 font-display text-sm font-bold uppercase tracking-wide text-[#002855] sm:text-base md:text-[1.05rem]">
              {subPage ? 'ESCOLAS PÚBLICAS' : 'ABRE CAMPO-MG'}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      {!subPage ? (
        /* Category Selector Screen — narrower buttons, two columns divided by thick white line + awards criteria below */
        <section className="w-full px-4 pt-5 pb-10 sm:px-7 sm:pt-6">
          <h1 className="font-display text-[1.5rem] font-bold tracking-tight text-[#2B2B2B] text-balance sm:text-[2.05rem]">
            Premiação {edition.displayLabel} - Abre&nbsp;Campo
          </h1>

          <div className="mt-4 w-full">
            <div
              className={`flex h-[46px] w-full items-center justify-center px-3 text-center sm:h-[50px] ${sectionBarBg}`}
            >
              <h2 className="font-display text-[1.2rem] font-bold text-[#111111] sm:text-[1.45rem]">
                Escolas Públicas
              </h2>
            </div>

            {/* Desktop two-column layout divided by thick white vertical line */}
            <div className="hidden w-full divide-y divide-white sm:block">
              {LEFT_CATEGORY_BUTTONS.map((leftItem, idx) => {
                const rightItem = RIGHT_CATEGORY_BUTTONS[idx];
                const rowBg = idx % 2 === 0 ? 'bg-[#fafafa]' : 'bg-[#e7e7e7]';
                return (
                  <div key={leftItem.id} className={`grid w-full grid-cols-2 ${rowBg}`}>
                    <button
                      type="button"
                      onClick={() => onNavigateSubPage(leftItem.id)}
                      className="flex min-h-[34px] w-full cursor-pointer items-center justify-center border-r-[5px] border-white px-4 py-[5px] text-center text-[14px] font-bold leading-snug text-[#002855] text-balance focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#002855]"
                    >
                      {leftItem.label}
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigateSubPage(rightItem.id)}
                      className="flex min-h-[34px] w-full cursor-pointer items-center justify-center px-4 py-[5px] text-center text-[14px] font-bold leading-snug text-[#002855] text-balance focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#002855]"
                    >
                      {rightItem.label}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Mobile stacked layout keeping left group then right group */}
            <div className="w-full sm:hidden">
              <div className="w-full divide-y divide-white">
                {LEFT_CATEGORY_BUTTONS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigateSubPage(item.id)}
                    className={`flex min-h-[36px] w-full cursor-pointer items-center justify-center px-3 py-[6px] text-center text-[13.5px] font-bold leading-snug text-[#002855] text-balance focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#002855] ${
                      idx % 2 === 0 ? 'bg-[#fafafa]' : 'bg-[#e7e7e7]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <div className="mt-2 w-full divide-y divide-white">
                {RIGHT_CATEGORY_BUTTONS.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigateSubPage(item.id)}
                    className={`flex min-h-[36px] w-full cursor-pointer items-center justify-center px-3 py-[6px] text-center text-[13.5px] font-bold leading-snug text-[#002855] text-balance focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#002855] ${
                      idx % 2 === 0 ? 'bg-[#fafafa]' : 'bg-[#e7e7e7]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-3">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex min-h-[32px] cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#646B73] transition-colors hover:text-[#002855] hover:underline underline-offset-4"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Voltar às edições
            </button>
          </div>

          {edition.year === 2017 && <EditionAwardsCriteria />}
        </section>
      ) : (
        /* Official Awardees Table — crisp side margins, #fafafa / #e7e7e7 stripes, darker normal-weight text, thicker white vertical dividers */
        <section className="w-full px-4 pt-4 pb-8 sm:px-7 sm:pt-5">
          {/* Subtle back link */}
          <div className="mb-1">
            <button
              type="button"
              onClick={() => onNavigateSubPage(null)}
              className="inline-flex cursor-pointer items-center gap-1 text-[13px] font-medium text-[#555B62] transition-colors hover:text-[#002855] hover:underline underline-offset-2"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Voltar às categorias
            </button>
          </div>

          {/* PIC & PICME Banners — only PIC on Menção Honrosa; hidden on institutional pages */}
          {!isInstitutionalPage && (
            <div className="mt-3 mb-5 flex flex-col items-center gap-3 sm:mt-4 sm:mb-6 sm:gap-4">
              <a
                href="https://www.obmep.org.br/pic.htm"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Programa de Iniciação Científica da OBMEP (PIC)"
                className="block w-full max-w-[700px]"
              >
                <img
                  src={OBMEP_ASSETS.picBanner}
                  alt={`Se você ganhou Medalha ou Menção Honrosa na ${edition.displayLabel} clique aqui para saber mais sobre o PIC - Programa de Iniciação Científica da OBMEP`}
                  referrerPolicy="no-referrer"
                  className="h-auto w-full object-contain"
                />
              </a>
              {!isMentionPage && (
                <a
                  href="https://www.obmep.org.br/picme.htm"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Programa de Iniciação Científica e Mestrado (PICME)"
                  className="block w-full max-w-[700px]"
                >
                  <img
                    src={OBMEP_ASSETS.picmeBanner}
                    alt="Se você ganhou medalha da OBMEP e/ou da OBM e estará cursando a graduação clique aqui para mais informações sobre o PICME - Programa de Iniciação Científica e Mestrado"
                    referrerPolicy="no-referrer"
                    className="h-auto w-full object-contain"
                  />
                </a>
              )}
            </div>
          )}

          {/* Centered Title */}
          <h1
            className={`text-center text-[19px] font-bold leading-snug text-[#111111] text-balance sm:text-[24px] ${
              isInstitutionalPage ? 'mt-4 sm:mt-5' : ''
            }`}
          >
            {subPageHeading}
          </h1>

          {/* Metadata Lines (teachers & schools render per-section official headers) */}
          {!isTeachersPage && !isSchoolsPage && (
            <div className="mt-4 space-y-[3px] text-left leading-[1.4] sm:mt-5">
              {isMedalPage ? (
                <p className="text-[13.5px] text-[#000000] sm:text-[16px]">
                  <span className="font-normal">{subPageMetaLine} </span>
                  <span className="font-bold text-[#001F6B]">{prizesLine}</span>
                </p>
              ) : (
                <>
                  <p className="text-[13.5px] font-normal text-[#000000] sm:text-[16px]">
                    {subPageMetaLine}
                  </p>
                  <p className="text-[13.5px] font-bold text-[#001F6B] sm:text-[15px]">
                    {prizesLine}
                  </p>
                </>
              )}
              <p
                className={`text-[13.5px] text-[#000000] sm:text-[15px] ${
                  isDepartmentsPage ? 'font-bold' : 'font-normal'
                }`}
              >
                {subPageDescription}
              </p>
              {edition.isSampleData && (
                <p className="pt-0.5 text-[12px] font-normal text-[#6B7280] sm:text-[13px]">
                  * Lista de exemplo exibida apenas para visualização do modelo oficial.
                </p>
              )}
            </div>
          )}

          {/* Mobile-only Official Stacked Blocks (square corners, glued together, #fafafa / #e7e7e7 only, no hover highlight) */}
          <div className="mt-4 sm:hidden">
            {isMedalPage && medalRowsByLevel && (
              <div className="space-y-6">
                {medalRowsByLevel.map(({ level, rows }) => (
                  <RankedMobileBlocks
                    key={level}
                    title={`Nível ${level}`}
                    sectionBarBg={sectionBarBg}
                    mode="medal"
                    rows={rows}
                  />
                ))}
              </div>
            )}

            {isMentionPage && (
              <RankedMobileBlocks
                title={`Nível ${activeMentionLevel}`}
                sectionBarBg={sectionBarBg}
                mode="mention"
                rows={mentionRows}
              />
            )}

            {isStudentLevel && (
              <>
                <div
                  className={`w-full px-3.5 py-2 text-left text-[21px] font-bold leading-tight text-[#000000] ${sectionBarBg}`}
                >
                  {tableGroupTitle}
                </div>
                <div className="w-full select-text">
                  {studentRows.length === 0 ? (
                    <div className="rounded-none bg-[#fafafa] px-3.5 py-3 text-[13.5px] leading-[1.45] text-[#000000]">
                      {EMPTY_LEVEL_MESSAGE}
                    </div>
                  ) : (
                    studentRows.map((student, idx) => (
                      <article
                        key={student.id}
                        data-mobile-awardee-card=""
                        className={`rounded-none px-3.5 py-3 text-[13.5px] leading-[1.45] text-[#000000] ${
                          idx % 2 === 0 ? 'bg-[#fafafa]' : 'bg-[#e7e7e7]'
                        }`}
                      >
                        <p>
                          <span className="text-[12px] text-[#4B5563]">Nome: </span>
                          <span className="font-bold uppercase">{student.name}</span>
                        </p>
                        <p>
                          <span className="text-[12px] text-[#4B5563]">Escola: </span>
                          <span className="uppercase">{student.school}</span>
                        </p>
                        <p>
                          <span className="text-[12px] text-[#4B5563]">Tipo: </span>
                          <span className="uppercase">
                            {getSchoolTypeCode(student.network)}
                          </span>
                        </p>
                        <p>
                          <span className="text-[12px] text-[#4B5563]">Município: </span>
                          <span className="uppercase">
                            {student.city ?? 'ABRE CAMPO'}
                          </span>
                        </p>
                        <p>
                          <span className="text-[12px] text-[#4B5563]">UF: </span>
                          <span className="uppercase">{student.uf ?? 'MG'}</span>
                        </p>
                        <p>
                          <span className="text-[12px] text-[#4B5563]">Medalha: </span>
                          <span
                            className={
                              getMedalLabel(student.category) !== '---'
                                ? 'font-bold'
                                : ''
                            }
                          >
                            {getMedalLabel(student.category)}
                          </span>
                        </p>
                        <p>
                          <span className="text-[12px] text-[#4B5563]">Menção: </span>
                          <span>{getMentionLabel(student.category)}</span>
                        </p>
                      </article>
                    ))
                  )}
                </div>
              </>
            )}

            {isTeachersPage && teacherSectionsData && (
              <div className="space-y-7 pt-2">
                {teacherSectionsData.map(({ section, rows }) => (
                  <TeacherSectionMobile
                    key={section.item}
                    section={section}
                    sectionBarBg={sectionBarBg}
                    rows={rows}
                  />
                ))}
              </div>
            )}

            {isSchoolsPage && schoolSectionsData && (
              <div className="space-y-7 pt-2">
                {schoolSectionsData.map(({ section, rows }) => (
                  <SchoolSectionMobile
                    key={section.item}
                    section={section}
                    sectionBarBg={sectionBarBg}
                    rows={rows}
                  />
                ))}
              </div>
            )}

            {isDepartmentsPage && (
              <>
                <div
                  className={`w-full px-3.5 py-2 text-left text-[15px] font-bold leading-tight text-[#000000] ${sectionBarBg}`}
                >
                  {tableGroupTitle}
                </div>
                <div className="w-full select-text">
                  {departmentRows.length === 0 ? (
                    <div className="rounded-none bg-[#fafafa] px-3.5 py-3 text-[13.5px] leading-[1.45] text-[#000000]">
                      {EMPTY_DEPARTMENTS_MESSAGE}
                    </div>
                  ) : (
                    departmentRows.map((dept, idx) => (
                      <article
                        key={dept.id}
                        data-mobile-awardee-card=""
                        className={`rounded-none px-3.5 py-3 text-[13.5px] leading-[1.45] text-[#000000] ${
                          idx % 2 === 0 ? 'bg-[#fafafa]' : 'bg-[#e7e7e7]'
                        }`}
                      >
                        <p>
                          <span className="text-[12px] text-[#4B5563]">UF: </span>
                          <span className="font-bold uppercase">MG</span>
                        </p>
                        <p>
                          <span className="text-[12px] text-[#4B5563]">Município: </span>
                          <span className="uppercase">
                            {dept.city ?? 'ABRE CAMPO'}
                          </span>
                        </p>
                        <p>
                          <span className="text-[12px] text-[#4B5563]">Secretaria: </span>
                          <span className="font-bold uppercase">{dept.name}</span>
                        </p>
                        <p>
                          <span className="text-[12px] text-[#4B5563]">Premiação: </span>
                          <span>{dept.award}</span>
                        </p>
                      </article>
                    ))
                  )}
                </div>
              </>
            )}
          </div>

          {/* Desktop-only Striped Table with Thicker White Vertical Column Dividers */}
          <div className="hidden w-full overflow-x-auto sm:mt-3 sm:block">
            {isMedalPage && medalRowsByLevel && (
              <div className="space-y-8">
                {medalRowsByLevel.map(({ level, rows }) => (
                  <RankedDesktopTable
                    key={level}
                    title={`Nível ${level}`}
                    sectionBarBg={sectionBarBg}
                    mode="medal"
                    rows={rows}
                  />
                ))}
              </div>
            )}

            {isMentionPage && (
              <RankedDesktopTable
                title={`Nível ${activeMentionLevel}`}
                sectionBarBg={sectionBarBg}
                mode="mention"
                rows={mentionRows}
              />
            )}

            {isStudentLevel && (
              <table className="w-full min-w-[820px] table-fixed border-collapse text-left">
                <colgroup>
                  <col className="w-[27%]" />
                  <col className="w-[33%]" />
                  <col className="w-[5%]" />
                  <col className="w-[16%]" />
                  <col className="w-[4.5%]" />
                  <col className="w-[7.5%]" />
                  <col className="w-[7%]" />
                </colgroup>
                <thead>
                  <tr className={`hidden sm:table-row ${sectionBarBg}`}>
                    <th
                      colSpan={7}
                      scope="colgroup"
                      className="py-1.5 text-center text-[20px] font-bold leading-tight text-black sm:text-[23px]"
                    >
                      {tableGroupTitle}
                    </th>
                  </tr>
                  <tr className={sectionBarBg}>
                    <th
                      scope="col"
                      className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
                    >
                      Nome
                    </th>
                    <th
                      scope="col"
                      className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
                    >
                      Escola
                    </th>
                    <th
                      scope="col"
                      className="border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
                    >
                      Tipo
                    </th>
                    <th
                      scope="col"
                      className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
                    >
                      Município
                    </th>
                    <th
                      scope="col"
                      className="border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
                    >
                      UF
                    </th>
                    <th
                      scope="col"
                      className="border-r-[6px] border-white px-2 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
                    >
                      Medalha
                    </th>
                    <th
                      scope="col"
                      className="px-2 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
                    >
                      Menção
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {studentRows.length === 0 ? (
                    <tr className="bg-[#fafafa] select-text">
                      <td
                        colSpan={7}
                        className="px-3 py-[7px] text-left text-[13px] font-normal leading-[1.35] text-[#000000] sm:text-[14.5px]"
                      >
                        {EMPTY_LEVEL_MESSAGE}
                      </td>
                    </tr>
                  ) : (
                    studentRows.map((student, idx) => (
                      <tr
                        key={student.id}
                        className={
                          idx % 2 === 0
                            ? 'bg-[#fafafa] select-text'
                            : 'bg-[#e7e7e7] select-text'
                        }
                      >
                        <td className="border-r-[6px] border-white px-3 py-[6px] text-left text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                          {student.name}
                        </td>
                        <td className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                          {student.school}
                        </td>
                        <td className="whitespace-nowrap border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                          {getSchoolTypeCode(student.network)}
                        </td>
                        <td className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                          {student.city ?? 'ABRE CAMPO'}
                        </td>
                        <td className="whitespace-nowrap border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                          {student.uf ?? 'MG'}
                        </td>
                        <td className="whitespace-nowrap border-r-[6px] border-white px-2 py-[6px] text-center text-[13px] font-normal leading-[1.35] text-[#000000] sm:text-[14.5px]">
                          {getMedalLabel(student.category)}
                        </td>
                        <td className="whitespace-nowrap px-2 py-[6px] text-center text-[13px] font-normal leading-[1.35] text-[#000000] sm:text-[14.5px]">
                          {getMentionLabel(student.category)}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}

            {isTeachersPage && teacherSectionsData && (
              <div className="space-y-8 pt-4">
                {teacherSectionsData.map(({ section, rows }) => (
                  <TeacherSectionDesktop
                    key={section.item}
                    section={section}
                    sectionBarBg={sectionBarBg}
                    rows={rows}
                  />
                ))}
              </div>
            )}

            {isSchoolsPage && schoolSectionsData && (
              <div className="space-y-8 pt-4">
                {schoolSectionsData.map(({ section, rows }) => (
                  <SchoolSectionDesktop
                    key={section.item}
                    section={section}
                    sectionBarBg={sectionBarBg}
                    rows={rows}
                  />
                ))}
              </div>
            )}

            {isDepartmentsPage && (
              <table className="w-full min-w-[680px] table-fixed border-collapse text-left">
                <colgroup>
                  <col className="w-[6%]" />
                  <col className="w-[22%]" />
                  <col className="w-[46%]" />
                  <col className="w-[26%]" />
                </colgroup>
                <thead>
                  <tr className={sectionBarBg}>
                    <th
                      scope="col"
                      className="border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
                    >
                      UF
                    </th>
                    <th
                      scope="col"
                      className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
                    >
                      Município
                    </th>
                    <th
                      scope="col"
                      className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
                    >
                      Secretaria
                    </th>
                    <th
                      scope="col"
                      className="px-3 py-[6px] text-center text-[13px] font-medium text-[#000000] sm:text-[14.5px]"
                    >
                      Premiação
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {departmentRows.length === 0 ? (
                    <tr className="bg-[#fafafa] select-text">
                      <td
                        colSpan={4}
                        className="px-3 py-[7px] text-left text-[13px] font-normal leading-[1.35] text-[#000000] sm:text-[14.5px]"
                      >
                        {EMPTY_DEPARTMENTS_MESSAGE}
                      </td>
                    </tr>
                  ) : (
                    departmentRows.map((dept, idx) => (
                      <tr
                        key={dept.id}
                        className={
                          idx % 2 === 0
                            ? 'bg-[#fafafa] select-text'
                            : 'bg-[#e7e7e7] select-text'
                        }
                      >
                        <td className="whitespace-nowrap border-r-[6px] border-white px-1.5 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                          MG
                        </td>
                        <td className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                          {dept.city ?? 'ABRE CAMPO'}
                        </td>
                        <td className="border-r-[6px] border-white px-3 py-[6px] text-center text-[13px] font-normal uppercase leading-[1.35] text-[#000000] sm:text-[14.5px]">
                          {dept.name}
                        </td>
                        <td className="px-3 py-[6px] text-center text-[13px] font-normal leading-[1.35] text-[#000000] sm:text-[14.5px]">
                          {dept.award}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            )}
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => onNavigateSubPage(null)}
              className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 text-[13px] font-medium text-[#555B62] hover:text-[#002855] hover:underline underline-offset-4"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Voltar para Premiação {edition.displayLabel}
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
