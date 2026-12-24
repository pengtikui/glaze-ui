# FeatureIcon

> Glaze icon container for primary card visuals and feature entries.

- Install: `npx shadcn@latest add @glaze/feature-icon`
- Import from: `@/components/ui/feature-icon`
- Exports: `FeatureIcon`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/feature-icon.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/feature-icon-demo.json

## Usage

```tsx
import WalletIcon from 'kubai-icons-react/icons/wallet'
import ClockIcon from 'kubai-icons-react/icons/clock'
import ChartPieIcon from 'kubai-icons-react/icons/chart-pie'
import CalendarIcon from 'kubai-icons-react/icons/calendar'
import DatabaseIcon from 'kubai-icons-react/icons/database'
import GamepadIcon from 'kubai-icons-react/icons/gamepad'
import SettingsIcon from 'kubai-icons-react/icons/settings'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <FeatureIcon hue="peach" size="xl"><WalletIcon /></FeatureIcon>
      <FeatureIcon hue="sky" size="xl"><ClockIcon /></FeatureIcon>
      <FeatureIcon hue="aqua" size="xl"><ChartPieIcon /></FeatureIcon>
      <FeatureIcon hue="rose" size="xl"><CalendarIcon /></FeatureIcon>
      <FeatureIcon hue="coral" size="xl"><DatabaseIcon /></FeatureIcon>
      <FeatureIcon hue="accent" size="xl"><GamepadIcon /></FeatureIcon>
      <FeatureIcon hue="neutral" size="xl"><SettingsIcon /></FeatureIcon>
    </div>
  )
}
```

## Examples

### Three styles

The import path picks the style; usage is the same.

```tsx
import WalletDuotone from 'kubai-icons-react/duotone/icons/wallet'
import WalletIcon from 'kubai-icons-react/icons/wallet'
import WalletLine from 'kubai-icons-react/line/icons/wallet'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <FeatureIcon hue="peach" surface="tinted" size="xl"><WalletIcon /></FeatureIcon>
      <FeatureIcon hue="peach" surface="tinted" size="xl"><WalletDuotone /></FeatureIcon>
      <FeatureIcon hue="peach" surface="tinted" size="xl"><WalletLine /></FeatureIcon>
    </div>
  )
}
```

### Variants and stroke width

```tsx
import WalletIcon from 'kubai-icons-react/icons/wallet'
import WalletLine from 'kubai-icons-react/line/icons/wallet'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <FeatureIcon size="xl"><WalletLine /></FeatureIcon>
      <FeatureIcon size="xl"><WalletLine variant="line-duo" /></FeatureIcon>
      <FeatureIcon size="xl"><WalletLine variant="fill" /></FeatureIcon>
      <FeatureIcon size="xl"><WalletLine variant="solid-tint" /></FeatureIcon>
      <FeatureIcon size="xl"><WalletLine strokeWidth={1.5} /></FeatureIcon>
      <FeatureIcon size="xl"><WalletIcon variant="soft" /></FeatureIcon>
    </div>
  )
}
```

### Surfaces

```tsx
import RocketIcon from 'kubai-icons-react/icons/rocket'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <FeatureIcon hue="accent" surface="soft" size="xl"><RocketIcon /></FeatureIcon>
      <FeatureIcon hue="accent" surface="tinted" size="xl"><RocketIcon /></FeatureIcon>
      <FeatureIcon hue="accent" surface="solid" size="xl"><RocketIcon /></FeatureIcon>
      <FeatureIcon hue="accent" surface="none" size="md"><RocketIcon /></FeatureIcon>
    </div>
  )
}
```

### Sizes and badge count

```tsx
import BellIcon from 'kubai-icons-react/icons/bell'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex items-end gap-4">
      <FeatureIcon hue="accent" surface="tinted" count={3}><BellIcon /></FeatureIcon>
      <FeatureIcon hue="accent" surface="tinted" size="xl" count={12}><BellIcon /></FeatureIcon>
      <FeatureIcon hue="accent" surface="tinted" size="2xl" count={128}><BellIcon /></FeatureIcon>
    </div>
  )
}
```

### Inside dark tiles

```tsx
import ClockIcon from 'kubai-icons-react/icons/clock'
import SparklesIcon from 'kubai-icons-react/icons/sparkles'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <Tile tone="ink" className="p-5">
        <FeatureIcon hue="accent" surface="soft"><SparklesIcon /></FeatureIcon>
      </Tile>
      <Tile tone="ink" className="p-5">
        <FeatureIcon hue="accent" surface="none" size="sm"><ClockIcon /></FeatureIcon>
      </Tile>
    </div>
  )
}
```

