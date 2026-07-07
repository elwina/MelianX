import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import styles from './index.module.css';
import ForTeacher from '@site/src/components/ForTeacher';
import Create from '@site/src/components/Create';
import Free from '@site/src/components/Free';
import pkg from '../../../package.json';

const downloadUrl = `https://cdn.jsdelivr.net/gh/elwina/MelianX@main/release/MelianX-v${pkg.version}.exe`;

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();

  const SvgLogo = require('@site/static/img/logo.svg').default;

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <SvgLogo
          height={300}
          width={300}
          style={{ marginBottom: 50 }}
          role="img"
        />
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className={styles.tagline}>{siteConfig.tagline}</p>
        <p className={styles.aiSubtitle}>AI 全新重构 · X 全新升级 · 面向未来教育而生</p>
        <div className={styles.buttons}>
          <Link
            className={clsx(styles.heroBtn, styles.heroBtnPrimary)}
            to="https://app.melian.elwina.work/"
          >
            网页版体验
          </Link>
          <Link className={styles.heroBtn} to={downloadUrl}>
            桌面版下载
          </Link>
          <Link className={styles.heroBtn} to="/docs/guide/getting-started">
            阅读文档
          </Link>
          <a className={styles.heroBtn} href="#qrcode">
            加入QQ群
          </a>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title="首页" description="波动光学演示系统 MelianX 文档">
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <ForTeacher />
        <Create />
        <Free />
      </main>
    </Layout>
  );
}
