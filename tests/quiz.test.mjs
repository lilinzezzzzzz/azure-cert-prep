import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { createSession, domainResults, finishSession, hasExpired, isCorrect, recordFinished, remainingSeconds, retryQuestion, selectQuestions, submitPractice, updateAnswer } from '../frontend/src/quiz/quiz.js';
import { emptyProgress } from '../frontend/src/quiz/storage.js';
import { loadBank } from './fixtures.mjs';

let bank;
before(async () => { bank = await loadBank(); });
const at = 1_000_000;

test('多选按集合比较，漏选、多选与重复选项均不得分', () => {
  const question = bank.questions.find((item) => item.correct.length === 2);
  const extra = question.options.find((option) => !question.correct.includes(option.id)).id;
  assert.equal(isCorrect(question, [...question.correct].reverse()), true);
  assert.equal(isCorrect(question, question.correct.slice(0, 1)), false);
  assert.equal(isCorrect(question, [...question.correct, extra]), false);
  assert.equal(isCorrect(question, [question.correct[0], question.correct[0]]), false);
});

test('定向筛选按领域与基础/进阶范围，复习不受旧练习范围影响', () => {
  const state = emptyProgress(bank);
  state.stats.Q01 = { lastCorrect: false, updatedAt: at };
  state.uncertainIds = ['Q42'];
  assert.equal(selectQuestions(bank, { mode: 'practice', domainId: 'identity' }, state).length, 24);
  assert.equal(selectQuestions(bank, { mode: 'practice', range: 'basic' }, state).length, 30);
  assert.deepEqual(selectQuestions(bank, { mode: 'review', range: 'advanced' }, state), ['Q01', 'Q42']);
  assert.deepEqual(selectQuestions(bank, { mode: 'review', reviewFilter: 'wrong' }, state), ['Q01']);
  assert.deepEqual(selectQuestions(bank, { mode: 'review', reviewFilter: 'uncertain' }, state), ['Q42']);
});

test('练习草稿不计分，提交后锁定，重新作答后可修正错题', () => {
  const question = bank.questions[0];
  let session = createSession(bank, { mode: 'practice', questionIds: ['Q01', 'Q02'] }, at, 'practice');
  const wrong = question.options.find((option) => !question.correct.includes(option.id)).id;
  session = updateAnswer(session, question, [wrong]);
  assert.equal(finishSession(bank, session, at + 1000).gradedIds.length, 0);
  let submitted = submitPractice(session, question, at + 1000);
  assert.equal(submitted.stat.lastCorrect, false);
  assert.throws(() => updateAnswer(submitted.session, question, question.correct), /重新作答/);
  session = retryQuestion(submitted.session, question.id);
  session = updateAnswer(session, question, question.correct);
  submitted = submitPractice(session, question, at + 2000);
  assert.equal(submitted.stat.lastCorrect, true);
  const result = finishSession(bank, submitted.session, at + 3000);
  assert.deepEqual(result.gradedIds, ['Q01']);
  assert.deepEqual(result.correctIds, ['Q01']);
  assert.equal(domainResults(bank, result)[0].correct, 1);
});

test('模拟考试不能逐题提交，交卷将未答按错误纳入统计', () => {
  const ids = bank.papers.A;
  let session = createSession(bank, { mode: 'exam', paper: 'A', questionIds: ids }, at, 'exam');
  const first = bank.questions.find((question) => question.id === ids[0]);
  session = updateAnswer(session, first, first.correct);
  assert.throws(() => submitPractice(session, first), /统一评判/);
  const result = finishSession(bank, session, at + 10_000);
  assert.equal(result.gradedIds.length, 50);
  assert.equal(result.correctIds.length, 1);
  const recorded = recordFinished({ ...emptyProgress(bank), active: session }, result);
  assert.equal(recorded.active, null);
  assert.equal(Object.values(recorded.stats).filter((stat) => !stat.lastCorrect).length, 49);
});

test('倒计时取绝对截止时间，刷新后的场次到点即过期', () => {
  const session = createSession(bank, { mode: 'exam', paper: 'B', questionIds: bank.papers.B, durationMinutes: 1 }, at, 'timed');
  const restored = JSON.parse(JSON.stringify(session));
  assert.equal(remainingSeconds(restored, at + 12_100), 48);
  assert.equal(hasExpired(restored, at + 59_999), false);
  assert.equal(hasExpired(restored, at + 60_000), true);
  const result = finishSession(bank, restored, at + 360_000, 'timeout');
  assert.equal(result.finishedAt, at + 60_000);
  assert.equal(result.elapsedSeconds, 60);
});

test('无效题目、时长和单选多个值被拒绝', () => {
  assert.throws(() => createSession(bank, { mode: 'practice', questionIds: [] }, at), /至少/);
  assert.throws(() => createSession(bank, { mode: 'exam', paper: 'A', questionIds: bank.papers.A, durationMinutes: 0 }, at), /时长/);
  assert.throws(() => createSession(bank, { mode: 'exam', paper: 'A', questionIds: ['Q01'] }, at), /完整/);
  const session = createSession(bank, { mode: 'practice', questionIds: ['Q01'] }, at);
  assert.throws(() => updateAnswer(session, bank.questions[0], ['A', 'B']), /单选/);
});
