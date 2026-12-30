---
title: 字体
navLabel: 字体
description: 字体栈、字号刻度、字重与颜色边界、屏幕清晰度及替换方式。
section: foundations
order: 3
interactiveWidget: foundations-typography
---

## 默认字体栈

默认字体全部采用 SIL OFL 开源协议。西文和数字用 Inter，中文用系统字体；没有加载 Inter 时回退到系统界面字体：

| 用途 | 变量 | 类名 | 字体 | 字重 |
| --- | --- | --- | --- | --- |
| 标题与数字 | `--font-display` | `font-glaze-display` | Inter + 系统中文字体 | `600`（标题）/ `700`（大号数字） |
| 正文与控件 | `--font-sans` | 默认 | Inter + 系统中文字体 | `400` / `500` / `600` |
| 代码与等宽 | `--font-mono` | `font-glaze-mono` | IBM Plex Mono + 系统中文字体 | `400` / `500` / `600`（含斜体） |

`--font-mono` 带中文字体回退，行内中文注释不会落到宋体。

## 字号刻度

全站只用这 11 档字号，不写 `text-[13px]` 这类任意值：

| 类名 | 字号 / 行高 | 常见用途 |
| --- | --- | --- |
| `text-2xs` | `11px / 16px` | 角标、键帽、图表坐标轴 |
| `text-xs` | `12px / 18px` | 元信息：时间、计数、单位、标签内文字 |
| `text-sm` | `14px / 22px` | 正文、描述、列表第二行、按钮、输入框、表格 |
| `text-base` | `16px / 24px` | 小标题 |
| `text-lg` | `18px / 28px` | 分组标题 |
| `text-xl` | `20px / 28px` | 卡片标题 |
| `text-2xl` | `24px / 32px` | 区块标题 |
| `text-3xl` | `30px / 36px` | 中号数字 |
| `text-4xl` | `36px / 40px` | 页面标题 |
| `text-5xl` | `48px / 48px` | 大号数字 |
| `text-6xl` | `60px / 60px` | 特大号数字 |

成句的文字（说明段落、列表行副文案、错误提示）一律用 `text-sm`。`text-xs` 只放短元信息，不放整句。

## 字重、行高与字距

- **字重**：正文 `400`，标签和控件 `font-medium`（`500`），标题和表头 `font-semibold`（`600`），只有 `text-3xl` 及以上的数字用 `font-bold`（`700`）。
- **字重上限**：`14px` 及以下不用 `font-bold`，`12px` 及以下不用 `font-semibold`。全站不用 `800`，避免中文发糊或被浏览器合成粗体。
- **行高**：优先用字号自带的行高。需要改时写 `leading-5` 这类刻度值，并且写在字号类后面（`cn` 会丢掉字号类前面的 `leading-*`）。
- **字距**：只用两档。`20px` 以上的标题和数字用 `tracking-tight`，全大写小标签用 `tracking-wide`，其余保持默认。

## 文字颜色与数字

文字颜色分 4 档：

| 类名 | 用途 |
| --- | --- |
| `text-glaze-n900` | 正文、数字、页面标题、卡片标题 |
| `text-glaze-n700` | 表单标签、次级强调 |
| `text-glaze-n600` | 说明、描述、提示，标题下面的副文案 |
| `text-glaze-n500` | 12px 及以下的元信息（时间、计数、单位），占位符和装饰图标 |

- 页面标题和卡片标题统一用 `text-glaze-n900`，不单独上彩色。
- 全局已开启等宽数字（`tabular-nums`），指标和表格数字直接用正文字体，列对齐不会跳动。
- `font-glaze-mono` 只用于代码、命令、哈希、Token 名和 ID，不用于普通数字。

## 清晰度与中英混排

`glaze.css` 在全局开启了以下排版细节，无需手动处理：

- **中文用系统字体**：西文和数字用 Inter，中文始终走系统字体（苹方 / 微软雅黑），不加载中文 Web 字体，也就没有换字闪动。
- **中文标点**：`<html lang="zh-…">` 的页面里，弯引号、破折号和省略号取自系统中文字体，占一个字宽；`tracking-tight` 在中文页面里是 `0`，标题不压字距。
- **字体平滑**：浅色背景用系统默认渲染，只有 `.dark`、`.glaze-on-dark` 区域开启 `antialiased`。
- **中英混排**：全局启用 `font-optical-sizing: auto`、`text-autospace: normal`（中英文之间自动留隙）和 `font-synthesis-style: none`（禁止浏览器强行拉斜中文）。

## 替换字体

在引入 `glaze.css` 之后覆盖 `@theme` 变量即可，不用改组件代码：

```css
/* Google Fonts / @fontsource / 自托管 @font-face */
@theme {
  --font-display: "Your Brand Display", -apple-system, "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-sans: "Your Brand Sans", -apple-system, "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-mono: "Your Brand Mono", ui-monospace, "PingFang SC", monospace;
}
```

如果使用 Next.js `next/font` 或 Astro Fonts API 注入 CSS 变量，改用 `@theme inline`：

```css
@theme inline {
  --font-display: var(--font-geist), -apple-system, "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-sans: var(--font-geist), -apple-system, "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SF Mono", monospace;
}
```

只想用系统原生字体时，不加载 Web 字体即可自动回退，或显式写成系统栈：

```css
@theme {
  --font-display: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-sans: var(--font-display);
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}
```

长文、Markdown 或 AI 回答的排版见 [Typeset 排版](/zh-CN/docs/typeset)。
