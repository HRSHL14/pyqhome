export type Subject =
  | 'History'
  | 'Geography'
  | 'Environment'
  | 'Economy'
  | 'Science & Tech'
  | 'Polity'
  | 'Society'
  | 'Ethics'
  | 'Essay'
  | 'Internal Security'
  | 'Current Affairs';

export interface MatchPair {
  left: string;
  right: string;
}

export interface Question {
  id: number;
  /** Original question number in the paper (1..100) */
  qNo?: number;
  exam: string;
  year: number;
  paper: 'GS Paper I' | 'CSAT Paper II' | 'GS I' | 'GS II' | 'GS III' | 'GS IV' | 'Essay';
  subject: Subject;
  theme: string;
  microtheme: string;
  question: string;
  statements?: string[];
  pairs?: MatchPair[];
  options: string[];
  /** 0-indexed (0..3) corresponding to options (1)..(4) */
  correctOption?: number;
  answerStatus?: 'reference' | 'unverified';
  explanation?: string;
  /** True for Mains descriptive (written) questions */
  isDescriptive?: boolean;
  section?: 'A' | 'B';
  marks?: number;
  wordLimit?: number;
}

export type NavTab = 'practice' | 'mistakes' | 'tests' | 'notebook' | 'analytics';
