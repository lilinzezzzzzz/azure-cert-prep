import { useState } from 'react';
import Button from '@douyinfe/semi-ui/lib/es/button';
import PageHeading from '../components/PageHeading';
import { CaseContext, Explanation, InlineText } from '../components/QuestionContent';
import { duration, percent, sessionTitle } from '../quiz/presentation';
import { domainResults } from '../quiz/quiz.js';
import type { Bank, Question, Result } from '../quiz/types';

type Filter = 'wrong' | 'all' | 'uncertain';

interface Props {
  bank: Bank;
  questions: Map<string, Question>;
  result: Result;
  uncertainIds: string[];
  onHome: () => void;
  onReview: () => void;
}

export default function ResultPage({ bank, questions, result, uncertainIds, onHome, onReview }: Props) {
  const [filter, setFilter] = useState<Filter>('wrong');
  const wrongIds = result.gradedIds.filter((id) => !result.correctIds.includes(id));
  const reviewIds = filter === 'all' ? result.questionIds
    : filter === 'uncertain' ? result.questionIds.filter((id) => uncertainIds.includes(id)) : wrongIds;
  const filters: { value: Filter; label: string }[] = [
    { value: 'wrong', label: `错题 ${wrongIds.length}` },
    { value: 'all', label: `全部 ${result.questionIds.length}` },
    { value: 'uncertain', label: '犹豫题' },
  ];

  return (
    <>
      <PageHeading title={result.reason === 'timeout' ? '时间到，已自动交卷' : '练习完成，开始复盘'}
        description={`${sessionTitle(result)} · ${new Date(result.finishedAt).toLocaleString('zh-CN')} · 用时 ${duration(result.elapsedSeconds)}`} />
      <section className="result-hero panel">
        <div className="score-block">
          <span>本轮正确率</span><strong>{percent(result.correctIds.length, result.gradedIds.length)}</strong>
          <p>答对 {result.correctIds.length} / 已评判 {result.gradedIds.length} 题</p>
        </div>
        <div className="result-summary">
          <h2>本轮成绩</h2>
          {result.mode === 'exam'
            ? <p>本卷 {result.questionIds.length} 题，未答或选项数量不符均按错误计分。</p>
            : <p>本轮范围 {result.questionIds.length} 题，已提交 {result.gradedIds.length} 题，未提交草稿不计分。</p>}
          <div className="result-actions">
            <Button theme="solid" onClick={onHome}>返回学习总览</Button>
            <Button theme="outline" onClick={onReview}>开始错题复习</Button>
          </div>
        </div>
      </section>
      <section className="result-domains panel">
        <h2>领域表现</h2>
        {domainResults(bank, result).map((domain) => (
          <div className="domain-result-row" key={domain.id}>
            <span>{domain.label}</span>
            <progress max={Math.max(1, domain.graded)} value={domain.correct} aria-label={`${domain.label}答对 ${domain.correct} / ${domain.graded}`} />
            <strong>{domain.correct} / {domain.graded}</strong>
            <span>{percent(domain.correct, domain.graded)}</span>
          </div>
        ))}
      </section>
      <section className="result-review">
        <div className="section-heading result-filter-heading">
          <h2>逐题复盘</h2>
          <div className="filter-buttons" role="group" aria-label="复盘筛选">
            {filters.map(({ value, label }) => (
              <Button key={value} theme={value === filter ? 'solid' : 'outline'} aria-pressed={value === filter}
                onClick={() => setFilter(value)}>{label}</Button>
            ))}
          </div>
        </div>
        {reviewIds.length
          ? <div className="review-list" key={filter}>
              {reviewIds.map((id) => {
                const question = questions.get(id);
                if (!question) return null;
                const graded = result.gradedIds.includes(id);
                const correct = result.correctIds.includes(id);
                const status = !graded ? '未提交' : correct ? '正确' : '错误 / 未答';
                return (
                  <details className="review-item panel" key={id}>
                    <summary><strong>{id}</strong><span className={graded ? correct ? 'correct-text' : 'wrong-text' : undefined}>{status}</span>
                      <span className="review-preview">{question.stem.slice(0, 65)}</span></summary>
                    <CaseContext bank={bank} question={question} />
                    <p className="review-stem"><InlineText text={question.stem} /></p>
                    <div className="review-options">{question.options.map((option) => (
                      <p key={option.id}><strong>{option.id}. </strong><InlineText text={option.text} /></p>
                    ))}</div>
                    {graded
                      ? <Explanation question={question} selected={result.answers[id] ?? []} heading="h3" />
                      : <p className="choice-hint">这道题未提交，没有计入本轮成绩。</p>}
                  </details>
                );
              })}
            </div>
          : <div className="empty-card"><p>这个筛选下没有题目。</p></div>}
      </section>
    </>
  );
}
