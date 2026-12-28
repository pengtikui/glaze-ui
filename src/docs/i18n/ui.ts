import type { Locale } from './index'

export interface DocsUiMessages {
  meta: {
    defaultTitle: string
    defaultDescription: string
    homeTitle: string
    homeDescription: (counts: { components: number; cards: number; blocks: number; pages: number }) => string
    componentsTitle: string
    componentsDescription: (count: number) => string
    iconsTitle: string
    iconsDescription: string
    cardsTitle: string
    cardsDescription: (count: number) => string
    blocksTitle: string
    blocksDescription: (count: number) => string
    pagesTitle: string
    pagesDescription: (count: number) => string
    selectionGuideTitle: string
    selectionGuideDescription: (groups: number, items: number) => string
    notFoundTitle: string
  }
  nav: {
    mainAriaLabel: string
    footerAriaLabel: string
    openMenuAriaLabel: string
    drawerTitle: string
    docs: string
    components: string
    icons: string
    cards: string
    blocks: string
    pages: string
    aiAgent: string
    guideSection: string
    foundationsSection: string
    selectionGuide: string
    allComponents: (count: number) => string
    tocHeading: string
    search: string
    githubAriaLabel: string
    llmsTitle: string
    skipToContent: string
    languageAriaLabel: string
  }
  search: {
    title: string
    description: string
    placeholder: string
    loading: string
    empty: (query: string) => string
    groups: {
      docs: string
      components: string
      cards: string
      blocks: string
      pages: string
    }
    footerHint: string
    footerCounts: (counts: { components: number; cards: number; blocks: number; pages: number }) => string
  }
  common: {
    copy: string
    copied: string
    copyFailed: string
    copyCommandAria: string
    packageManagerAria: string
    copiedCommandToast: string
    copiedCodeToast: string
    loadingSource: string
    copyMarkdown: string
    copiedMarkdown: string
    preview: string
    code: string
    source: string
    reset: string
    resetFilters: string
    filterAriaLabel: string
    openInNewTab: string
    install: string
    dependencies: (count: number) => string
    details: string
    all: string
    backHome: string
    viewDocs: string
    notFoundText: string
    openMd: string
    allComponentsLink: string
  }
  componentPage: {
    tocPreview: string
    tocInstall: string
    tocGuidance: string
    tocExamples: string
    tocSource: string
    tocApi: string
    tocDataAttrs: string
    tocCssVars: string
    tocDeps: string
    breadcrumbAria: string
    breadcrumbComponents: string
    installHeading: string
    guidanceHeading: string
    allSelectionGuide: string
    whenToUse: string
    alternatives: string
    keyboard: string
    reducedMotion: string
    examplesHeading: string
    sourceHeading: string
    apiExtendsFallback: string
    apiInherits: string
    apiProp: string
    apiType: string
    apiDefault: string
    apiDescription: string
  }
  componentsIndex: {
    title: string
    searchPlaceholder: string
    empty: string
  }
  selectionGuide: {
    title: string
    subtitle: (groups: number, items: number) => string
    searchPlaceholder: string
    filterAriaLabel: string
    emptyTitle: string
    emptyDescription: string
    colComponent: string
    colBestFor: string
    colAvoidWhen: string
    contractsHeading: string
  }
  cardsIndex: {
    title: string
    searchPlaceholder: string
    empty: string
    allSizes: string
    sizeAriaLabel: string
    sourceTitle: string
    sourceAria: (title: string) => string
    openAria: (title: string) => string
  }
  blocksIndex: {
    title: string
    searchPlaceholder: string
    empty: string
    viewportDesktop: string
    viewportTablet: string
    viewportMobile: string
  }
  pagesIndex: {
    title: string
    searchPlaceholder: string
    empty: string
    previewAria: (title: string) => string
    detailsAria: (title: string) => string
  }
  aiEndpoints: {
    compactCatalog: string
    catalogIndex: string
    colorRecipes: string
    directory: string
    fullDocs: string
    foundations: string
    selectionGuide: string
    rules: string
    allItems: string
    cards: string
    blocks: string
    pages: string
  }
}

