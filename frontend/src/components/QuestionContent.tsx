import { Fragment } from 'react';
import type { Ref } from 'react';
import Tag from '@douyinfe/semi-ui/lib/es/tag';
import { isCorrect } from '../quiz/quiz.js';
import type { Bank, Question } from '../quiz/types';

export function InlineText({ text }: { text: string }) {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`')) return <code key={index}>{part.slice(1, -1)}</code>;
    if (part.startsWith('**') && part.endsWith('**')) return <strong key={index}>{part.slice(2, -2)}</strong>;
    return <Fragment key={index}>{part}</Fragment>;
  });
}

export function CaseContext({ bank, question }: { bank: Bank; question: Question }) {
  const group = bank.cases.find((entry) => entry.id === question.caseId);
  if (!group) return null;

  if (group.firstQuestionId === question.id) {
    return <p className="case-first">案例 {group.id} · 本题包含共同前提，后续 {group.questionIds.length - 1} 题沿用</p>;
  }

  return (
    <details className="case-context" open>
      <summary>案例 {group.id} · 查看共同前提（{group.firstQuestionId}）</summary>
      <p><InlineText text={group.premise} /></p>
    </details>
  );
}

interface ExplanationProps {
  question: Question;
  selected: string[];
  heading?: 'h2' | 'h3';
  focusRef?: Ref<HTMLHeadingElement>;
}

export function Explanation({ question, selected, heading: Heading = 'h2', focusRef }: ExplanationProps) {
  const correct = isCorrect(question, selected);
  return (
    <section className="explanation">
      <div className="explanation-heading">
        <Tag color={correct ? 'green' : 'orange'}>{correct ? '回答正确' : '需要再巩固'}</Tag>
        <span>你的选择：{selected.join('、') || '未作答'} · 正确答案：{question.correct.join('、')}</span>
      </div>
      <Heading tabIndex={-1} ref={focusRef}>答案解析</Heading>
      <p><InlineText text={question.explanation} /></p>
      <div className="option-reasons">
        {question.options.map(({ id }) => {
          const reason = question.optionExplanations[id];
          if (!reason) return null;
          const accepted = question.correct.includes(id);
          return (
            <p key={id}>
              <strong className={accepted ? 'correct-text' : undefined}>{id} · {accepted ? '正确' : '排除'}：</strong>
              <InlineText text={reason} />
            </p>
          );
        })}
      </div>
      <div className="reference-links">
        <strong>官方参考</strong>
        {question.references.map(({ url, title }) => (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer">{title} ↗</a>
        ))}
      </div>
    </section>
  );
}
