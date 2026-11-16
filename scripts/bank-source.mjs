import { createHash } from 'node:crypto';

const domainIds = ['identity', 'storage', 'compute', 'network', 'monitor'];
const questionIds = Array.from({ length: 100 }, (_, index) => `Q${String(index + 1).padStart(2, '0')}`);
const isRecord = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

function requireCondition(condition, message) {
  if (!condition) throw new Error(`题库校验失败：${message}`);
}

function objectFields(value, fields, path) {
  requireCondition(isRecord(value), `${path} 必须是对象`);
  requireCondition(fields.every((field) => Object.hasOwn(value, field)), `${path} 缺少必要字段`);
  requireCondition(Object.keys(value).every((field) => fields.includes(field)), `${path} 含未知字段`);
}

function text(value, path) {
  requireCondition(typeof value === 'string' && value.trim().length > 0, `${path} 必须是非空文本`);
  return value;
}

function httpsUrl(value, path) {
  text(value, path);
  let url;
  try { url = new URL(value); } catch { requireCondition(false, `${path} 不是有效 URL`); }
  requireCondition(url.protocol === 'https:' && !url.username && !url.password && !/[\s()]/.test(value), `${path} 必须是无凭据的 HTTPS URL，特殊字符需编码`);
  return value;
}

function uniqueIds(value, knownIds, path) {
  requireCondition(Array.isArray(value), `${path} 必须是题号数组`);
  requireCondition(new Set(value).size === value.length, `${path} 题号重复`);
  requireCondition(value.every((id) => knownIds.includes(id)), `${path} 引用了未知题号`);
  return [...value];
}

