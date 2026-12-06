import { useState } from 'react';
import Button from '@douyinfe/semi-ui/lib/es/button';
import InputNumber from '@douyinfe/semi-ui/lib/es/inputNumber';
import { hasCompleteAnswer, isCorrect } from '../quiz/quiz.js';
import type { Question, Session } from '../quiz/types';

const statusLabels = { correct: '正确', wrong: '错误', answered: '已选择', empty: '未完成' };

interface Props {
  questions: Map<string, Question>;
  session: Session;
  uncertainIds: string[];
  onMove: (index: number) => void;
}

export default function QuestionNavigator({ questions, session, uncertainIds, onMove }: Props) {
  const [number, setNumber] = useState<string | number>('');
  const [error, setError] = useState('');
  const exam = session.mode === 'exam';
  const count = exam ? session.questionIds.filter((id) => {
    const question = questions.get(id);
    return question && hasCompleteAnswer(question, session.answers[id]);
  }).length : session.checkedIds.length;

  return (
    <aside className="question-sidebar">
      <details className="panel navigator-panel" open>
        <summary>题目导航</summary>
        <p className="navigator-count">{exam ? '已完成选择' : '已提交'} {count} / {session.questionIds.length}</p>
        <progress max={session.questionIds.length} value={count} aria-label="本场作答进度" />
        <nav className="question-grid" aria-label="题号跳转">
          {session.questionIds.map((id, index) => {
            const question = questions.get(id);
            if (!question) return null;
            const flagged = uncertainIds.includes(id);
            const answer = session.answers[id];
            const current = index === session.index;
            const status = !exam && session.checkedIds.includes(id)
              ? isCorrect(question, answer) ? 'correct' : 'wrong'
              : hasCompleteAnswer(question, answer) ? 'answered' : 'empty';
            return (
              <button key={id} type="button" className={`question-dot ${status} ${current ? 'current' : ''} ${flagged ? 'flagged' : ''}`}
                aria-current={current ? 'step' : undefined} aria-label={`${id}，${statusLabels[status]}${flagged ? '，犹豫' : ''}`}
                onClick={() => onMove(index)}>
                {question.number}
                {status === 'correct' || status === 'wrong'
                  ? <span className="map-mark" aria-hidden="true">{status === 'correct' ? '✓' : '×'}</span>
                  : null}
              </button>
            );
          })}
        </nav>
        <div className="map-legend">
          <span>○ 未完成</span><span>● 已选择</span>
          {!exam && <><span>✓ 正确</span><span>× 错误</span></>}
          <span>· 犹豫标记</span>
        </div>
        <form className="jump-form" aria-label="按题号跳转" onSubmit={(event) => {
          event.preventDefault();
          const id = `Q${String(Number(number)).padStart(2, '0')}`;
          const index = session.questionIds.indexOf(id);
          if (index < 0) {
            setError('本场没有这道题，请使用上方题号。');
            event.currentTarget.querySelector('input')?.focus();
          } else {
            setError('');
            setNumber('');
            onMove(index);
          }
        }}>
          <label htmlFor="jump-number">跳转题号</label>
          <div className="jump-controls">
            <InputNumber id="jump-number" value={number} onChange={(value) => {
              setNumber(value);
              setError('');
            }} min={1} max={100} aria-invalid={Boolean(error)} aria-describedby="jump-error" />
            <Button htmlType="submit" theme="outline">跳转</Button>
          </div>
          <p className="form-error" id="jump-error" role="status">{error}</p>
        </form>
        <p className="navigator-note">{exam ? '交卷前隐藏答案，可以先标记犹豫题。' : '草稿自动保存，提交本题后才计入练习成绩。'}</p>
      </details>
    </aside>
  );
}
