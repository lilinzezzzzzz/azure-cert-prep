import { useEffect, useState } from 'react';
import Button from '@douyinfe/semi-ui/lib/es/button';
import PageHeading from './components/PageHeading';
import { examLocation, loadExam } from './quiz/bank';
import type { Bank, Exam } from './quiz/types';
import Workbench from './Workbench';

type LoadState =
  | { status: 'loading' }
  | { status: 'ready'; bank: Bank; exam: Exam }
  | { status: 'error'; message: string };

export default function App() {
  const [loaded, setLoaded] = useState<LoadState>({ status: 'loading' });

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('exam') ?? 'az-104';
    const controller = new AbortController();
    loadExam(id, controller.signal).then(
      (data) => { if (!controller.signal.aborted) setLoaded({ status: 'ready', ...data }); },
      (error: unknown) => {
        if (!controller.signal.aborted) setLoaded({ status: 'error', message: error instanceof Error ? error.message : '题库加载失败。' });
      },
    );
    return () => controller.abort();
  }, []);

  if (loaded.status === 'ready') return <Workbench bank={loaded.bank} exam={loaded.exam} />;
  return (
    <main className="loading">
      {loaded.status === 'loading'
        ? <PageHeading title="正在读取题库" />
        : <>
            <PageHeading title="题库暂时无法加载" description={loaded.message} />
            <Button theme="solid" onClick={() => window.location.reload()}>重新加载</Button>
            <p><a href={examLocation('az-104')}>打开 AZ-104</a> · <a href={examLocation('dp-300')}>打开 DP-300</a></p>
          </>}
    </main>
  );
}
