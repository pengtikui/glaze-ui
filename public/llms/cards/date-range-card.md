# DateRangeCard

> Date Range (W27) — Cross-month range selection and quick preset switcher

- Install: `npx shadcn@latest add @glaze/date-range-card`
- Import: `import { DateRangeCard } from '@/components/cards/date-range-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: workspace
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/date-range-card.json

## Usage

```tsx
import { DateRangeCard } from '@/components/cards/date-range-card'

export function Example() {
  return (
    <DateRangeCard
      tone="white"
      title="Date range"
      accent="periwinkle"
      defaultFrom={new Date(2026, 10, 12)}
      defaultTo={new Date(2026, 10, 26)}
    />
  )
}
```

## Props

### DateRangeCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Period'` | Card title |
| `defaultFrom?` | `Date` | — | Start date selected at first; no range is selected when omitted |
| `defaultTo?` | `Date` | — | End date selected at first |
| `presets?` | `{ label: string; days: number }[]` | `[ { label: 'Last 7 days', days: 6 }, { label: 'Last 14 days', days: 13 }, { label: 'Last 30 days', days: 29 }, ]` | Quick ranges ending today; `days` is how far back the range starts |
| `accent?` | `Hue \| 'ink'` | `'accent'` | Calendar accent color |
| `onChange?` | `(range: DateRange \| null) => void` | — | Called when the date range changes |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [date-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/date-picker.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`, `date-fns`