### Single-color icons and text

FeatureIcon sets the color and size.

```tsx
import { CloudCheckIcon } from '@phosphor-icons/react'
import { RiWechatFill } from '@remixicon/react'
import { CloudUpload } from 'lucide-react'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <FeatureIcon surface="tinted" size="xl"><CloudCheckIcon weight="duotone" /></FeatureIcon>
      <FeatureIcon surface="tinted" size="xl"><CloudUpload strokeWidth={1.75} /></FeatureIcon>
      <FeatureIcon hue="mint" surface="tinted" size="xl"><RiWechatFill /></FeatureIcon>
      <FeatureIcon hue="rose" surface="tinted" size="xl">L</FeatureIcon>
    </div>
  )
}
```

### Hover motion and parent sync

Plays when the backplate is hovered. On the icon, trigger="parent" hands it to an outer data-kubai-trigger, and hover follows your state.

```tsx
import * as React from 'react'
import BellIcon from 'kubai-icons-react/icons/bell'
import RocketIcon from 'kubai-icons-react/icons/rocket'
import WalletIcon from 'kubai-icons-react/icons/wallet'
import { FeatureIcon } from '@/components/ui/feature-icon'

export function Example() {
  const [hovered, setHovered] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-4">
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="flex cursor-pointer items-center gap-3 rounded-inner bg-glaze-n25 px-4 py-3"
      >
        <FeatureIcon hue="accent" surface="tinted"><RocketIcon hover={hovered} /></FeatureIcon>
        <span>Controlled</span>
      </div>
      <div data-kubai-trigger="" className="flex items-center gap-3 rounded-inner bg-glaze-n25 px-4 py-3">
        <FeatureIcon hue="accent" surface="tinted"><BellIcon trigger="parent" /></FeatureIcon>
        <span>Hover anywhere on the row</span>
      </div>
      <FeatureIcon hue="accent" surface="tinted"><WalletIcon trigger="none" /></FeatureIcon>
    </div>
  )
}
```

## When to Use & Alternatives

- Primary card visuals, feature entries, app icons, empty states, and result pages (24px+)
- Takes Kubai icons in layered, duotone, or line style, follows the 9 pastel hues, and plays their motion on hover

| Alternative | When to Choose It Instead |
| --- | --- |
| [ItemIcon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/item-icon.md) | 14–20px inline icons inside controls or list rows |
| [Avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md) | Real user or organization avatars |

## API Reference

### FeatureIcon

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span). Narrowed as `Omit<React.ComponentProps<'span'>, 'color'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'neutral'` | `'accent'` | Icon color |
| `surface?` | `FeatureIconSurface` | `'soft'` | Backplate style: `solid` is a solid fill with a white icon, for alerts that need emphasis; `none` has no backplate and the icon fills the whole size |
| `size?` | `FeatureIconSize` | `'lg'` | Side length: sm 32px, md 40px, lg 48px, xl 64px, 2xl 80px; the icon scales with it, also when `className` sets another `size-*` |
| `count?` | `number` | — | Number in the top-right corner, e.g. unread count; hidden when 0 or omitted |
| `onTone?` | `TileTone` | — | Background of the enclosing card; reads the tone of the outer <Tile> by default |

### Types

**`ResolvedColors`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `accent` | `string` | Yes | Color of duotone, line and single-color icons, and of text |
| `layered` | `string` | Yes | Seed color of layered Kubai icons |
| `surfaceBg` | `string` | Yes | — |
| `behind` | `string` | Yes | Opaque color behind the icon; the lighter tone of duotone and line icons is mixed from it |
| `onDark` | `boolean` | Yes | Icon sits on a dark background: the root gets `glaze-on-dark`, icon and text use the light-on-dark coloring |

- `FeatureIconSurface` = `'none' \| 'soft' \| 'tinted' \| 'solid'`
- `FeatureIconSize` = `'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-hue` | Current hue (accent | sky | mint | ... | coral | neutral) |
| `data-surface` | Current surface backdrop (none | soft | tinted | solid) |

### CSS Variables

- `--feature-icon-bg`
- `--feature-icon-accent`
- `--feature-icon-layered`
