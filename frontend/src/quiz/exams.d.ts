import type { Exam, ExamId } from './types';

export const exams: Record<ExamId, Exam>;
export function examFor(id: string): Exam;
export function progressKey(id: string): string;
