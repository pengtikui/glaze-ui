# YearPixelsCard

> Year in Pixels (L45) — One pixel per day · year picker · filter by level

- Install: `npx shadcn@latest add @glaze/year-pixels-card`
- Import: `import { YearPixelsCard } from '@/components/cards/year-pixels-card'`
- Sizes in the 4-column `<Grid>`: `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/year-pixels-card.json

## Usage

```tsx
import { YearPixelsCard } from '@/components/cards/year-pixels-card'

function getSleepYear(year: number) {
  return Array.from({ length: 365 }, (_, day) => {
    if (year === 2026 && day > 357) return null
    const wave = Math.sin(day / 26 + year) + Math.sin(day * 1.7 + year) * 0.9
    return wave > 0.7 ? 0 : wave > -0.4 ? 1 : wave > -1.2 ? 2 : 3
  })
}

export function Example() {
  return (
    <YearPixelsCard
      title="How I slept"
      defaultYear={2026}
      levels={[
        { label: 'Great', hue: 'mint' },
        { label: 'Fine', hue: 'lemon' },
        { label: 'So-so', hue: 'peach' },
        { label: 'Badly', hue: 'coral' },
      ]}
      getDays={getSleepYear}
    />
  )
}
```

## Props

### YearPixelsCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Heading of the card |
| `levels` | `YearPixelLevel[]` | — | What the colors stand for |
| `getDays` | `(year: number) => readonly (number \| null)[]` | — | Level index per day of the year, starting January 1; `null` for no entry |
| `defaultYear` | `number` | — | Year shown at first |
| `onDaySelect?` | `(date: Date, level: number \| null) => void` | — | Called when a day is clicked |

### Types

**`YearPixelLevel`**

| Field | Type | Required |
| --- | --- | --- |
| `label` | `string` | Yes |
| `hue` | `Hue` | Yes |

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [year-picker](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/year-picker.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
