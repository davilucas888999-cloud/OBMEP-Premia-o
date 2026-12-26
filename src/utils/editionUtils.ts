import {
  AwardCategory,
  Awardee,
  CompetitionLevel,
  Edition,
  EditionStats,
  EditionStatus,
  EditionSubPage,
  MedalTier,
  RankedAwardee,
} from '../types/obmep';

export interface AwardeeFilters {
  query: string;
  level: CompetitionLevel | 'todos';
  category: AwardCategory | 'todas';
  school: string;
}

const VALID_SUB_PAGES: readonly EditionSubPage[] = [
  'nivel-1',
  'nivel-2',
  'nivel-3',
  'professores',
  'escolas',
  'secretarias',
  'medalha-ouro',
  'medalha-prata',
  'medalha-bronze',
  'mencao-nivel-1',
  'mencao-nivel-2',
  'mencao-nivel-3',
];

export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function sortByNamePtBR<T extends { name: string }>(items: T[]): T[] {
  return [...items].sort((a, b) =>
    a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' }),
  );
}

export function matchesMedalTier(category: AwardCategory, tier: MedalTier): boolean {
  switch (tier) {
    case 'ouro':
      return category === 'ouro_nacional' || category === 'ouro_regional';
    case 'prata':
      return category === 'prata_nacional' || category === 'prata_regional';
    case 'bronze':
      return category === 'bronze_nacional' || category === 'bronze_regional';
  }
}

/**
 * Ranks awardees by descending 2nd-phase score, breaking ties alphabetically (pt-BR).
 * Follows official OBMEP competition ranking: tied rows share the same position and leave
 * subsequent tied rank labels blank (e.g., 1, "", 3).
 * If a list has multiple students without recorded scores, they are sorted alphabetically
 * with blank rank labels so rankings are never fabricated.
 */
export function rankAwardeesByScore(awardees: Awardee[]): RankedAwardee[] {
  if (awardees.length === 0) return [];

  const allScored = awardees.every((a) => typeof a.score === 'number');
  if (!allScored) {
    const sorted = sortByNamePtBR(awardees);
    if (sorted.length === 1) {
      return [{ awardee: sorted[0], rankLabel: '1' }];
    }
    return sorted.map((awardee) => ({ awardee, rankLabel: '' }));
  }

  const sorted = [...awardees].sort((a, b) => {
    const diff = (b.score ?? 0) - (a.score ?? 0);
    if (diff !== 0) return diff;
    return a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' });
  });

  return sorted.map((awardee, idx) => {
    if (idx === 0) {
      return { awardee, rankLabel: '1' };
    }
    const prev = sorted[idx - 1];
    if (awardee.score === prev.score) {
      return { awardee, rankLabel: '' };
    }
    return { awardee, rankLabel: String(idx + 1) };
  });
}

export function sortEditionsDescending(editions: Edition[]): Edition[] {
  return [...editions].sort((a, b) => {
    if (b.year !== a.year) return b.year - a.year;
    return b.number - a.number;
  });
}

export function filterEditionsByStatus(
  editions: Edition[],
  status: EditionStatus | 'todas',
): Edition[] {
  const sorted = sortEditionsDescending(editions);
  if (status === 'todas') return sorted;
  return sorted.filter((edition) => edition.status === status);
}

export function findEditionBySlug(
  editions: Edition[],
  slug: string | null,
): Edition | undefined {
  if (!slug) return undefined;
  return editions.find((edition) => edition.slug === slug);
}

export function getAdjacentEditions(
  editions: Edition[],
  currentSlug: string,
): { previous?: Edition; next?: Edition } {
  const sorted = sortEditionsDescending(editions);
  const index = sorted.findIndex((edition) => edition.slug === currentSlug);
  if (index === -1) return {};
  return {
    next: index > 0 ? sorted[index - 1] : undefined,
    previous: index < sorted.length - 1 ? sorted[index + 1] : undefined,
  };
}

export function computeEditionStats(edition: Edition): EditionStats {
  const schools = new Set<string>();
  let nationalMedals = 0;
  let regionalMedals = 0;
  let honorableMentions = 0;
  let goldCount = 0;
  let silverCount = 0;
  let bronzeCount = 0;

  for (const awardee of edition.awardees) {
    schools.add(awardee.school.trim());
    switch (awardee.category) {
      case 'ouro_nacional':
        nationalMedals += 1;
        goldCount += 1;
        break;
      case 'prata_nacional':
        nationalMedals += 1;
        silverCount += 1;
        break;
      case 'bronze_nacional':
        nationalMedals += 1;
        bronzeCount += 1;
        break;
      case 'ouro_regional':
        regionalMedals += 1;
        goldCount += 1;
        break;
      case 'prata_regional':
        regionalMedals += 1;
        silverCount += 1;
        break;
      case 'bronze_regional':
        regionalMedals += 1;
        bronzeCount += 1;
        break;
      case 'mencao_honrosa':
        honorableMentions += 1;
        break;
    }
  }

  for (const school of edition.honoredSchools) {
    schools.add(school.name.trim());
  }

  return {
    totalAwardees: edition.awardees.length,
    nationalMedals,
    regionalMedals,
    honorableMentions,
    goldCount,
    silverCount,
    bronzeCount,
    uniqueSchools: schools.size,
  };
}

export function getUniqueAwardeeSchools(awardees: Awardee[]): string[] {
  const set = new Set<string>();
  for (const awardee of awardees) {
    const trimmed = awardee.school.trim();
    if (trimmed) set.add(trimmed);
  }
  return Array.from(set).sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

export function filterAwardees(
  awardees: Awardee[],
  filters: AwardeeFilters,
): Awardee[] {
  const normalizedQuery = normalizeText(filters.query);

  return awardees.filter((awardee) => {
    if (filters.level !== 'todos' && awardee.level !== filters.level) {
      return false;
    }
    if (filters.category !== 'todas' && awardee.category !== filters.category) {
      return false;
    }
    if (filters.school !== 'todas' && awardee.school !== filters.school) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = normalizeText(`${awardee.name} ${awardee.school}`);
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function formatEditionStatus(status: EditionStatus): string {
  return status === 'publicada' ? 'Publicada' : 'Em preparação';
}

export function isValidSubPage(value: string | undefined): value is EditionSubPage {
  if (!value) return false;
  return (VALID_SUB_PAGES as readonly string[]).includes(value);
}

export function parseRouteHash(hash: string): {
  view: 'home' | 'edition';
  slug: string | null;
  subPage: EditionSubPage | null;
  sectionId: string | null;
} {
  const cleaned = hash.replace(/^#/, '');
  if (!cleaned || cleaned === '/') {
    return { view: 'home', slug: null, subPage: null, sectionId: null };
  }
  if (cleaned.startsWith('/edicao/')) {
    const rest = cleaned.replace('/edicao/', '').split('?')[0].replace(/\/$/, '');
    const [slug, maybeSub] = rest.split('/');
    return {
      view: 'edition',
      slug: slug || null,
      subPage: isValidSubPage(maybeSub) ? maybeSub : null,
      sectionId: null,
    };
  }
  const sectionCandidate = cleaned.replace(/^\//, '');
  if (['edicoes', 'categorias', 'niveis', 'sobre'].includes(sectionCandidate)) {
    return { view: 'home', slug: null, subPage: null, sectionId: sectionCandidate };
  }
  return { view: 'home', slug: null, subPage: null, sectionId: null };
}
