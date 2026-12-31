# ResourceAllocationCard

> Resource Allocation (F9) — Stacked share bar · 4 department quotas and avatars

- Install: `npx shadcn@latest add @glaze/resource-allocation-card`
- Import: `import { ResourceAllocationCard } from '@/components/cards/resource-allocation-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px; `f` full width, min height auto (default)
- Domain: metrics
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/resource-allocation-card.json

## Usage

```tsx
import { ResourceAllocationCard } from '@/components/cards/resource-allocation-card'

export function Example() {
  return (
    <ResourceAllocationCard
      tone="white"
      title="Compute quota"
      teams={[
        { name: 'Core platform', share: 40, hue: 'periwinkle', members: ['L', 'R'], quota: '128C' },
        { name: 'AI Lab', share: 30, hue: 'lilac', members: ['Z'], quota: '8 GPU' },
        { name: 'Data eng', share: 20, hue: 'aqua', members: ['C'], quota: '64C' },
        { name: 'Testing', share: 10, hue: 'peach', members: ['W'], quota: '32C' },
      ]}
    />
  )
}
```

## Props

### ResourceAllocationCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Card title |
| `subtitle?` | `string` | `'By quota share'` | Helper text on the right |
| `teams` | `ResourceAllocationTeam[]` | — | Team quotas |

### Types

**`ResourceAllocationTeam`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Team or department name |
| `share` | `number` | Yes | Quota share (0–100) |
| `hue` | `Hue` | Yes | Hue |
| `members` | `string[]` | Yes | Member avatar initials |
| `quota` | `string` | Yes | Quota description, e.g. `128 vCPU` |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [progress](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/progress.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
