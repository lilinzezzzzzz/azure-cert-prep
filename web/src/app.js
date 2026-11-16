import { assertBank, createSession, domainResults, finishSession, hasCompleteAnswer, hasExpired, isCorrect, recordFinished, remainingSeconds, retryQuestion, selectQuestions, submitPractice, updateAnswer } from './quiz.js';
import { exams, examFor } from './exams.js';
import { openProgressStore } from './storage.js';
import { button, confirmAction, duration, el, icon, inline, percent } from './ui.js';

const modes = {
  practice: { title: '定向练习', subtitle: '按知识领域，逐题理解', description: '提交本题即可看解析，把不确定的概念弄清楚。', label: '不限时 · 即时解析', icon: 'practice' },
  exam: { title: '模拟考试', subtitle: '完整作答，检查准备程度', description: '两套 50 题混合卷，限时作答，交卷后统一复盘。', label: '50 题 · 限时作答', icon: 'exam' },
  review: { title: '错题复习', subtitle: '把薄弱点，再练一遍', description: '集中复习答错和标记犹豫的题目，巩固理解。', label: '错题 + 犹豫题', icon: 'review' },
};
const app = document.querySelector('#app');
const examId = new URL(location.href).searchParams.get('exam') ?? 'az-104';
let exam;
let bank;
let state;
let store;
let notice = '';
let questions;
let view = { screen: 'home', mode: 'practice' };
let configuration = { domainId: 'all', range: 'all', paper: 'A', durationMinutes: 100, reviewFilter: 'both' };
let resultFilter = 'wrong';
let warnedSession = null;

function announce(text) { document.querySelector('#announcer').textContent = text; }
function modeName(session) { return session.mode === 'exam' ? `模拟考试 · ${session.paper} 卷` : modes[session.mode].title; }
function dateText(timestamp) { return new Date(timestamp).toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }); }

function commit(next) {
  state = next;
  const saved = store.save(state);
  const previousNotice = notice;
  notice = saved.ok ? '' : saved.message;
  updateSaveNotice();
  if (notice && notice !== previousNotice) announce(notice);
}

function updateSaveNotice() {
  const banner = document.querySelector('#save-notice');
  if (banner) { banner.hidden = !notice; banner.querySelector('span').textContent = notice; }
  const label = document.querySelector('#save-label');
  if (label) label.textContent = notice ? '当前进度未保存' : '已保存在此浏览器';
}

function finish(reason = 'manual') {
  if (!state.active) return;
  const now = Date.now();
  const actualReason = hasExpired(state.active, now) ? 'timeout' : reason;
  const result = finishSession(bank, state.active, now, actualReason);
  document.querySelector('dialog')?.close();
  commit(recordFinished(state, result));
  view = { screen: 'result', resultId: result.id };
  resultFilter = 'wrong';
  render(true);
  announce(actualReason === 'timeout' ? '练习时间已到，已按保存的选项自动交卷。' : '本轮已完成，可以查看成绩与解析。');
}

function sessionIsLive() {
  if (!state.active) return false;
  if (hasExpired(state.active)) { finish('timeout'); return false; }
  return true;
}

function requestFinish() {
  if (!sessionIsLive()) return;
  const session = state.active;
  const complete = session.questionIds.filter((id) => hasCompleteAnswer(questions.get(id), session.answers[id])).length;
  const exam = session.mode === 'exam';
  confirmAction({
    title: exam ? '确认交卷？' : '结束本轮练习？',
    description: exam ? `本卷共 ${session.questionIds.length} 题，已完成选择 ${complete} 题。未答或多选数量不符的题按错误计分，交卷后可查看全部解析。`
      : `本轮已提交 ${session.checkedIds.length} 题，仅已提交题目计入本轮成绩；未提交草稿不会计分。本轮记录会保留。`,
    confirmText: exam ? '确认交卷' : '结束并查看复盘', onConfirm: () => finish(),
  });
}

function showHome(mode = null) {
  view = mode ? { screen: 'setup', mode } : { screen: 'home', mode: 'practice' };
  render(true);
}

function coursePicker() {
  return el('form', { className: 'course-picker', onSubmit: (event) => {
    event.preventDefault();
    const id = new FormData(event.currentTarget).get('exam');
    examFor(id);
    if (id === examId) return;
    const navigate = () => { location.href = `/?exam=${id}`; };
    if (notice) confirmAction({ title: '切换考试？', description: '当前有保存提示。切换页面可能丢失尚未保存的作答，请先确认。', confirmText: '继续切换', onConfirm: navigate });
    else navigate();
  } }, el('label', { for: 'exam-picker' }, '考试题库'),
  el('select', { id: 'exam-picker', name: 'exam', 'aria-describedby': 'exam-picker-hint' }, ...Object.entries(exams).map(([id, info]) => el('option', { value: id, selected: id === examId }, info.code))),
  el('button', { type: 'submit', className: 'button secondary small' }, '切换'),
  el('small', { id: 'exam-picker-hint' }, '各考试进度独立；切换不暂停模考计时。'));
}

