export interface AwardCriterionRow {
  groupLabel?: string;
  award: string;
  descriptionParagraphs: string[];
  levelBreakdown?: Array<{ label: string; text: string }>;
  isAlt: boolean;
}

export const OBMEP_2017_CRITERIA_ROWS: AwardCriterionRow[] = [
  // Alunos de Escolas Públicas
  {
    groupLabel: 'Alunos de Escolas Públicas',
    award: 'Medalhas de Ouro: 500',
    descriptionParagraphs: [
      'Alunos das escolas municipais, estaduais e federais. Primeiros colocados na classificação nacional.',
    ],
    levelBreakdown: [
      { label: 'Nível 1:', text: '200 medalhas' },
      { label: 'Nível 2:', text: '200 medalhas' },
      { label: 'Nível 3:', text: '100 medalhas' },
    ],
    isAlt: false,
  },
  {
    award: 'Medalhas de Prata: 1.500',
    descriptionParagraphs: [
      'Excluídas as notas dos alunos premiados com medalhas de ouro, os 500 primeiros alunos em cada nível:',
    ],
    levelBreakdown: [
      { label: 'Nível 1:', text: '500 medalhas' },
      { label: 'Nível 2:', text: '500 medalhas' },
      { label: 'Nível 3:', text: '500 medalhas' },
    ],
    isAlt: true,
  },
  {
    award: 'Medalhas de Bronze: 4.500',
    descriptionParagraphs: [
      'a) Excluídas as notas dos alunos premiados com medalhas de ouro e prata, as melhores notas de alunos de escolas não seletivas em sua respectiva Unidade da Federação (UF).',
      'b) Excluídas as notas dos alunos premiados com medalha de ouro e prata e excluídos os alunos premiados no ítem anterior, os alunos com melhores notas de todas as escolas na classificação nacional.',
    ],
    levelBreakdown: [
      { label: 'Nível 1:', text: '1.990 medalhas;' },
      { label: 'Nível 2:', text: '1.440 medalhas;' },
      { label: 'Nível 3:', text: '1.070 medalhas' },
    ],
    isAlt: false,
  },
  {
    award: 'Bolsas de Iniciação Científica Jr., do CNPq: 6.500',
    descriptionParagraphs: [
      'Alunos medalhistas de ouro, prata e bronze e matriculados em escolas públicas em 2018.',
    ],
    isAlt: true,
  },
  {
    award: 'Certificados de Menção Honrosa: até 46.200',
    descriptionParagraphs: [
      'a) Excluídas as notas dos alunos premiados com medalhas, as melhores notas de alunos de escolas não seletivas em sua respectiva Unidade de Federação (UF) - até 16.200 certificados.',
      'b) Excluídas as notas dos alunos premiados com medalha e excluídos os alunos premiados no ítem anterior, os alunos com melhores notas de todas as escolas - até 30.000 certificados.',
    ],
    levelBreakdown: [
      { label: 'Nível 1:', text: 'até 15.400 certificados;' },
      { label: 'Nível 2:', text: 'até 15.400 certificados;' },
      { label: 'Nível 3:', text: 'até 15.400 certificados;' },
    ],
    isAlt: false,
  },

  // Alunos de Escolas Privadas
  {
    groupLabel: 'Alunos de Escolas Privadas',
    award: 'medalhas de Ouro: 75',
    descriptionParagraphs: [
      'Alunos de Escolas Privadas. Primeiros colocados na classificação nacional.',
    ],
    levelBreakdown: [
      { label: 'Nível 1:', text: '25 medalhas' },
      { label: 'Nível 2:', text: '25 medalhas' },
      { label: 'Nível 3:', text: '25 medalhas' },
    ],
    isAlt: true,
  },
  {
    award: 'Medalhas de Prata: 225',
    descriptionParagraphs: [
      'Excluídas as notas dos alunos premiados com medalhas de ouro, os 75 primeiros alunos em cada nível.',
    ],
    levelBreakdown: [
      { label: 'Nível 1:', text: '75 medalhas' },
      { label: 'Nível 2:', text: '75 medalhas' },
      { label: 'Nível 3:', text: '75 medalhas' },
    ],
    isAlt: false,
  },
  {
    award: 'Medalhas de Bronze: 675',
    descriptionParagraphs: [
      'Excluídos os premiados com medalhas de ouro e prata, os primeiros alunos em cada nível.',
    ],
    levelBreakdown: [
      { label: 'Nível 1:', text: '225 medalhas;' },
      { label: 'Nível 2:', text: '225 medalhas;' },
      { label: 'Nível 3:', text: '225 medalhas' },
    ],
    isAlt: true,
  },
  {
    award: 'Certificados de Menção Honrosa: até 5.700',
    descriptionParagraphs: [
      'Excluídos os medalhistas de ouro, prata e bronze, os primeiros alunos em cada nível.',
    ],
    levelBreakdown: [
      { label: 'Nível 1:', text: '1.900 medalhas;' },
      { label: 'Nível 2:', text: '1.900 medalhas;' },
      { label: 'Nível 3:', text: '1.900 medalhas' },
    ],
    isAlt: false,
  },

  // Professores
  {
    groupLabel: 'Professores',
    award: 'Participação em encontro no IMPA, 1 diploma e 1 livro de apoio para formação matemática: 84',
    descriptionParagraphs: [
      'Os 2 (dois) professores de escola pública não seletiva com a maior média em sua UF (sendo um entre os grupos 1 e 8 e outro entre os grupos 9 e 15).',
      'Excluídos os premiados acima, os 2 (dois) professores de escola pública não seletiva com a maior média em seu Grupo.',
    ],
    isAlt: true,
  },
  {
    award: '1 diploma e 1 livro de apoio para formação matemática: 885',
    descriptionParagraphs: [
      'Em cada Grupo, de cada UF, 1 (um) professor de escola pública não seletiva que obtiver a maior média em seu Grupo, excluídos os premiados acima. Aos 30 (trinta) professores de escola não seletiva com a maior média nacional em seu Grupo, excluídos os premiados no item anterior.',
      'A 1 (um) professor de escola pública seletiva com a maior média nacional de cada grupo.',
      'A 1 (um) professor de escola privada com a maior média nacional de cada grupo.',
    ],
    isAlt: false,
  },

  // Escolas
  {
    groupLabel: 'Escolas',
    award: 'Kit Esportivo: 105',
    descriptionParagraphs: [
      'As 7 (sete) escolas públicas não seletivas que alcançarem a maior pontuação em cada um dos quinze grupos.',
    ],
    isAlt: true,
  },
  {
    award: 'Kit de material didático: 405',
    descriptionParagraphs: [
      'A escola pública não seletiva que alcançar o maior número de pontos em seu respectivo Grupo, em cada UF, excluídas as escolas premiadas no item anterior.',
    ],
    isAlt: false,
  },
  {
    award: 'Troféus',
    descriptionParagraphs: [
      'A escola seletiva que alcançar o maior número de pontos em seu respectivo Grupo.',
      'A escola privada que alcançar o maior número de pontos em seu respectivo Grupo.',
    ],
    isAlt: true,
  },

  // Secretarias Municipais de Educação
  {
    groupLabel: 'Secretarias Municipais de Educação',
    award: 'Troféus: 52',
    descriptionParagraphs: [
      'As 2 (duas) secretarias municipais que obtiverem a maior pontuação em sua respectiva UF.',
    ],
    isAlt: false,
  },
];

export interface CutoffScoreRow {
  level: string;
  gold: number;
  silver: number;
  bronze: number;
  mention: number;
}

export const OBMEP_2017_CUTOFF_SCORES: CutoffScoreRow[] = [
  { level: 'Nível 1', gold: 100, silver: 82, bronze: 59, mention: 47 },
  { level: 'Nível 2', gold: 91, silver: 70, bronze: 58, mention: 49 },
  { level: 'Nível 3', gold: 86, silver: 68, bronze: 50, mention: 38 },
];
