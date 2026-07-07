import clsx from 'clsx';
import styles from './styles.module.css';

const IconBoard = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="14" x="2" y="3" rx="2"/><line x1="8" x2="16" y1="21" y2="21"/><line x1="12" x2="12" y1="17" y2="21"/>
  </svg>
);

const IconClick = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 9l5 12 1.8-5.2L21 14z"/><path d="M7.2 2.2L8 5.1"/><path d="m5.1 8-2.9-.8"/><path d="M14 4.1L12 6"/><path d="m6 12-1.9 2"/>
  </svg>
);

const IconExpand = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/>
  </svg>
);

const IconFlash = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
  </svg>
);

const IconClipboard = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect width="16" height="18" x="4" y="4" rx="2"/><path d="M9 2h6v4H9z"/><path d="M8 13h8"/><path d="M8 17h5"/>
  </svg>
);

const IconBox = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>
  </svg>
);

const IconLamp = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v1"/><path d="M4.93 4.93l.7.7"/><path d="M2 12h1"/><path d="M19.07 4.93l-.7.7"/><path d="M22 12h-1"/><path d="M15.5 8.5A3.5 3.5 0 0 0 12 5a3.5 3.5 0 0 0-3.5 3.5c0 1.38.8 2.57 1.96 3.15.46.23.79.66.95 1.16.13.42.09.63.09 1.19h1h1h1c0-.56-.04-.77.09-1.19.16-.5.49-.93.95-1.16A3.5 3.5 0 0 0 15.5 8.5z"/><path d="M8.5 16h7"/><path d="M8.5 19h7"/>
  </svg>
);

const FeatureList = [
  {
    title: '教室白板适配',
    icon: <IconBoard />,
    description: (
      <>
        适配多种教室白板，支持触控操作，可供课堂演示使用
        <br />
        所有操作均位于屏幕下方，轻松操控
      </>
    ),
    direction: 'left',
  },
  {
    title: '即点即用',
    icon: <IconClick />,
    description: <>桌面端无需安装，复制到 U 盘即可使用；Web 端永久在线支持，打开浏览器即可体验</>,
    direction: 'right',
  },
  {
    title: '屏幕自适应',
    icon: <IconExpand />,
    description: (
      <>
        对于不同大小的屏幕自适应组件布局，适用于不同设备
        <br />
        兼顾实验课、公开课、讲座、面对面演示等多种场景
      </>
    ),
    direction: 'left',
  },
  {
    title: '备课功能',
    icon: <IconClipboard />,
    description: <>通过配置导入导出功能，支持提前备课，在课上一键切换不同实验配置，提高效率</>,
    direction: 'right',
  },
  {
    title: '关灯模式',
    icon: <IconLamp />,
    description: <>一键关灯，进入高对比度模式，突出光学图样，展示别样精彩</>,
    direction: 'left',
  },
  {
    title: '可自定义便携实验',
    icon: <IconBox />,
    description: (
      <>
        支持自定义实验配置文件，将 EXE 与实验配置一起打包即可便携分发
        <br />
        教师可自由设计实验情境，轻松分享给同事和学生
      </>
    ),
    direction: 'right',
  },
];

function Feature({ icon, title, description, direction }) {
  return (
    <div className={clsx('container item shadow--md row col col--12', styles.features)}>
      {direction === 'left' && (
        <div className={clsx('col col--4', styles.rightbox)}>
          <div>{icon}</div>
          <div className="text--center padding-horiz--md">
            <b className={clsx(styles.nomargin)}>{title}</b>
          </div>
        </div>
      )}
      <div className={clsx('col col--8', styles.rightbox)}>
        <p className={clsx(styles.nomargin)}> {description}</p>
      </div>
      {direction === 'right' && (
        <div className={clsx('col col--4', styles.rightbox)}>
          <div>{icon}</div>
          <div className="text--center padding-horiz--md">
            <b className={clsx(styles.nomargin)}>{title}</b>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ForTeacher() {
  return (
    <div className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <h1 className="hero__title">为一线教师打造</h1>
        <p className="hero__subtitle">
          以教室教学为第一设计场景，为教师量身打造优良交互体验
        </p>
        {FeatureList.map((props, idx) => (
          <Feature key={idx} {...props} />
        ))}
      </div>
    </div>
  );
}