function shell(content) {
  const selectedMode = view.screen === 'quiz' ? state.active?.mode : view.screen === 'setup' ? view.mode : null;
  const nav = el('nav', { 'aria-label': '主菜单', className: 'main-nav' },
    button([icon('home'), '学习总览'], () => showHome(), `nav-button ${view.screen === 'home' ? 'active' : ''}`),
    ...Object.entries(modes).map(([mode, info]) => {
      const item = button([icon(info.icon), info.title], () => showHome(mode), `nav-button ${selectedMode === mode ? 'active' : ''}`);
      if (selectedMode === mode) item.setAttribute('aria-current', 'page');
      return item;
    }));
  return el('div', { className: 'app-layout' },
    el('aside', { className: 'sidebar' },
      button([el('span', { className: 'brand-mark' }, 'az'), el('span', { className: 'brand-text' }, 'Azure Prep', el('small', {}, '认证练习台'))], () => showHome(), 'brand'),
      coursePicker(), el('div', { className: 'sidebar-label' }, '学习空间'), nav,
      el('div', { className: 'sidebar-bottom' }, el('div', { className: 'course-code' }, icon('cloud'), exam.code), el('p', {}, exam.label, el('br'), `${bank.questions.length} 道原创中文练习`), el('span', { className: 'local-badge' }, '本机学习 · 无需账号'))),
    el('div', { className: 'main-shell' },
      el('header', { className: 'topbar' },
        el('span', {}, 'Microsoft Azure', el('span', { className: 'breadcrumb-divider' }, '/'), exam.credential),
        el('span', { className: 'save-status' }, el('span', { className: 'status-dot', 'aria-hidden': 'true' }), el('span', { id: 'save-label' }, notice ? '当前进度未保存' : '已保存在此浏览器'))),
      el('main', { className: 'content' },
        el('div', { id: 'save-notice', className: 'notice', hidden: !notice, role: 'alert' }, el('span', {}, notice), button('刷新页面', requestRefresh, 'text-button')),
        content),
      el('footer', { className: 'page-footer' }, '原创练习用于补学与复盘，计分不等同于微软正式考试。', el('span', {}, `${exam.code} · LOCAL STUDY`))));
}

function heading(kicker, title, description) {
  return el('div', { className: 'page-heading' }, el('p', { className: 'eyebrow' }, kicker), el('h1', { id: 'view-heading', tabIndex: -1 }, title), el('p', { className: 'page-description' }, description));
}

function resumeCard() {
  if (!state.active) return null;
  const session = state.active;
  const exam = session.mode === 'exam';
  return el('section', { className: 'resume-card' },
    el('div', { className: 'resume-symbol' }, icon(exam ? 'clock' : 'practice')),
    el('div', { className: 'resume-copy' }, el('strong', {}, '接着上次的进度'), el('p', {}, `${modeName(session)} · 第 ${session.index + 1} / ${session.questionIds.length} 题`, exam ? ' · 考试计时持续进行' : ' · 草稿已保留')),
    button(['继续作答', icon('arrow')], () => { if (sessionIsLive()) { view = { screen: 'quiz' }; render(true); } }, 'button'));
}

function statCard(label, value, hint, symbol) {
  return el('div', { className: 'stat-card' }, el('div', { className: 'stat-top' }, el('span', {}, label), icon(symbol)), el('strong', {}, value), el('small', {}, hint));
}

