import { progressKey } from './exams.js';
import { isCorrect } from './quiz.js';

export const STORAGE_KEY = progressKey('az-104');

export function emptyProgress(bank) {
  return { schemaVersion: 1, bankVersion: bank.version, active: null, stats: {}, uncertainIds: [], history: [] };
}

const record = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const timestamp = (value) => Number.isFinite(value) && value >= 0;

export function validateProgress(value, bank) {
  if (!record(value) || value.schemaVersion !== 1 || value.bankVersion !== bank.version) return false;
  const questions = new Map(bank.questions.map((question) => [question.id, question]));
  const validIds = (ids, available = [...questions.keys()]) => Array.isArray(ids) && new Set(ids).size === ids.length && ids.every((id) => available.includes(id));
  const validSession = (session) => {
    if (!record(session) || typeof session.id !== 'string' || !session.id || session.id.length > 100 || !['practice', 'exam', 'review'].includes(session.mode) || session.bankVersion !== bank.version) return false;
    if (!validIds(session.questionIds) || !session.questionIds.length || !Number.isInteger(session.index) || session.index < 0 || session.index >= session.questionIds.length || !timestamp(session.startedAt)) return false;
    if (session.mode === 'exam') {
      if (!['A', 'B'].includes(session.paper) || JSON.stringify(session.questionIds) !== JSON.stringify(bank.papers[session.paper])) return false;
      if (!timestamp(session.deadline) || session.deadline <= session.startedAt || session.deadline - session.startedAt > 180 * 60_000) return false;
    } else if (session.deadline !== null || session.paper !== null) return false;
    if (!record(session.answers) || !validIds(session.checkedIds, session.questionIds)) return false;
    for (const [id, selected] of Object.entries(session.answers)) {
      if (!session.questionIds.includes(id) || !Array.isArray(selected) || new Set(selected).size !== selected.length || !selected.every((letter) => questions.get(id).options.some((option) => option.id === letter))) return false;
      if (questions.get(id).correct.length === 1 && selected.length > 1) return false;
    }
    if (session.mode === 'exam' && session.checkedIds.length) return false;
    return session.checkedIds.every((id) => session.answers[id]?.length === questions.get(id).correct.length);
  };
  if (!record(value.stats) || !validIds(value.uncertainIds) || !Array.isArray(value.history)) return false;
  for (const [id, stat] of Object.entries(value.stats)) if (!questions.has(id) || !record(stat) || typeof stat.lastCorrect !== 'boolean' || !timestamp(stat.updatedAt)) return false;
  if (value.active !== null && !validSession(value.active)) return false;
  const sessionIds = new Set();
  if (value.active) sessionIds.add(value.active.id);
  for (const result of value.history) {
    if (!validSession(result) || sessionIds.has(result.id) || !timestamp(result.finishedAt) || result.finishedAt < result.startedAt || !['manual', 'timeout'].includes(result.reason)) return false;
    if (!validIds(result.gradedIds, result.questionIds) || !validIds(result.correctIds, result.gradedIds)) return false;
    const graded = result.mode === 'exam' ? result.questionIds : result.checkedIds;
    if (JSON.stringify(graded) !== JSON.stringify(result.gradedIds)) return false;
    const correct = graded.filter((id) => isCorrect(questions.get(id), result.answers[id]));
    if (JSON.stringify(correct) !== JSON.stringify(result.correctIds) || !Number.isInteger(result.answered) || result.answered < 0 || result.answered > result.questionIds.length || !Number.isInteger(result.elapsedSeconds) || result.elapsedSeconds < 0) return false;
    sessionIds.add(result.id);
  }
  return true;
}

export function openProgressStore(storage, bank) {
  const storageKey = progressKey(bank.id);
  let expectedRaw = null;
  let blocked = false;
  let resetRequired = false;
  let initial = emptyProgress(bank);
  let notice = '';
  try {
    if (!storage) throw new Error('unavailable');
    expectedRaw = storage.getItem(storageKey);
    if (expectedRaw !== null) {
      const parsed = JSON.parse(expectedRaw);
      if (!validateProgress(parsed, bank)) {
        blocked = true;
        resetRequired = true;
        notice = parsed?.bankVersion !== bank.version
          ? '题库版本已更新，原记录已保留。点击“刷新页面”确认重置后可重新保存；确认前的新作答仅临时保留。'
          : '本机记录无法完整读取，原数据已保留。点击“刷新页面”确认重置后可重新保存；确认前的新作答仅临时保留。';
      } else initial = parsed;
    }
  } catch {
    blocked = expectedRaw !== null;
    resetRequired = expectedRaw !== null;
    notice = expectedRaw !== null
      ? '本机记录格式损坏，原数据已保留。点击“刷新页面”确认重置后可重新保存；确认前的新作答仅临时保留。'
      : '浏览器暂不允许保存。本页可以继续练习，刷新或关闭后可能丢失进度。';
  }

  return {
    initial, notice, key: storageKey,
    get resetRequired() { return resetRequired; },
    save(next) {
      if (blocked) return { ok: false, message: notice };
      if (!validateProgress(next, bank)) return { ok: false, message: '进度未能通过校验，当前操作未写入本机记录。' };
      try {
        if (!storage) throw new Error('unavailable');
        if (storage.getItem(storageKey) !== expectedRaw) {
          blocked = true;
          resetRequired = false;
          notice = '另一个标签页已更新本机记录。当前页面已停止保存，请刷新后继续。';
          return { ok: false, message: notice };
        }
        const raw = JSON.stringify(next);
        storage.setItem(storageKey, raw);
        expectedRaw = raw;
        return { ok: true, message: '' };
      } catch {
        return { ok: false, message: '保存失败：浏览器存储不可写或空间不足。本页可继续，刷新后可能丢失最新进度。' };
      }
    },
    changedExternally(raw) {
      if (raw === expectedRaw) return false;
      blocked = true;
      resetRequired = false;
      notice = '另一个标签页已更新本机记录。当前页面已停止保存，请刷新后继续。';
      return true;
    },
    reset() {
      try {
        if (!storage) throw new Error('unavailable');
        if (storage.getItem(storageKey) !== expectedRaw) {
          blocked = true;
          resetRequired = false;
          notice = '本机记录已发生变化，请刷新后再重置。';
          return { ok: false, message: notice };
        }
        const next = emptyProgress(bank);
        const raw = JSON.stringify(next);
        storage.setItem(storageKey, raw);
        expectedRaw = raw;
        blocked = false;
        resetRequired = false;
        notice = '';
        return { ok: true, state: next };
      } catch { return { ok: false, message: '浏览器不允许重置本机记录，请检查站点存储设置。' }; }
    },
  };
}
