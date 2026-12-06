import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { compileBank } from '../scripts/bank-source.mjs';
import { renderAnswers, renderQuestions } from '../scripts/render-bank.mjs';
import { assertBank } from '../frontend/src/quiz/quiz.js';
import { openProgressStore, STORAGE_KEY, validateProgress } from '../frontend/src/quiz/storage.js';
import { loadBank, MemoryStorage, sourceBank } from './fixtures.mjs';

let bank;
let source;
let legacy;
before(async () => {
  source = await sourceBank();
  bank = await loadBank();
  legacy = JSON.parse(await readFile(new URL('./fixtures/az-104-legacy.json', import.meta.url), 'utf8'));
});

test('JSON 唯一源生成 100 题，保持题号、领域与多选数量', () => {
  assert.equal(assertBank(bank), bank);
  assert.deepEqual(bank.questions.map((question) => question.id), Array.from({ length: 100 }, (_, index) => `Q${String(index + 1).padStart(2, '0')}`));
  assert.deepEqual(bank.domains.map((domain) => domain.count), [24, 18, 24, 20, 14]);
  assert.equal(bank.questions.filter((question) => question.correct.length === 2).length, 14);
  for (const question of bank.questions) {
    for (const option of question.options) if (!question.correct.includes(option.id)) assert.ok(question.optionExplanations[option.id]);
  }
});

test('JSON 字段重排和非语义排序不改变前端数据或内容版本，编译不修改源', () => {
  const reordered = structuredClone(source);
  const reverseKeys = (value) => Array.isArray(value) ? value.map(reverseKeys)
    : value && typeof value === 'object' ? Object.fromEntries(Object.entries(value).reverse().map(([key, entry]) => [key, reverseKeys(entry)])) : value;
  reordered.questions.reverse();
  reordered.domains.reverse();
  reordered.cases.reverse();
  for (const question of reordered.questions) { question.options.reverse(); question.correct.reverse(); }
  for (const group of reordered.cases) group.questionIds.reverse();
  const formatted = reverseKeys(reordered);
  const before = structuredClone(formatted);
  assert.deepEqual(compileBank(formatted), bank);
  assert.deepEqual(formatted, before);
});

test('内容变化更新版本，仅文档元数据变化不触发进度失效', () => {
  const changed = structuredClone(source);
  changed.questions[0].stem += ' 新场景条件。';
  assert.notEqual(compileBank(changed).version, bank.version);
  const documentation = structuredClone(source);
  documentation.metadata.reviewedDate = '2026-11-17';
  documentation.domains[0].topics += '、文档备注';
  assert.deepEqual(compileBank(documentation), bank);
  assert.notEqual(renderQuestions(documentation, bank), renderQuestions(source, bank));
});

test('题号、选项、理由、领域、引用及未知字段在 JSON 边界被校验', () => {
  const invalid = [
    [(copy) => { copy.questions = null; }, /100/],
    [(copy) => { copy.questions[1].id = 'Q01'; }, /重复/],
    [(copy) => { copy.questions[0].options.pop(); }, /选项/],
    [(copy) => { copy.questions[0].correct = ['Z']; }, /正确答案/],
    [(copy) => { copy.questions[0].correct = ['B', 'B']; }, /正确答案/],
    [(copy) => { delete copy.questions[0].optionExplanations.A; }, /理由/],
    [(copy) => { copy.questions[0].optionExplanations.Z = '未知选项'; }, /理由/],
    [(copy) => { copy.questions[0].explanation = ''; }, /explanation/],
    [(copy) => { copy.questions[0].domainId = 'other'; }, /领域/],
    [(copy) => { copy.domains[0].count += 2; }, /题量/],
    [(copy) => { copy.questions[0].references[0].url = 'javascript:alert(1)'; }, /HTTPS/],
    [(copy) => { copy.metadata.reviewedDate = '2026-02-30'; }, /日期/],
    [(copy) => { copy.version = '手工版本'; }, /未知字段/],
    [(copy) => { copy.schemaVersion = 2; }, /schemaVersion/],
  ];
  for (const [mutate, error] of invalid) {
    const copy = structuredClone(source);
    mutate(copy);
    assert.throws(() => compileBank(copy), error);
  }
});

test('两套卷及案例配置必须完整、互斥且保持案例连续', () => {
  assert.equal(bank.papers.A.length, 50);
  assert.equal(bank.papers.B.length, 50);
  assert.equal(new Set([...bank.papers.A, ...bank.papers.B]).size, 100);
  assert.deepEqual(bank.cases.map((group) => group.questionIds.length), [2, 2, 4, 4, 2]);
  const overlap = structuredClone(source);
  overlap.papers.B = [...overlap.papers.A];
  assert.throws(() => compileBank(overlap), /重复|覆盖/);
  const missing = structuredClone(source);
  missing.cases.pop();
  assert.throws(() => compileBank(missing), /五组/);
  const split = structuredClone(source);
  const a = split.papers.A.indexOf('Q47');
  const b = split.papers.B.indexOf('Q32');
  [split.papers.A[a], split.papers.B[b]] = [split.papers.B[b], split.papers.A[a]];
  assert.throws(() => compileBank(split), /拆分/);
  const broken = structuredClone(source);
  broken.cases[0].firstQuestionId = 'Q47';
  assert.throws(() => compileBank(broken), /首题/);
});

test('本次迁移保留原始内容版本和完整前端数据摘要', () => {
  assert.equal(bank.version, legacy.version);
  assert.equal(bank.version, '69176a370677e2cb');
  assert.equal(createHash('sha256').update(JSON.stringify(bank)).digest('hex'), legacy.runtimeSha256);
});

test('迁移前保存的场次、选项、计时、标记和成绩可原样恢复', () => {
  assert.equal(validateProgress(legacy.progress, bank), true);
  const storage = new MemoryStorage();
  storage.setItem(STORAGE_KEY, JSON.stringify(legacy.progress));
  const store = openProgressStore(storage, bank);
  assert.equal(store.notice, '');
  assert.deepEqual(store.initial, legacy.progress);
  assert.equal(store.initial.active.index, 13);
  assert.deepEqual(store.initial.active.answers.Q46, ['A', 'C']);
  assert.equal(store.initial.history[0].gradedIds.length, 50);
  assert.equal(store.save(store.initial).ok, true);
});

test('两份 Markdown 可重复生成，包含所有题干、答案、理由和参考链接', () => {
  const questions = renderQuestions(source, bank);
  const answers = renderAnswers(source, bank);
  assert.equal(questions, renderQuestions(source, bank));
  assert.equal(answers, renderAnswers(source, bank));
  assert.match(questions, /自动生成.*bank.json/);
  assert.match(answers, /自动生成.*bank.json/);
  assert.deepEqual([...questions.matchAll(/^### (Q\d+)$/gm)].map((match) => match[1]), bank.questions.map((question) => question.id));
  assert.deepEqual([...answers.matchAll(/^### (Q\d+)$/gm)].map((match) => match[1]), bank.questions.map((question) => question.id));
  for (const question of bank.questions) {
    assert.ok(questions.includes(question.stem), question.id);
    assert.ok(answers.includes(question.explanation), question.id);
    for (const option of question.options) assert.ok(questions.includes(`- ${option.id}. ${option.text}`), question.id);
    for (const reason of Object.values(question.optionExplanations)) assert.ok(answers.includes(reason), question.id);
    for (const reference of question.references) assert.ok(answers.includes(reference.url), question.id);
  }
});