function dashboard() {
  const attempted = Object.keys(state.stats).length;
  const correct = Object.values(state.stats).filter((stat) => stat.lastCorrect).length;
  const wrong = Object.values(state.stats).filter((stat) => !stat.lastCorrect).length;
  return el('div', {},
    heading('YOUR AZURE JOURNEY', `${exam.code} 练习工作台`, '先做题找到薄弱点，再用解析和实操把知识连起来。'),
    resumeCard(),
    el('section', { className: 'stats-grid', 'aria-label': '学习统计' },
      statCard('原创题库', bank.questions.length, `${bank.questions.filter((question) => question.correct.length === 1).length} 道单选 · ${bank.questions.filter((question) => question.correct.length === 2).length} 道多选`, 'practice'),
      statCard('已练题目', attempted, '按已评判的不同题目统计', 'check'),
      statCard('当前正确率', percent(correct, attempted), '每道题最近一次已评判结果', 'exam'),
      statCard('待巩固错题', wrong, `${state.uncertainIds.length} 道标记犹豫`, 'flag')),
    el('div', { className: 'section-heading' }, el('h2', {}, '选择今天的练习方式'), el('span', {}, '从摸底到复盘，循序补强')),
    el('section', { className: 'mode-grid' }, ...Object.entries(modes).map(([mode, info], index) =>
      el('article', { className: `mode-card ${mode}` }, el('div', { className: 'mode-top' }, el('span', { className: 'mode-icon' }, icon(info.icon)), el('span', { className: 'mode-number' }, `0${index + 1}`)), el('h3', {}, info.title), el('p', {}, info.description), el('small', { className: 'mode-tag' }, info.label), button(['进入', info.title, icon('arrow')], () => showHome(mode), 'mode-link')))),
    domainOverview(), historyOverview(),
    el('div', { className: 'local-data-note' }, el('p', {}, '学习记录只保存在当前浏览器。切换浏览器或清理站点数据后，需要重新开始。'), button('重置本机记录', () => requestReset(), 'text-button muted')));
}

function domainOverview() {
  return el('section', { className: 'domain-section' },
    el('div', { className: 'section-heading' }, el('h2', {}, '五个领域，逐步掌握'), el('span', {}, '按最近一次作答观察薄弱点')),
    el('div', { className: 'domain-grid' }, ...bank.domains.map((domain, index) => {
      const ids = bank.questions.filter((question) => question.domainId === domain.id).map((question) => question.id);
      const attempted = ids.filter((id) => state.stats[id]).length;
      const correct = ids.filter((id) => state.stats[id]?.lastCorrect).length;
      const action = button(['专项练习', icon('arrow')], () => { configuration.domainId = domain.id; configuration.range = 'all'; showHome('practice'); }, 'text-button');
      action.setAttribute('aria-label', `${domain.label}专项练习`);
      return el('article', { className: 'domain-card' }, el('span', { className: 'domain-number' }, `0${index + 1}`), el('h3', {}, domain.label), el('p', {}, `已练 ${attempted} / ${domain.count}`, el('span', {}, `正确 ${correct}`)), el('progress', { max: domain.count, value: attempted, 'aria-label': `${domain.label}已练题目` }), action);
    })));
}

function historyOverview() {
  const records = state.history.slice().reverse().slice(0, 6);
  return el('section', { className: 'history-section' },
    el('div', { className: 'section-heading' }, el('h2', {}, '最近的练习'), el('span', {}, '展示最近 6 场，完整记录保留在本机')),
    records.length ? el('div', { className: 'history-list' }, ...records.map((result, index) => {
      const action = button('查看复盘', () => { view = { screen: 'result', resultId: result.id }; resultFilter = 'wrong'; render(true); }, 'button secondary small');
      action.setAttribute('aria-label', `查看复盘：最近第 ${index + 1} 场，${modeName(result)}`);
      return el('article', { className: 'history-row' }, el('span', { className: 'history-icon' }, icon(modes[result.mode].icon)), el('div', { className: 'history-copy' }, el('strong', {}, modeName(result)), el('small', {}, `${dateText(result.finishedAt)} · ${result.reason === 'timeout' ? '到时交卷' : '已结束'} · ${duration(result.elapsedSeconds)}`)), el('strong', { className: 'history-score' }, `${result.correctIds.length} / ${result.gradedIds.length}`), action);
    }))
      : el('div', { className: 'empty-card' }, icon('history'), el('p', {}, '还没有完成的练习'), el('span', {}, '完成一轮后，成绩与解析会出现在这里。')));
}

function selectField(label, name, options, value) {
  return el('div', { className: 'form-field' }, el('label', { for: name }, label), el('select', { id: name, name }, ...options.map(([key, text]) => el('option', { value: key, selected: value === key }, text))));
}

