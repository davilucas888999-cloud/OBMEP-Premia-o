import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeEditionStats,
  filterAwardees,
  filterEditionsByStatus,
  findEditionBySlug,
  getAdjacentEditions,
  matchesMedalTier,
  normalizeText,
  parseRouteHash,
  rankAwardeesByScore,
  sortByNamePtBR,
  sortEditionsDescending,
} from './editionUtils';
import type { Edition } from '../types/obmep';

const sampleEditions: Edition[] = [
  {
    slug: '13-obmep-2017',
    number: 13,
    year: 2017,
    title: '13ª OBMEP',
    displayLabel: 'OBMEP 2017',
    subtitle: 'Edição 2017',
    tileColor: '#00A5E6',
    sectionBarColor: '#7ED4F0',
    symbolVariant: 'dark',
    status: 'em_preparacao',
    summary: 'Teste 2017',
    awardees: [],
    honoredTeachers: [],
    honoredSchools: [],
    honoredDepartments: [],
  },
  {
    slug: '20-obmep-2025',
    number: 20,
    year: 2025,
    title: '20ª OBMEP',
    displayLabel: '20ª OBMEP',
    subtitle: 'Edição 2025',
    tileColor: '#A2C72E',
    sectionBarColor: '#CBE07E',
    symbolVariant: 'dark',
    status: 'publicada',
    summary: 'Teste 2025',
    awardees: [
      {
        id: '1',
        name: 'José da Silva',
        school: 'Escola Estadual Central',
        network: 'Estadual',
        level: 1,
        category: 'ouro_nacional',
      },
      {
        id: '2',
        name: 'Ana Oliveira',
        school: 'Escola Municipal Norte',
        network: 'Municipal',
        level: 2,
        category: 'prata_regional',
      },
      {
        id: '3',
        name: 'Beatriz Souza',
        school: 'Escola Estadual Central',
        network: 'Estadual',
        level: 3,
        category: 'mencao_honrosa',
      },
    ],
    honoredTeachers: [],
    honoredSchools: [
      {
        id: 's1',
        name: 'Escola Estadual Sul',
        network: 'Estadual',
        award: 'Destaque',
      },
    ],
    honoredDepartments: [],
  },
];

test('normalizeText removes Portuguese diacritics and lowercases', () => {
  assert.equal(normalizeText('  José São João  '), 'jose sao joao');
});

test('sortByNamePtBR sorts Portuguese names alphabetically ignoring case and accents', () => {
  const sorted = sortByNamePtBR([
    { name: 'Carlos' },
    { name: 'Ágata' },
    { name: 'Beatriz' },
  ]);
  assert.deepEqual(
    sorted.map((x) => x.name),
    ['Ágata', 'Beatriz', 'Carlos'],
  );
});

test('sortEditionsDescending orders editions newest year first', () => {
  const sorted = sortEditionsDescending(sampleEditions);
  assert.equal(sorted[0].year, 2025);
  assert.equal(sorted[1].year, 2017);
});

test('filterEditionsByStatus returns only matching editions', () => {
  assert.equal(filterEditionsByStatus(sampleEditions, 'publicada').length, 1);
  assert.equal(filterEditionsByStatus(sampleEditions, 'em_preparacao').length, 1);
  assert.equal(filterEditionsByStatus(sampleEditions, 'todas').length, 2);
});

test('computeEditionStats tallies medals, mentions, and unique schools', () => {
  const stats = computeEditionStats(sampleEditions[1]);
  assert.equal(stats.totalAwardees, 3);
  assert.equal(stats.nationalMedals, 1);
  assert.equal(stats.regionalMedals, 1);
  assert.equal(stats.honorableMentions, 1);
  assert.equal(stats.goldCount, 1);
  assert.equal(stats.silverCount, 1);
  assert.equal(stats.bronzeCount, 0);
  assert.equal(stats.uniqueSchools, 3);
});

test('filterAwardees filters by accent-insensitive query, level, category, and school', () => {
  const awardees = sampleEditions[1].awardees;
  assert.equal(
    filterAwardees(awardees, {
      query: 'jose',
      level: 'todos',
      category: 'todas',
      school: 'todas',
    }).length,
    1,
  );
  assert.equal(
    filterAwardees(awardees, {
      query: '',
      level: 2,
      category: 'prata_regional',
      school: 'Escola Municipal Norte',
    }).length,
    1,
  );
  assert.equal(
    filterAwardees(awardees, {
      query: '',
      level: 1,
      category: 'mencao_honrosa',
      school: 'todas',
    }).length,
    0,
  );
});

