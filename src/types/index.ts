export interface SectionPage {
  slug: string;
  title: string;
  section: string;
  order: number;
  prev: string | null;
  next: string | null;
}

export interface SectionMeta {
  slug: string;
  title: string;
  pages: SectionPage[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface EdgeCase {
  title: string;
  problem: string;
  code: string;
  explanation: string;
  fix: string;
}

export interface ProgressEntry {
  completed: boolean;
  timestamp: string;
}

export type ProgressMap = Record<string, ProgressEntry>;