function setup() {
  const info = modes[view.mode];
  const reviewIds = selectQuestions(bank, { mode: 'review', reviewFilter: configuration.reviewFilter }, state);
  const form = el('form', { className: 'setup-form', 'aria-labelledby': 'setup-title', onSubmit: (event) => { event.preventDefault(); startFromForm(event.currentTarget); } },
    el('h2', { id: 'setup-title' }, '设置本轮练习'),
    view.mode === 'exam' ? el('div', { className: 'form-grid' },
      selectField('模拟试卷', 'paper', [['A', 'A 卷 · 50 题'], ['B', 'B 卷 · 50 题']], configuration.paper),
      el('div', { className: 'form-field' }, el('label', { for: 'durationMinutes' }, '练习时长（分钟）'), el('input', { id: 'durationMinutes', name: 'durationMinutes', type: 'number', min: 1, max: 180, value: configuration.durationMinutes, required: true, 'aria-describedby': 'duration-hint' }), el('small', { id: 'duration-hint' }, '1–180 分钟；刷新和关闭页面不会暂停计时。')))
      : el('div', { className: 'form-grid' },
        selectField('知识领域', 'domainId', [['all', '全部五个领域'], ...bank.domains.map((domain) => [domain.id, domain.label])], configuration.domainId),
        view.mode === 'practice' ? selectField('题目范围', 'range', [['all', '全部 100 题'], ['basic', '基础题 Q01–Q30'], ['advanced', '补充与进阶 Q31–Q100']], configuration.range)
          : selectField('复习内容', 'reviewFilter', [['both', '错题与犹豫题'], ['wrong', '最近一次答错 / 模考未答'], ['uncertain', '已标记的犹豫题']], configuration.reviewFilter)),
    el('div', { className: 'setup-rules' }, ...(
      view.mode === 'exam' ? ['A/B 卷互不重复，案例组保持完整。', '答案在交卷后展示；到时按已保存的选项自动交卷。', '每题 1 分，多选须全部选对；未答或选项数量不符计错。']
        : ['不限时，可随时返回总览并继续。', '提交本题后展示答案、解析和排除理由。', '结束本轮时，仅统计已提交题目。']
    ).map((text) => el('p', {}, icon('check'), text))),
    el('p', { id: 'setup-error', className: 'form-error', role: 'status' }),
    el('button', { type: 'submit', className: 'button' }, `开始${info.title}`, icon('arrow')));
  return el('div', {}, heading('BUILD YOUR NEXT SESSION', info.title, info.subtitle), resumeCard(),
    el('div', { className: 'setup-layout' }, el('section', { className: 'panel' }, form),
      el('aside', { className: 'setup-aside panel' }, el('span', { className: 'mode-icon' }, icon(info.icon)), el('h2', {}, view.mode === 'review' ? '把不确定变成理解' : '每次练习，都有收获'), el('p', {}, info.description),
        view.mode === 'review' ? el('strong', { className: 'setup-count' }, `${reviewIds.length} 道待复习`) : el('strong', { className: 'setup-count' }, view.mode === 'exam' ? '50 道 / 卷' : '100 道原创题'),
        el('small', {}, '连续案例题会展示首题前提，避免脱离上下文作答。'))));
}

function startFromForm(form) {
  if (state.active) {
    if (!sessionIsLive()) return;
    document.querySelector('#setup-error').textContent = '有一场作答尚未结束，请先继续并完成当前场次。';
    announce('请先继续当前场次，已有草稿已保留。');
    return;
  }
  const data = new FormData(form);
  configuration = { ...configuration, ...Object.fromEntries(data.entries()) };
  if (view.mode === 'exam') configuration.durationMinutes = Number(data.get('durationMinutes'));
  try {
    const questionIds = view.mode === 'exam' ? bank.papers[configuration.paper] : selectQuestions(bank, { ...configuration, mode: view.mode }, state);
    if (!questionIds.length) throw new Error('这个筛选条件下没有题目。可换一个领域，或先练习并标记需要复习的题。');
    const active = createSession(bank, { mode: view.mode, questionIds, paper: view.mode === 'exam' ? configuration.paper : null, durationMinutes: configuration.durationMinutes });
    commit({ ...state, active });
    warnedSession = null;
    view = { screen: 'quiz' };
    render(true);
  } catch (error) { document.querySelector('#setup-error').textContent = error.message; announce(error.message); }
}

function moveQuestion(index) {
  if (!sessionIsLive()) return;
  if (index < 0 || index >= state.active.questionIds.length) return;
  commit({ ...state, active: { ...state.active, index } });
  render(true);
}

function toggleUncertain(id) {
  if (state.active && !sessionIsLive()) return;
  const marked = state.uncertainIds.includes(id);
  commit({ ...state, uncertainIds: marked ? state.uncertainIds.filter((entry) => entry !== id) : [...state.uncertainIds, id] });
  const control = document.querySelector('#uncertain-button');
  if (control) { control.setAttribute('aria-pressed', String(!marked)); control.classList.toggle('marked', !marked); control.querySelector('span').textContent = marked ? '标记犹豫' : '已标记犹豫'; }
  updateQuestionMap();
  announce(marked ? `${id} 已取消犹豫标记。` : `${id} 已标记为犹豫题。`);
}

function questionStatus(question, session) {
  if (session.mode !== 'exam' && session.checkedIds.includes(question.id)) return isCorrect(question, session.answers[question.id]) ? 'correct' : 'wrong';
  return hasCompleteAnswer(question, session.answers[question.id]) ? 'answered' : 'empty';
}

