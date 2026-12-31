# ServerRackCard

> Server Rack (L8) — Dark rack bay · status LEDs · load bars

- Install: `npx shadcn@latest add @glaze/server-rack-card`
- Import: `import { ServerRackCard } from '@/components/cards/server-rack-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/server-rack-card.json

## Usage

```tsx
import { ServerRackCard } from '@/components/cards/server-rack-card'

export function Example() {
  return (
    <ServerRackCard
      tone="ink"
      rackName="Core Rack #01"
      blades={[
        { id: 'BLD-01', role: 'Ingress', load: 34, status: 'normal', temp: '42°C' },
        { id: 'BLD-02', role: 'Database', load: 62, status: 'normal', temp: '51°C' },
        { id: 'BLD-03', role: 'Storage', load: 48, status: 'normal', temp: '45°C' },
        { id: 'BLD-04', role: 'AI Worker', load: 88, status: 'warning', temp: '68°C' },
      ]}
    />
  )
}
```

## Props

### ServerRackCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rackName` | `string` | — | Name of the rack |
| `blades` | `{ id: string; role: string; load: number; status: Status; temp: string }[]` | — | Blades listed top to bottom; load is from 0 to 100, and `t` shows the temperature without the load bar |
| `tone?` | `TileTone` | `'ink'` | Card background |

## Built from

- UI components: [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [status-dot](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-dot.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
