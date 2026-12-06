import Button from '@douyinfe/semi-ui/lib/es/button';
import { IconBook, IconHistory, IconList } from '@douyinfe/semi-icons';
import PageHeading from '../components/PageHeading';
import ResumeCard from '../components/ResumeCard';
import { duration, modes, percent, sessionTitle } from '../quiz/presentation';
import type { Bank, Exam, Mode, Progress } from '../quiz/types';

const modeIcons = { practice: IconBook, exam: IconList, review: IconHistory };

interface Props {
  bank: Bank;
  exam: Exam;
  progress: Progress;
  onResume: () => void;
  onSetup: (mode: Mode) => void;
  onDomain: (domainId: string) => void;
  onResult: (id: string) => void;
  onReset: () => void;
}

export default function HomePage({ bank, exam, progress, onResume, onSetup, onDomain, onResult, onReset }: Props) {
  const stats = Object.values(progress.stats);
  const correct = stats.filter((stat) => stat?.lastCorrect).length;
  const records = progress.history.slice(-6).reverse();
  const single = bank.questions.filter((question) => question.correct.length === 1).length;
  const summary = [
    { label: '原创题库', value: bank.questions.length, note: `${single} 道单选 · ${bank.questions.length - single} 道多选` },
    { label: '已练题目', value: stats.length, note: '按已评判的不同题目统计' },
    { label: '当前正确率', value: percent(correct, stats.length), note: '按每题最近一次评判统计' },
    { label: '待巩固错题', value: stats.length - correct, note: `${progress.uncertainIds.length} 道标记犹豫` },
  ];

  return (
    <>
      <PageHeading title={`${exam.code} 练习工作台`} />
      <ResumeCard session={progress.active} onResume={onResume} />
      <section className="stats-grid" aria-label="学习统计">
        {summary.map(({ label, value, note }) => (
          <div className="stat-card" key={label}><div className="stat-top">{label}</div><strong>{value}</strong><small>{note}</small></div>
        ))}
      </section>
      <h2 className="section-heading">选择练习方式</h2>
      <section className="mode-grid" aria-label="练习方式">
        {(Object.keys(modes) as Mode[]).map((mode) => {
          const Icon = modeIcons[mode];
          const { title, description, label } = modes[mode];
          return (
            <article key={mode} className={`mode-card ${mode}`}>
              <div className="mode-top"><span className="mode-icon"><Icon aria-hidden="true" /></span></div>
              <h3>{title}</h3><p>{description}</p><small className="mode-tag">{label}</small>
              <Button className="mode-action" theme="borderless" onClick={() => onSetup(mode)}>进入{title}</Button>
            </article>
          );
        })}
      </section>
      <section className="domain-section">
        <h2 className="section-heading">知识领域</h2>
        <div className="domain-grid">
          {bank.domains.map((domain) => {
            const ids = bank.questions.filter((question) => question.domainId === domain.id).map((question) => question.id);
            const attempted = ids.filter((id) => progress.stats[id]).length;
            const correct = ids.filter((id) => progress.stats[id]?.lastCorrect).length;
            return (
              <article className="domain-card" key={domain.id}>
                <h3>{domain.label}</h3>
                <p>已练 {attempted} / {domain.count}<span>正确 {correct}</span></p>
                <progress max={domain.count} value={attempted} aria-label={`${domain.label}已练题目`} />
                <Button theme="borderless" size="small" onClick={() => onDomain(domain.id)} aria-label={`${domain.label}专项练习`}>专项练习</Button>
              </article>
            );
          })}
        </div>
      </section>
      <section className="history-section">
        <h2 className="section-heading">最近的练习</h2>
        {records.length
          ? <div className="history-list">
              {records.map((result, index) => (
                <article className="history-row" key={result.id}>
                  <span className="history-icon"><IconHistory aria-hidden="true" /></span>
                  <div className="history-copy">
                    <strong>{sessionTitle(result)}</strong>
                    <small>{new Date(result.finishedAt).toLocaleString('zh-CN')} · {result.reason === 'timeout' ? '到时交卷' : '已结束'} · {duration(result.elapsedSeconds)}</small>
                  </div>
                  <strong className="history-score">{result.correctIds.length} / {result.gradedIds.length}</strong>
                  <Button theme="outline" aria-label={`查看复盘：最近第 ${index + 1} 场，${sessionTitle(result)}`} onClick={() => onResult(result.id)}>查看复盘</Button>
                </article>
              ))}
            </div>
          : <div className="empty-card"><p>完成一轮后，成绩与解析会出现在这里。</p></div>}
      </section>
      <div className="local-data-note">
        <p>学习记录只保存在当前浏览器。</p>
        <Button type="danger" theme="borderless" onClick={onReset}>重置本机记录</Button>
      </div>
    </>
  );
}
