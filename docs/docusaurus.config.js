// @ts-check
import { themes as prismThemes } from 'prism-react-renderer';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const staticSite = ['https://elwina.github.io', 'https://melian.elwina.work'];
const staticSiteBase = ['/melian/', '/'];
const buildForStr = process.env.BUILD_FOR || '1';
const buildFor = Number.parseInt(buildForStr);

const qqGroupUrl = 'https://qun.qq.com/universal-share/share?ac=1&authKey=MQlPFDp0Mbj9U0V3nFaRCkO9kp8SHUg1A%2B6ytcTzLHPd7iPyiu4943vck06exDws&busi_data=eyJncm91cENvZGUiOiI3MzY3NTk5NTgiLCJ0b2tlbiI6Imh2Zm5Bd0dXOGo1NHY2KzdFWTJWczlheEFrNzVROHdNTnY0ak1rTWRKMWkvY0U5bnh4UzB0a3lncERZcm9pS1IiLCJ1aW4iOiIzNTUwOTMxMDk4In0%3D&data=_ywimmhxWIYVvBZ3wCTxK-Js3vKy7XNH5x9fqhtSkNZZb_DicfzXf48eROop95vTiZCMRHzvwsFn6A4hloLRbg&svctype=4&tempid=h5_group_info';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '波动光学演示系统 MelianX',
  tagline: '"见"所未见',
  favicon: 'img/icon.png',

  url: staticSite[buildFor],
  baseUrl: staticSiteBase[buildFor],

  organizationName: 'elwina',
  projectName: 'MelianX',

  onBrokenLinks: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'warn',
    },
  },

  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex],
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/icon.png',
      navbar: {
        title: 'MelianX',
        logo: {
          alt: 'MelianX Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            to: '/',
            activeBaseRegex: '^/(?!(docs|timeline|about))',
            position: 'left',
            label: '主页',
          },
          {
            type: 'docSidebar',
            sidebarId: 'guideSidebar',
            position: 'left',
            label: '指南',
          },
          {
            type: 'docSidebar',
            sidebarId: 'devSidebar',
            position: 'left',
            label: '开发',
          },
          {
            to: '/timeline',
            position: 'left',
            label: '时间线',
          },
          {
            to: '/about',
            position: 'left',
            label: '关于',
          },
          {
            href: qqGroupUrl,
            label: 'QQ\u7FA4',
            position: 'right',
          },
          {
            href: 'https://github.com/elwina/MelianX',
            label: 'GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        copyright: `Copyright © 2023-2026 王宇轩 (Elwina Vardal). Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