/** Validate the authoring boundary and build the existing, order-stable runtime contract. */
export function compileBank(source) {
  objectFields(source, ['schemaVersion', 'id', 'title', 'metadata', 'domains', 'questions', 'papers', 'cases'], 'bank');
  requireCondition(source.schemaVersion === 1 && source.id === 'az-104', 'schemaVersion/id 不受支持');
  text(source.title, 'title');
  objectFields(source.metadata, ['studyGuideUrl', 'skillsMeasuredDate', 'reviewedDate'], 'metadata');
  httpsUrl(source.metadata.studyGuideUrl, 'metadata.studyGuideUrl');
  for (const field of ['skillsMeasuredDate', 'reviewedDate']) {
    const value = source.metadata[field];
    requireCondition(typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value), `metadata.${field} 必须为 YYYY-MM-DD`);
    const date = new Date(`${value}T00:00:00Z`);
    requireCondition(Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value, `metadata.${field} 日期无效`);
  }

  requireCondition(Array.isArray(source.domains) && source.domains.length === 5, '应有五个领域');
  const domainMap = new Map();
  for (const domain of source.domains) {
    objectFields(domain, ['id', 'label', 'count', 'weight', 'topics'], 'domain');
    requireCondition(domainIds.includes(domain.id) && !domainMap.has(domain.id), '领域 id 未知或重复');
    for (const field of ['label', 'weight', 'topics']) text(domain[field], `domain.${field}`);
    requireCondition(Number.isInteger(domain.count) && domain.count > 0 && domain.count % 2 === 0, `${domain.id} 题量应为正偶数，以均分 A/B 卷`);
    domainMap.set(domain.id, domain);
  }
  requireCondition(new Set(source.domains.map((domain) => domain.label)).size === 5, '领域名称重复');

  requireCondition(Array.isArray(source.questions) && source.questions.length === 100, '题目必须覆盖 Q01–Q100，共 100 题');
  const questionMap = new Map();
  for (const question of source.questions) {
    objectFields(question, ['id', 'domainId', 'stem', 'options', 'correct', 'explanation', 'optionExplanations', 'references'], 'question');
    requireCondition(questionIds.includes(question.id), '题号必须为 Q01–Q100');
    requireCondition(!questionMap.has(question.id), `题号重复 ${question.id}`);
    requireCondition(domainMap.has(question.domainId), `${question.id} 领域不存在`);
    text(question.stem, `${question.id}.stem`);
    text(question.explanation, `${question.id}.explanation`);
    requireCondition(Array.isArray(question.options) && [4, 5].includes(question.options.length), `${question.id} 需要四或五个选项`);
    const optionMap = new Map();
    for (const option of question.options) {
      objectFields(option, ['id', 'text'], `${question.id}.option`);
      requireCondition(typeof option.id === 'string' && /^[A-E]$/.test(option.id) && !optionMap.has(option.id), `${question.id} 选项 id 未知或重复`);
      text(option.text, `${question.id}.${option.id}`);
      optionMap.set(option.id, option);
    }
    const letters = [...optionMap.keys()].sort();
    requireCondition(['ABCD', 'ABCDE'].includes(letters.join('')), `${question.id} 选项必须连续为 A–D 或 A–E`);
    requireCondition(Array.isArray(question.correct) && [1, 2].includes(question.correct.length), `${question.id} 正确答案数量不支持`);
    requireCondition(new Set(question.correct).size === question.correct.length && question.correct.every((letter) => optionMap.has(letter)), `${question.id} 正确答案不在选项中或重复`);
    if (question.correct.length === 2) requireCondition(/选择两项|选择两个/.test(question.stem), `${question.id} 多选题未注明数量`);
    requireCondition(isRecord(question.optionExplanations), `${question.id} 选项理由必须是对象`);
    requireCondition(Object.keys(question.optionExplanations).every((letter) => optionMap.has(letter)), `${question.id} 含无对应选项的理由`);
    for (const letter of Object.keys(question.optionExplanations)) text(question.optionExplanations[letter], `${question.id}.${letter} 理由`);
    requireCondition(letters.filter((letter) => !question.correct.includes(letter)).every((letter) => Object.hasOwn(question.optionExplanations, letter)), `${question.id} 错误选项理由不完整`);
    requireCondition(Array.isArray(question.references) && question.references.length > 0, `${question.id} 缺少参考链接`);
    const references = question.references.map((reference) => {
      objectFields(reference, ['title', 'url'], `${question.id}.reference`);
      return { title: text(reference.title, `${question.id} 参考标题`), url: httpsUrl(reference.url, `${question.id} 参考链接`) };
    });
    // Canonical property order deliberately matches the pre-migration content hash.
    questionMap.set(question.id, {
      id: question.id, number: Number(question.id.slice(1)), domainId: question.domainId,
      stem: question.stem,
      options: letters.map((letter) => ({ id: letter, text: optionMap.get(letter).text })),
      correct: [...question.correct].sort(), explanation: question.explanation,
      optionExplanations: Object.fromEntries(letters.filter((letter) => Object.hasOwn(question.optionExplanations, letter)).map((letter) => [letter, question.optionExplanations[letter]])),
      references, caseId: null,
    });
  }
  const questions = questionIds.map((id) => questionMap.get(id));
  requireCondition(questions.filter((question) => question.correct.length === 2).length === 14, '应有 14 道多选题');
  const domains = domainIds.map((id) => {
    const domain = domainMap.get(id);
    const count = questions.filter((question) => question.domainId === id).length;
    requireCondition(count === domain.count, `${domain.label} 声明题量与实际不一致`);
    return { id, label: domain.label, count };
  });

  objectFields(source.papers, ['A', 'B'], 'papers');
  const papers = Object.fromEntries(['A', 'B'].map((name) => {
    const ids = uniqueIds(source.papers[name], questionIds, `${name} 卷`);
    requireCondition(ids.length === 50, `${name} 卷必须有 50 题`);
    for (const domain of domains) requireCondition(ids.filter((id) => questionMap.get(id).domainId === domain.id).length === domain.count / 2, `${name} 卷的 ${domain.label} 题量未均分`);
    return [name, ids];
  }));
  requireCondition(new Set([...papers.A, ...papers.B]).size === 100, 'A/B 卷重复或未覆盖全部题目');

  requireCondition(Array.isArray(source.cases) && source.cases.length === 5, '应有五组连续案例');
  const caseMap = new Map();
  const caseMembers = new Set();
  for (const group of source.cases) {
    objectFields(group, ['id', 'firstQuestionId', 'questionIds', 'title'], 'case');
    requireCondition(['A', 'B', 'C', 'D', 'E'].includes(group.id) && !caseMap.has(group.id), '案例 id 未知或重复');
    text(group.title, `案例 ${group.id} 标题`);
    const ids = uniqueIds(group.questionIds, questionIds, `案例 ${group.id}`).sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
    requireCondition(ids.length >= 2 && ids[0] === group.firstQuestionId, `案例 ${group.id} 首题配置错误`);
    requireCondition(ids.every((id) => !caseMembers.has(id)), `案例 ${group.id} 与其他案例成员重复`);
    requireCondition(new Set(ids.map((id) => questionMap.get(id).domainId)).size === 1, `案例 ${group.id} 跨越领域`);
    requireCondition(Object.values(papers).some((paper) => {
      const firstIndex = paper.indexOf(ids[0]);
      return firstIndex >= 0 && ids.every((id, index) => paper[firstIndex + index] === id);
    }), `案例 ${group.id} 在试卷中被拆分或乱序`);
    for (const id of ids) { caseMembers.add(id); questionMap.get(id).caseId = group.id; }
    caseMap.set(group.id, { id: group.id, firstQuestionId: group.firstQuestionId, premise: questionMap.get(group.firstQuestionId).stem, questionIds: ids });
  }
  const cases = ['A', 'B', 'C', 'D', 'E'].map((id) => caseMap.get(id));
  const version = createHash('sha256').update(JSON.stringify({ questions, papers, cases })).digest('hex').slice(0, 16);
  return { schemaVersion: 1, id: source.id, title: source.title, version, domains, questions, papers, cases };
}
