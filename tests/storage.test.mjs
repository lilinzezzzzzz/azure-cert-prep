import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, finishSession, recordFinished, submitPractice, updateAnswer } from '../web/src/quiz.js';
import { emptyProgress, openProgressStore, STORAGE_KEY, validateProgress } from '../web/src/storage.js';
import { loadBank, MemoryStorage } from './fixtures.mjs';

let bank;
before(async () => { bank = await loadBank(); });

function stateWithDraft() {
  const state = emptyProgress(bank);
  state.active = createSession(bank, { mode: 'practice', questionIds: ['Q01', 'Q42'] }, 1000, 'draft');
  state.active = updateAnswer(state.active, bank.questions[0], ['A']);
  state.uncertainIds = ['Q42'];
  return state;
}

test('草稿、题目位置和犹豫标记写入后能完整恢复', () => {
  const storage = new MemoryStorage();
  const store = openProgressStore(storage, bank);
  const state = stateWithDraft();
  state.active.index = 1;
  assert.equal(store.save(state).ok, true);
  const reopened = openProgressStore(storage, bank);
  assert.deepEqual(reopened.initial, state);
  assert.equal(reopened.notice, '');
});

test('完成的模拟卷与练习结果通过恢复校验', () => {
  let state = emptyProgress(bank);
  state.active = createSession(bank, { mode: 'exam', paper: 'A', questionIds: bank.papers.A }, 1000, 'exam');
  state = recordFinished(state, finishSession(bank, state.active, 2000));
  let practice = createSession(bank, { mode: 'practice', questionIds: ['Q01'] }, 3000, 'practice');
  practice = updateAnswer(practice, bank.questions[0], bank.questions[0].correct);
  const submitted = submitPractice(practice, bank.questions[0], 4000);
  state.stats.Q01 = submitted.stat;
  state = recordFinished({ ...state, active: submitted.session }, finishSession(bank, submitted.session, 5000));
  assert.equal(validateProgress(state, bank), true);
  assert.equal(state.history.length, 2);
});

test('损坏 JSON 不被覆盖；可显式重置后恢复持久化', () => {
  const storage = new MemoryStorage();
  storage.setItem(STORAGE_KEY, '{broken');
  const store = openProgressStore(storage, bank);
  assert.match(store.notice, /损坏/);
  assert.equal(store.save(stateWithDraft()).ok, false);
  assert.equal(storage.getItem(STORAGE_KEY), '{broken');
  assert.equal(store.reset().ok, true);
  assert.equal(store.save(stateWithDraft()).ok, true);
});

test('旧题库版本保留原始记录，不静默丢弃或迁移答案', () => {
  const storage = new MemoryStorage();
  const old = { ...stateWithDraft(), bankVersion: 'old-version' };
  const raw = JSON.stringify(old);
  storage.setItem(STORAGE_KEY, raw);
  const store = openProgressStore(storage, bank);
  assert.match(store.notice, /题库版本/);
  assert.equal(store.save(emptyProgress(bank)).ok, false);
  assert.equal(storage.getItem(STORAGE_KEY), raw);
});

test('存储配额失败会报告错误，已有数据仍可恢复', () => {
  const storage = new MemoryStorage();
  const store = openProgressStore(storage, bank);
  assert.equal(store.save(emptyProgress(bank)).ok, true);
  const raw = storage.getItem(STORAGE_KEY);
  storage.failWrite = true;
  const saved = store.save(stateWithDraft());
  assert.equal(saved.ok, false);
  assert.match(saved.message, /保存失败/);
  assert.equal(storage.getItem(STORAGE_KEY), raw);
});

test('写入前检测其他标签的更新，不让旧快照覆盖新记录', () => {
  const storage = new MemoryStorage();
  const first = openProgressStore(storage, bank);
  const second = openProgressStore(storage, bank);
  first.save(stateWithDraft());
  const raw = storage.getItem(STORAGE_KEY);
  const saved = second.save(emptyProgress(bank));
  assert.equal(saved.ok, false);
  assert.match(saved.message, /另一个标签页/);
  assert.equal(storage.getItem(STORAGE_KEY), raw);
  assert.equal(second.reset().ok, false);
});

test('字段类型错误、未知选项和伪造历史分数均无法恢复', () => {
  const state = stateWithDraft();
  assert.equal(validateProgress({ ...state, uncertainIds: null }, bank), false);
  const invalid = structuredClone(state);
  invalid.active.answers.Q01 = ['Z'];
  assert.equal(validateProgress(invalid, bank), false);
  const result = finishSession(bank, state.active, 2000);
  const history = recordFinished(state, result);
  history.history[0].correctIds = ['Q01'];
  assert.equal(validateProgress(history, bank), false);
});

test('浏览器禁用存储时允许临时练习并返回明确提示', () => {
  const store = openProgressStore(null, bank);
  assert.match(store.notice, /不允许保存/);
  assert.deepEqual(store.initial, emptyProgress(bank));
  assert.equal(store.save(stateWithDraft()).ok, false);
});
