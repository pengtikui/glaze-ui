---
title: Typeset 排版
navLabel: Typeset 排版
description: 为渲染后的 Markdown、CMS 富文本与流式 AI 输出提供统一的排版样式。
order: 3.5
interactiveWidget: typeset
---

## 概述

Markdown、CMS 富文本和 AI 回答渲染出来的都是裸标签：`<h2>`、`<p>`、`<ul>`、`<table>`，没有类名可以挂 Tailwind 工具类。Typeset 是一份独立的样式表，给外层容器加上 `typeset`，内部所有元素就会获得 Glaze 的字体、节奏与配色。

- **一个容器类**：`typeset` 负责全部元素样式，预设只改变量。
- **三个变量定节奏**：字号、行高、块间距。
- **零优先级**：规则位于 `@layer components` 且全部使用 `:where()`，任何工具类都能直接覆盖。
- **流式稳定**：间距只用上外边距，不依赖 `:last-child` / `:has()`，追加内容时已渲染的部分不会跳动。
- **自动适配暗色**：颜色由一个墨色变量和 Glaze Token 派生。

本页正文就渲染在 `typeset typeset-docs` 容器中。

## 安装

```bash
npx shadcn@latest add @glaze/typeset
```

CLI 会写入 `src/styles/typeset.css`。在 Tailwind 与 `glaze.css` 之后引入一次：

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

Typeset 不设置最大宽度，行长由容器决定：

```html
<article class="typeset typeset-reading mx-auto max-w-[68ch]">…</article>
```

## 预设

预设只重新赋值变量，可与 `typeset` 叠加使用，每个容器选一个。

| 类名 | 字号 | 行高 | 块间距 | 适用场景 |
| --- | --- | --- | --- | --- |
| `typeset` | `1em` | `1.75` | `1.25em` | 默认，继承容器字号 |
| `typeset-docs` | `15px`（小屏 `16px`） | `1.75` | `1.1em` | 文档、知识库 |
| `typeset-chat` | `1em` | `1.6` | `0.9em` | 聊天气泡、流式回答，标题更克制 |
| `typeset-reading` | `17px` | `1.85` | `1.5em` | 长文、发布日志 |
| `typeset-compact` | `13px` | `1.55` | `0.75em` | 卡片、浮层、侧栏 |

## 变量

在容器上用任意值工具类或行内样式覆盖：

```html
<div class="typeset [--typeset-size:14px] [--typeset-flow:1em]">…</div>
```

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `--typeset-size` | `1em` | 正文字号，标题与代码按 `em` 跟随 |
| `--typeset-leading` | `1.75` | 正文行高 |
| `--typeset-flow` | `1.25em` | 块与块之间的垂直间距 |
| `--typeset-font-body` | `inherit` | 正文字体 |
| `--typeset-font-heading` | `var(--font-display)` | 标题字体 |
| `--typeset-font-mono` | `var(--font-mono)` | 代码与按键字体 |
| `--typeset-h1` ~ `--typeset-h4` | `2.25em` / `1.5em` / `1.2em` / `1.05em` | 各级标题字号 |
| `--typeset-ink` | `var(--glaze-n900)` | 标题与强调色；正文、次要文字、分隔线由它派生 |
| `--typeset-link` | `var(--glaze-periwinkle-700)` | 链接色 |
| `--typeset-marker` | `var(--glaze-periwinkle-500)` | 列表符号与复选框 |
| `--typeset-surface` | `var(--glaze-n0)` | 表格、折叠面板底色 |
| `--typeset-radius` | `var(--radius-inner)` | 引用、代码块、表格、图片圆角 |

## 排除子树

演示区、嵌入组件或自定义小部件不应套用排版时，加 `not-typeset` 类或 `data-not-typeset` 属性。被排除的块仍参与外层的块间距；其内部再嵌套 `typeset` 也保持排除。

```html
<div class="typeset">
  <p>这一段使用排版样式。</p>
  <div class="not-typeset">
    <PricingCard />
  </div>
</div>
```

## 宽表格

把表格包进 `typeset-scroll`，窄屏时横向滚动而不是挤压列宽。最小宽度由 `--typeset-table-min`（默认 `32em`）控制。

```html
<div class="typeset-scroll">
  <table>…</table>
</div>
```

## 彩色与深色表面

在柔彩 / 深色 `<Tile>` 或聊天气泡里追加 `typeset-inherit`，标题、正文、链接、分隔线全部跟随容器的前景色，无需为每种色调单独配色。

```tsx
<Tile tone="ink" size="l">
  <div className="typeset typeset-compact typeset-inherit">
    <Markdown>{answer}</Markdown>
  </div>
</Tile>
```

## 支持的元素

标题 `h1`–`h6`、段落、链接、`strong` / `em` / `del` / `ins` / `mark` / `small` / `sub` / `sup` / `abbr`、行内代码、`kbd`、代码块、有序 / 无序 / 嵌套列表、GFM 任务列表与脚注、定义列表、引用、分隔线、表格、图片与视频、`figure` / `figcaption`、`details` / `summary`。

## 试一试

调整预设与变量，观察同一段内容在不同表面上的效果。
