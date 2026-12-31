# Glaze Design Foundations & Strict Rules for AI Agents

## Canvas, Cards & Controls (CRITICAL)
- Page canvas background MUST be `bg-glaze-canvas` (`--glaze-canvas`: `#F6F7FA` light / `#0D0F13` dark).
- Cards (`<Tile>`) draw their own hairline border one step off their background (`--glaze-hairline` on white cards, a slightly deeper shade of the tone on tinted ones) and have **NO box-shadow**. Do NOT add `border-*` or `shadow-*` classes to a `<Tile>`. A white card container that is not a `<Tile>` is `rounded-tile bg-glaze-n0`; when it needs the same edge, add `border border-glaze-hairline`.
- Border radius scale:
  - `rounded-tile` (`24px`): `Tile`, `Dialog`, `Drawer`
  - `rounded-overlay` (`20px`, the curve of a 40px pill): floating popups (`Menu`, `Select`, `Popover`, `Combobox`, `ContextMenu`, `Toast`)
  - `rounded-inner` (`14px`): inset blocks and multiline surfaces (`Textarea`, `FieldSet`, `Accordion`, `Collapsible`), the options inside a popup (`MenuItem`, `SelectItem`: popup radius minus its 6px padding), and any cell that holds two lines
  - `rounded-control` (`10px`): list rows, slider tracks
  - `rounded-item` / `rounded-icon` (`8px`): small inline items, icon boxes
  - `rounded-thumb` (`6px`): `Kbd`
  - `rounded-full`: ALL single-line controls — `Button`, `Toggle`, `Input`, `Select`, `Combobox`, `Autocomplete`, `DatePicker`, `NumberField` (`PILL_CONTROL`), and the rail and items of `Tabs`, `SegmentedControl`, `ToggleGroup`, `Toolbar`, `Menubar` — plus tags, `Switch`, avatars and progress bars.
- Single-line controls are `40px` tall (`h-10`), small ones `32px` (`h-8`). Fields use `PILL_CONTROL` + `CONTROL_SOFT` / `CONTROL_WHITE` from `@/lib/motion`: borderless by default, with an accent focus ring.
- Cards size to their content. When a short card sits beside a tall one, give it more content or change its grid span; do not let `justify-between` push content to the top and bottom with a hole in the middle.

## Four-Layer Architecture & Top-Down Lookup Protocol
Before writing any custom UI, check existing Glaze assets in **top-down order** using [the compact catalog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/catalog-compact.md):
1. **Pages** (`@/components/pages/*`, URL `/pages`): 62 full end-to-end application pages previewable standalone at `/view/pages/<slug>`. Check first for full-screen reference structure and palette usage.
2. **Blocks** (`@/components/blocks/*`, URL `/blocks`): 90 reusable multi-component business modules (Auth, KPI Overview, CRUD Data Management, Pricing, Calendar Booking, AI Workbench, Approvals, API Keys, etc.). Install a Block whenever a section matches a business workflow.
3. **Cards** (`@/components/cards/*`, URL `/cards`): 274 specialized Bento tile components across S/W/T/L/F sizes. Never hand-roll a card that already exists (e.g., KPI metric, sparkline, progress ring, weather, order tracking, API key, poll, approval request, countdown).
4. **UI Components** (`@/components/ui/*`): 144 atomic Base UI, primitive, chart, AI, and topology components. Compose `<Tile>` + UI components only when no Block or Card covers the requirement.