function mapButton(question, index, session) {
  const status = questionStatus(question, session);
  const flagged = state.uncertainIds.includes(question.id);
  const labels = { correct: '正确', wrong: '错误', answered: '已选择', empty: '未完成' };
  return el('button', { type: 'button', className: `question-dot ${status} ${session.index === index ? 'current' : ''} ${flagged ? 'flagged' : ''}`, 'aria-current': session.index === index ? 'step' : null, 'aria-label': `${question.id}，${labels[status]}${flagged ? '，犹豫' : ''}`, onClick: () => moveQuestion(index) }, question.number,
    status === 'correct' || status === 'wrong' ? el('span', { className: 'map-mark', 'aria-hidden': 'true' }, status === 'correct' ? '✓' : '×') : null);
}

function updateQuestionMap() {
  if (!state.active) return;
  const grid = document.querySelector('#question-grid');
  if (grid) grid.replaceChildren(...state.active.questionIds.map((id, index) => mapButton(questions.get(id), index, state.active)));
  const count = state.active.mode === 'exam' ? state.active.questionIds.filter((id) => hasCompleteAnswer(questions.get(id), state.active.answers[id])).length : state.active.checkedIds.length;
  const text = document.querySelector('#answer-count');
  if (text) text.textContent = `${state.active.mode === 'exam' ? '已完成选择' : '已提交'} ${count} / ${state.active.questionIds.length}`;
  const progress = document.querySelector('#session-progress');
  if (progress) progress.value = count;
}

function explanation(question, selected = [], headingTag = 'h2') {
  return el('section', { className: 'explanation' },
    el('div', { className: 'explanation-heading', tabIndex: -1 }, el('span', { className: `answer-verdict ${isCorrect(question, selected) ? 'correct-text' : 'wrong-text'}` }, icon(isCorrect(question, selected) ? 'check' : 'close'), isCorrect(question, selected) ? '回答正确' : '需要再巩固'), el('span', {}, `你的选择：${selected.join('、') || '未作答'} · 正确答案：${question.correct.join('、')}`)),
    el(headingTag, {}, '答案解析'), el('p', {}, inline(question.explanation)),
    el('div', { className: 'option-reasons' }, ...question.options.filter((option) => question.optionExplanations[option.id]).map((option) => el('p', {}, el('strong', { className: question.correct.includes(option.id) ? 'correct-text' : '' }, `${option.id} · ${question.correct.includes(option.id) ? '正确' : '排除'}：`), inline(question.optionExplanations[option.id])))),
    el('div', { className: 'reference-links' }, el('strong', {}, '官方参考'), ...question.references.map((reference) => el('a', { href: reference.url, target: '_blank', rel: 'noopener noreferrer' }, reference.title, ' ↗'))));
}

function caseContext(question) {
  if (!question.caseId) return null;
  const group = bank.cases.find((entry) => entry.id === question.caseId);
  if (group.firstQuestionId === question.id) return el('p', { className: 'case-first' }, `案例 ${group.id} · 本题包含共同前提，后续 ${group.questionIds.length - 1} 题沿用`);
  return el('details', { className: 'case-context', open: true }, el('summary', {}, `案例 ${group.id} · 查看共同前提（${group.firstQuestionId}）`), el('p', {}, inline(group.premise)));
}

