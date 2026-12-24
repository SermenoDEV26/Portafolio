export type ProjectCategory =
  | 'all'
  | 'fullstack'
  | 'data-bi'
  | 'security-backend';

export type SpecialtyIconName = 'code' | 'database' | 'shield' | 'kanban';

export interface ProfileData {
  name: string;
  monogram: string;
  availabilityText: string;
  headlinePrimary: string;
  headlineAccent: string;
  summary: string;
  degreeShort: string;
  languages: string;
  location: string;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  cvPath: string;
  coreStack: string[];
  softSkills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  featured?: boolean;
  statusTag?: string;
  problem?: string;
  solution?: string;
  summary: string;
  stack: string[];
  image: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface SpecialtyItem {
  id: string;
  title: string;
  icon: SpecialtyIconName;
  description: string;
  bullets: string[];
  filterCategory: ProjectCategory;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  detail?: string;
}