---
title: Typeset
navLabel: Typeset
description: Prose typography for Markdown, rich text, and AI responses with a single wrapper class.
order: 3.5
interactiveWidget: typeset
---

## Overview

Markdown, CMS rich text, and AI responses output plain HTML tags (`<h2>`, `<p>`, `<ul>`, `<table>`) without utility classes. Add `typeset` to the wrapper to apply consistent typography, spacing, and colors.

- Three variables drive the scale: font size, line height, and block spacing.
- Zero-specificity rules so any utility class overrides them cleanly.
- Streaming-safe spacing: appending new blocks never shifts existing content.
- Adapts automatically to dark mode.

## Installation

```bash
npx shadcn@latest add @glaze/typeset
```

Import after Tailwind and `glaze.css`:

```css
@import "tailwindcss";
@import "./glaze.css";
@import "./typeset.css";
```

## Usage

```tsx
<article className="typeset typeset-docs">
  <Markdown>{content}</Markdown>
</article>
```

Typeset does not constrain max width; add one on the container when needed:

```html
<article class="typeset typeset-reading mx-auto max-w-[68ch]">…</article>
```

## Presets

Combine one preset with `typeset` per container.

| Class | Size | Line Height | Block Gap | Best For |
| --- | --- | --- | --- | --- |
| `typeset` | `1em` | `1.75` | `1.25em` | Default, inherits container size |
| `typeset-docs` | `15px` (`16px` mobile) | `1.75` | `1.1em` | Documentation & knowledge bases |
| `typeset-chat` | `1em` | `1.6` | `0.9em` | Chat bubbles & AI answers, compact headings |
| `typeset-reading` | `17px` | `1.85` | `1.5em` | Long-form articles |
| `typeset-compact` | `13px` | `1.55` | `0.75em` | Cards, popovers, sidebars |

## CSS Variables

Override on any container:

```html
<div class="typeset [--typeset-size:14px] [--typeset-flow:1em]">…</div>
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `--typeset-size` | `1em` | Base font size; headings and code scale proportionally |
| `--typeset-leading` | `1.75` | Body line height |
| `--typeset-flow` | `1.25em` | Spacing between paragraphs, headings, and lists |
| `--typeset-font-body` | `inherit` | Body font family |
| `--typeset-font-heading` | `var(--font-display)` | Heading font family |
| `--typeset-font-mono` | `var(--font-mono)` | Code font family |
| `--typeset-h1` – `--typeset-h4` | `2.25em` / `1.5em` / `1.2em` / `1.05em` | Heading sizes |
| `--typeset-ink` | `var(--glaze-n900)` | Primary text color; muted text and dividers derive from it |
| `--typeset-link` | `var(--glaze-periwinkle-700)` | Link color |
| `--typeset-marker` | `var(--glaze-periwinkle-500)` | List markers and checkboxes |
| `--typeset-surface` | `var(--glaze-n0)` | Table and `<details>` surface |
| `--typeset-radius` | `var(--radius-inner)` | Radius for quotes, code blocks, tables, and media |

## Opting Out

When embedding UI components inside prose, add `not-typeset` (or `data-not-typeset`) to skip prose styles:

```html
<div class="typeset">
  <p>This paragraph uses Typeset styles.</p>
  <div class="not-typeset">
    <PricingCard />
  </div>
</div>
```

## Wide Tables

Wrap tables in `typeset-scroll` so narrow screens scroll horizontally instead of squeezing columns. Adjust minimum width via `--typeset-table-min` (default `32em`).

```html
<div class="typeset-scroll">
  <table>…</table>
</div>
```

## Tinted & Dark Surfaces

Inside pastel tiles, dark cards, or chat bubbles, add `typeset-inherit` so text and dividers inherit the container color.

```tsx
<Tile tone="ink" size="l">
  <div className="typeset typeset-compact typeset-inherit">
    <Markdown>{answer}</Markdown>
  </div>
</Tile>
```

## Supported Elements

Headings `h1`–`h6`, paragraphs, links, `strong` / `em` / `del` / `ins` / `mark` / `small` / `sub` / `sup` / `abbr`, inline code, `kbd`, code blocks, ordered / unordered / nested lists, GFM task lists & footnotes, definition lists, blockquotes, horizontal rules, tables, images & video, `figure` / `figcaption`, and `details` / `summary`.
