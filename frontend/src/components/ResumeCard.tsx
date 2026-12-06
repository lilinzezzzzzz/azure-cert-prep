import Button from '@douyinfe/semi-ui/lib/es/button';
import { IconClock } from '@douyinfe/semi-icons';
import { sessionTitle } from '../quiz/presentation';
import type { Session } from '../quiz/types';

export default function ResumeCard({ session, onResume }: { session: Session | null; onResume: () => void }) {
  if (!session) return null;
  return (
    <section className="resume-card">
      <div className="resume-symbol"><IconClock aria-hidden="true" /></div>
      <div className="resume-copy">
        <strong>接着上次的进度</strong>
        <p>{sessionTitle(session)} · 第 {session.index + 1} / {session.questionIds.length} 题
          {session.mode === 'exam' && ' · 考试计时持续进行'}</p>
      </div>
      <Button theme="solid" onClick={onResume}>继续作答</Button>
    </section>
  );
}