function quiz() {
  const session = state.active;
  const question = questions.get(session.questionIds[session.index]);
  const selected = session.answers[question.id] ?? [];
  const checked = session.checkedIds.includes(question.id);
  const marked = state.uncertainIds.includes(question.id);
  const multiple = question.correct.length === 2;
  const error = el('p', { id: 'answer-error', className: 'form-error', role: 'status' });
  const form = el('form', { id: 'answer-form', noValidate: true, 'aria-labelledby': 'view-heading' });
  form.noValidate = true;
  const fieldset = el('fieldset', { className: 'answer-fieldset' }, el('legend', {}, multiple ? '请选择两项' : '请选择一项'));
  for (const option of question.options) {
    const input = el('input', { id: `option-${option.id}`, type: multiple ? 'checkbox' : 'radio', name: 'answer', value: option.id, checked: selected.includes(option.id), disabled: checked, 'aria-describedby': 'choice-hint answer-error' });
    const label = el('label', { className: `answer-option ${selected.includes(option.id) ? 'selected' : ''}`, for: input.id }, input, el('span', { className: 'option-letter' }, option.id), el('span', { className: 'option-copy' }, inline(option.text)));
    input.addEventListener('change', () => {
      if (!sessionIsLive()) return;
      const choices = [...form.querySelectorAll('input[name="answer"]:checked')].map((control) => control.value);
      commit({ ...state, active: updateAnswer(state.active, question, choices) });
      error.textContent = '';
      for (const control of form.querySelectorAll('input')) { control.removeAttribute('aria-invalid'); control.closest('label').classList.toggle('selected', control.checked); }
      updateQuestionMap();
    });
    fieldset.append(label);
  }
  form.append(el('p', { className: 'choice-hint', id: 'choice-hint' }, multiple ? '多选题 · 全部选对且不多选得 1 分' : '单选题 · 选择最符合题设的一项'), fieldset, error);
  if (session.mode !== 'exam') form.append(checked
    ? button('重新作答', () => { if (sessionIsLive()) { commit({ ...state, active: retryQuestion(state.active, question.id) }); render(true); } }, 'button secondary')
    : el('button', { type: 'submit', className: 'button' }, '提交本题', icon('check')));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!sessionIsLive() || state.active.mode === 'exam') return;
    try {
      const submitted = submitPractice(state.active, question);
      commit({ ...state, active: submitted.session, stats: { ...state.stats, [question.id]: submitted.stat } });
      render(false);
      document.querySelector('.explanation')?.scrollIntoView({ block: 'nearest' });
      announce(isCorrect(question, state.active.answers[question.id]) ? '回答正确，解析已展开。' : '本题未答对，解析和排除理由已展开。');
      document.querySelector('.explanation-heading')?.focus();
    } catch (issue) {
      error.textContent = issue.message;
      for (const control of form.querySelectorAll('input')) control.setAttribute('aria-invalid', 'true');
      form.querySelector('input')?.focus();
    }
  });
  const count = session.mode === 'exam' ? session.questionIds.filter((id) => hasCompleteAnswer(questions.get(id), session.answers[id])).length : session.checkedIds.length;
  const domain = bank.domains.find((entry) => entry.id === question.domainId);
  const flagButton = button([icon('flag'), el('span', {}, marked ? '已标记犹豫' : '标记犹豫')], () => toggleUncertain(question.id), `button secondary flag-button ${marked ? 'marked' : ''}`);
  flagButton.id = 'uncertain-button'; flagButton.setAttribute('aria-pressed', String(marked));
  return el('div', {},
    el('div', { className: 'session-heading' }, el('div', {}, el('p', { className: 'eyebrow' }, 'FOCUS ON THIS QUESTION'), el('h1', { id: 'view-heading', tabIndex: -1 }, modeName(session))),
      el('div', { className: 'session-tools' }, session.mode === 'exam' ? el('span', { className: 'timer', role: 'timer', 'aria-live': 'off' }, icon('clock'), el('strong', { id: 'timer-text' }, duration(remainingSeconds(session)))) : el('span', { className: 'pill' }, '不限时'), button(session.mode === 'exam' ? '交卷' : '结束练习', requestFinish, 'button secondary'))),
    el('div', { className: 'quiz-layout' },
      el('article', { className: 'question-panel panel' },
        el('div', { className: 'question-meta' }, el('div', { className: 'badge-row' }, el('strong', { className: 'question-id' }, question.id), el('span', { className: 'pill domain-pill' }, domain.label), el('span', { className: 'pill' }, multiple ? '多选题' : '单选题')), flagButton),
        el('p', { className: 'question-position' }, `本场第 ${session.index + 1} / ${session.questionIds.length} 题`),
        caseContext(question), el('div', { className: 'question-stem' }, inline(question.stem)), form,
        checked ? explanation(question, selected) : null,
        el('div', { className: 'question-navigation' }, el('button', { type: 'button', className: 'button secondary', disabled: session.index === 0, onClick: () => moveQuestion(session.index - 1) }, '上一题'),
          el('button', { type: 'button', className: 'button', onClick: () => session.index === session.questionIds.length - 1 ? requestFinish() : moveQuestion(session.index + 1) }, session.index === session.questionIds.length - 1 ? (session.mode === 'exam' ? '检查并交卷' : '完成本轮') : '下一题', icon('arrow')))),
      el('aside', { className: 'question-sidebar' }, el('details', { className: 'panel navigator-panel', open: true },
        el('summary', {}, '题目导航'), el('p', { id: 'answer-count', className: 'navigator-count' }, `${session.mode === 'exam' ? '已完成选择' : '已提交'} ${count} / ${session.questionIds.length}`), el('progress', { id: 'session-progress', max: session.questionIds.length, value: count, 'aria-label': '本场作答进度' }),
        el('nav', { id: 'question-grid', className: 'question-grid', 'aria-label': '题号跳转' }, ...session.questionIds.map((id, index) => mapButton(questions.get(id), index, session))),
        el('div', { className: 'map-legend' }, el('span', {}, '○ 未完成'), el('span', {}, '● 已选择'), session.mode !== 'exam' ? [el('span', {}, '✓ 正确'), el('span', {}, '× 错误')] : null, el('span', {}, '· 犹豫标记')),
        jumpForm(session), el('p', { className: 'navigator-note' }, session.mode === 'exam' ? '交卷前不展示答案。可以先标记犹豫题，最后集中复查。' : '草稿自动保存；提交本题后才计入练习成绩。')))));
}

