import type { Mode, Session } from './types';

export const modes: Record<Mode, { title: string; description: string; label: string }> = {
  practice: { title: '定向练习', description: '按知识领域选题，提交本题后立即查看答案和解析。', label: '不限时 · 即时解析' },
  exam: { title: '模拟考试', description: '两套 50 题混合卷，限时作答，交卷后统一复盘。', label: '50 题 · 限时作答' },
  review: { title: '错题复习', description: '重做答错或标记犹豫的题目。', label: '错题与犹豫题' },
};

export function sessionTitle(session: Session) {
  return session.mode === 'exam' ? `模拟考试 · ${session.paper} 卷` : modes[session.mode].title;
}

export function percent(numerator: number, denominator: number) {
  return denominator ? `${Math.round(numerator / denominator * 100)}%` : '—';
}

export function duration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}
