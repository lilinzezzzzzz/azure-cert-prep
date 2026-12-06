import type { AnswerStat, Bank, Domain, FinishReason, Mode, Paper, Progress, Question, Range, Result, ReviewFilter, Session } from './types';

export function assertBank(bank: unknown): Bank;
export function isCorrect(question: Question, selected?: string[]): boolean;
export function hasCompleteAnswer(question: Question, selected?: string[]): boolean;
export function selectQuestions(bank: Bank, options: { mode: Mode; domainId?: string; range?: Range; reviewFilter?: ReviewFilter }, state: Progress): string[];
export function createSession(bank: Bank, options: { mode: Mode; questionIds: string[]; paper?: Paper; durationMinutes?: number }, now?: number, id?: string): Session;
export function remainingSeconds(session: Session | null, now?: number): number | null;
export function hasExpired(session: Session | null, now?: number): boolean;
export function updateAnswer(session: Session, question: Question, selected: string[]): Session;
export function submitPractice(session: Session, question: Question, now?: number): { session: Session; stat: AnswerStat };
export function retryQuestion(session: Session, id: string): Session;
export function finishSession(bank: Bank, session: Session, now?: number, reason?: FinishReason): Result;
export function recordFinished(state: Progress, result: Result): Progress;
export function domainResults(bank: Bank, result: Result): (Domain & { graded: number; correct: number })[];
