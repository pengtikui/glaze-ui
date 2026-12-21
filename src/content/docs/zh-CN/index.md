---
title: 简介
navLabel: 简介
description: 一套柔和、干净的 React 界面库，基于 Base UI、Tailwind CSS v4 与 Recharts，用 shadcn CLI 安装，源码直接进你的项目。
order: 1
---

## 有什么

| | 数量 | 安装到 | 内容 |
| --- | --- | --- | --- |
| [组件](/zh-CN/docs/components) | 115 | `components/ui/` | 按钮、表单、浮层、表格、图表、AI 对话、拓扑图 |
| [卡片](/zh-CN/cards) | 171 | `components/cards/` | 放进 4 列栅格的指标、图表、协作、金融与生活卡片 |
| [区块](/zh-CN/blocks) | 49 | `components/blocks/` | 登录引导、数据分析、协作、AI、运维、商业、金融与社交界面区块 |
| [页面](/zh-CN/pages) | 19 | `components/pages/` | 能直接运行的整页 |
| [图标](/zh-CN/icons) | 1430 | — | 釉面图标，配合 `<FeatureIcon />` 使用 |

## 约定

- 卡片自带表面：白卡一条极淡的描边加轻阴影，彩色卡和深色卡是顶部高光，不再另加描边。
- 单行控件高 `40px`，输入框和标签栏用 `10px` 圆角；只有按钮、标签、开关、头像是胶囊形。
- 只有一个强调色，默认长春花蓝；在 `<html>` 上加 `glaze-accent-<色>` 换成你的品牌色。
- 颜色用 Token 类（`bg-glaze-*` / `text-glaze-*`），不写死色值，[暗色模式](/zh-CN/docs/foundations#暗色模式)自动生效。
- 底层是 Base UI：自定义触发元素用 `render`，没有 Radix 的 `asChild`。
- 写法和 shadcn 一样是组合式：`<Drawer>` 里放 `DrawerTrigger`、`DrawerContent`、`DrawerHeader`……；改样式写在对应部件的 `className` 上。
- 小图标用 `@phosphor-icons/react`，卡片主图标和功能入口用 [`<FeatureIcon />`](/zh-CN/docs/icons)。
- 合并类名用 `import { cn } from 'cn'`。

## 下一步

[安装](/zh-CN/docs/installation) · [设计规范](/zh-CN/docs/foundations) · [让 AI 使用 Glaze](/zh-CN/docs/ai-agent)
