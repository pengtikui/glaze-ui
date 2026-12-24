# Grid

> 4-column card grid (2 columns on tablet, 1 on mobile) with automatic dense packing.

- Install: `npx shadcn@latest add @glaze/grid`
- Import from: `@/components/ui/grid`
- Exports: `Grid`
- npm dependencies: `cn`
- Registry dependencies: `@glaze/style`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/grid.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/grid-demo.json

## Usage

```tsx
import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid>
      <Tile size="s" tone="accent">Devices online</Tile>
      <Tile size="s" tone="white">Uptime</Tile>
      <Tile size="w" tone="white">Orders this week</Tile>
    </Grid>
  )
}
```

## Examples

### Tile sizes

size accepts s, w, t, l, or f for 1x1, 2x1, 1x2, 2x2, and full-width spans.

```tsx
import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid>
      <Tile size="l" tone="ink">2×2</Tile>
      <Tile size="t" tone="white">1×2</Tile>
      <Tile size="s" tone="accent">1×1</Tile>
      <Tile size="s" tone="white">1×1</Tile>
      <Tile size="f" tone="white">full width</Tile>
    </Grid>
  )
}
```

### Fixed columns

```tsx
import { Grid } from '@/components/ui/grid'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <Grid className="glaze-grid-cols-2">
      <Tile tone="white" className="p-5">Used 68%</Tile>
      <Tile tone="accent" className="p-5">Left 32%</Tile>
    </Grid>
  )
}
```

## API Reference

### Grid

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### CSS Variables

- `--glaze-canvas`
