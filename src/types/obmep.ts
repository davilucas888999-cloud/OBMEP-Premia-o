export type CompetitionLevel = 1 | 2 | 3;

export type AwardScope = 'nacional' | 'regional';

export type AwardCategory =
  | 'ouro_nacional'
  | 'prata_nacional'
  | 'bronze_nacional'
  | 'ouro_regional'
  | 'prata_regional'
  | 'bronze_regional'
  | 'mencao_honrosa';

export type EditionStatus = 'publicada' | 'em_preparacao';

export type EditionSubPage =
  | 'nivel-1'
  | 'nivel-2'
  | 'nivel-3'
  | 'professores'
  | 'escolas'
  | 'secretarias'
  | 'medalha-ouro'
  | 'medalha-prata'
  | 'medalha-bronze'
  | 'mencao-nivel-1'
  | 'mencao-nivel-2'
  | 'mencao-nivel-3';

export type MedalTier = 'ouro' | 'prata' | 'bronze';

export interface RankedAwardee {
  awardee: Awardee;
  /** Displayed competition rank label (blank string for ties or un-scored multi-row lists). */
  rankLabel: string;
}

export interface Awardee {
  id: string;
  name: string;
  school: string;
  network: 'Estadual' | 'Municipal' | 'Federal' | 'Privada';
  level: CompetitionLevel;
  category: AwardCategory;
  score?: number;
  city?: string;
  uf?: string;
}

export type TeacherAwardItem = '15.8.1' | '15.8.2.a' | '15.8.2.b' | '15.8.2.c';

export interface HonoredTeacher {
  id: string;
  name: string;
  school: string;
  award: string;
  uf?: string;
  city?: string;
  network?: 'Estadual' | 'Municipal' | 'Federal' | 'Privada';
  group?: string;
  awardItem?: TeacherAwardItem;
}

export type SchoolAwardItem = '16.4' | '16.5' | '16.9' | '16.6';

export interface HonoredSchool {
  id: string;
  name: string;
  network: 'Estadual' | 'Municipal' | 'Federal' | 'Privada';
  award: string;
  uf?: string;
  city?: string;
  group?: string;
  awardItem?: SchoolAwardItem;
}

export interface HonoredDepartment {
  id: string;
  name: string;
  city?: string;
  award: string;
}

export interface CeremonyDetails {
  date?: string;
  time?: string;
  venue?: string;
  address?: string;
  notes?: string;
}

export interface Edition {
  slug: string;
  number: number;
  year: number;
  title: string;
  displayLabel: string;
  subtitle: string;
  tileColor: string;
  sectionBarColor: string;
  symbolVariant: 'dark' | 'light';
  status: EditionStatus;
  summary: string;
  isSampleData?: boolean;
  awardees: Awardee[];
  honoredTeachers: HonoredTeacher[];
  honoredSchools: HonoredSchool[];
  honoredDepartments: HonoredDepartment[];
  ceremony?: CeremonyDetails;
}

export interface LevelReference {
  level: CompetitionLevel;
  title: string;
  grades: string;
  description: string;
}

export interface CategoryReference {
  key: string;
  title: string;
  scope: string;
  description: string;
  inkColorClass: string;
}

export interface EditionStats {
  totalAwardees: number;
  nationalMedals: number;
  regionalMedals: number;
  honorableMentions: number;
  goldCount: number;
  silverCount: number;
  bronzeCount: number;
  uniqueSchools: number;
}
