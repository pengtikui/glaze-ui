# Glaze Rules a Script Checks

> The mistakes agents make most often with Glaze, as rules with a checker. Run it after you write or change UI code.

```bash
npx shadcn@latest add @glaze/check   # once: adds scripts/glaze-check.mjs (no dependencies)
node scripts/glaze-check.mjs          # checks src/, app/ and components/ and prints file:line for each problem
```

The script skips the files Glaze itself installs (`components/{ui,cards,blocks,pages}`, `lib/`); pass `--all` to include them, or paths to check something else.

| Rule | Do not write | Write | Why |
| --- | --- | --- | --- |
| `no-as-child` | `<DialogTrigger asChild><Button /></DialogTrigger>` | `<DialogTrigger render={<Button />} />` | Base UI has no `asChild`. Compose with the `render` prop. |
| `no-radix` | `import * as Dialog from '@radix-ui/react-dialog'` | `import { Dialog, DialogContent } from '@/components/ui/dialog'` | Glaze is built on Base UI. Do not import Radix primitives. |
| `cn-from-cn` | `import { cn } from '@/lib/utils'` | `import { cn } from 'cn'` | Import `cn` from the `cn` package. |
| `no-barrel-import` | `import { Button } from '@/components/ui'` | `import { Button } from '@/components/ui/button'` | Import each component from its own file. |
| `no-hardcoded-color` | `bg-white text-[#1B1F27]` | `bg-glaze-n0 text-glaze-n900` | Use `bg-glaze-*` / `text-glaze-*` utilities or `var(--glaze-*)` so the color follows light and dark mode. |
| `type-scale` | `text-[13px] leading-[18px]` | `text-sm leading-5` | Use the type scale (`text-2xs` … `text-6xl`), scale line heights (`leading-5`), and `tracking-tight` / `tracking-wide` only. Font weights are 400, `font-medium`, `font-semibold`, `font-bold`. |
| `font-weight-by-size` | `text-xs font-semibold` | `text-xs font-medium` | Weight follows size: no `font-semibold` or `font-bold` at `text-xs` and below, no `font-bold` below `text-3xl`. |
| `muted-text` | `text-sm text-glaze-n500` | `text-sm text-glaze-n600` | `text-glaze-n500` is the meta color: times, counts and units at `text-xs` or smaller, plus placeholders and decorative icons. Text at `text-sm` and above is `text-glaze-n600` (notes), `n700` (labels) or `n900`. |
| `mono-figures` | `font-glaze-mono text-sm tabular-nums` | `text-sm font-semibold tabular-nums` | Figures (amounts, percentages, counts, times) use the body font; tabular figures are on globally. `font-glaze-mono` is for code, commands, hashes and IDs, and needs no `tabular-nums`. |
| `accent-ring` | `focus-visible:ring-glaze-periwinkle-500` | `focus-visible:ring-glaze-accent-500` | Focus rings, selection rings and outlines read the accent (`ring-glaze-accent-500`). `periwinkle` is only what the accent defaults to. |
| `hue-default` | `function Meter({ hue = 'periwinkle' }) {}` | `function Meter({ hue = 'accent' }) {}` | A `hue` prop defaults to `'accent'`, so the component follows the app's accent color. |
| `radius-scale` | `rounded-lg rounded-[10px]` | `rounded-control` | Radii come from the scale: `rounded-tile` 24, `rounded-overlay` 20, `rounded-inner` 14, `rounded-control` 10, `rounded-item` / `rounded-icon` 8, `rounded-thumb` 6, `rounded-full`. Arbitrary values are only for corners under 6px. |
| `hit-area` | `inline-flex h-7 w-7 cursor-pointer` | `glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer` | A clickable control under 44px adds `glaze-hit-area`: touch gets a 44px target, the look stays. Tightly packed ones add `[--glaze-hit-size:32px]`. |
| `no-arbitrary-shadow` | `shadow-[0_1px_2px_rgba(0,0,0,0.08)]` | `shadow-glaze-subtle` | Use `shadow-glaze-subtle`, `shadow-glaze-knob`, `shadow-glaze-overlay` or `shadow-glaze-modal`. |
| `no-overlay-blur` | `bg-black/40 backdrop-blur-md` | `bg-glaze-scrim` | Dialog and drawer backdrops are a plain scrim: `bg-glaze-scrim`, no `backdrop-blur`. |
| `tile-chrome` | `<div className="rounded-xl border shadow-sm bg-white">` | `<Tile tone="white" size="s">` | `<Tile>` draws its own hairline border and has no shadow. Do not add `border` or `shadow-*`. |
| `phosphor-icon-names` | `import { Plus } from '@phosphor-icons/react'` | `import { PlusIcon } from '@phosphor-icons/react'` | Phosphor exports end in `Icon` (`PlusIcon`). The unsuffixed names are deprecated. |
| `kubai-deep-import` | `import { WalletIcon } from 'kubai-icons-react'` | `import WalletIcon from 'kubai-icons-react/icons/wallet'` | Import Kubai icons one by one: `import WalletIcon from 'kubai-icons-react/icons/wallet'`. |

Rules that need judgment (which component to pick, card colors, copy) are in [Foundations](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/foundations.md), [the selection guide](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/selection-guide.md) and [the color recipes](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/color-recipes.md).
