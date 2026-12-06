import { useEffect, useEffectEvent, useLayoutEffect, useMemo, useRef, useState } from 'react';
import Modal from '@douyinfe/semi-ui/lib/es/modal';
import AppShell from './components/AppShell';
import HomePage from './pages/HomePage';
import QuizPage from './pages/QuizPage';
import ResultPage from './pages/ResultPage';
import SetupPage from './pages/SetupPage';
import type { SessionOptions, Setup } from './pages/SetupPage';
import { examLocation } from './quiz/bank';
import { modes, sessionTitle } from './quiz/presentation';
import { createSession, finishSession, hasCompleteAnswer, hasExpired, recordFinished, retryQuestion, selectQuestions, submitPractice, updateAnswer } from './quiz/quiz.js';
import { openProgressStore } from './quiz/storage.js';
import type { Bank, Exam, Progress, Session } from './quiz/types';

interface Confirmation {
  title: string;
  description: string;
  okText: string;
  action: () => void;
}

type Screen =
  | { name: 'home' }
  | { name: 'setup'; setup: Setup }
  | { name: 'quiz' }
  | { name: 'result'; resultId: string };

export default function Workbench({ bank, exam }: { bank: Bank; exam: Exam }) {
  const [store] = useState(() => {
    let storage = null;
    try { storage = window.localStorage; } catch { /* 存储模块会提示当前只能临时作答。 */ }
    return openProgressStore(storage, bank);
  });
  const [progress, setProgress] = useState(store.initial);
  const [notice, setNotice] = useState(store.notice);
  const [screen, setScreen] = useState<Screen>(progress.active ? { name: 'quiz' } : { name: 'home' });
  const [announcement, setAnnouncement] = useState('');
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [focusVersion, setFocusVersion] = useState(0);
  const confirmTrigger = useRef<HTMLElement>(null);
  const finishedSession = useRef<string>(null);
  const warnedSession = useRef<string>(null);
  const questions = useMemo(() => new Map(bank.questions.map((question) => [question.id, question])), [bank]);
  const active = progress.active;
  const question = active ? questions.get(active.questionIds[active.index]) : undefined;
  const deadline = active?.deadline ?? null;
  const activeId = active?.id;

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if ((event.key === store.key || event.key === null) && store.changedExternally(event.newValue)) {
        setNotice('另一个标签页已更新记录。当前页面已停止保存，请刷新后继续。');
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [store]);

  const checkDeadline = useEffectEvent(() => {
    if (!active || active.deadline === null) return;
    if (hasExpired(active)) {
      finish(active);
    } else if (active.deadline - Date.now() <= 60_000 && warnedSession.current !== active.id) {
      warnedSession.current = active.id;
      setAnnouncement('模拟考试还剩不到一分钟，请检查待复查的题目。');
    }
  });

  useEffect(() => {
    if (deadline === null) return;
    const tick = () => checkDeadline();
    tick();
    const timer = window.setInterval(tick, 1000);
    document.addEventListener('visibilitychange', tick);
    window.addEventListener('pageshow', tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
      window.removeEventListener('pageshow', tick);
    };
  }, [activeId, deadline]);

  useLayoutEffect(() => {
    if (focusVersion > 0) document.getElementById('view-heading')?.focus();
  }, [focusVersion]);

  const title = screen.name === 'setup' ? modes[screen.setup.mode].title
    : screen.name === 'quiz' && active ? sessionTitle(active)
    : screen.name === 'result' ? '成绩与复盘' : '练习工作台';

  useEffect(() => {
    document.title = `${title} · ${exam.code}`;
  }, [exam.code, title]);

  function moveTo(next: Screen) {
    setAnnouncement('');
    setScreen(next);
    setFocusVersion((version) => version + 1);
  }

  function commit(next: Progress) {
    setProgress(next);
    const saved = store.save(next);
    setNotice(saved.ok ? '' : saved.message);
  }

  function finish(session: Session) {
    if (finishedSession.current === session.id) return;
    finishedSession.current = session.id;
    const now = Date.now();
    const result = finishSession(bank, session, now, hasExpired(session, now) ? 'timeout' : 'manual');
    setConfirmation(null);
    commit(recordFinished(progress, result));
    moveTo({ name: 'result', resultId: result.id });
    setAnnouncement(result.reason === 'timeout' ? '考试时间已到，已按保存的选项自动交卷。' : '本轮已完成，可以查看成绩与解析。');
  }

  function liveSession() {
    if (hasExpired(active) && active) {
      finish(active);
      return null;
    }
    return active;
  }

  function resume() {
    if (liveSession()) moveTo({ name: 'quiz' });
  }

  function start(options: SessionOptions) {
    if (active) return '已有进行中的场次，请继续作答或结束该场次。';
    const questionIds = options.mode === 'exam' ? bank.papers[options.paper] : selectQuestions(bank, options, progress);
    if (questionIds.length === 0) return '这个范围内没有题目，请调整筛选。';
    try {
      commit({ ...progress, active: createSession(bank, { ...options, questionIds }) });
      moveTo({ name: 'quiz' });
      return '';
    } catch (error) {
      return error instanceof Error ? error.message : '无法开始本轮练习，请重试。';
    }
  }

  function confirm(options: Confirmation) {
    confirmTrigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setConfirmation(options);
  }

  function requestFinish() {
    const session = liveSession();
    if (!session) return;
    const examMode = session.mode === 'exam';
    const complete = examMode ? session.questionIds.filter((id) => {
      const item = questions.get(id);
      return item && hasCompleteAnswer(item, session.answers[id]);
    }).length : session.checkedIds.length;
    confirm({
      title: examMode ? '确认交卷？' : '结束本轮练习？',
      description: examMode
        ? `本卷共 ${session.questionIds.length} 题，已完成选择 ${complete} 题。未答或多选数量不符的题按错误计分。`
        : `本轮已提交 ${complete} 题，只有提交过的题目计入成绩。`,
      okText: examMode ? '确认交卷' : '结束并查看复盘',
      action: () => finish(session),
    });
  }

  function switchExam(id: string) {
    const action = () => { window.location.href = examLocation(id); };
    if (notice) {
      confirm({ title: '切换考试？', description: '当前有保存提示，切换可能丢失尚未保存的作答。', okText: '继续切换', action });
    } else {
      action();
    }
  }

  function requestReset(reload = false) {
    confirm({
      title: reload ? '重置旧记录并刷新？' : '重置本机学习记录？',
      description: `这将清除当前浏览器中 ${exam.code} 的作答进度、错题、犹豫标记与历史成绩。其他题库记录会保留。`,
      okText: reload ? '重置并刷新' : '确认重置',
      action: () => {
        const reset = store.reset();
        if (!reset.ok) {
          setNotice(reset.message);
          return;
        }
        setProgress(reset.state);
        setNotice('');
        moveTo({ name: 'home' });
        setAnnouncement('本机学习记录已重置。');
        if (reload) window.location.reload();
      },
    });
  }

  function requestRefresh() {
    if (store.resetRequired) {
      requestReset(true);
      return;
    }
    confirm({
      title: '刷新页面？', description: '刷新后将读取浏览器中已保存的记录，尚未保存的作答可能丢失。',
      okText: '刷新', action: () => window.location.reload(),
    });
  }

  const goHome = () => moveTo({ name: 'home' });
  const goSetup = (setup: Setup) => moveTo({ name: 'setup', setup });
  const result = screen.name === 'result' ? progress.history.find((entry) => entry.id === screen.resultId) : undefined;
  let content;

  if (screen.name === 'quiz' && active && question) {
    content = (
      <QuizPage key={`${active.id}:${question.id}`} bank={bank} session={active} question={question} questions={questions} uncertainIds={progress.uncertainIds}
        onChange={(selected) => {
          const session = liveSession();
          if (session) commit({ ...progress, active: updateAnswer(session, question, selected) });
        }}
        onSubmit={() => {
          const session = liveSession();
          if (!session) return '';
          try {
            const submitted = submitPractice(session, question);
            commit({ ...progress, active: submitted.session, stats: { ...progress.stats, [question.id]: submitted.stat } });
            setAnnouncement(submitted.stat.lastCorrect ? '回答正确，解析已展开。' : '本题未答对，解析已展开。');
            return '';
          } catch (error) {
            return error instanceof Error ? error.message : '提交失败，请重试。';
          }
        }}
        onRetry={() => {
          const session = liveSession();
          if (!session) return;
          commit({ ...progress, active: retryQuestion(session, question.id) });
          moveTo({ name: 'quiz' });
        }}
        onMove={(index) => {
          const session = liveSession();
          if (!session || index < 0 || index >= session.questionIds.length) return;
          commit({ ...progress, active: { ...session, index } });
          moveTo({ name: 'quiz' });
        }}
        onMark={() => {
          if (!liveSession()) return;
          const marked = progress.uncertainIds.includes(question.id);
          const uncertainIds = marked ? progress.uncertainIds.filter((id) => id !== question.id) : [...progress.uncertainIds, question.id];
          commit({ ...progress, uncertainIds });
          setAnnouncement(marked ? `${question.id} 已取消犹豫标记。` : `${question.id} 已标记为犹豫题。`);
        }}
        onFinish={requestFinish} />
    );
  } else if (screen.name === 'setup') {
    content = <SetupPage key={focusVersion} bank={bank} setup={screen.setup} active={active} onResume={resume}
      reviewCount={selectQuestions(bank, { mode: 'review' }, progress).length} onStart={start} />;
  } else if (result) {
    content = <ResultPage key={result.id} bank={bank} questions={questions} result={result} uncertainIds={progress.uncertainIds}
      onHome={goHome} onReview={() => goSetup({ mode: 'review', reviewFilter: 'wrong' })} />;
  } else {
    content = <HomePage bank={bank} exam={exam} progress={progress} onResume={resume} onSetup={(mode) => goSetup({ mode })}
      onDomain={(domainId) => goSetup({ mode: 'practice', domainId })}
      onResult={(resultId) => moveTo({ name: 'result', resultId })} onReset={() => requestReset()} />;
  }

  const activeItem = screen.name === 'home' ? 'home' : screen.name === 'setup' ? screen.setup.mode : screen.name === 'quiz' ? active?.mode ?? null : null;

  return (
    <AppShell bank={bank} exam={exam} activeItem={activeItem} notice={notice} onHome={goHome}
      onSetup={(mode) => goSetup({ mode })} onSwitch={switchExam} onRefresh={requestRefresh}>
      <p className="visually-hidden" role="status">{announcement}</p>
      {content}
      {confirmation && <Modal visible title={confirmation.title} okText={confirmation.okText} cancelText="返回"
        maskClosable={false} closeOnEsc cancelButtonProps={{ autoFocus: true }} onCancel={() => {
          setConfirmation(null);
          requestAnimationFrame(() => confirmTrigger.current?.focus());
        }} onOk={() => {
          setConfirmation(null);
          confirmation.action();
        }}>
        <p>{confirmation.description}</p>
      </Modal>}
    </AppShell>
  );
}
