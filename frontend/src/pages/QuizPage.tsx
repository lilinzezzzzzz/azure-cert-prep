import { useLayoutEffect, useRef, useState } from 'react';
import Button from '@douyinfe/semi-ui/lib/es/button';
import CheckboxGroup from '@douyinfe/semi-ui/lib/es/checkbox/checkboxGroup';
import RadioGroup from '@douyinfe/semi-ui/lib/es/radio/radioGroup';
import Tag from '@douyinfe/semi-ui/lib/es/tag';
import { CaseContext, Explanation, InlineText } from '../components/QuestionContent';
import ExamClock from '../components/ExamClock';
import QuestionNavigator from '../components/QuestionNavigator';
import { sessionTitle } from '../quiz/presentation';
import type { Bank, Question, Session } from '../quiz/types';

interface Props {
  bank: Bank;
  session: Session;
  question: Question;
  questions: Map<string, Question>;
  uncertainIds: string[];
  onChange: (selected: string[]) => void;
  onSubmit: () => string;
  onRetry: () => void;
  onMove: (index: number) => void;
  onMark: () => void;
  onFinish: () => void;
}

export default function QuizPage({
  bank, session, question, questions, uncertainIds, onChange, onSubmit, onRetry, onMove, onMark, onFinish,
}: Props) {
  const [error, setError] = useState('');
  const choicesRef = useRef<HTMLFieldSetElement>(null);
  const explanationRef = useRef<HTMLHeadingElement>(null);
  const focusExplanation = useRef(false);
  const selected = session.answers[question.id] ?? [];
  const checked = session.checkedIds.includes(question.id);
  const marked = uncertainIds.includes(question.id);
  const multiple = question.correct.length === 2;
  const exam = session.mode === 'exam';
  const domain = bank.domains.find((entry) => entry.id === question.domainId);
  const lastQuestion = session.index === session.questionIds.length - 1;

  useLayoutEffect(() => {
    if (checked && focusExplanation.current) {
      focusExplanation.current = false;
      explanationRef.current?.focus();
    }
  }, [checked]);

  const options = question.options.map(({ id, text }) => ({
    value: id,
    label: <><strong className="option-letter">{id}</strong><InlineText text={text} /></>,
  }));
  const choiceProps = {
    options,
    direction: 'vertical' as const,
    type: 'card' as const,
    disabled: checked,
    'aria-labelledby': 'choice-label',
    'aria-describedby': 'choice-hint answer-error',
    'aria-invalid': Boolean(error),
  };

  return (
    <>
      <div className="session-heading">
        <h1 id="view-heading" tabIndex={-1}>{sessionTitle(session)}</h1>
        <div className="session-tools">
          <div>{exam && session.deadline !== null ? <ExamClock deadline={session.deadline} /> : <Tag>不限时</Tag>}</div>
          <Button theme="outline" onClick={onFinish}>{exam ? '交卷' : '结束练习'}</Button>
        </div>
      </div>
      <div className="quiz-layout">
        <article className="question-panel panel">
          <div className="question-meta">
            <div className="badge-row">
              <strong className="question-id">{question.id}</strong>
              <Tag color="blue">{domain?.label}</Tag>
              <Tag>{multiple ? '多选题' : '单选题'}</Tag>
            </div>
            <Button theme="outline" aria-pressed={marked} onClick={onMark}>{marked ? '已标记犹豫' : '标记犹豫'}</Button>
          </div>
          <p className="question-position">本场第 {session.index + 1} / {session.questionIds.length} 题</p>
          <CaseContext bank={bank} question={question} />
          <div className="question-stem"><InlineText text={question.stem} /></div>
          <form aria-labelledby="choice-label" noValidate onSubmit={(event) => {
            event.preventDefault();
            if (checked || exam) return;
            const issue = onSubmit();
            setError(issue);
            if (issue) choicesRef.current?.querySelector('input')?.focus();
            else focusExplanation.current = true;
          }}>
            <p className="choice-hint" id="choice-hint">{multiple ? '全部选对且不多选得 1 分' : '选择最符合题设的一项'}</p>
            <fieldset ref={choicesRef} className="answer-fieldset">
              <legend id="choice-label">{multiple ? '请选择两项' : '请选择一项'}</legend>
              {multiple
                ? <CheckboxGroup {...choiceProps} value={selected} onChange={(values) => {
                  setError('');
                  onChange(values);
                }} />
                : <RadioGroup {...choiceProps} value={selected[0] ?? ''} onChange={(event) => {
                  setError('');
                  onChange([String(event.target.value)]);
                }} />}
            </fieldset>
            <p className="form-error" id="answer-error" role="status">{error}</p>
            {!exam && (checked
              ? <Button theme="outline" onClick={onRetry}>重新作答</Button>
              : <Button htmlType="submit" theme="solid" size="large">提交本题</Button>)}
          </form>
          {!exam && checked && <Explanation question={question} selected={selected} focusRef={explanationRef} />}
          <div className="question-navigation">
            <Button theme="outline" disabled={session.index === 0} onClick={() => onMove(session.index - 1)}>上一题</Button>
            <Button theme="solid" onClick={() => lastQuestion ? onFinish() : onMove(session.index + 1)}>
              {lastQuestion ? (exam ? '检查并交卷' : '完成本轮') : '下一题'}
            </Button>
          </div>
        </article>
        <QuestionNavigator questions={questions} session={session} uncertainIds={uncertainIds} onMove={onMove} />
      </div>
    </>
  );
}
