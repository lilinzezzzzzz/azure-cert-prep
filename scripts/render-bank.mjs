const generatedNote = '> 自动生成：题库内容只在 [bank.json](bank.json) 维护，运行 `pnpm build` 更新本文件。';
const cell = (value) => String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
const linkLabel = (value) => value.replace(/([\\\[\]])/g, '\\$1');

function idRanges(ids) {
  const numbers = ids.map((id) => Number(id.slice(1))).sort((a, b) => a - b);
  const label = (number) => `Q${String(number).padStart(2, '0')}`;
  const ranges = [];
  for (let index = 0; index < numbers.length; index++) {
    const first = numbers[index];
    let last = first;
    while (numbers[index + 1] === last + 1) last = numbers[++index];
    ranges.push(first === last ? label(first) : `${label(first)}–${label(last)}`);
  }
  return ranges.join('、');
}

function sections(bank, renderQuestion) {
  let previous = '';
  let output = '';
  for (const question of bank.questions) {
    const index = bank.domains.findIndex((domain) => domain.id === question.domainId);
    const domain = bank.domains[index];
    const advanced = question.number > 30;
    const section = `${advanced}:${domain.id}`;
    if (section !== previous) {
      const heading = advanced ? `补充与进阶 ${index + 6}：${domain.label}` : `${['一', '二', '三', '四', '五'][index]}、${domain.label}`;
      output += `\n## ${heading}\n`;
      previous = section;
    }
    output += `\n### ${question.id}\n\n${renderQuestion(question)}\n`;
  }
  return output;
}

export function renderQuestions(source, bank) {
  const multiple = bank.questions.filter((question) => question.correct.length === 2).length;
  let output = `# ${bank.title}题集\n\n${generatedNote}\n\n`;
  output += `[返回备考指引](../../docs/exams/${bank.id}.md) · [答案与逐项解析](answers.md)\n\n`;
  output += `本题集按 [${bank.id.toUpperCase()} 官方大纲](${source.metadata.studyGuideUrl})的五个能力域自行编写，参考大纲版本为 ${source.metadata.skillsMeasuredDate}，技术资料核对日期为 ${source.metadata.reviewedDate}。共 **${bank.questions.length} 道原创题**（${bank.questions.length - multiple} 道单选、${multiple} 道多选），用于中文摸底和定向补学；不是微软官方模考、真题或第三方题库摘录。\n\n`;
  output += `题库内容版本：\`${bank.version}\`。\n\n`;
  output += `未注明题型的题均为单选；多选题会明确要求选择两项。第一遍不查资料，另记答案与信心等级（确定 / 犹豫 / 猜测），做完再打开解析。Q01–Q30 保留为基础卷；Q31–Q100 为补充与进阶题，包含${bank.id === 'az-104' ? '命令/KQL' : ' T-SQL/运维场景'} 阅读及五组连续案例。可按下表分成两套 50 题混合卷，每套建议预留 100–120 分钟；时间为练习建议，不是正式考试规格。\n\n`;
  output += '## 题目分布\n\n| 领域 | 官方权重 | 本套题号 | 题量 |\n| --- | --- | --- | --- |\n';
  for (const domain of bank.domains) {
    const metadata = source.domains.find((item) => item.id === domain.id);
    const ids = bank.questions.filter((question) => question.domainId === domain.id).map((question) => question.id);
    output += `| ${cell(domain.label)} | ${cell(metadata.weight)} | ${idRanges(ids)} | ${domain.count} |\n`;
  }
  output += `\n题量按五个领域分配，新增题补充了下列主要考点；这不代表逐项穷尽所有产品限制、命令参数或大纲细节，也不复刻真实考试的题型或难度。完成后，用[官方完整大纲](${source.metadata.studyGuideUrl})检查遗漏，再将作答记录与两个最弱领域写入[复盘模板](../../docs/review.md)，不要填写在本生成文件中。\n\n`;
  output += '## 两套 50 题混合卷\n\nA、B 卷题目不重复，各领域各取一半，连续案例组保持完整。同一案例的后续题沿用首题前提，请成组阅读。\n\n| 领域 | A 卷题号 | B 卷题号 | 每卷题量 |\n| --- | --- | --- | --- |\n';
  const questionMap = new Map(bank.questions.map((question) => [question.id, question]));
  for (const domain of bank.domains) {
    const ids = (paper) => bank.papers[paper].filter((id) => questionMap.get(id).domainId === domain.id);
    output += `| ${cell(domain.label)} | ${ids('A').join('、')} | ${ids('B').join('、')} | ${ids('A').length} |\n`;
  }
  output += '\n## 新增考点导航\n\n| 领域 | 新增题主要主题 | 连续案例 |\n| --- | --- | --- |\n';
  for (const domain of bank.domains) {
    const metadata = source.domains.find((item) => item.id === domain.id);
    const cases = bank.cases.filter((group) => questionMap.get(group.firstQuestionId).domainId === domain.id).map((group) => {
      const title = source.cases.find((item) => item.id === group.id).title;
      return `${group.id}：${idRanges(group.questionIds)}，${title}`;
    });
    output += `| ${cell(domain.label)} | ${cell(metadata.topics)} | ${cell(cases.join('；'))} |\n`;
  }
  output += sections(bank, (question) => `${question.stem}\n\n${question.options.map((option) => `- ${option.id}. ${option.text.replaceAll('\n', '\n  ')}`).join('\n')}`);
  output += '\n---\n\n作答完成后打开 [答案与逐项解析](answers.md)。本地练习自定义计分：每题 1 分，多选题须全部选对且不多选才得分；不模拟微软正式考试计分。100 题合计 100 分，每卷 50 分。猜对、犹豫和概念解释不清的题都应进入复盘。\n';
  return output;
}

