# StepSequencerCard

> Step Sequencer (F25) — Tracks · 16 steps · tempo · playback

- Install: `npx shadcn@latest add @glaze/step-sequencer-card`
- Import: `import { StepSequencerCard } from '@/components/cards/step-sequencer-card'`
- Sizes in the 4-column `<Grid>`: `f` full width, min height auto
- Domain: media
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/step-sequencer-card.json

## Usage

```tsx
import { StepSequencerCard } from '@/components/cards/step-sequencer-card'

export function Example() {
  return (
    <StepSequencerCard
      title="Basement beat"
      tracks={[
        { name: 'Hat', hue: 'lemon', sound: 'hat', steps: [0, 2, 4, 6, 8, 10, 12, 14, 15] },
        { name: 'Snare', hue: 'rose', sound: 'snare', steps: [4, 12] },
        { name: 'Kick', hue: 'periwinkle', sound: 'kick', steps: [0, 3, 8, 10] },
        { name: 'Bass', hue: 'aqua', sound: 'bass', steps: [0, 6, 8, 14] },
      ]}
    />
  )
}
```

## Props

### StepSequencerCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md). Narrowed as `Omit<CardTileProps<'f'>, 'tone'>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Name of the pattern, shown next to the play button |
| `tracks` | `SequencerTrack[]` | — | Instrument rows of the sequencer; `name` must be unique |
| `defaultTempo?` | `number` | `112` | Beats per minute at first |
| `onPatternChange?` | `(patterns: Record<string, number[]>) => void` | — | Called when a step is switched on or off |

### Types

**`SequencerTrack`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | — |
| `hue` | `Hue` | Yes | — |
| `sound` | `'kick' \| 'snare' \| 'hat' \| 'bass'` | Yes | Built-in sound |
| `steps` | `number[]` | Yes | Steps that play at first, 0 to 15 |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [scrub-slider](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/scrub-slider.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
