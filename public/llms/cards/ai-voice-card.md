# AiVoiceCard

> AI Voice (W46) — Animated voice orb and audio bars · state switcher · live captions

- Install: `npx shadcn@latest add @glaze/ai-voice-card`
- Import: `import { AiVoiceCard } from '@/components/cards/ai-voice-card'`
- Sizes in the 4-column `<Grid>`: `w` 2 × 1, min height 200px (default); `t` 1 × 2, min height 416px; `f` full width, min height auto
- Domain: ai
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-voice-card.json

## Usage

```tsx
import { AiVoiceCard } from '@/components/cards/ai-voice-card'

export function Example() {
  return (
    <AiVoiceCard
      tone="white"
      title="Voice assistant"
      modelLabel="Realtime · 4o"
      defaultState="listening"
      duration="00:24"
      caption="Find me a nonstop flight from New York to Chicago tomorrow morning."
      hue="periwinkle"
    />
  )
}
```

## Props

### AiVoiceCard

Also takes the props of [CardTile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | `'Voice chat'` | Card title |
| `modelLabel?` | `string` | — | Model or session label (e.g. Realtime · 4o) |
| `caption?` | `string` | — | Live captions or current reply text |
| `state?` | `AiVoiceState` | — | Current voice state (controlled) |
| `defaultState?` | `AiVoiceState` | `'idle'` | Default voice state (uncontrolled) |
| `onStateChange?` | `(state: AiVoiceState) => void` | — | Called when the voice state changes |
| `duration?` | `string` | — | Call timer text (e.g. 00:18) |
| `hue?` | `Hue` | `'accent'` | Hue of the voice orb and level bars |

## Built from

- UI components: [ai-voice](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-voice.md), [tile](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/tile.md)
- Styles and helpers: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- npm: `@phosphor-icons/react`, `cn`
