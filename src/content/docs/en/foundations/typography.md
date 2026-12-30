---
title: Typography
navLabel: Typography
description: Font stacks, type scale, weight and color boundaries, display clarity, and font overrides.
section: foundations
order: 3
interactiveWidget: foundations-typography
---

## Default Font Stack

All default fonts use the SIL OFL license. Latin and digits use Inter and Chinese uses the system font; without Inter the stack falls back to the OS UI font:

| Role | Variable | Class | Font Family | Weights |
| --- | --- | --- | --- | --- |
| Headings & numbers | `--font-display` | `font-glaze-display` | Inter + system CJK font | `600` (headings) / `700` (large numbers) |
| Body & controls | `--font-sans` | Default | Inter + system CJK font | `400` / `500` / `600` |
| Code & monospace | `--font-mono` | `font-glaze-mono` | IBM Plex Mono + system CJK font | `400` / `500` / `600` (with italics) |

`--font-mono` includes CJK sans-serif fallbacks so inline Chinese comments never drop to serif.

## Type Scale

Use only these 11 sizes—never arbitrary values like `text-[13px]`:

| Class | Size / Line height | Typical use |
| --- | --- | --- |
| `text-2xs` | `11px / 16px` | Badges, keycaps, chart axis ticks |
| `text-xs` | `12px / 18px` | Meta info: timestamps, counts, units, tag labels |
| `text-sm` | `14px / 22px` | Body text, descriptions, list secondary lines, controls, tables |
| `text-base` | `16px / 24px` | Small headings |
| `text-lg` | `18px / 28px` | Group headings |
| `text-xl` | `20px / 28px` | Card titles |
| `text-2xl` | `24px / 32px` | Section headings |
| `text-3xl` | `30px / 36px` | Medium figures |
| `text-4xl` | `36px / 40px` | Page titles |
| `text-5xl` | `48px / 48px` | Large figures |
| `text-6xl` | `60px / 60px` | Hero figures |

Use `text-sm` for sentences (descriptions, row subtitles, validation messages). Reserve `text-xs` for short metadata only.

## Weight, Line Height & Tracking

- **Weights**: `400` for body, `font-medium` (`500`) for labels and controls, `font-semibold` (`600`) for headings and table headers, and `font-bold` (`700`) only for numbers at `text-3xl` and above.
- **Weight caps**: Never use `font-bold` at `14px` or below. Never use `font-semibold` at `12px` or below. Never use `800`.
- **Line height**: Keep each size's default line height. When overriding, use a scale step (`leading-5`) placed after the font-size class (`cn` drops a `leading-*` before a size class).
- **Tracking**: Use `tracking-tight` for headings and numbers `20px` and up, and `tracking-wide` for small uppercase labels. Leave everything else default.

## Text Colors & Numbers

Text uses 4 neutral levels:

| Class | Use |
| --- | --- |
| `text-glaze-n900` | Body copy, numbers, page titles, card titles |
| `text-glaze-n700` | Form labels, secondary emphasis |
| `text-glaze-n600` | Descriptions, hints and the line under a title |
| `text-glaze-n500` | Meta text at 12px or smaller (times, counts, units), placeholders and decorative icons |

- Page and card titles always use `text-glaze-n900`, not accent colors.
- `font-variant-numeric: tabular-nums` is enabled globally, so metrics and table columns stay aligned using the body font.
- Use `font-glaze-mono` only for code, commands, hashes, token names, and IDs.

## Clarity & Mixed Script

`glaze.css` configures rendering details globally:

- **System fonts for Chinese**: Latin and digits use Inter; Chinese always falls to the system font (`PingFang SC` / `Microsoft YaHei UI`). No CJK webfont is loaded, so there is no swap flash.
- **Chinese punctuation**: On pages with `<html lang="zh-…">`, curly quotes, dashes, and ellipses come from the system CJK font at full width, and `tracking-tight` resolves to `0` so headings are not tightened.
- **Font smoothing**: Light surfaces keep the system default. Only dark surfaces (`.dark`, `.glaze-on-dark`) enable `antialiased`.
- **Mixed-script defaults**: Enables `font-optical-sizing: auto`, `text-autospace: normal`, and `font-synthesis-style: none` (prevents faux-italic distortion on CJK).

## Customizing Fonts

Override `@theme` variables after importing `glaze.css`:

```css
/* Google Fonts / @fontsource / self-hosted @font-face */
@theme {
  --font-display: "Your Brand Display", -apple-system, "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-sans: "Your Brand Sans", -apple-system, "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-mono: "Your Brand Mono", ui-monospace, "PingFang SC", monospace;
}
```

When injecting font variables via Next.js `next/font` or Astro Fonts API, use `@theme inline`:

```css
@theme inline {
  --font-display: var(--font-geist), -apple-system, "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-sans: var(--font-geist), -apple-system, "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, "SF Mono", monospace;
}
```

To use system fonts only, omit web fonts or override explicitly:

```css
@theme {
  --font-display: -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei UI", sans-serif;
  --font-sans: var(--font-display);
  --font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
}
```

For Markdown, rich text, and AI output styling, see [Typeset](/en/docs/typeset).