export function renderAnswers(source, bank) {
  let output = `# ${bank.title}：答案与解析\n\n${generatedNote}\n\n`;
  output += `[返回题目](questions.md) · [返回备考指引](../../docs/exams/${bank.id}.md)\n\n`;
  output += `先完成题目，再阅读本文件。下面的答案针对题设条件成立；条件改变时需要重新判断。解析依据所链接的微软技术文档编写，核对日期为 ${source.metadata.reviewedDate}，未实际部署本套题中的云资源进行验证。\n\n题库内容版本：\`${bank.version}\`。\n`;
  output += sections(bank, (question) => {
    const reasons = question.options.filter((option) => Object.hasOwn(question.optionExplanations, option.id)).map((option) => `- **${option.id} ${question.correct.includes(option.id) ? '正确' : '排除'}：** ${question.optionExplanations[option.id]}`);
    const references = question.references.map((reference) => `[${linkLabel(reference.title)}](${reference.url})`).join('、');
    return `**正确答案：${question.correct.join('、')}。** ${question.explanation}\n\n${reasons.join('\n')}\n\n依据：${references}。`;
  });
  output += '\n## 复盘方式\n\n对照[题目分布与混合卷](questions.md)统计分领域及每卷答对数，结合信心标记解释结果。多选题按本题集规则全对得 1 分，否则 0 分；这不是微软正式考试评分方法。每道错题或猜题至少回答：\n\n1. 漏掉了哪个条件，或混淆了哪两种能力？\n2. 为什么正确选项满足所有条件，而其他选项不满足？\n3. 改变什么条件，会使另一种方案合理？\n\n';
  output += `将两个优先补学领域及下一次复测安排写入 [REVIEW.md](../../docs/review.md)。${bank.id === 'az-104' ? '新增题已补入 SSPR、外部用户、AzCopy、ACR、Container Apps、DNS、Bastion、KQL 和保管库/保留策略等主题；' : '题目覆盖平台选择、安全、性能、自动化和恢复场景；'}仍需按[官方完整大纲](${source.metadata.studyGuideUrl})检查细分技能，不能仅凭题量或重复题高分判断可通过考试。\n`;
  return output;
}