function jumpForm(session) {
  const input = el('input', { id: 'jump-number', name: 'questionNumber', type: 'number', min: 1, max: 100, required: true, 'aria-describedby': 'jump-error' });
  const error = el('p', { id: 'jump-error', className: 'form-error', role: 'status' });
  return el('form', { className: 'jump-form', 'aria-label': '按题号跳转', onSubmit: (event) => {
    event.preventDefault();
    const id = `Q${String(Number(input.value)).padStart(2, '0')}`;
    const index = session.questionIds.indexOf(id);
    if (index < 0) { error.textContent = '本场没有这道题，请使用上方题号。'; input.setAttribute('aria-invalid', 'true'); input.focus(); }
    else moveQuestion(index);
  } }, el('label', { for: 'jump-number' }, '跳转题号'), el('div', { className: 'jump-controls' }, input, el('button', { type: 'submit', className: 'button secondary' }, '跳转')), error);
}

function resultPage() {
  const result = state.history.find((entry) => entry.id === view.resultId);
  if (!result) return dashboard();
  const wrongIds = result.gradedIds.filter((id) => !result.correctIds.includes(id));
  const reviewIds = resultFilter === 'all' ? result.questionIds : resultFilter === 'uncertain' ? result.questionIds.filter((id) => state.uncertainIds.includes(id)) : wrongIds;
  return el('div', {},
    heading('REVIEW & IMPROVE', result.reason === 'timeout' ? '时间到，来看看这次表现' : '练习完成，开始复盘', `${modeName(result)} · ${dateText(result.finishedAt)} · 用时 ${duration(result.elapsedSeconds)}`),
    el('section', { className: 'result-hero panel' },
      el('div', { className: 'score-block' }, el('span', {}, '本轮正确率'), el('strong', {}, percent(result.correctIds.length, result.gradedIds.length)), el('p', {}, `答对 ${result.correctIds.length} / 已评判 ${result.gradedIds.length} 题`)),
      el('div', { className: 'result-summary' }, el('h2', {}, '分数之外，找到下一步'), el('p', {}, result.mode === 'exam' ? `本卷 ${result.questionIds.length} 题，未答或选项数量不符均按错误计分。` : `本轮范围 ${result.questionIds.length} 题，已提交 ${result.gradedIds.length} 题；未提交草稿不计分。`), el('p', {}, '多选题全部选对且不多选得 1 分。这里是练习成绩，不换算为微软正式考试成绩。'),
        el('div', { className: 'result-actions' }, button('返回学习总览', () => showHome(), 'button'), button('开始错题复习', () => { configuration.domainId = 'all'; configuration.reviewFilter = 'wrong'; showHome('review'); }, 'button secondary')))),
    el('section', { className: 'result-domains panel' }, el('h2', {}, '领域表现'), ...domainResults(bank, result).map((domain) => el('div', { className: 'domain-result-row' }, el('span', {}, domain.label), el('progress', { max: Math.max(1, domain.graded), value: domain.correct, 'aria-label': `${domain.label}答对 ${domain.correct} / ${domain.graded}` }), el('strong', {}, `${domain.correct} / ${domain.graded}`), el('span', {}, percent(domain.correct, domain.graded))))),
    el('section', { className: 'result-review' },
      el('div', { className: 'section-heading result-filter-heading' }, el('h2', {}, '逐题复盘'), el('div', { className: 'filter-buttons', role: 'group', 'aria-label': '复盘筛选' }, ...[['wrong', `错题 ${wrongIds.length}`], ['all', `全部 ${result.questionIds.length}`], ['uncertain', '犹豫题']].map(([key, label]) => {
        const control = button(label, () => { resultFilter = key; render(false); document.querySelector(`[data-review-filter="${key}"]`)?.focus(); document.querySelector('.result-review')?.scrollIntoView({ block: 'start' }); }, `filter-button ${resultFilter === key ? 'active' : ''}`);
        control.dataset.reviewFilter = key;
        control.setAttribute('aria-pressed', String(resultFilter === key)); return control;
      }))),
      reviewIds.length ? el('div', { className: 'review-list' }, ...reviewIds.map((id) => {
        const question = questions.get(id);
        const graded = result.gradedIds.includes(id);
        const correct = result.correctIds.includes(id);
        return el('details', { className: 'review-item panel' }, el('summary', {}, el('strong', {}, id), el('span', { className: graded ? correct ? 'correct-text' : 'wrong-text' : '' }, graded ? correct ? '正确' : '错误 / 未答' : '未提交'), el('span', { className: 'review-preview' }, question.stem.slice(0, 65))), caseContext(question), el('p', { className: 'review-stem' }, inline(question.stem)),
          el('div', { className: 'review-options' }, ...question.options.map((option) => el('p', {}, el('strong', {}, `${option.id}. `), inline(option.text)))),
          graded ? explanation(question, result.answers[id] ?? [], 'h3') : el('p', { className: 'choice-hint' }, '这道题未提交，没有计入本轮成绩。可以重新选择范围练习。'));
      })) : el('div', { className: 'empty-card' }, icon('check'), el('p', {}, '这个筛选下没有题目'), el('span', {}, '可以切换到全部题目，继续查看解析。'))));
}

