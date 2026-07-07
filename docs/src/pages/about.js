import React, { useState } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './about.module.css';

const LogoSvg = require('@site/static/img/logo.svg').default;

export default function AboutPage() {
  const [copied, setCopied] = useState('');

  const citation = '[1]王宇轩.基于Web技术的可视化教具开发——以“波动光学演示系统”为例[J].中学物理教学参考,2025,54(23):58-61.';

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <Layout title="关于" description="关于 MelianX">
      <div className={styles.pageWrapper}>
        <div className={styles.hero}>
          <LogoSvg className={styles.logo} role="img" />
          <h1 className={styles.name}>
            <span className={styles.gradientText}>MelianX</span>
          </h1>
          <p className={styles.tagline}>波动光学演示系统 · AI 全新重构</p>
          <p className={styles.version}>v3.0.0</p>
        </div>

        <div className={styles.section}>
          <Link
            to="https://github.com/elwina/MelianX"
            className={styles.githubLink}
          >
            GitHub 项目主页 →
          </Link>
        </div>

        <div className={styles.infoCard}>
          <h2 className={styles.cardTitle}>项目信息</h2>
          <div className={styles.infoRow}>
            <span className={styles.label}>作者</span>
            <span className={styles.value}>
              王宇轩 (Elwina Vardal)
              <Link to="https://github.com/elwina" className={styles.ghIcon}>
                <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor">
                  <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/>
                </svg>
              </Link>
            </span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.label}>联系邮箱</span>
            <span className={styles.value}>
              elwina@yeah.net
              <button className={styles.copyBtn} onClick={() => handleCopy('elwina@yeah.net', 'email')}>
                {copied === 'email' ? '已复制' : '复制'}
              </button>
            </span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.label}>图形设计</span>
            <span className={styles.value}>开欣</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.label}>宣发</span>
            <span className={styles.value}>吴家盛</span>
          </div>
          <div className={styles.infoRow}>
            <span className={styles.label}>鸣谢</span>
            <span className={styles.value}>马楷晴 赵雨奇</span>
          </div>
        </div>

        <div className={styles.infoCard}>
          <h2 className={styles.cardTitle}>荣誉</h2>
          <div className={styles.honorItem}>
            🏆 第九届全国大学生物理实验竞赛一等奖
          </div>
          <div className={styles.honorItem}>
            🏆 第十七届中国大学生计算机设计大赛获奖
          </div>
          <div className={styles.honorItem}>
            📄 软件著作权
          </div>
        </div>

        <div className={styles.infoCard}>
          <h2 className={styles.cardTitle}>论文引用</h2>
          <div className={styles.citationBox}>
            <div className={styles.citationLabel}>引用格式</div>
            <p className={styles.citationText}>{citation}</p>
            <button className={styles.copyBtn} onClick={() => handleCopy(citation, 'citation')}>
              {copied === 'citation' ? '已复制' : '复制'}
            </button>
          </div>
        </div>

        <div className={styles.footer}>
          <p>Copyright © 2023-2026 王宇轩 (Elwina Vardal)</p>
          <p>Licensed under the MIT License</p>
        </div>
      </div>
    </Layout>
  );
}