## Typography
- Default font stacks (all SIL OFL): `--font-display` and `--font-sans` use `Inter` for Latin and digits; Chinese always falls to the system font (`PingFang SC` / `Microsoft YaHei UI`), so there is no CJK webfont to load. `--font-mono` is `IBM Plex Mono` with the same CJK fallbacks. Load Inter yourself (Google Fonts, `@fontsource-variable/inter`, `next/font`); without it the stack falls back to the OS UI font. Override `--font-display`, `--font-sans` and `--font-mono` via `@theme` (or `@theme inline` for `next/font` / Astro Fonts CSS variables) after importing `glaze.css`.
- Chinese pages (`<html lang="zh-…">`): curly quotes, dashes and ellipses come from the system CJK font at full width (the local-only `Glaze CJK Punct` face), and `tracking-tight` resolves to `0`. Set `lang` on `<html>`; nothing else is needed.
- Global defaults: `font-optical-sizing: auto`, `font-variant-numeric: tabular-nums`, `text-autospace: normal`, and `font-synthesis-style: none` (prevents faux-italic distortion on CJK).
- Font smoothing: light surfaces keep the system default; grayscale `antialiased` is applied only on dark surfaces (`.dark`, `.glaze-on-dark`).
- Type scale (use only these, never `text-[13px]`): `text-2xs` 11 (badges, key caps, axis ticks), `text-xs` 12 (meta, tag text), `text-sm` 14 (body, controls, tables), `text-base` 16 (small headings), `text-lg` 18, `text-xl` 20 (card titles), `text-2xl` 24, `text-3xl` 30 (mid-size figures), `text-4xl` 36 (page titles), `text-5xl` 48 / `text-6xl` 60 (hero figures).
- Sentences (descriptions, the second line of a list row, hints) are `text-sm`; `text-xs` is for meta only (time, counts, units, tags).
- Weights: `400` body, `500` (`font-medium`) labels and controls, `600` (`font-semibold`) titles, `700` (`font-bold`) only for figures at `text-3xl` and above. No `font-bold` at 14px or below, no `font-semibold` at 12px or below.
- Line height comes with the size (`text-2xs` 16px, `text-xs` 18px, `text-sm` 22px, then Tailwind's defaults); override with a scale step (`leading-5`) written after the size class. Tracking is `tracking-tight` (titles and figures from 20px) or `tracking-wide` (uppercase micro labels), nothing else.
- Text colors: `n900` body and titles (page titles too — never a colored title), `n700` labels, `n600` descriptions, `n500` meta text at `text-xs` or smaller (times, counts, units), placeholders and decorative icons — never text at `text-sm` or above.
- Numbers use the body font (tabular figures are on globally); `font-glaze-mono` is for code, commands, hashes and IDs.

## Color Tokens
- **One accent** (`accent`): focus rings, selected states, links, progress and the first chart series read `glaze-accent-*` (`bg-glaze-accent-100`, `text-glaze-accent-700`, `ring-glaze-accent-500`, `HUE_PALETTES.accent`). Components with a `hue` prop default to `'accent'`. Never hard-code `periwinkle` (or any other hue) in those places.
- **Setting the brand color**: `accent` points at periwinkle by default. Put `glaze-accent-<hue>` (one of the 9 hues) on `<html>` or any container, or assign `--glaze-accent-50 … --glaze-accent-900` yourself for a custom brand scale. App-wide accents go on `<html>` so portalled overlays follow.
- **9 Pastel Hue Families** (`PastelHue`): `sky`, `mint`, `peach`, `lilac`, `rose`, `lemon`, `aqua`, `periwinkle`, `coral` — each with 6 shades: `50, 100, 300, 500, 700, 900`. `Hue` = `PastelHue | 'accent'`.
- **15 Tile Tones** (`TileTone`): `white`, `accent`, 9 pastel hues, and 4 deep tones (`sky-dark`, `lilac-dark`, `aqua-dark`, `ink`).
- **3 Bento Color Modes & Curated Palettes** (`BENTO_PALETTES` in `@/lib/tokens`, full guide in [/llms/color-recipes.md](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md)):
  - **Restrained** (`monochrome-pro`): ~70% `white`, ~20% `accent`, ≤2 deep anchors — for finance terminals, enterprise admin, cloud ops, and settings.
  - **Harmonious** (`mineral-cool`, `glaze-studio`): ~55% `white`, 2–3 analogous pastel hues, 1 matching deep anchor — for AI studios, engineering workspaces, and analytics.
  - **Expressive** (`botanical`, `warm-editorial`, `pastel-bento`): ~40–45% `white`, 3 coordinated pastel hues, 1 deep anchor — for personal OS, smart home, creator hubs, and Bento showcases.
  - Blocks and other reusable sections stay on `white`, `accent` and at most one deep tile so they follow the host page; another hue only carries status (`mint` healthy, `peach` warning, `coral` failure).
  - Keep dense cards (tables, forms, long lists, complex charts, `L`/`F` tiles) on `tone="white"`; assign pastel tones to `S`/`W` highlight tiles; avoid adjacent identical pastel tones or adjacent deep tiles.
- **Charts**: series default to `DATAVIZ_PALETTES.series` (accent, deep accent, neutral, light accent; other hues only from the fifth series). Pass `DATAVIZ_PALETTES.categorical` only for unrelated categories.
- **Status tags** (`StatusPill`, `HueTag`): at most one per card, only where the status needs attention. Write deltas (`+18.4%`) as colored text without a pill.
- **5 Semantic Statuses** (`Status`): `normal` (mint), `warning` (peach), `error` (coral), `info` (sky), `disabled` (neutral).
- **NEVER hard-code hex or `bg-white`** in class names. Use token utilities (`bg-glaze-canvas`, `bg-glaze-n25`, `text-glaze-n900`, `bg-glaze-sky-100`, `text-glaze-sky-700`) or `var(--glaze-*)` in inline styles. `HUE_PALETTES` / `TILE_THEMES` / `SEMANTIC_TOKENS` / `DATAVIZ_PALETTES` values are `var(--glaze-*)` references that follow the active theme; literal hex per theme lives in `HUE_HEX[mode]`.

## Dark Mode (class-driven, CSS variables only)
- Toggle `.dark` on `<html>`. Inline `THEME_INIT_SCRIPT` from `@/lib/theme` in `<head>` to avoid a flash; read/write the preference (`light | dark | system`, localStorage key `glaze-theme`) with `useTheme()` or drop in `<ThemeToggle />` (`@glaze/theme-toggle`, variants `icon` / `segmented`).
- **Mirrored scales**: neutral `n0` is always the tile surface and `n900` always body text. Hue steps `50/100/300` become deep low-chroma tints in dark, `700/900` become light text, `500` stays. So `bg-glaze-<hue>-100` + `text-glaze-<hue>-700|900` works in both themes.
- **Inverse fills**: primary buttons, tooltips, checked states use `bg-glaze-inverse text-glaze-on-inverse` (hover `bg-glaze-inverse-hover`). Inside a pastel `<Tile>` the inverse fill is the card's own deep color (`theme.ink`), so a primary `<Button>` there needs no extra classes. Text on a solid `bg-glaze-<hue>-700|900` fill is `text-glaze-on-inverse`, not `text-white`. Small text does not go on a `500` fill (white reaches only about 3:1 there): a chip that carries text (count badge, selected marker) is `bg-glaze-<hue>-700 text-glaze-on-inverse`, and text that must sit on a `500` fill is `text-glaze-on-accent-ink` (dark in both themes; `inkOn(fill)` from `@/lib/tokens` picks the readable text color for any chart fill). Icons and knobs on a `500` fill (switch thumb, check mark) use `text-glaze-on-accent` / `bg-glaze-on-accent`, white in both themes.
- **Shadows**: `shadow-glaze-subtle` for small controls and raised pills, `shadow-glaze-knob` for slider / switch thumbs, `shadow-glaze-overlay` / `shadow-glaze-modal` for floating layers. Never `shadow-[…rgba(…)]`.
- **Tracks & pills**: `bg-glaze-track` for progress and meter tracks; `bg-glaze-rail` for the rail behind a group of options (`Tabs`, `SegmentedControl`, `ToggleGroup`, `Toolbar`, `Menubar`): it is translucent, so it shows on the page background, on white cards and on pastel cards alike. `secondary` `Button` and `Toggle` use the same fill, with `bg-glaze-rail-hover` on hover. Inside `Tile` and `glaze-on-dark` it is set for you; on any other mid-tone or deep background (`bg-glaze-<hue>-300` and darker, `bg-glaze-<hue>-dark`) add `[--glaze-rail:var(--glaze-n50)] [--glaze-rail-hover:var(--glaze-n100)]` to that container so the fill is solid and the text stays readable. `bg-glaze-raised` for the active pill / thumb sitting on a rail, `bg-glaze-scrim` for modal backdrops.
- **Always-dark surfaces** (deep tiles, code blocks, dark bubbles) add the `glaze-on-dark` class so nested scales resolve to their light values; backgrounds are `bg-glaze-ink`, `bg-glaze-sky-dark`, `bg-glaze-lilac-dark`, `bg-glaze-aqua-dark`. White text and tints inside them are `text-glaze-n0` / `bg-glaze-n0/15` (or `theme.ink` / `alpha(theme.ink, 15)` in a deep tile), never `text-white` / `rgba(255,255,255,…)`.
- **Glass on pastel tiles**: use `glass(0.6)` from `@/lib/tokens` or the `glaze-glass-60` utility instead of `bg-white/60`. Per-tile foregrounds come from `theme.ink` / `theme.onInk`; detect the white tile with `theme.id === 'white'`; build translucent colors with `alpha(color, 25)`.
- **Overlays** (`.glaze-popup`, Dialog, Drawer, Toast, `.glaze-elevated`) automatically use a one-step-lifted neutral scale in dark. Add `.light` / `.dark` to any container to pin a sub-tree to one theme.

## Base UI v1.10 Conventions (DO NOT USE RADIX PATTERNS)
- **NEVER** pass `asChild` (that is Radix UI). Base UI uses the `render` prop (e.g., `<DialogTrigger render={<Button>Open</Button>} />`).
- Import directly from single component files: `@/components/ui/button`, `@/components/cards/status-card`, `@/components/blocks/auth-login-block`, `@/lib/tokens`, `@/lib/motion`.
- Utility class merger is `import { cn } from 'cn'` (`shadcn-ui/cn`).
- Icons: two roles. UI icons (buttons, inputs, menus, list rows, inline status; 14–20px, single color) use `@phosphor-icons/react`, boxed with `<ItemIcon>` when tinted; a project already on `lucide-react` (`strokeWidth={1.75}`) or `@remixicon/react` may keep it, but use one UI library per app. Feature icons (card hero, app entry, empty and result states; 24px+) use Kubai inside `<FeatureIcon>`: `import WalletIcon from 'kubai-icons-react/icons/wallet'`, `<FeatureIcon><WalletIcon /></FeatureIcon>` (the wrapper sets color and size); names in `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/icons.md`. The import path picks the style: `/icons/*` is layered (default), `/duotone/icons/*` duotone, `/line/icons/*` line (`variant`, `strokeWidth`); keep one style per page. Never put Kubai icons in controls or rows.

## Customizing Components (shadcn-style)
- Every rendered part accepts `className` (merged last with `cn`, so it wins) and forwards the rest of its HTML / Base UI props. Do not look for style props like `maxWidth`, `width` or `xxxClassName`; they do not exist.
- Your event handlers run before the built-in ones. Call `event.preventBaseUIHandler()` in a handler to skip what the component would do next.
- Most change callbacks, such as `onValueChange` and `onOpenChange`, get `eventDetails` as the second argument: `eventDetails.reason` tells what caused the change and `eventDetails.cancel()` keeps the current state.
- Composite components are composition-only, with shadcn names: the root keeps the plain name (`Drawer`, `Select`, `Tooltip`) and parts are `DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerFooter`, `SelectTrigger`, `SelectItem`… There are no `title` / `footer` / `items` / `options` shortcut props. Glaze-only components (charts, AI, topology, `SegmentedControl`, `StatusPill`) take data props and also export composable parts.
- Every part carries `data-slot="<component>-<part>"`; style descendants from a parent with `[&_[data-slot=drawer-footer]]:justify-between`.
- Root state props (`open`, `defaultOpen`, `onOpenChange`, `value`, `onValueChange`, `disabled`…) pass straight through to Base UI.
- Glaze's prop tables list only the props Glaze adds. Each part names what it inherits (a Base UI part, an HTML element, a Recharts or TanStack type) with a link to that library's own page; read it there.

## Data in Cards, Blocks and Pages
- Blocks and cards take their data through props; do not edit an installed file to change its data. A block renders sample content when given no props. A card renders what you pass: required props are marked in its table, and its page has a working example.
- Data a block changes itself (rows added or deleted, items reordered, requests approved) comes as three props: `x` (controlled), `defaultX` (initial value) and `onXChange(next, eventDetails)`. Keep it in your own state or store by passing `x` and `onXChange`; `eventDetails.cancel()` rejects a change.
- Actions that leave a block (submit, send, pay, approve, export) call an `onXxx` prop.
- Pages are templates, not components with a data API: install one, then edit the file. Their sample data sits in constants near the top.
- The installed source is English. Pass your own copy through props or children for another language.

## Check Your Code
- `npx shadcn@latest add @glaze/check` adds `scripts/glaze-check.mjs`. Run `node scripts/glaze-check.mjs` after writing UI code; it reports `file:line` for Radix API, hard-coded colors, off-scale type, wrong icon imports and the other rules in [/llms/rules.md](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/rules.md).

## 4-Column Dense Bento Grid
- Use `<Grid>` (`.glaze-grid`: 4 cols desktop, 2 cols tablet, 1 col mobile, 16px gap, `grid-auto-flow: row dense`).
- Tile sizes:
  - `s` (1×1, min 200px)
  - `w` (2×1, min 200px)
  - `t` (1×2, min 416px)
  - `l` (2×2, min 416px)
  - `f` (full-width 4×auto); outside a `<Grid>`, it fills its parent with no minimum height
- A card accepts only the sizes its layout works at: see `Sizes` on its page or in [the catalog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/catalog-compact.md) (`S/W` = `s` or `w`; the letter in the code is the default). Any other `size` is a type error: pick a card that lists the size you need.

## Typeset (rendered Markdown, CMS & AI output)
- Install `@glaze/typeset` and `@import "./typeset.css"` after `glaze.css`. Wrap HTML you do not control in `<div class="typeset">`; never hand-style `h2 / p / ul / table` of rendered Markdown with utilities.
- Presets only reassign variables: `typeset-docs` (docs pages), `typeset-chat` (chat bubbles / streamed answers), `typeset-reading` (long-form), `typeset-compact` (cards, popovers). Tune with `--typeset-size`, `--typeset-leading`, `--typeset-flow` (also `--typeset-font-body|heading|mono`, `--typeset-h1..h4`, `--typeset-ink`, `--typeset-link`).
- Add `typeset-inherit` on pastel / deep Tiles and chat bubbles so every ink follows the surrounding text colour. Opt a subtree out with `not-typeset` or `data-not-typeset`; wrap wide tables in `<div class="typeset-scroll">`.
- Rules live in `@layer components` with zero specificity, so utilities always win; spacing is `margin-block-start` only (safe while streaming). Typeset sets no max-width — size the container (e.g. `max-w-[68ch]`).

## Copy Rules (UI text you write with Glaze)
These apply in any UI language.
- Do not explain the UI in the UI. No subtitle under a heading that says what the section is, what it supports, or how to operate it ("Supports…", "You can…", "Drag to…"). Affordances (drag handles, segmented controls, placeholders, empty states) carry that.
- Subtitles and descriptions hold data or state only ("5 members · 2 admins", "Saved 2s ago"). No data → no subtitle; leave optional `subtitle` / `description` props unset.
- Use the plain everyday word, never an invented or literally translated term ("card", not "tile" or "cell"; "font size, line height, spacing", not "rhythm"; "color", not "hue family"). Names are short nouns; buttons are short verbs ("Sign in", not "Sign in now"); do not mix two languages in one label.
- No self-praise or implementation trivia in user-facing text ("pure CSS", "GPU-composited", "enterprise-grade", "out of the box"). Sample data should look like a real product, not be about the component library itself.

## Motion Rules (CSS-First, GPU-Composited)
- NEVER use `backdrop-blur` on modal/drawer backdrops.
- `PRESS_SCALE` (`0.97`) is ONLY for standalone compact actions (`Button`, `Toggle`, `Checkbox`, `Radio`, `ToolbarButton`). NEVER scale popup triggers, `Select`, `Tabs`, `Switch`, or `Tile`.
- Duration tiers: Fast `150ms/120ms` (popups & press), Base `200ms/150ms` (tabs, switch, dialog, accordion), Emphasized `300ms/220ms` (drawer) & `360ms` (3D stacked toast).

## Accessibility & Reduced Motion Contract
- With **reduced motion**, `@media (prefers-reduced-motion: reduce)` disables CSS transitions and keyframes. Motion components check `useReducedMotion()` or `useReducedMotionPreference()`. Recharts charts use `useChartAnimate(animate)` from `@/components/ui/chart` to turn off SVG animations.
- For **keyboard navigation in charts**, pass a nonempty `a11ySummary` array to `ChartContainer` to enable focus and `aria-live="polite"` announcements. `LineChart`, `AreaChart`, `BarChart`, `PieChart`, `RadarChart`, `ComposedChart`, and `WaterfallChart` supply it for their data. Use ← / ↑ for the previous point, → / ↓ for the next, and Home / End for the first or last. Esc clears the active point and keeps focus on the chart.
- To **reorder items with the keyboard**, focus a `SortableList` handle or a `KanbanBoardBlock` task. Press Space or Enter to pick it up and again to drop it. Use ↑ / ↓ to reorder and ← / → to move tasks between columns. Esc cancels the move. Tab drops the item and moves focus to the next control. In `GanttBlock`, focus a bar and use ← / → to move it, Shift + ← / → to change its end date, and ↑ / ↓ to go to another task. See [the selection guide](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/selection-guide.md) for focus and announcement behavior.
