import { useState } from 'react';
import type { ReactNode } from 'react';
import Button from '@douyinfe/semi-ui/lib/es/button';
import { IconBook, IconHistory, IconHome, IconList } from '@douyinfe/semi-icons';
import { exams } from '../quiz/exams.js';
import { modes } from '../quiz/presentation';
import type { Bank, Exam, Mode } from '../quiz/types';
import SelectField from './SelectField';

const examOptions = Object.entries(exams).map(([value, info]) => ({ value, label: info.code }));
const modeIcons = { practice: IconBook, exam: IconList, review: IconHistory };

interface Props {
  children: ReactNode;
  bank: Bank;
  exam: Exam;
  activeItem: 'home' | Mode | null;
  notice: string;
  onHome: () => void;
  onSetup: (mode: Mode) => void;
  onSwitch: (id: string) => void;
  onRefresh: () => void;
}

export default function AppShell({
  children, bank, exam, activeItem, notice, onHome, onSetup, onSwitch, onRefresh,
}: Props) {
  const [selected, setSelected] = useState<string>(bank.id);

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <button className="brand" type="button" onClick={onHome}>
          <span className="brand-mark" aria-hidden="true">cp</span>
          <span className="brand-text">Cert Prep<small>认证练习台</small></span>
        </button>
        <form className="course-picker" aria-labelledby="exam-picker-label" onSubmit={(event) => {
          event.preventDefault();
          if (selected !== bank.id) onSwitch(selected);
        }}>
          <SelectField id="exam-picker" label="考试题库" value={selected} options={examOptions} onChange={setSelected} descriptionId="exam-picker-hint" />
          <Button htmlType="submit" theme="solid">切换</Button>
          <small id="exam-picker-hint">各考试进度独立，切换不暂停模考计时。</small>
        </form>
        <nav className="main-nav" aria-label="主菜单">
          <button className={`nav-button ${activeItem === 'home' ? 'active' : ''}`} type="button" onClick={onHome} aria-current={activeItem === 'home' ? 'page' : undefined}>
            <IconHome aria-hidden="true" /> 学习总览
          </button>
          {(Object.keys(modes) as Mode[]).map((mode) => {
            const Icon = modeIcons[mode];
            return (
              <button key={mode} className={`nav-button ${activeItem === mode ? 'active' : ''}`} type="button"
                onClick={() => onSetup(mode)} aria-current={activeItem === mode ? 'page' : undefined}>
                <Icon aria-hidden="true" /> {modes[mode].title}
              </button>
            );
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="course-code">{exam.code}</div>
          <p>{exam.label}<br />{bank.questions.length} 道原创中文练习</p>
        </div>
      </aside>
      <div className="main-shell">
        <header className="topbar">
          <span>Microsoft Azure<span className="breadcrumb-divider">/</span>{exam.credential}</span>
          <span className="save-status">
            <span className="status-dot" aria-hidden="true" />
            {notice ? '当前进度未保存' : '已保存在此浏览器'}
          </span>
        </header>
        <main className="content">
          {notice && <div className="notice" role="alert"><span>{notice}</span><Button onClick={onRefresh}>刷新页面</Button></div>}
          {children}
        </main>
        <footer className="page-footer">
          <span>原创练习用于补学与复盘，计分不等同于微软正式考试。</span>
          {import.meta.env.PROD && (
            <div className="license-links">
              <a href={`${import.meta.env.BASE_URL}LICENSE-MIT.txt`}>代码许可</a>
              <a href={`${import.meta.env.BASE_URL}LICENSE-CC-BY-4.0.txt`}>题库 © 2026 lilinzezzzzzz · CC BY 4.0</a>
              <a href={`${import.meta.env.BASE_URL}THIRD_PARTY_NOTICES.txt`}>第三方许可</a>
            </div>
          )}
        </footer>
      </div>
    </div>
  );
}
