import { examFor } from './exams.js';
import { assertBank } from './quiz.js';

export function examLocation(id: string) {
  const url = new URL(window.location.href);
  url.searchParams.set('exam', id);
  url.hash = '';
  return url.href;
}

export async function loadExam(id: string, signal: AbortSignal) {
  const exam = examFor(id);
  const response = await fetch(`${import.meta.env.BASE_URL}data/${id}.json`, { signal });
  if (!response.ok) throw new Error('无法加载题库，请重试或检查站点是否已完整构建。');
  const bank = assertBank(await response.json());
  if (bank.id !== id) throw new Error('加载的题库与所选考试不一致。');
  return { exam, bank };
}
