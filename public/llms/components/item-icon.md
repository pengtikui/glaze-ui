# ItemIcon

> Tinted icon badge for list rows and inline headings.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/item-icon
```

- **Registry JSON**: `/r/item-icon.json`
- **Import Path**: `@/components/ui/item-icon`
- **Exports**: `ItemIcon`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- 14–20px icon container for list rows, settings items, or secondary card titles (with Phosphor icons)

| Alternative | When to Choose It Instead |
| --- | --- |
| [FeatureIcon](/llms/components/feature-icon.md) | 24px+ primary card icons, feature entries, or empty states (with Kubai icons) |
| [Avatar](/llms/components/avatar.md) | User portraits or team logos |

## API Reference

### ItemIcon

Extends: `React.ComponentProps<'span'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'neutral'` | `'accent'` | Color; switches to a translucent white background on dark cards |
| `size?` | `'sm' \| 'md'` | `'md'` | Side length: sm 32px, md 40px; the icon takes half of it, also when `className` sets another `size-*` |
| `onTone?` | `TileTone` | — | Background of the enclosing card; reads the tone of the outer <Tile> by default |

### CSS Variables

- `--radius-control`
- `--item-icon-bg`
- `--item-icon-fg`

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'
import { useTileTheme } from '@/components/ui/tile'

export interface ItemIconProps extends React.ComponentProps<'span'> {
  /** Color; switches to a translucent white background on dark cards */
  hue?: Hue | 'neutral'
  /** Side length: sm 32px, md 40px; the icon takes half of it, also when `className` sets another `size-*` */
  size?: 'sm' | 'md'
  /** Background of the enclosing card; reads the tone of the outer <Tile> by default */
  onTone?: TileTone
}

/**
 * Small icon backplate for list rows and next to titles; put a Phosphor icon or one or two characters in `children`.
 * 10px corner radius by default; change it with `rounded-icon`, `rounded-full` etc. in `className`.
 * Use FeatureIcon for large icons such as card header icons and feature entries.
 */
export function ItemIcon({
  hue = 'accent',
  size = 'md',
  onTone,
  className,
  style,
  ...props
}: ItemIconProps) {
  const tileTheme = useTileTheme()
  const theme = onTone ? TILE_THEMES[onTone] : tileTheme

  const [bg, fg] = theme.dark
    ? [theme.track, theme.ink]
    : hue === 'neutral'
      ? [theme.id === 'white' ? 'var(--glaze-n50)' : glass(0.68), theme.ink]
      : [
          HUE_PALETTES[hue][100] === theme.bg ? glass(0.68) : HUE_PALETTES[hue][100],
          HUE_PALETTES[hue][700],
        ]

  return (
    <span
      data-slot="item-icon"
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-control bg-(--item-icon-bg) text-base text-(--item-icon-fg) [&>svg]:size-1/2 [&>svg]:shrink-0',
        size === 'sm' ? 'size-8' : 'size-10',
        className,
      )}
      style={{ '--item-icon-bg': bg, '--item-icon-fg': fg, ...style } as React.CSSProperties}
      {...props}
    />
  )
}
```
