export type Subject =
  | 'History'
  | 'Geography'
  | 'Environment'
  | 'Economy'
  | 'Science & Tech'
  | 'Polity'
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
  paper: 'GS Paper I' | 'CSAT Paper II';
  subject: Subject;
  theme: string;
  microtheme: string;
  question: string;
  statements?: string[];
  pairs?: MatchPair[];
  options: [string, string, string, string];
  /** 0-indexed (0..3) corresponding to options (1)..(4) */
  correctOption?: number;
  answerStatus?: 'reference' | 'unverified';
  explanation?: string;
}

export type NavTab = 'practice' | 'mistakes' | 'tests' | 'notebook' | 'analytics';
