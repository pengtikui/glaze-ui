# VoiceMemoCard

> Voice Memo (W70) — Draggable waveform · playback position · length

- Install: `npx shadcn@latest add @glaze/voice-memo-card`
- Import: `import { VoiceMemoCard } from '@/components/cards/voice-memo-card'`
- Sizes in the 4-column `<Grid>`: `s` 1 × 1, min height 200px; `w` 2 × 1, min height 200px (default); `f` full width, min height auto
- Domain: media
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/voice-memo-card.json

## Usage

```tsx
import { VoiceMemoCard } from '@/components/cards/voice-memo-card'

export function Example() {
  return (
    <VoiceMemoCard
      title="Call with the contractor"
      recordedAt="Today 10:24"
      duration={148}
      defaultPosition={56}
      levels={Array.from({ length: 72 }, (_, i) =>
        Math.min(1, 0.16 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.23)) * 0.8 + (i % 7 === 0 ? 0.12 : 0)),
      )}
    />
  )
}
```

## Props

### VoiceMemoCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Name of the recording |
| `recordedAt?` | `string` | — | When it was recorded |
| `duration` | `number` | — | Length in seconds |
| `levels` | `readonly number[]` | — | Loudness of each bar, 0 to 1 |
| `defaultPosition?` | `number` | `0` | Playback position at first, in seconds |
| `onPositionChange?` | `(seconds: number) => void` | — | Called while playing and when the position is dragged |

## Built from

- UI components: [button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
