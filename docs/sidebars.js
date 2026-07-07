// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  guideSidebar: [
    {
      type: 'doc',
      id: 'guide/getting-started',
    },
    {
      type: 'category',
      label: '使用手册',
      collapsed: false,
      items: [
        'guide/interface',
        'guide/experiments',
        'guide/settings',
        'guide/config',
      ],
    },
    {
      type: 'category',
      label: '自定义实验',
      collapsed: false,
      items: [
        'custom/intro',
        'custom/json-guide',
        'custom/builtin',
      ],
    },
    {
      type: 'doc',
      id: 'guide/copyright',
    },
  ],
  devSidebar: [
    'dev/x-refactoring',
    'dev/dev-setup',
    'dev/architecture',
    'dev/wasm',
    'dev/tauri',
  ],
};

export default sidebars;
