---
title: Typography
navLabel: Typography
description: Font stacks, type scale, weight and color boundaries, display clarity, and font overrides.
section: foundations
order: 3
interactiveWidget: foundations-typography
---

## Default Font Stack

All default fonts use the SIL OFL license and fall back to native system fonts when web fonts are not loaded:

| Role | Variable | Class | Font Family | Weights |
| --- | --- | --- | --- | --- |
| Headings & numbers | `--font-display` | `font-glaze-display` | IBM Plex Sans + Noto Sans SC | `600` (headings) / `700` (large numbers) |
| Body & controls | `--font-sans` | Default | IBM Plex Sans + Noto Sans SC | `400` / `500` / `600` |
| Code & monospace | `--font-mono` | `font-glaze-mono` | IBM Plex Mono + Noto Sans SC | `400` / `500` / `600` (with italics) |

`--font-mono` includes CJK sans-serif fallbacks so inline Chinese comments never drop to serif.

## Type Scale

Use only these 11 sizes—never arbitrary values like `text-[13px]`:

| Class | Size / Line height | Typical use |
| --- | --- | --- |
| `text-2xs` | `11px / 14px` | Badges, keycaps, chart axis ticks |
| `text-xs` | `12px / 16px` | Meta info: timestamps, counts, units, tag labels |
| `text-sm` | `14px / 20px` | Body text, descriptions, list secondary lines, controls, tables |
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
| `text-glaze-n600` | Captions, timestamps, units, hints (minimum contrast for `12px`) |
| `text-glaze-n500` | Placeholders and decorative icons only |

- Page and card titles always use `text-glaze-n900`, not accent colors.
- `font-variant-numeric: tabular-nums` is enabled globally, so metrics and table columns stay aligned using the body font.
- Use `font-glaze-mono` only for code, commands, hashes, token names, and IDs.

## Clarity & Mixed Script

`glaze.css` configures rendering details globally:

- **1x display fallback**: Below `1.5dppx`, Latin and digits keep `IBM Plex Sans` while CJK falls back to hinted system fonts (`PingFang SC` / `Microsoft YaHei UI`) with native subpixel rendering.
- **HiDPI & dark**: Displays at `>= 1.5dppx` use `Noto Sans SC`. Displays at `>= 2dppx` and dark surfaces (`.dark`, `.glaze-on-dark`) enable `antialiased`.
- **Mixed-script defaults**: Enables `font-optical-sizing: auto`, `text-autospace: normal`, and `font-synthesis-style: none` (prevents faux-italic distortion on CJK).

## Customizing Fonts

Override `@theme` variables after importing `glaze.css`:

```css
/* Google Fonts / @fontsource / self-hosted @font-face */
@theme {
  --font-display: "Your Brand Display", "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
  --font-sans: "Your Brand Sans", "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
  --font-mono: "Your Brand Mono", ui-monospace, "PingFang SC", monospace;
}
```

When injecting font variables via Next.js `next/font` or Astro Fonts API, use `@theme inline`:

```css
@theme inline {
  --font-display: var(--font-geist), "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
  --font-sans: var(--font-geist), "Noto Sans SC", -apple-system, "PingFang SC", sans-serif;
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
