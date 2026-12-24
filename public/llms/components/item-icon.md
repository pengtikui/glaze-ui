# ItemIcon

> Tinted icon badge for list rows and inline headings.

- Install: `npx shadcn@latest add @glaze/item-icon`
- Import from: `@/components/ui/item-icon`
- Exports: `ItemIcon`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/item-icon.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/item-icon-demo.json

## Usage

```tsx
import { HouseIcon } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <ItemIcon hue="accent">
      <HouseIcon weight="duotone" />
    </ItemIcon>
  )
}
```

## Examples

### Sizes and radius

```tsx
import { CpuIcon } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <ItemIcon hue="accent" size="sm" className="rounded-icon"><CpuIcon /></ItemIcon>
      <ItemIcon hue="accent" size="md"><CpuIcon /></ItemIcon>
      <ItemIcon hue="accent" size="md" className="rounded-full"><CpuIcon /></ItemIcon>
    </div>
  )
}
```

### In list rows

```tsx
import { ShieldCheckIcon } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <ItemIcon hue="accent" size="sm" className="rounded-icon">
        <ShieldCheckIcon weight="duotone" />
      </ItemIcon>
      <div>
        <div className="text-sm font-semibold">Firewall rules</div>
        <div className="text-xs text-glaze-n600">12 rules · synced 2 min ago</div>
      </div>
    </div>
  )
}
```

### Tile surfaces and neutral hue

Supports hue="neutral"; adapts automatically inside pastel and dark tiles, or override explicitly with onTone.

```tsx
import { CloudCheckIcon, GearIcon, SparkleIcon } from '@phosphor-icons/react'
import { ItemIcon } from '@/components/ui/item-icon'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-3 gap-3">
      <Tile tone="white" className="p-4 flex-row items-center gap-3">
        <ItemIcon hue="neutral"><GearIcon weight="duotone" /></ItemIcon>
        <span>Neutral base</span>
      </Tile>
      <Tile tone="accent" className="p-4 flex-row items-center gap-3">
        <ItemIcon hue="accent"><CloudCheckIcon weight="duotone" /></ItemIcon>
        <span>Matching pastel card</span>
      </Tile>
      <Tile tone="ink" className="p-4 flex-row items-center gap-3">
        <ItemIcon hue="accent" onTone="ink"><SparkleIcon weight="duotone" /></ItemIcon>
        <span>Dark tones</span>
      </Tile>
    </div>
  )
}
```

## When to Use & Alternatives

- 14–20px icon container for list rows, settings items, or secondary card titles (with Phosphor icons)

| Alternative | When to Choose It Instead |
| --- | --- |
| [FeatureIcon](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/feature-icon.md) | 24px+ primary card icons, feature entries, or empty states (with Kubai icons) |
| [Avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md) | User portraits or team logos |

## API Reference

### ItemIcon

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'neutral'` | `'accent'` | Color; switches to a translucent white background on dark cards |
| `size?` | `'sm' \| 'md'` | `'md'` | Side length: sm 32px, md 40px; the icon takes half of it, also when `className` sets another `size-*` |
| `onTone?` | `TileTone` | — | Background of the enclosing card; reads the tone of the outer <Tile> by default |

### CSS Variables

- `--radius-control`
- `--item-icon-bg`
- `--item-icon-fg`
