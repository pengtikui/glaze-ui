# CallAnalysisCard

> Call Analysis (L48) — Talk track and share per speaker · playhead · key moments

- Install: `npx shadcn@latest add @glaze/call-analysis-card`
- Import: `import { CallAnalysisCard } from '@/components/cards/call-analysis-card'`
- Sizes in the 4-column `<Grid>`: `t` 1 × 2, min height 416px; `l` 2 × 2, min height 416px (default); `f` full width, min height auto
- Domain: sales
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/call-analysis-card.json

## Usage

```tsx
import { CallAnalysisCard } from '@/components/cards/call-analysis-card'

export function Example() {
  return (
    <CallAnalysisCard
      title="Spruce Logistics · Proposal call"
      subtitle="Oct 14, 3:00 PM"
      duration={1452}
      defaultPosition={611}
      speakers={[
        {
          name: 'Joe Hartley',
          hue: 'periwinkle',
          turns: [[0, 96], [150, 210], [268, 392], [470, 540], [702, 800], [905, 948], [1040, 1102], [1290, 1330], [1402, 1440]],
        },
        {
          name: 'Nora Shen',
          hue: 'peach',
          turns: [[100, 146], [214, 262], [396, 466], [546, 698], [806, 900], [952, 1036], [1106, 1286], [1334, 1398]],
        },
      ]}
      moments={[
        { at: 268, label: 'Proposal', quote: 'Start with three warehouses, live in two weeks' },
        { at: 611, label: 'Objection', quote: 'Last year’s switch cost us two days. Not again' },
        { at: 806, label: 'Pricing', quote: 'Is it per warehouse or per order?' },
        { at: 1334, label: 'Next step', quote: 'Send me the pilot plan by Friday' },
      ]}
    />
  )
}
```

## Props

### CallAnalysisCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Who the call was with, or its subject |
| `subtitle?` | `string` | — | Date and time of the call |
| `duration` | `number` | — | Length in seconds |
| `speakers` | `CallSpeaker[]` | — | People on the call, one track each |
| `moments` | `CallMoment[]` | — | Moments worth going back to, in order |
| `defaultPosition?` | `number` | `0` | Position of the playhead at first, in seconds |
| `onSeek?` | `(seconds: number) => void` | — | Called with the seconds when the playhead moves |

### Types

**`CallSpeaker`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `hue` | `Hue` | Yes | — |
| `turns` | `readonly (readonly [start: number, end: number])[]` | Yes | Stretches the person talks, in seconds from the start |

**`CallMoment`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `at` | `number` | Yes | Seconds from the start |
| `label` | `string` | Yes | — |
| `quote` | `string` | Yes | What was said |

## Built from

- UI components: [direction-provider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/direction-provider.md), [slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/slider.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `cn`
