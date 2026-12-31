# IncidentLogCard

> Incident Log (L12) — Incident IDs · affected services · status badges

- Install: `npx shadcn@latest add @glaze/incident-log-card`
- Import: `import { IncidentLogCard } from '@/components/cards/incident-log-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: ops
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/incident-log-card.json

## Usage

```tsx
import { IncidentLogCard } from '@/components/cards/incident-log-card'

export function Example() {
  return (
    <IncidentLogCard
      tone="white"
      title="Recent alerts"
      range="Last 24h"
      incidents={[
        { id: 'INC-21', title: 'Cache node flapped', service: 'Edge CDN', status: 'warning', statusLabel: 'Recovered', time: '20m ago' },
        { id: 'INC-20', title: 'Scaled out 2 instances', service: 'API Pool', status: 'info', statusLabel: 'Done', time: '2h ago' },
        { id: 'INC-19', title: 'DR drill passed', service: 'Core DB', status: 'normal', statusLabel: 'Normal', time: '8 hr ago' },
      ]}
    />
  )
}
```

## Props

### IncidentLogCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the log |
| `range?` | `string` | — | Time range the log covers, shown as a tag, e.g. Last 24h; omit to hide it |
| `incidents` | `{ id: string; title: string; service: string; status: Status; statusLabel: string; time: string }[]` | — | Incidents listed in the given order, with their status |
| `tone?` | `TileTone` | `'white'` | Card background |

## Built from

- UI components: [hue-tag](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/hue-tag.md), [status-pill](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/status-pill.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
