import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  // ==================== 站点基本信息 ====================
  title: "CYL's Blog",
  tagline: '记录学习，沉淀知识，持续成长',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // ==================== GitHub Pages ====================
  url: 'https://cyldstore.github.io',
  baseUrl: '/cyl-blog/',

  organizationName: 'cyldstore',
  projectName: 'cyl-blog',

  // 检测到失效链接时构建失败
  onBrokenLinks: 'throw',

  // ==================== 国际化 ====================
  i18n: {
    defaultLocale: 'zh-Hans',
    locales: ['zh-Hans'],
  },

  // ==================== 插件配置 ====================
  presets: [
    [
      'classic',
      {
        // 知识库
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
          showLastUpdateTime: true,
          showLastUpdateAuthor: false,
        },

        // 学习日志
        blog: {
          blogTitle: '学习日志',
          blogDescription: '记录学习过程、技术思考与成长经历',
          routeBasePath: 'blog',
          showReadingTime: true,
          blogSidebarTitle: '最近更新',
          blogSidebarCount: 10,
          postsPerPage: 10,

          // RSS 订阅
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },

          // 博客文章检查
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },

        // 自定义样式
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  // ==================== 主题配置 ====================
  themeConfig: {
    // 明暗主题
    colorMode: {
      defaultMode: 'light',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    // 顶部导航栏
    navbar: {
      title: "CYL's Blog",

      hideOnScroll: true,

      items: [
        {
          to: '/',
          label: '首页',
          position: 'left',
          activeBaseRegex: '^/$',
        },
        {
          type: 'docSidebar',
          sidebarId: 'knowledgeSidebar',
          position: 'left',
          label: '知识库',
        },
        {
          to: '/blog',
          label: '学习日志',
          position: 'left',
        },
        {
          href: 'https://github.com/cyldstore',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    // 底部导航栏
    footer: {
      style: 'dark',

      links: [
        {
          title: '学习',
          items: [
            {
              label: '知识库',
              to: '/docs/intro',
            },
            {
              label: '学习日志',
              to: '/blog',
            },
          ],
        },
        {
          title: '个人主页',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/cyldstore',
            },
            {
              label: '博客源码',
              href: 'https://github.com/cyldstore/cyl-blog',
            },
          ],
        },
        {
          title: '常用资源',
          items: [
            {
              label: 'MDN',
              href: 'https://developer.mozilla.org/zh-CN/',
            },
            {
              label: 'React',
              href: 'https://zh-hans.react.dev/',
            },
            {
              label: 'Vue',
              href: 'https://cn.vuejs.org/',
            },
            {
              label: 'TypeScript',
              href: 'https://www.typescriptlang.org/',
            },
          ],
        },
      ],

      copyright: `Copyright © ${new Date().getFullYear()} CYL. Built with Docusaurus.`,
    },

    // 代码高亮
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,

      additionalLanguages: [
        'bash',
        'powershell',
        'sql',
        'python',
        'java',
        'c',
        'cpp',
        'json',
        'yaml',
        'docker',
        'nginx',
      ],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;