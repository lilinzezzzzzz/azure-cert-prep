import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { compileBank } from '../scripts/bank-source.mjs';
import { buildBank, buildBanks } from '../scripts/build-bank.mjs';
import { renderAnswers, renderQuestions } from '../scripts/render-bank.mjs';
import { examFor, progressKey } from '../web/src/exams.js';
import { assertBank, createSession, finishSession, updateAnswer } from '../web/src/quiz.js';
import { emptyProgress, openProgressStore, STORAGE_KEY, validateProgress } from '../web/src/storage.js';
import { loadBank, MemoryStorage, sourceBank } from './fixtures.mjs';

test('DP-300 使用共用契约，覆盖五个领域、独立试卷及完整案例', async () => {
  const source = await sourceBank('dp-300');
  const bank = compileBank(source);
  assert.equal(assertBank(bank), bank);
  assert.deepEqual(bank.domains.map(d => d.count), [18, 22, 22, 16, 22]);
  assert.equal(bank.questions.filter(q => q.correct.length === 2).length, 14);
  assert.equal(new Set([...bank.papers.A, ...bank.papers.B]).size, 100);
  for (const group of bank.cases) {
    const paper = Object.values(bank.papers).find(ids => ids.includes(group.firstQuestionId));
    const first = paper.indexOf(group.firstQuestionId);
    assert.deepEqual(paper.slice(first, first + group.questionIds.length), group.questionIds);
  }
  const reversed = structuredClone(source);
  reversed.domains.reverse(); reversed.questions.reverse(); reversed.cases.reverse();
  for (const q of reversed.questions) q.options.reverse();
  assert.deepEqual(compileBank(reversed), bank);
  assert.match(renderQuestions(source, bank), /DP-300 官方大纲/);
  assert.match(renderAnswers(source, bank), /docs\/exams\/dp-300.md/);
  assert.doesNotMatch(renderQuestions(source, bank), /AZ-104|KQL/);
  const invalid = structuredClone(source);
  invalid.questions[0].domainId = 'identity';
  assert.throws(() => compileBank(invalid), /领域不存在/);
});

test('两门考试的草稿、标记和成绩独立；重置 DP-300 保留旧 AZ-104 原始记录', async () => {
  const az = await loadBank();
  const dp = await loadBank('dp-300');
  const storage = new MemoryStorage();
  const legacy = JSON.parse(await readFile(new URL('./fixtures/az-104-legacy.json', import.meta.url), 'utf8'));
  const original = JSON.stringify(legacy.progress);
  storage.setItem(STORAGE_KEY, original);
  const azStore = openProgressStore(storage, az);
  const dpStore = openProgressStore(storage, dp);
  assert.equal(azStore.key, 'azure-cert-prep:az104:v1');
  assert.equal(dpStore.key, 'azure-cert-prep:dp300:v1');
  assert.deepEqual(dpStore.initial, emptyProgress(dp));
  const state = emptyProgress(dp);
  state.active = createSession(dp, { mode: 'practice', questionIds: ['Q01'] }, 1000, 'dp-draft');
  state.active = updateAnswer(state.active, dp.questions[0], dp.questions[0].correct);
  state.uncertainIds = ['Q01'];
  const exam = createSession(dp, { mode: 'exam', paper: 'A', questionIds: dp.papers.A }, 1000, 'dp-exam');
  state.history.push(finishSession(dp, exam, 2000));
  assert.equal(validateProgress(state, dp), true);
  assert.equal(dpStore.save(state).ok, true);
  assert.deepEqual(openProgressStore(storage, dp).initial, state);
  assert.deepEqual(openProgressStore(storage, az).initial, legacy.progress);
  assert.equal(storage.getItem(STORAGE_KEY), original);
  assert.equal(azStore.save(legacy.progress).ok, true, '另一考试的写入不应造成同库并发冲突');
  assert.equal(dpStore.reset().ok, true);
  assert.equal(storage.getItem(STORAGE_KEY), original);
});

test('未知考试及原型属性不能用作题库或存储身份', async () => {
  for (const id of ['../az-104', '__proto__', 'constructor', 'az-305']) {
    assert.throws(() => examFor(id), /不支持/);
    assert.throws(() => progressKey(id), /不支持/);
    const bank = await loadBank();
    assert.throws(() => assertBank({ ...bank, id }), /不支持/);
  }
});

test('两库批量构建与检查完整，目录与 id 不符时保留产物', async context => {
  const directory = await mkdtemp(join(tmpdir(), 'agent-task.'));
  context.after(() => rm(directory, { recursive: true }));
  for (const examId of ['az-104', 'dp-300']) {
    await mkdir(join(directory, 'content', examId), { recursive: true });
    await writeFile(join(directory, 'content', examId, 'bank.json'), JSON.stringify(await sourceBank(examId)));
  }
  const banks = await buildBanks({ directory });
  assert.deepEqual(banks.map(b => b.id), ['az-104', 'dp-300']);
  await buildBanks({ directory, check: true });
  const target = join(directory, 'web/data/dp-300.json');
  const before = await readFile(target, 'utf8');
  assert.equal(JSON.parse(before).id, 'dp-300');
  await writeFile(join(directory, 'content/dp-300/bank.json'), JSON.stringify(await sourceBank()));
  await assert.rejects(buildBank({ directory, examId: 'dp-300' }), /id.*目录不一致/);
  assert.equal(await readFile(target, 'utf8'), before);
});
