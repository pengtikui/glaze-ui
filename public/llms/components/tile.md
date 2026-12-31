# Tile

> Container for all cards with 15 tones and 5 grid sizes and a hairline border.

- Install: `npx shadcn@latest add @glaze/tile`
- Import from: `@/components/ui/tile`
- Exports: `useTileTheme`, `Tile`
- npm dependencies: `@base-ui/react`, `cn`
- Registry dependencies: `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/tile.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/tile-demo.json

## Usage

```tsx
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Tile tone="accent" size="s" interactive>
      <span>Active nodes</span>
      <strong className="font-glaze-display text-5xl font-bold">14</strong>
    </Tile>
  )
}
```

## Examples

### Pastel tones

```tsx
import { Tile } from '@/components/ui/tile'

const HUES = ['accent', 'sky', 'mint', 'peach', 'lilac', 'rose', 'lemon', 'aqua', 'periwinkle', 'coral'] as const

export function Example() {
  return (
    <div className="grid grid-cols-5 gap-3">
      {HUES.map((hue) => (
        <Tile key={hue} tone={hue} className="p-5">
          <span>{hue}</span>
        </Tile>
      ))}
    </div>
  )
}
```

### Dark tones

```tsx
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Tile tone="sky-dark" className="p-5">sky-dark</Tile>
      <Tile tone="lilac-dark" className="p-5">lilac-dark</Tile>
      <Tile tone="aqua-dark" className="p-5">aqua-dark</Tile>
      <Tile tone="ink" className="p-5">ink</Tile>
    </div>
  )
}
```

### Links and theme context

Turn the card into a link with render; child components read its colors with useTileTheme().

```tsx
import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { Tile, useTileTheme } from '@/components/ui/tile'

function ThemeBadge() {
  const theme = useTileTheme()
  return (
    <div className="mt-2 flex items-center justify-between text-xs" style={{ color: theme.soft }}>
      <span>dark: {String(Boolean(theme.dark))}</span>
      <span className="font-glaze-mono" style={{ color: theme.accent }}>
        {theme.accent}
      </span>
    </div>
  )
}

export function Example() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      <Tile tone="white" interactive render={<a href="#details" />} className="min-h-32">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold">Link card</span>
          <ArrowUpRightIcon size={16} weight="bold" />
        </div>
        <ThemeBadge />
      </Tile>
      <Tile tone="accent" className="min-h-32 p-5">
        <span className="text-sm font-semibold">className=&quot;p-5&quot;</span>
        <ThemeBadge />
      </Tile>
      <Tile tone="ink" className="min-h-32 p-5">
        <span className="text-sm font-semibold">Dark tile</span>
        <ThemeBadge />
      </Tile>
    </div>
  )
}
```

## When to Use & Alternatives

- Surface container for dashboard and application cards, separated from the page canvas by background color
- Automatically adapts inner text and glass-layer contrast to the card tone (useTileTheme)

| Alternative | When to Choose It Instead |
| --- | --- |
| [Grid](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/grid.md) | 4-column responsive dense grid for arranging multiple Tile cards |
| [Dialog](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/dialog.md) | Centered modal overlay that interrupts the current flow |
| [Popover](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/popover.md) | Local floating panel anchored next to a trigger button |

## API Reference

### useTileTheme

Hook; see the examples above.

### Tile

Also takes the props of [useRender (`render` prop)](https://base-ui.com/react/utils/use-render.md), [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone?` | `TileTone` | `'white'` | Background |
| `size?` | `TileSize` | `'s'` | Grid size: s 1×1, w 2×1, t 1×2, l 2×2, f full width |
| `interactive?` | `boolean` | `false` | Lifts slightly on hover. For a card that is a link or a button, together with `render` |

### Types

- `CardTileProps` = `Omit< TileProps, \| 'size' \| 'children' \| 'title' \| 'color' \| 'defaultValue' \| 'onChange' \| 'onSelect' \| 'onSubmit' \| 'onCopy' \| 'onPlay' \| 'onToggle' > & { /** Grid size, one of those the card supports */ size?: Size }` — Base Tile props for all cards; omits native events and attributes that often clash with card props. `Size` lists the grid sizes the card's layout works at: `CardTileProps<'s' | 'w'>`.

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-tone` | Current card tone (white | sky | mint | ... | ink) |
| `data-size` | Current card grid size (s | w | t | l | f) |

### CSS Variables

- `--radius-tile`
- `--tile-bg`
- `--tile-ink`
- `--tile-soft`
- `--tile-accent`
- `--tile-track`