export const UI_MESSAGES: Record<Locale, DocsUiMessages> = {
  'zh-CN': {
    meta: {
      defaultTitle: 'Glaze UI · 柔和、干净的 React 组件库',
      defaultDescription: '基于 Base UI、Tailwind CSS v4 与 Recharts 的 React 组件库，用 shadcn CLI 安装',
      homeTitle: 'Glaze UI · 柔和、干净的 React 组件库',
      homeDescription: ({ components, cards, blocks, pages }) =>
        `基于 Base UI、Tailwind CSS v4 与 Recharts 的 React 组件库，用 shadcn CLI 安装：${components} 个组件、${cards} 张卡片、${blocks} 个区块和 ${pages} 个页面。`,
      componentsTitle: '全部组件 · Glaze UI',
      componentsDescription: (count) => `${count} 个基础组件，基于 Base UI 1.10、Tailwind CSS v4 与 Recharts`,
      iconsTitle: '图标 · Glaze UI',
      iconsDescription: '界面图标用 Phosphor、Lucide 或 Remix Icon，展示图标用 Kubai',
      cardsTitle: '卡片 · Glaze UI',
      cardsDescription: (count) => `${count} 张可直接安装的卡片组件`,
      blocksTitle: '区块 · Glaze UI',
      blocksDescription: (count) => `${count} 个响应式业务区块，支持桌面/平板/手机预览与源码复制`,
      pagesTitle: '页面 · Glaze UI',
      pagesDescription: (count) => `${count} 个可安装的完整页面`,
      selectionGuideTitle: '选型对照 · Glaze UI',
      selectionGuideDescription: (groups, items) =>
        `${groups} 组、${items} 个相近组件的选型对照，以及键盘与减动效运行时约定`,
      notFoundTitle: '页面未找到 · Glaze UI',
    },
    nav: {
      mainAriaLabel: '主导航',
      footerAriaLabel: '页脚导航',
      openMenuAriaLabel: '打开导航',
      drawerTitle: '导航',
      docs: '文档',
      components: '组件',
      icons: '图标',
      cards: '卡片',
      blocks: '区块',
      pages: '页面',
      aiAgent: 'AI Agent',
      guideSection: '指南',
      foundationsSection: '设计规范',
      selectionGuide: '选型对照',
      allComponents: (count) => `全部组件 (${count})`,
      tocHeading: '本页目录',
      search: '搜索',
      githubAriaLabel: '打开 GitHub 仓库',
      llmsTitle: '给 AI 读的文档目录',
      skipToContent: '跳到正文',
      languageAriaLabel: '语言',
    },
    search: {
      title: '搜索',
      description: '搜索文档、组件、卡片、区块和页面',
      placeholder: '搜索文档、组件、卡片、区块、页面',
      loading: '加载中…',
      empty: (q) => `没有找到“${q}”`,
      groups: {
        docs: '文档',
        components: '组件',
        cards: '卡片',
        blocks: '区块',
        pages: '页面',
      },
      footerHint: '↑↓ 切换 · Enter 打开 · Esc 关闭',
      footerCounts: ({ components, cards, blocks, pages }) =>
        `${components} 组件 · ${cards} 卡片 · ${blocks} 区块 · ${pages} 页面`,
    },
    common: {
      copy: '复制',
      copied: '已复制',
      copyFailed: '复制失败',
      copyCommandAria: '复制命令',
      packageManagerAria: '包管理器',
      copiedCommandToast: '已复制安装命令',
      copiedCodeToast: '已复制代码',
      loadingSource: '正在加载源码…',
      copyMarkdown: '复制 Markdown',
      copiedMarkdown: '已复制 MD',
      preview: '预览',
      code: '代码',
      source: '源码',
      reset: '重置',
      resetFilters: '重置筛选',
      filterAriaLabel: '按分类筛选',
      openInNewTab: '新窗口打开',
      install: '安装',
      dependencies: (count) => `依赖 (${count})`,
      details: '详情',
      all: '全部',
      backHome: '返回首页',
      viewDocs: '看文档',
      notFoundText: '这个页面不存在。',
      openMd: '打开 .md ↗',
      allComponentsLink: '全部组件 →',
    },
    componentPage: {
      tocPreview: '预览',
      tocInstall: '安装',
      tocGuidance: '选型与交互',
      tocExamples: '示例',
      tocSource: '源码',
      tocApi: 'API',
      tocDataAttrs: 'Data Attributes',
      tocCssVars: 'CSS Variables',
      tocDeps: '依赖',
      breadcrumbAria: '当前位置',
      breadcrumbComponents: '组件',
      installHeading: '安装',
      guidanceHeading: '选型与交互',
      allSelectionGuide: '全部选型对照 →',
      whenToUse: '何时选用',
      alternatives: '相近组件对照',
      keyboard: '键盘操作',
      reducedMotion: '减动效',
      examplesHeading: '示例',
      sourceHeading: '源码',
      apiExtendsFallback: '没有自己的属性',
      apiInherits: '其余属性见',
      apiProp: 'Prop',
      apiType: 'Type',
      apiDefault: 'Default',
      apiDescription: 'Description',
    },
    componentsIndex: {
      title: '组件',
      searchPlaceholder: '搜索组件',
      empty: '没有找到组件',
    },
    selectionGuide: {
      title: '选型对照',
      subtitle: (groups, items) => `${groups} 组 · ${items} 个组件`,
      searchPlaceholder: '搜组件或场景，如 多选、审批、目标线',
      filterAriaLabel: '按分组筛选',
      emptyTitle: '没有匹配的选型条目',
      emptyDescription: '换个关键词或重置分组筛选。',
      colComponent: '组件',
      colBestFor: '何时选用',
      colAvoidWhen: '换别的组件',
      contractsHeading: '键盘与减动效约定',
    },
    cardsIndex: {
      title: '卡片',
      searchPlaceholder: '搜索卡片',
      empty: '没有找到卡片',
      allSizes: '全部',
      sizeAriaLabel: '按尺寸筛选',
      sourceTitle: '源码',
      sourceAria: (title) => `查看${title}的源码`,
      openAria: (title) => `在新标签页打开${title}`,
    },
    blocksIndex: {
      title: '区块',
      searchPlaceholder: '搜索区块',
      empty: '没有找到区块',
      viewportDesktop: '桌面',
      viewportTablet: '平板',
      viewportMobile: '手机',
    },
    pagesIndex: {
      title: '页面',
      searchPlaceholder: '搜索页面',
      empty: '没有找到页面',
      previewAria: (title) => `预览 ${title}`,
      detailsAria: (title) => `${title} 详情`,
    },
    aiEndpoints: {
      compactCatalog: '全量紧凑目录',
      catalogIndex: '结构化索引 JSON',
      colorRecipes: '多色卡片配方',
      directory: '目录',
      fullDocs: '完整文档',
      foundations: '设计规范',
      selectionGuide: '选型指南',
      rules: '检查规则',
      allItems: '全部条目',
      cards: '卡片',
      blocks: '区块',
      pages: '页面',
    },
  },
  en: {
    meta: {
      defaultTitle: 'Glaze UI · Soft, clean React component library',
      defaultDescription:
        'React component library built with Base UI, Tailwind CSS v4, and Recharts, installed via shadcn CLI',
      homeTitle: 'Glaze UI · Soft, clean React component library',
      homeDescription: ({ components, cards, blocks, pages }) =>
        `React UI library built on Base UI, Tailwind CSS v4, and Recharts, installed with shadcn CLI: ${components} components, ${cards} cards, ${blocks} blocks, and ${pages} pages.`,
      componentsTitle: 'All Components · Glaze UI',
      componentsDescription: (count) =>
        `${count} UI components built on Base UI 1.10, Tailwind CSS v4, and Recharts`,
      iconsTitle: 'Icons · Glaze UI',
      iconsDescription: 'Phosphor, Lucide, or Remix Icon for UI icons, Kubai for feature icons',
      cardsTitle: 'Cards · Glaze UI',
      cardsDescription: (count) => `${count} ready-to-install card components`,
      blocksTitle: 'Blocks · Glaze UI',
      blocksDescription: (count) =>
        `${count} responsive UI blocks with desktop, tablet, and mobile previews`,
      pagesTitle: 'Pages · Glaze UI',
      pagesDescription: (count) => `${count} complete installable pages`,
      selectionGuideTitle: 'Selection Guide · Glaze UI',
      selectionGuideDescription: (groups, items) =>
        `${groups} groups and ${items} components compared side by side, plus keyboard and reduced-motion contracts`,
      notFoundTitle: 'Page Not Found · Glaze UI',
    },
    nav: {
      mainAriaLabel: 'Main navigation',
      footerAriaLabel: 'Footer',
      openMenuAriaLabel: 'Open navigation',
      drawerTitle: 'Navigation',
      docs: 'Docs',
      components: 'Components',
      icons: 'Icons',
      cards: 'Cards',
      blocks: 'Blocks',
      pages: 'Pages',
      aiAgent: 'AI Agent',
      guideSection: 'Guide',
      foundationsSection: 'Foundations',
      selectionGuide: 'Selection Guide',
      allComponents: (count) => `All Components (${count})`,
      tocHeading: 'On this page',
      search: 'Search',
      githubAriaLabel: 'Open GitHub repository',
      llmsTitle: 'Documentation index for AI agents',
      skipToContent: 'Skip to content',
      languageAriaLabel: 'Language',
    },
    search: {
      title: 'Search',
      description: 'Search docs, components, cards, blocks, and pages',
      placeholder: 'Search docs, components, cards, blocks, pages',
      loading: 'Loading…',
      empty: (q) => `No results for "${q}"`,
      groups: {
        docs: 'Docs',
        components: 'Components',
        cards: 'Cards',
        blocks: 'Blocks',
        pages: 'Pages',
      },
      footerHint: '↑↓ Navigate · Enter Open · Esc Close',
      footerCounts: ({ components, cards, blocks, pages }) =>
        `${components} components · ${cards} cards · ${blocks} blocks · ${pages} pages`,
    },
    common: {
      copy: 'Copy',
      copied: 'Copied',
      copyFailed: 'Copy failed',
      copyCommandAria: 'Copy command',
      packageManagerAria: 'Package manager',
      copiedCommandToast: 'Install command copied',
      copiedCodeToast: 'Code copied',
      loadingSource: 'Loading source…',
      copyMarkdown: 'Copy Markdown',
      copiedMarkdown: 'Copied MD',
      preview: 'Preview',
      code: 'Code',
      source: 'Source',
      reset: 'Reset',
      resetFilters: 'Reset filters',
      filterAriaLabel: 'Filter by category',
      openInNewTab: 'Open in new tab',
      install: 'Installation',
      dependencies: (count) => `Dependencies (${count})`,
      details: 'Details',
      all: 'All',
      backHome: 'Back to Home',
      viewDocs: 'Read Docs',
      notFoundText: 'This page does not exist.',
      openMd: 'Open .md ↗',
      allComponentsLink: 'All Components →',
    },
    componentPage: {
      tocPreview: 'Preview',
      tocInstall: 'Installation',
      tocGuidance: 'Selection & A11y',
      tocExamples: 'Examples',
      tocSource: 'Source',
      tocApi: 'API',
      tocDataAttrs: 'Data Attributes',
      tocCssVars: 'CSS Variables',
      tocDeps: 'Dependencies',
      breadcrumbAria: 'Breadcrumb',
      breadcrumbComponents: 'Components',
      installHeading: 'Installation',
      guidanceHeading: 'Selection & Interaction',
      allSelectionGuide: 'Full Selection Guide →',
      whenToUse: 'When to use',
      alternatives: 'Compare alternatives',
      keyboard: 'Keyboard',
      reducedMotion: 'Reduced motion',
      examplesHeading: 'Examples',
      sourceHeading: 'Source',
      apiExtendsFallback: 'No props of its own',
      apiInherits: 'Also takes the props of',
      apiProp: 'Prop',
      apiType: 'Type',
      apiDefault: 'Default',
      apiDescription: 'Description',
    },
    componentsIndex: {
      title: 'Components',
      searchPlaceholder: 'Search components',
      empty: 'No components found',
    },
    selectionGuide: {
      title: 'Selection Guide',
      subtitle: (groups, items) => `${groups} groups · ${items} components`,
      searchPlaceholder: 'Search component or use case, e.g. multi-select, approval, target line',
      filterAriaLabel: 'Filter by group',
      emptyTitle: 'No matching entries',
      emptyDescription: 'Try another keyword or reset the group filter.',
      colComponent: 'Component',
      colBestFor: 'Best for',
      colAvoidWhen: 'Use instead',
      contractsHeading: 'Keyboard & Reduced-Motion Contracts',
    },
    cardsIndex: {
      title: 'Cards',
      searchPlaceholder: 'Search cards',
      empty: 'No cards found',
      allSizes: 'All',
      sizeAriaLabel: 'Filter by size',
      sourceTitle: 'Source',
      sourceAria: (title) => `${title} source`,
      openAria: (title) => `Open ${title} in a new tab`,
    },
    blocksIndex: {
      title: 'Blocks',
      searchPlaceholder: 'Search blocks',
      empty: 'No blocks found',
      viewportDesktop: 'Desktop',
      viewportTablet: 'Tablet',
      viewportMobile: 'Mobile',
    },
    pagesIndex: {
      title: 'Pages',
      searchPlaceholder: 'Search pages',
      empty: 'No pages found',
      previewAria: (title) => `Preview ${title}`,
      detailsAria: (title) => `${title} details`,
    },
    aiEndpoints: {
      compactCatalog: 'Compact Catalog',
      catalogIndex: 'Catalog Index JSON',
      colorRecipes: 'Color Recipes',
      directory: 'Index',
      fullDocs: 'Full Docs',
      foundations: 'Foundations',
      selectionGuide: 'Selection Guide',
      rules: 'Checked Rules',
      allItems: 'All Items',
      cards: 'Cards',
      blocks: 'Blocks',
      pages: 'Pages',
    },
  },
}

export function getUi(locale: Locale): DocsUiMessages {
  return UI_MESSAGES[locale]
}
