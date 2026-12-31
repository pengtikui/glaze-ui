# ServiceStatusMatrixCard

> Service Status Matrix (F6) — Per-service uptime strips and status pills

- Install: `npx shadcn@latest add @glaze/service-status-matrix-card`
- Import: `import { ServiceStatusMatrixCard } from '@/components/cards/service-status-matrix-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px; `l` 2 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/service-status-matrix-card.json

## Usage

```tsx
import { ServiceStatusMatrixCard } from '@/components/cards/service-status-matrix-card'

export function Example() {
  return (
    <ServiceStatusMatrixCard
      tone="white"
      title="Service uptime"
      services={[
        { name: 'Identity', region: 'Global', uptime: '100%', status: 'normal', bars: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
        { name: 'Push', region: 'APAC', uptime: '99.95%', status: 'normal', bars: [1, 1, 1, 1, 0, 1, 1, 1, 1, 1] },
        { name: 'Payments', region: 'China', uptime: '99.99%', status: 'normal', bars: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
        { name: 'File storage', region: 'Europe', uptime: '99.97%', status: 'normal', bars: [1, 1, 0, 1, 1, 1, 1, 1, 1, 1] },
      ]}
    />
  )
}
```

## Props

### ServiceStatusMatrixCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `services` | `{ name: string; region: string; uptime: string; status: Status; bars: number[] }[]` | — | Services to list; in bars 1 is up (green), 0 degraded (orange), other values down (red) |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
