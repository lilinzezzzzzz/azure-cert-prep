import { useEffect, useState } from 'react';
import { IconClock } from '@douyinfe/semi-icons';
import { duration } from '../quiz/presentation';

export default function ExamClock({ deadline }: { deadline: number }) {
  const [seconds, setSeconds] = useState(() => Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));

  useEffect(() => {
    const update = () => setSeconds(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    const timer = window.setInterval(update, 1000);
    document.addEventListener('visibilitychange', update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', update);
    };
  }, [deadline]);

  return <span className="timer" role="timer" aria-live="off"><IconClock aria-hidden="true" /><strong>{duration(seconds)}</strong></span>;
}
