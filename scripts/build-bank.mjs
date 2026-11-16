import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = fileURLToPath(new URL('../', import.meta.url));
export const domainDefinitions = [
  { id: 'identity', label: '身份与治理', expected: 24 },
  { id: 'storage', label: '存储', expected: 18 },
  { id: 'compute', label: '计算资源', expected: 24 },
  { id: 'network', label: '虚拟网络', expected: 20 },
  { id: 'monitor', label: '监视与维护', expected: 14 },
];

function requireCondition(condition, message) {
  if (!condition) throw new Error(`题库校验失败：${message}`);
}

function collectBlocks(text) {
  const blocks = new Map();
  const pattern = /^### (Q\d+)\n([\s\S]*?)(?=^### Q\d+\n|^## |^---$|(?![\s\S]))/gm;
  for (const match of text.matchAll(pattern)) {
    requireCondition(!blocks.has(match[1]), `题号重复 ${match[1]}`);
    const headings = [...text.slice(0, match.index).matchAll(/^## (.+)$/gm)];
    const heading = headings.at(-1)?.[1] ?? '';
    const domain = domainDefinitions.find((entry) => heading.endsWith(entry.label));
    requireCondition(domain, `${match[1]} 缺少领域标题`);
    blocks.set(match[1], { body: match[2].trim(), domainId: domain.id });
  }
  return blocks;
}

export function parseBank(questionMarkdown, answerMarkdown) {
  const questionBlocks = collectBlocks(questionMarkdown.replaceAll('\r\n', '\n'));
  const answerBlocks = collectBlocks(answerMarkdown.replaceAll('\r\n', '\n'));
  const ids = Array.from({ length: 100 }, (_, index) => `Q${String(index + 1).padStart(2, '0')}`);
  requireCondition(JSON.stringify([...questionBlocks.keys()]) === JSON.stringify(ids), '题目必须为连续的 Q01–Q100');
  requireCondition(JSON.stringify([...answerBlocks.keys()]) === JSON.stringify(ids), '答案题号必须与题目一致');

  const questions = ids.map((id, index) => {
    const { body, domainId } = questionBlocks.get(id);
    const answer = answerBlocks.get(id);
    requireCondition(answer.domainId === domainId, `${id} 的题目与答案领域不一致`);
    const options = [...body.matchAll(/^- ([A-E])\. (.+)$/gm)].map((match) => ({ id: match[1], text: match[2] }));
    requireCondition(['ABCD', 'ABCDE'].includes(options.map((option) => option.id).join('')), `${id} 选项缺失或顺序错误`);
    const optionOffset = body.search(/^- A\. /m);
    const stem = body.slice(0, optionOffset).trim();
    const extra = body.slice(optionOffset).replace(/^- [A-E]\. .+$/gm, '').trim();
    requireCondition(stem && !extra, `${id} 题干或选项格式异常`);
    const key = answer.body.match(/^\*\*正确答案：([A-E、]+)。\*\* (.+)$/m);
    requireCondition(key, `${id} 缺少正确答案与解析`);
    const correct = key[1].split('、');
    requireCondition([1, 2].includes(correct.length) && new Set(correct).size === correct.length, `${id} 答案数量错误`);
    requireCondition(correct.every((letter) => options.some((option) => option.id === letter)), `${id} 答案不在选项中`);
    if (correct.length === 2) requireCondition(/选择两项|选择两个/.test(stem), `${id} 多选题未注明数量`);

    const optionExplanations = {};
    for (const match of answer.body.matchAll(/^- \*\*([A-E]) (正确|排除)：\*\* (.+)$/gm)) {
      requireCondition(!Object.hasOwn(optionExplanations, match[1]), `${id} 选项理由重复`);
      requireCondition(options.some((option) => option.id === match[1]), `${id} 存在无对应选项的理由`);
      requireCondition((match[2] === '正确') === correct.includes(match[1]), `${id} 选项理由与答案冲突`);
      optionExplanations[match[1]] = match[3];
    }
    requireCondition(options.filter((option) => !correct.includes(option.id)).every((option) => optionExplanations[option.id]), `${id} 错误选项理由不完整`);
    const references = [...answer.body.matchAll(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g)].map((match) => ({ title: match[1], url: match[2] }));
    requireCondition(references.length > 0, `${id} 缺少参考链接`);
    return { id, number: index + 1, domainId, stem, options, correct, explanation: key[2], optionExplanations, references, caseId: null };
  });

  const domains = domainDefinitions.map((domain) => {
    const count = questions.filter((question) => question.domainId === domain.id).length;
    requireCondition(count === domain.expected, `${domain.label} 应为 ${domain.expected} 题，实际 ${count}`);
    return { id: domain.id, label: domain.label, count };
  });
  requireCondition(questions.filter((question) => question.correct.length === 2).length === 14, '应有 14 道多选题');

  const papers = { A: [], B: [] };
  const table = questionMarkdown.split('## 两套 50 题混合卷')[1]?.split('## 新增考点导航')[0];
  requireCondition(table, '缺少两套混合卷配置');
  for (const line of table.split('\n')) {
    const columns = line.split('|').map((column) => column.trim()).filter(Boolean);
    if (!domains.some((domain) => domain.label === columns[0])) continue;
    for (const [index, paper] of ['A', 'B'].entries()) papers[paper].push(...(columns[index + 1].match(/Q\d+/g) ?? []));
  }
  requireCondition(Object.values(papers).every((paper) => paper.length === 50 && new Set(paper).size === 50), '每套卷必须有 50 道不同题目');
  requireCondition(new Set([...papers.A, ...papers.B]).size === 100 && [...papers.A, ...papers.B].every((id) => ids.includes(id)), '两套卷应不重叠且覆盖 100 题');

  const cases = [];
  for (const question of questions) {
    const first = question.stem.match(/^案例 ([A-E])：/);
    const continuation = question.stem.match(/^沿用案例 ([A-E])。/);
    if (first) cases.push({ id: first[1], firstQuestionId: question.id, premise: question.stem, questionIds: [] });
    const caseId = first?.[1] ?? continuation?.[1];
    if (!caseId) continue;
    const group = cases.find((entry) => entry.id === caseId);
    requireCondition(group, `${question.id} 引用了不存在的案例`);
    question.caseId = caseId;
    group.questionIds.push(question.id);
  }
  requireCondition(cases.length === 5 && new Set(cases.map((group) => group.id)).size === 5, '应有五组不同案例');
  for (const group of cases) requireCondition(Object.values(papers).some((paper) => group.questionIds.every((id) => paper.includes(id))), `案例 ${group.id} 被拆分`);

  const version = createHash('sha256').update(JSON.stringify({ questions, papers, cases })).digest('hex').slice(0, 16);
  return { schemaVersion: 1, id: 'az-104', title: 'AZ-104 原创中文练习', version, domains, questions, papers, cases };
}

export async function buildBank() {
  const [questions, answers] = await Promise.all([
    readFile(resolve(root, 'content/az-104/questions.md'), 'utf8'),
    readFile(resolve(root, 'content/az-104/answers.md'), 'utf8'),
  ]);
  const bank = parseBank(questions, answers);
  const target = resolve(root, 'web/data/az-104.json');
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, `${JSON.stringify(bank, null, 2)}\n`);
  return bank;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const bank = await buildBank();
  console.log(`题库已生成：${bank.questions.length} 题，${bank.cases.length} 组案例，版本 ${bank.version}`);
}
