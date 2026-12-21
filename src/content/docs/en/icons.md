---
title: Icons
navLabel: Icons
description: Use Phosphor for small UI icons and Glaze Icons for large feature visuals.
order: 4
---

## Which Icon Set to Use

Choose based on the icon's role in the interface:

| | Small UI Icons | Large Feature Icons |
| --- | --- | --- |
| Where to use | Buttons, inputs, menus, table actions, list rows, inline status | Card hero icons, feature launchers, app icons, empty states, result pages |
| Size | `14–20px` | `24px` and above |
| Library | **Phosphor Icons** (MIT) `@phosphor-icons/react` | **Glaze Icons** `@/components/icons/<name>` |
| Wrapper | Render directly, or wrap with [`<ItemIcon />`](/en/docs/components/item-icon) | [`<FeatureIcon />`](/en/docs/components/feature-icon) |

Browse, preview, and copy all 1,430 tinted icons in the [Icons Gallery](/en/icons).

## Installation

Each Glaze icon is an individual registry item—install only what you need:

```bash
npx shadcn@latest add @glaze/feature-icon @glaze/item-icon @glaze/icon-wallet
```

## Basic Usage

```tsx
import { Plus, ShieldCheck } from '@phosphor-icons/react'
import { WalletIcon } from '@/components/icons/wallet'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <FeatureIcon icon={WalletIcon} hue="peach" size="lg" />

      <ItemIcon hue="mint" size="sm">
        <ShieldCheck size={16} weight="duotone" />
      </ItemIcon>

      <Button>
        <Plus size={16} weight="bold" />
        New
      </Button>
    </div>
  )
}
```

## Standalone Usage

Render an icon directly without a tile backdrop:

```tsx
<WalletIcon hue="lemon" size={32} />
<WalletIcon hue="lemon" size={16} />          {/* Auto-switches to flat at <= 16px */}
<WalletIcon variant="mono" className="text-glaze-on-accent" />
```

| Prop | Description |
| --- | --- |
| `hue` | One of the 9 hues; defaults to the icon's category hue |
| `size` | Width and height in px (default `24`) |
| `variant` | `glaze` (default), `flat`, or `mono` (inherits `currentColor` for solid fills) |
| `title` | Accessible label; sets `aria-hidden` when omitted |
| `trigger` | Hover motion trigger: `hover` (default), `parent`, or `none` |
| `hover` | Controlled hover motion state |

## Hover Motion

Every Glaze icon has a purposeful hover animation—bells ring, trash lids lift, arrows drop into trays, gears step forward, letters peek from envelopes. Motion plays on pointer hover or keyboard focus and plays once on tap. With `prefers-reduced-motion` enabled, icons jump straight to their resting pose; copied static SVGs contain no animation.

When `FeatureIcon` has a backdrop, hovering the backdrop triggers the animation. To trigger on an entire card hover, pass controlled `hover`:

```tsx
const [hover, setHover] = React.useState(false)

<Tile onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
  <FeatureIcon icon={BellIcon} hue="lilac" hover={hover} />
</Tile>

<BellIcon trigger="none" />   {/* Disable motion */}
```

## Construction

Each icon is drawn on a 24px grid using four tonal layers—body, back, detail, and paper—finished with a subtle top-to-bottom glaze gradient and specular highlight. Colors map to the 6-step scales in `glaze.css` and invert automatically in dark mode.

| Layer | Light | Dark |
| --- | --- | --- |
| Body | `-300` mixed 18% toward `-500` | `-500` |
| Back | `-500` | `-300` |
| Detail | `-700` | `-50` |
| Paper | White | `-900` |

To author new icons, follow `glaze-icons/SPEC.md`, define hover motion in `glaze-icons/motions/`, and verify with `glaze-icons/check.mjs`.

## Fallback Icons

Pass any Phosphor duotone element or 1–2 characters to `FeatureIcon` when a dedicated Glaze icon isn't available:

```tsx
<FeatureIcon icon={<CloudCheck weight="duotone" />} hue="aqua" />
<FeatureIcon icon="GL" hue="rose" />
```

## Notes

- Both `FeatureIcon` and `ItemIcon` follow `hue` and adapt contrast inside pastel or dark `<Tile>` surfaces.
- Import Glaze icons individually from `@/components/icons/<name>` as `XxxIcon`.
- See full props on [FeatureIcon](/en/docs/components/feature-icon) and [ItemIcon](/en/docs/components/item-icon).

## Credits

Glaze Icons' visual layering, authoring tooling, categorization, and hover-motion playback are inspired by [Kubai Icons](https://github.com/kubai087/kubai-icons) (MIT License, © 2026 Kubai087 and the Kubai Icons contributors). All artwork is freshly drawn to Glaze's spec; icon names and categories were cross-referenced with [Lucide](https://lucide.dev) (ISC), [Tabler Icons](https://tabler.io/icons) (MIT), and [Phosphor Icons](https://phosphoricons.com) (MIT) without reusing their path data. See `glaze-icons/NOTICE.md` for full license notices.