function requestRefresh() {
  if (store.resetRequired) { requestReset({ reload: true }); return; }
  confirmAction({ title: '刷新页面？', description: '本页尚未保存的进度可能丢失，刷新后读取浏览器中已保存的记录。', confirmText: '刷新', onConfirm: () => location.reload() });
}

function requestReset({ reload = false } = {}) {
  confirmAction({ title: reload ? '重置旧记录并刷新？' : '重置本机学习记录？', description: `这将清除当前浏览器中 ${exam.code} 的作答进度、错题、犹豫标记与历史成绩，无法在页面中撤销。其他考试的记录和题库内容保持不变。`, confirmText: reload ? '重置并刷新' : '确认重置', onConfirm: () => {
    const reset = store.reset();
    if (!reset.ok) { notice = reset.message; updateSaveNotice(); return; }
    state = reset.state; notice = ''; view = { screen: 'home', mode: 'practice' }; render(true); announce('本机学习记录已重置。');
    if (reload) location.reload();
  } });
}

function render(focus = false) {
  document.querySelector('#announcer').textContent = '';
  const title = view.screen === 'quiz' ? modeName(state.active) : view.screen === 'setup' ? modes[view.mode].title : view.screen === 'result' ? '成绩与复盘' : '练习工作台';
  document.title = `${title} · ${exam.code}`;
  app.replaceChildren(shell(view.screen === 'quiz' ? quiz() : view.screen === 'setup' ? setup() : view.screen === 'result' ? resultPage() : dashboard()));
  if (focus) document.querySelector('#view-heading')?.focus();
}

function tick() {
  if (!state?.active || state.active.mode !== 'exam') return;
  if (hasExpired(state.active)) { finish('timeout'); return; }
  const remaining = remainingSeconds(state.active);
  const timer = document.querySelector('#timer-text');
  if (timer) timer.textContent = duration(remaining);
  if (remaining <= 60 && warnedSession !== state.active.id) { warnedSession = state.active.id; announce('模拟考试还剩不到一分钟，请检查待复查的题目。'); }
}

async function boot() {
  try {
    exam = examFor(examId);
    const response = await fetch(`/data/${examId}.json`);
    if (!response.ok) throw new Error('题库加载失败，请重新运行 pnpm dev。');
    bank = assertBank(await response.json());
    if (bank.id !== examId) throw new Error('加载的题库与所选考试不一致，请重新构建。');
    questions = new Map(bank.questions.map((question) => [question.id, question]));
    let browserStorage = null;
    try { browserStorage = window.localStorage; } catch { /* 显式降级到临时作答，提示由存储层提供。 */ }
    store = openProgressStore(browserStorage, bank);
    state = store.initial; notice = store.notice;
    if (state.active && hasExpired(state.active)) finish('timeout');
    else { view = state.active ? { screen: 'quiz' } : { screen: 'home', mode: 'practice' }; render(); }
    window.addEventListener('storage', (event) => { if ((event.key === store.key || event.key === null) && store.changedExternally(event.key === null ? null : event.newValue)) { notice = '另一个标签页已更新记录。当前页面已停止保存，请刷新后继续。'; updateSaveNotice(); announce(notice); } });
    let interval = window.setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    window.addEventListener('pageshow', () => { clearInterval(interval); interval = window.setInterval(tick, 1000); tick(); });
    window.addEventListener('pagehide', () => clearInterval(interval));
  } catch (error) {
    app.replaceChildren(el('main', { className: 'loading' }, el('h1', { id: 'view-heading', tabIndex: -1 }, '页面暂时无法准备好'), el('p', {}, error.message), button('重新加载', () => location.reload()), el('a', { href: '/?exam=az-104' }, '打开 AZ-104'), el('a', { href: '/?exam=dp-300' }, '打开 DP-300')));
  }
}

await boot();
