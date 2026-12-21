---
title: Typeset 排版
navLabel: Typeset 排版
description: 给 Markdown、富文本和 AI 回答用的排版样式，外层加一个类名就生效。
order: 3.5
interactiveWidget: typeset
---

## 概述

Markdown、CMS 富文本和 AI 回答渲染出来只有 `<h2>`、`<p>`、`<ul>`、`<table>` 这些标签，没有类名可以加样式。给外层容器加上 `typeset`，里面的内容就有了统一的字体、间距和配色。

- 三个变量控制整体效果：字号、行高、段落间距。
- 规则优先级为零，任何工具类都能直接覆盖。
- 流式输出时，新内容追加进来，已有内容不会跳动。
- 自动适配暗色模式。

## 安装

```bash
npx shadcn@latest add @glaze/typeset
```

在 Tailwind 和 `glaze.css` 之后引入：

```css
@import "tailwindcss";
@import "./glaze.css";
@import "./typeset.css";
```

## 用法

```tsx
<article className="typeset typeset-docs">
  <Markdown>{content}</Markdown>
</article>
```

Typeset 不限制宽度，需要的话在容器上加：

```html
<article class="typeset typeset-reading mx-auto max-w-[68ch]">…</article>
```

## 预设

和 `typeset` 一起加，每个容器选一个。

| 类名 | 字号 | 行高 | 段落间距 | 用在哪 |
| --- | --- | --- | --- | --- |
| `typeset` | `1em` | `1.75` | `1.25em` | 默认，字号跟随容器 |
| `typeset-docs` | `15px`（小屏 `16px`） | `1.75` | `1.1em` | 文档、知识库 |
| `typeset-chat` | `1em` | `1.6` | `0.9em` | 聊天气泡、AI 回答，标题更小 |
| `typeset-reading` | `17px` | `1.85` | `1.5em` | 长文章 |
| `typeset-compact` | `13px` | `1.55` | `0.75em` | 卡片、浮层、侧栏 |

## 变量

在容器上覆盖：

```html
<div class="typeset [--typeset-size:14px] [--typeset-flow:1em]">…</div>
```

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `--typeset-size` | `1em` | 正文字号，标题和代码按比例跟随 |
| `--typeset-leading` | `1.75` | 正文行高 |
| `--typeset-flow` | `1.25em` | 段落、标题、列表之间的间距 |
| `--typeset-font-body` | `inherit` | 正文字体 |
| `--typeset-font-heading` | `var(--font-display)` | 标题字体 |
| `--typeset-font-mono` | `var(--font-mono)` | 代码字体 |
| `--typeset-h1` ~ `--typeset-h4` | `2.25em` / `1.5em` / `1.2em` / `1.05em` | 各级标题字号 |
| `--typeset-ink` | `var(--glaze-n900)` | 文字主色，正文、次要文字和分隔线的颜色都由它算出 |
| `--typeset-link` | `var(--glaze-periwinkle-700)` | 链接色 |
| `--typeset-marker` | `var(--glaze-periwinkle-500)` | 列表符号和复选框 |
| `--typeset-surface` | `var(--glaze-n0)` | 表格、折叠块的底色 |
| `--typeset-radius` | `var(--radius-inner)` | 引用、代码块、表格、图片的圆角 |

## 排除部分内容

正文里嵌了组件、不想让它套用排版样式时，给它加 `not-typeset` 类（或 `data-not-typeset` 属性）。

```html
<div class="typeset">
  <p>这一段有排版样式。</p>
  <div class="not-typeset">
    <PricingCard />
  </div>
</div>
```

## 宽表格

把表格包进 `typeset-scroll`，窄屏时横向滚动，不挤压列宽。最小宽度用 `--typeset-table-min` 调整，默认 `32em`。

```html
<div class="typeset-scroll">
  <table>…</table>
</div>
```

## 彩色和深色背景

放在柔彩、深色卡片或聊天气泡里时，再加一个 `typeset-inherit`，文字和分隔线会跟随容器的文字颜色。

```tsx
<Tile tone="ink" size="l">
  <div className="typeset typeset-compact typeset-inherit">
    <Markdown>{answer}</Markdown>
  </div>
</Tile>
```

## 支持的元素

标题 `h1`–`h6`、段落、链接、`strong` / `em` / `del` / `ins` / `mark` / `small` / `sub` / `sup` / `abbr`、行内代码、`kbd`、代码块、有序 / 无序 / 嵌套列表、GFM 任务列表与脚注、定义列表、引用、分隔线、表格、图片与视频、`figure` / `figcaption`、`details` / `summary`。