test('getAdjacentEditions returns previous and next chronologically', () => {
  const adjNewest = getAdjacentEditions(sampleEditions, '20-obmep-2025');
  assert.equal(adjNewest.next, undefined);
  assert.equal(adjNewest.previous?.slug, '13-obmep-2017');

  const adjOldest = getAdjacentEditions(sampleEditions, '13-obmep-2017');
  assert.equal(adjOldest.next?.slug, '20-obmep-2025');
  assert.equal(adjOldest.previous, undefined);
});

test('findEditionBySlug locates exact match or returns undefined', () => {
  assert.equal(findEditionBySlug(sampleEditions, '13-obmep-2017')?.number, 13);
  assert.equal(findEditionBySlug(sampleEditions, 'missing'), undefined);
});

test('parseRouteHash resolves home, edition, sub-page, and section anchors', () => {
  assert.deepEqual(parseRouteHash(''), {
    view: 'home',
    slug: null,
    subPage: null,
    sectionId: null,
  });
  assert.deepEqual(parseRouteHash('#/edicao/13-obmep-2017'), {
    view: 'edition',
    slug: '13-obmep-2017',
    subPage: null,
    sectionId: null,
  });
  assert.deepEqual(parseRouteHash('#/edicao/13-obmep-2017/nivel-1'), {
    view: 'edition',
    slug: '13-obmep-2017',
    subPage: 'nivel-1',
    sectionId: null,
  });
  assert.deepEqual(parseRouteHash('#/edicao/13-obmep-2017/secretarias'), {
    view: 'edition',
    slug: '13-obmep-2017',
    subPage: 'secretarias',
    sectionId: null,
  });
  assert.deepEqual(parseRouteHash('#/edicao/13-obmep-2017/medalha-ouro'), {
    view: 'edition',
    slug: '13-obmep-2017',
    subPage: 'medalha-ouro',
    sectionId: null,
  });
  assert.deepEqual(parseRouteHash('#/edicao/13-obmep-2017/mencao-nivel-2'), {
    view: 'edition',
    slug: '13-obmep-2017',
    subPage: 'mencao-nivel-2',
    sectionId: null,
  });
  assert.deepEqual(parseRouteHash('#categorias'), {
    view: 'home',
    slug: null,
    subPage: null,
    sectionId: 'categorias',
  });
});

test('matchesMedalTier matches both national and regional medals of the given tier', () => {
  assert.equal(matchesMedalTier('ouro_nacional', 'ouro'), true);
  assert.equal(matchesMedalTier('ouro_regional', 'ouro'), true);
  assert.equal(matchesMedalTier('prata_nacional', 'ouro'), false);
  assert.equal(matchesMedalTier('bronze_regional', 'bronze'), true);
  assert.equal(matchesMedalTier('mencao_honrosa', 'bronze'), false);
});

test('rankAwardeesByScore orders descending, breaks ties alphabetically, and blanks tied rank labels', () => {
  const ranked = rankAwardeesByScore([
    { id: '1', name: 'Guilherme', school: 'E1', network: 'Estadual', level: 1, category: 'mencao_honrosa', score: 54 },
    { id: '2', name: 'Daniel', school: 'E1', network: 'Estadual', level: 1, category: 'mencao_honrosa', score: 53 },
    { id: '3', name: 'Lucas', school: 'E1', network: 'Estadual', level: 1, category: 'mencao_honrosa', score: 56 },
    { id: '4', name: 'Aline', school: 'E1', network: 'Estadual', level: 1, category: 'mencao_honrosa', score: 54 },
  ]);
  assert.deepEqual(
    ranked.map((r) => [r.rankLabel, r.awardee.name]),
    [
      ['1', 'Lucas'],
      ['2', 'Aline'],
      ['', 'Guilherme'],
      ['4', 'Daniel'],
    ],
  );
});

test('rankAwardeesByScore handles empty, single un-scored, and multi un-scored lists honestly', () => {
  assert.deepEqual(rankAwardeesByScore([]), []);

  const single = rankAwardeesByScore([
    { id: '1', name: 'Wemerson', school: 'E1', network: 'Municipal', level: 2, category: 'bronze_nacional' },
  ]);
  assert.deepEqual(single.map((r) => [r.rankLabel, r.awardee.name]), [['1', 'Wemerson']]);

  const multiUnscored = rankAwardeesByScore([
    { id: '1', name: 'Zé', school: 'E1', network: 'Estadual', level: 2, category: 'mencao_honrosa' },
    { id: '2', name: 'Ana', school: 'E1', network: 'Estadual', level: 2, category: 'mencao_honrosa' },
  ]);
  assert.deepEqual(multiUnscored.map((r) => [r.rankLabel, r.awardee.name]), [
    ['', 'Ana'],
    ['', 'Zé'],
  ]);
});
