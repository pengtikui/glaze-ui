# WorkloadCard

> Workload (L51) — Load per person and week · full-capacity line · overload marker

- Install: `npx shadcn@latest add @glaze/workload-card`
- Import: `import { WorkloadCard } from '@/components/cards/workload-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/workload-card.json

## Usage

```tsx
import { WorkloadCard } from '@/components/cards/workload-card'

export function Example() {
  return (
    <WorkloadCard
      title="Design team"
      currentWeek={0}
      weeks={['Wk 42', 'Wk 43', 'Wk 44', 'Wk 45']}
      people={[
        { name: 'Suri Lin', initials: 'S', role: 'Visual design', hue: 'rose', loads: [90, 125, 140, 80] },
        { name: 'Evan Zhou', initials: 'E', role: 'UX design', hue: 'sky', loads: [70, 85, 60, 40] },
        { name: 'Hugo He', initials: 'H', role: 'Illustration', hue: 'lemon', loads: [100, 110, 0, 95] },
        { name: 'Anna Xu', initials: 'A', role: 'Motion', hue: 'mint', loads: [55, 45, 75, 100] },
      ]}
    />
  )
}
```

## Props

### WorkloadCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `weeks` | `string[]` | — | Column heads, one per week |
| `currentWeek?` | `number` | — | Index of the current week |
| `people` | `WorkloadPerson[]` | — | Team members with their planned load |

### Types

**`WorkloadPerson`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `initials` | `string` | Yes | — |
| `role` | `string` | No | — |
| `hue` | `Hue` | No | — |
| `loads` | `number[]` | Yes | Planned work per week as a percentage of the available time; above 100 is too much |

## Built from

- UI components: [avatar](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/avatar.md), [bar-chart](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/bar-chart.md), [table](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/table.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
