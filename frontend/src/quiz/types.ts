export type ExamId = 'az-104' | 'dp-300';
export type Mode = 'practice' | 'exam' | 'review';
export type Paper = 'A' | 'B';
export type Range = 'all' | 'basic' | 'advanced';
export type ReviewFilter = 'both' | 'wrong' | 'uncertain';
export type FinishReason = 'manual' | 'timeout';

export interface Exam {
  code: string;
  label: string;
  credential: string;
  domainIds: string[];
}

export interface Domain {
  id: string;
  label: string;
  count: number;
}

export interface Question {
  id: string;
  number: number;
  domainId: string;
  caseId?: string | null;
  stem: string;
  options: { id: string; text: string }[];
  correct: string[];
  explanation: string;
  optionExplanations: Record<string, string | undefined>;
  references: { title: string; url: string }[];
}

export interface Bank {
  id: ExamId;
  schemaVersion: 1;
  version: string;
  domains: Domain[];
  questions: Question[];
  papers: Record<Paper, string[]>;
  cases: { id: string; firstQuestionId: string; questionIds: string[]; premise: string }[];
}

export interface Session {
  id: string;
  mode: Mode;
  paper: Paper | null;
  bankVersion: string;
  questionIds: string[];
  index: number;
  answers: Record<string, string[] | undefined>;
  checkedIds: string[];
  startedAt: number;
  deadline: number | null;
}

export interface Result extends Session {
  finishedAt: number;
  reason: FinishReason;
  gradedIds: string[];
  correctIds: string[];
  answered: number;
  elapsedSeconds: number;
}

export interface AnswerStat {
  lastCorrect: boolean;
  updatedAt: number;
}

export interface Progress {
  schemaVersion: 1;
  bankVersion: string;
  active: Session | null;
  stats: Record<string, AnswerStat | undefined>;
  uncertainIds: string[];
  history: Result[];
}
