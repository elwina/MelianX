import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const IconClick = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 9l5 12 1.8-5.2L21 14z"/><path d="M7.2 2.2L8 5.1"/><path d="m5.1 8-2.9-.8"/><path d="M14 4.1L12 6"/><path d="m6 12-1.9 2"/>
  </svg>
);

const IconTeacher = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 4 3 6 3s6-1 6-3v-5"/>
  </svg>
);

const IconSpectrum = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><path d="M12 2a15 15 0 0 1 4 10 15 15 0 0 1-4 10"/><path d="M2 12h20"/>
  </svg>
);

const IconWasm = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
  </svg>
);

const IconConfig = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
  </svg>
);

const IconOpen = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 7h.01"/><path d="M17 7h.01"/><path d="M7 17h.01"/><path d="M17 17h.01"/>
  </svg>
);

const FeatureList = [
  {
    title: '即点即用',
    icon: <IconClick />,
    description: <>桌面端带上单文件 EXE，插入教室电脑即可使用；Web 端打开浏览器即可体验，无需任何安装</>,
  },
  {
    title: '教学优先',
    icon: <IconTeacher />,
    description: <>以一线教师的真实课堂为第一设计场景，每一个交互细节都为教学演示量身打造</>,
  },
  {
    title: '科学性强',
    icon: <IconSpectrum />,
    description: <>自主研发复色光模拟算法与 CIE 色彩匹配函数，科学性远超同类产品；支持自定义实验配置，灵活扩展各类光学情境</>,
  },
  {
    title: 'WASM 加速',
    icon: <IconWasm />,
    description: <>全部图像处理使用 C 编译的 WebAssembly 模块，毫秒级响应，流畅交互</>,
  },
  {
    title: '配置灵活',
    icon: <IconConfig />,
    description: <>自适应各种屏幕尺寸，支持配置导入导出，从容应对从教室白板到个人笔记本的各类教学场景</>,
  },
  {
    title: '开源免费',
    icon: <IconOpen />,
    description: <>本软件完全开源免费，欢迎大家使用、分享、参与贡献</>,
  },
];

function Feature({ icon, title, description }) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">{icon}</div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
