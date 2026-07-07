import React from 'react';
import Layout from '@theme/Layout';
import styles from './timeline.module.css';

const timelineData = [
  { year: '2023', month: '3月', text: 'Melian 项目初步构思', tag: '起点' },
  { year: '2023', month: '5月', text: 'Beta 版构建完成，只支持杨氏双缝干涉一个实验', tag: '里程碑' },
  { year: '2023', month: '6月', text: '核心色彩公式研究与开发', tag: '研发' },
  { year: '2023', month: '7月', text: '0.8 版本构建完成，支持用科学算法内置 5 大实验', tag: '里程碑' },
  { year: '2023', month: '8月', text: '自定义实验接口完成', tag: '里程碑' },
  { year: '2023', month: '10月', text: '为 1.0 版本的发布进行视频宣传准备', tag: '宣传' },
  { year: '2023', month: '11月', text: '1.0 版本正式发布', tag: '发布' },
  { year: '2023', month: '12月', text: '重庆 · 第九届全国大学生物理实验竞赛一等奖', tag: '荣誉' },
  { year: '2023', month: '12月', text: '受邀至广州 · 全国名师工作室联盟教研活动上报告', tag: '荣誉' },
  { year: '2024', month: '1月', text: '软件获得软件著作权', tag: '荣誉' },
  { year: '2024', month: '2月', text: 'WASM 架构探索与开发', tag: '研发' },
  { year: '2024', month: '3月', text: '2.0 版本正式发布，半支持 WASM，提速 10 倍', tag: '发布' },
  { year: '2024', month: '8月', text: '广州 · 第十七届中国大学生计算机设计大赛获奖', tag: '荣誉' },
  { year: '2024', month: '8月', text: '微信公众号正式推广 2.0 版本', tag: '宣传' },
  { year: '2025', month: '6月', text: '作者本科学位论文以此为题完成，进一步优化色彩公式', tag: '学术' },
  { year: '2025', month: '8月', text: '期刊论文在《中学物理教学参考》刊发', tag: '学术' },
  { year: '2026', month: '7月', text: '全面 AI 重构为 MelianX 项目', tag: '发布' },
];

const tagColors = {
  '起点': '#8b0fa4',
  '里程碑': '#1677ff',
  '研发': '#722ed1',
  '发布': '#22c55e',
  '荣誉': '#eab308',
  '宣传': '#f97316',
  '学术': '#06b6d4',
};

function TagBadge({ tag }) {
  const color = tagColors[tag] || '#888';
  return (
    <span
      className={styles.tag}
      style={{ background: `${color}18`, color, borderColor: `${color}40` }}
    >
      {tag}
    </span>
  );
}

export default function TimelinePage() {
  return (
    <Layout title="时间线" description="MelianX 项目发展历程">
      <div className={styles.pageWrapper}>
        <div className={styles.header}>
          <h1 className={styles.title}>项目时间线</h1>
          <p className={styles.subtitle}>从构思到 MelianX，记录每一步成长</p>
        </div>

        <div className={styles.timeline}>
          {timelineData.map((item, index) => (
            <div
              key={index}
              className={`${styles.item} ${index % 2 === 0 ? styles.left : styles.right}`}
            >
              <div className={styles.dot} style={{ borderColor: tagColors[item.tag] || '#888' }} />
              <div className={styles.card}>
                <div className={styles.date}>
                  <span className={styles.year}>{item.year}</span>
                  <span className={styles.month}>{item.month}</span>
                </div>
                <div className={styles.content}>
                  <TagBadge tag={item.tag} />
                  <p>{item.text}</p>
                </div>
              </div>
            </div>
          ))}
          <div className={styles.endDot} />
        </div>
      </div>
    </Layout>
  );
}
