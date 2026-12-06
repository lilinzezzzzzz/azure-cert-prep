import '@douyinfe/semi-ui/react19-adapter';
import '@douyinfe/semi-ui/lib/es/_base/base.css';
import ConfigProvider from '@douyinfe/semi-ui/lib/es/configProvider';
import zhCN from '@douyinfe/semi-ui/lib/es/locale/source/zh_CN';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/global.css';

const root = document.getElementById('app');
if (!root) throw new Error('缺少应用挂载容器');

createRoot(root).render(
  <StrictMode>
    <ConfigProvider locale={zhCN}>
      <App />
    </ConfigProvider>
  </StrictMode>,
);
