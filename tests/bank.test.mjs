import test, { before } from 'node:test';
import assert from 'node:assert/strict';
import { parseBank } from '../scripts/build-bank.mjs';
import { assertBank } from '../web/src/quiz.js';
import { loadBank, sourceMarkdown } from './fixtures.mjs';

let bank;
before(async () => { bank = await loadBank(); });

test('Markdown 生成 100 题，保持原题号、领域与多选数量', () => {
  assert.equal(assertBank(bank), bank);
  assert.deepEqual(bank.questions.map((question) => question.id), Array.from({ length: 100 }, (_, index) => `Q${String(index + 1).padStart(2, '0')}`));
  assert.deepEqual(bank.domains.map((domain) => domain.count), [24, 18, 24, 20, 14]);
  assert.equal(bank.questions.filter((question) => question.correct.length === 2).length, 14);
  for (const question of bank.questions) {
    assert.ok(question.stem.length > 10);
    assert.ok(question.explanation.length > 10);
    for (const option of question.options) if (!question.correct.includes(option.id)) assert.ok(question.optionExplanations[option.id]);
  }
});

test('A/B 两卷各 50 题、不重叠，五组连续案例保持完整', () => {
  assert.equal(bank.papers.A.length, 50);
  assert.equal(bank.papers.B.length, 50);
  assert.equal(new Set([...bank.papers.A, ...bank.papers.B]).size, 100);
  assert.deepEqual(bank.cases.map((group) => group.questionIds.length), [2, 2, 4, 4, 2]);
  for (const group of bank.cases) {
    assert.ok(group.premise.startsWith(`案例 ${group.id}：`));
    assert.ok(Object.values(bank.papers).some((paper) => group.questionIds.every((id) => paper.includes(id))));
  }
});

test('构建版本由内容确定，改变题干会改变版本', async () => {
  const [questions, answers] = await sourceMarkdown();
  assert.equal(parseBank(questions, answers).version, bank.version);
  assert.notEqual(parseBank(questions.replace('运维组只需', '测试运维组只需'), answers).version, bank.version);
});

test('题号重复、选项缺失和矛盾解析不能静默生成题库', async () => {
  const [questions, answers] = await sourceMarkdown();
  assert.throws(() => parseBank(questions.replace('### Q02', '### Q01'), answers), /重复/);
  assert.throws(() => parseBank(questions.replace(/^- C\. 在 `rg-training` 级授予 Reader。\n/m, ''), answers), /选项/);
  assert.throws(() => parseBank(questions, answers.replace('**正确答案：B。**', '**正确答案：A。**')), /冲突/);
});

test('拆散案例或缺少模考配置会被拒绝', async () => {
  const [questions, answers] = await sourceMarkdown();
  assert.throws(() => parseBank(questions.replace('## 两套 50 题混合卷', '## 已移除配置'), answers), /混合卷/);
  assert.throws(() => parseBank(questions.replace('### Q100', '### Q101'), answers), /Q01/);
});
