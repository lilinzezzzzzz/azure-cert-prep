import { useState } from 'react';
import Button from '@douyinfe/semi-ui/lib/es/button';
import InputNumber from '@douyinfe/semi-ui/lib/es/inputNumber';
import PageHeading from '../components/PageHeading';
import ResumeCard from '../components/ResumeCard';
import SelectField from '../components/SelectField';
import { modes } from '../quiz/presentation';
import type { Bank, Paper, Range, ReviewFilter, Session } from '../quiz/types';

const ranges: { label: string; value: Range }[] = [
  { label: '全部 100 题', value: 'all' },
  { label: '基础题 Q01–Q30', value: 'basic' },
  { label: '补充与进阶 Q31–Q100', value: 'advanced' },
];

const papers: { label: string; value: Paper }[] = [
  { label: 'A 卷 · 50 题', value: 'A' },
  { label: 'B 卷 · 50 题', value: 'B' },
];

const reviewFilters: { label: string; value: ReviewFilter }[] = [
  { label: '错题与犹豫题', value: 'both' },
  { label: '最近一次答错 / 模考未答', value: 'wrong' },
  { label: '已标记的犹豫题', value: 'uncertain' },
];

export type Setup =
  | { mode: 'practice'; domainId?: string }
  | { mode: 'exam' }
  | { mode: 'review'; reviewFilter?: ReviewFilter };

export type SessionOptions =
  | { mode: 'practice'; domainId: string; range: Range }
  | { mode: 'exam'; paper: Paper; durationMinutes: number }
  | { mode: 'review'; domainId: string; reviewFilter: ReviewFilter };

interface Props {
  bank: Bank;
  setup: Setup;
  active: Session | null;
  reviewCount: number;
  onResume: () => void;
  onStart: (options: SessionOptions) => string;
}

export default function SetupPage({ bank, setup, active, reviewCount, onResume, onStart }: Props) {
  const [domainId, setDomainId] = useState(setup.mode === 'practice' ? setup.domainId ?? 'all' : 'all');
  const [range, setRange] = useState<Range>('all');
  const [paper, setPaper] = useState<Paper>('A');
  const [duration, setDuration] = useState<string | number>(100);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>(setup.mode === 'review' ? setup.reviewFilter ?? 'both' : 'both');
  const [error, setError] = useState('');
  const { mode } = setup;
  const domains = [
    { label: '全部五个领域', value: 'all' },
    ...bank.domains.map(({ id, label }) => ({ label, value: id })),
  ];

  return (
    <>
      <PageHeading title={modes[mode].title} description={modes[mode].description} />
      <ResumeCard session={active} onResume={onResume} />
      <section className="panel">
        <form className="setup-form" aria-labelledby="setup-title" onSubmit={(event) => {
          event.preventDefault();
          if (mode === 'exam') setError(onStart({ mode, paper, durationMinutes: Number(duration) }));
          if (mode === 'practice') setError(onStart({ mode, domainId, range }));
          if (mode === 'review') setError(onStart({ mode, domainId, reviewFilter }));
        }}>
          <h2 id="setup-title">设置本轮练习</h2>
          <div className="form-grid">
            {mode === 'exam'
              ? <>
                  <SelectField id="paper" label="模拟试卷" value={paper} options={papers} onChange={setPaper} />
                  <div className="form-field">
                    <label htmlFor="duration">练习时长（分钟）</label>
                    <InputNumber id="duration" value={duration} onChange={setDuration} min={1} max={180}
                      aria-describedby="duration-hint" aria-required="true" />
                    <small id="duration-hint">1–180 分钟，刷新和关闭页面不会暂停计时。</small>
                  </div>
                </>
              : <>
                  <SelectField id="domainId" label="知识领域" value={domainId} options={domains} onChange={setDomainId} />
                  {mode === 'practice'
                    ? <SelectField id="range" label="题目范围" value={range} options={ranges} onChange={setRange} />
                    : <SelectField id="reviewFilter" label="复习内容" value={reviewFilter} options={reviewFilters} onChange={setReviewFilter} />}
                </>}
          </div>
          {mode === 'exam'
            ? <p className="choice-hint">每题 1 分。未答或多选数量不符计错，交卷后统一显示答案。</p>
            : <p className="choice-hint">练习不限时，可以随时返回总览。只有提交过的题目计入成绩。</p>}
          {mode === 'review' && <p className="choice-hint">当前共 {reviewCount} 道错题或犹豫题。</p>}
          <p className="form-error" role="status">{error}</p>
          <Button htmlType="submit" theme="solid" size="large">开始{modes[mode].title}</Button>
        </form>
      </section>
    </>
  );
}
