import { examFor } from './exams.js';

export function assertBank(bank) {
  if (bank?.schemaVersion !== 1 || typeof bank.version !== 'string' || !Array.isArray(bank.questions) || bank.questions.length !== 100) throw new Error('题库版本或结构不正确，请重新构建题库');
  examFor(bank.id);
  const ids = new Set();
  for (const question of bank.questions) {
    if (!question || ids.has(question.id) || typeof question.stem !== 'string' || !Array.isArray(question.options) || !Array.isArray(question.correct) || ![1, 2].includes(question.correct.length)) throw new Error('题目结构不完整');
    const letters = question.options.map((option) => option.id);
    if (new Set(letters).size !== letters.length || !question.correct.every((letter) => letters.includes(letter))) throw new Error('题目选项与答案不一致');
    ids.add(question.id);
  }
  if (!Array.isArray(bank.domains) || !Array.isArray(bank.cases) || !['A', 'B'].every((paper) => Array.isArray(bank.papers?.[paper]) && bank.papers[paper].length === 50 && bank.papers[paper].every((id) => ids.has(id)))) throw new Error('领域或模拟卷配置缺失');
  return bank;
}

export function isCorrect(question, selected = []) {
  return Array.isArray(selected) && new Set(selected).size === selected.length && selected.length === question.correct.length && question.correct.every((letter) => selected.includes(letter));
}

export function hasCompleteAnswer(question, selected = []) {
  return selected.length === question.correct.length;
}

export function selectQuestions(bank, { mode, domainId = 'all', range = 'all', reviewFilter = 'both' }, state) {
  return bank.questions.filter((question) => {
    if (domainId !== 'all' && question.domainId !== domainId) return false;
    if (mode === 'practice' && range === 'basic' && question.number > 30) return false;
    if (mode === 'practice' && range === 'advanced' && question.number <= 30) return false;
    if (mode !== 'review') return true;
    const wrong = state.stats[question.id]?.lastCorrect === false;
    const uncertain = state.uncertainIds.includes(question.id);
    return reviewFilter === 'wrong' ? wrong : reviewFilter === 'uncertain' ? uncertain : wrong || uncertain;
  }).map((question) => question.id);
}

export function createSession(bank, { mode, questionIds, paper = null, durationMinutes = 100 }, now = Date.now(), id = crypto.randomUUID()) {
  if (!['practice', 'exam', 'review'].includes(mode)) throw new Error('练习模式不正确');
  const known = new Set(bank.questions.map((question) => question.id));
  if (!questionIds?.length || new Set(questionIds).size !== questionIds.length || !questionIds.every((questionId) => known.has(questionId))) throw new Error('请选择至少一道有效题目');
  if (mode === 'exam' && (!Number.isInteger(durationMinutes) || durationMinutes < 1 || durationMinutes > 180)) throw new Error('练习时长应为 1–180 分钟');
  if (mode === 'exam' && (!['A', 'B'].includes(paper) || JSON.stringify(questionIds) !== JSON.stringify(bank.papers[paper]))) throw new Error('模拟考试必须使用完整的 A 卷或 B 卷');
  return { id, mode, paper, bankVersion: bank.version, questionIds: [...questionIds], index: 0, answers: {}, checkedIds: [], startedAt: now, deadline: mode === 'exam' ? now + durationMinutes * 60_000 : null };
}

export function remainingSeconds(session, now = Date.now()) {
  return !session || session.deadline === null ? null : Math.max(0, Math.ceil((session.deadline - now) / 1000));
}

export function hasExpired(session, now = Date.now()) {
  return session?.mode === 'exam' && now >= session.deadline;
}

export function updateAnswer(session, question, selected) {
  const allowed = new Set(question.options.map((option) => option.id));
  if (!Array.isArray(selected) || selected.some((letter) => !allowed.has(letter)) || new Set(selected).size !== selected.length) throw new Error('选项不正确');
  if (question.correct.length === 1 && selected.length > 1) throw new Error('单选题只能选择一项');
  if (!session.questionIds.includes(question.id)) throw new Error('题目不在当前场次');
  if (session.checkedIds.includes(question.id)) throw new Error('已提交的练习题需要先选择重新作答');
  return { ...session, answers: { ...session.answers, [question.id]: [...selected].sort() } };
}

export function submitPractice(session, question, now = Date.now()) {
  if (session.mode === 'exam') throw new Error('模拟考试应在交卷后统一评判');
  if (!hasCompleteAnswer(question, session.answers[question.id])) throw new Error(`本题需要选择 ${question.correct.length} 项`);
  const checkedIds = session.checkedIds.includes(question.id) ? session.checkedIds : [...session.checkedIds, question.id];
  return { session: { ...session, checkedIds }, stat: { lastCorrect: isCorrect(question, session.answers[question.id]), updatedAt: now } };
}

export function retryQuestion(session, id) {
  const answers = { ...session.answers };
  delete answers[id];
  return { ...session, answers, checkedIds: session.checkedIds.filter((questionId) => questionId !== id) };
}

export function finishSession(bank, session, now = Date.now(), reason = 'manual') {
  const questions = new Map(bank.questions.map((question) => [question.id, question]));
  const gradedIds = session.mode === 'exam' ? session.questionIds : session.checkedIds;
  const correctIds = gradedIds.filter((id) => isCorrect(questions.get(id), session.answers[id]));
  const answered = session.questionIds.filter((id) => hasCompleteAnswer(questions.get(id), session.answers[id])).length;
  const finishedAt = Math.max(session.startedAt, session.mode === 'exam' ? Math.min(now, session.deadline) : now);
  return {
    ...session, finishedAt, reason, gradedIds: [...gradedIds], correctIds, answered,
    elapsedSeconds: Math.max(0, Math.floor((finishedAt - session.startedAt) / 1000)),
  };
}

export function recordFinished(state, result) {
  const stats = { ...state.stats };
  if (result.mode === 'exam') {
    for (const id of result.gradedIds) stats[id] = { lastCorrect: result.correctIds.includes(id), updatedAt: result.finishedAt };
  }
  return { ...state, active: null, stats, history: [...state.history, result] };
}

export function domainResults(bank, result) {
  return bank.domains.map((domain) => {
    const ids = result.gradedIds.filter((id) => bank.questions.find((question) => question.id === id).domainId === domain.id);
    return { ...domain, graded: ids.length, correct: ids.filter((id) => result.correctIds.includes(id)).length };
  });
}
