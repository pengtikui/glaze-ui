# SleepStagesCard

> Sleep Stages (W58) — Time asleep · awake, REM, light, and deep stages over the night

- Install: `npx shadcn@latest add @glaze/sleep-stages-card`
- Import: `import { SleepStagesCard } from '@/components/cards/sleep-stages-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `l` 2 × 2, min height 416px; `f` full width, min height auto
- Domain: health
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/sleep-stages-card.json

## Usage

```tsx
import { SleepStagesCard } from '@/components/cards/sleep-stages-card'

export function Example() {
  return (
    <SleepStagesCard
      start="23:36"
      end="07:12"
      stages={[
        { kind: 'awake', minutes: 8 },
        { kind: 'light', minutes: 34 },
        { kind: 'deep', minutes: 48 },
        { kind: 'light', minutes: 42 },
        { kind: 'rem', minutes: 22 },
        { kind: 'light', minutes: 38 },
        { kind: 'deep', minutes: 36 },
        { kind: 'light', minutes: 46 },
        { kind: 'rem', minutes: 34 },
        { kind: 'awake', minutes: 6 },
        { kind: 'light', minutes: 52 },
        { kind: 'rem', minutes: 44 },
        { kind: 'light', minutes: 36 },
        { kind: 'awake', minutes: 10 },
      ]}
    />
  )
}
```

## Props

### SleepStagesCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Last night'` | Heading of the card |
| `start` | `string` | — | Time of falling asleep, such as `23:24` |
| `end` | `string` | — | Time of waking up |
| `stages` | `SleepStage[]` | — | Stages in order of time |

### Types

**`SleepStage`**

| Field | Type | Required |
| --- | --- | --- |
| `kind` | `SleepStageKind` | Yes |
| `minutes` | `number` | Yes |

- `SleepStageKind` = `'awake' \| 'rem' \| 'light' \| 'deep'`

## Built from

- UI components: [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md), [tooltip](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tooltip.md)
- Styles and helpers: `@glaze/controllable`, `@glaze/style`, `@glaze/tokens`
- npm: `cn`
