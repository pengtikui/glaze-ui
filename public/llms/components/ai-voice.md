# AiVoice

> Five-state voice orb, live audio level bars, and speech captions.

- Install: `npx shadcn@latest add @glaze/ai-voice`
- Import from: `@/components/ui/ai-voice`
- Exports: `AiVoiceOrb`, `AiVoiceBar`, `AiVoiceBarLabel`, `AiVoiceBarWaveform`, `AiVoiceBarDuration`, `AiVoiceBarStop`, `AiVoiceCaption`
- npm dependencies: `@phosphor-icons/react`, `cn`, `motion`
- Registry dependencies: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-voice.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/ai-voice-demo.json

## Usage

```tsx
import {
  AiVoiceBar,
  AiVoiceBarDuration,
  AiVoiceBarLabel,
  AiVoiceBarStop,
  AiVoiceBarWaveform,
  AiVoiceCaption,
  AiVoiceOrb,
} from '@/components/ui/ai-voice'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <AiVoiceOrb state="listening" level={0.65} />
      <AiVoiceCaption>Analyzing today’s latency on the us-east cluster…</AiVoiceCaption>
      <AiVoiceBar state="listening">
        <AiVoiceBarLabel />
        <AiVoiceBarWaveform />
        <AiVoiceBarDuration>00:12</AiVoiceBarDuration>
        <AiVoiceBarStop onClick={stop} />
      </AiVoiceBar>
    </div>
  )
}
```

## Examples

### Voice states, sizes, hues, and custom waveform

AiVoiceOrb takes size, hue, and 5 voice states; pass volumes to AiVoiceBarWaveform with bars.

```tsx
import {
  AiVoiceBar,
  AiVoiceBarLabel,
  AiVoiceBarWaveform,
  AiVoiceOrb,
} from '@/components/ui/ai-voice'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-6">
        <AiVoiceOrb state="idle" hue="sky" size={64} />
        <AiVoiceOrb state="connecting" hue="lilac" size={64} />
        <AiVoiceOrb state="listening" hue="accent" size={64} level={0.7} />
        <AiVoiceOrb state="thinking" hue="peach" size={64} />
        <AiVoiceOrb state="speaking" hue="mint" size={64} level={0.7} />
      </div>
      <AiVoiceBar state="speaking" hue="mint">
        <AiVoiceBarLabel />
        <AiVoiceBarWaveform bars={[0.3, 0.7, 0.95, 0.6, 0.85, 0.45]} />
      </AiVoiceBar>
    </div>
  )
}
```

## When to Use & Alternatives

- Recording waveform bars, live status badge, and mic controls for voice input or real-time voice chat

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiPromptInput](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/ai-prompt-input.md) | Keyboard text and file-attachment chat composer |

## Keyboard & Reduced Motion

- **Reduced Motion**: Stops the waveform and pulse rings and shows static level bars when the system asks for reduced motion

## API Reference

### AiVoiceOrb

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state?` | `AiVoiceState` | `'idle'` | Current voice interaction state |
| `level?` | `number` | `0` | Live volume level (0–1), drives the orb's breathing amplitude |
| `hue?` | `Hue` | `'accent'` | Theme color |
| `size?` | `number` | `96` | Orb diameter (px) |

### AiVoiceBar

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state?` | `AiVoiceState` | `'listening'` | Current state |
| `hue?` | `Hue` | `'accent'` | Color of the volume bars |

### AiVoiceBarLabel

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### AiVoiceBarWaveform

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `bars?` | `number[]` | `DEFAULT_BARS` | Volume bar values (each 0–1) |

### AiVoiceBarDuration

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### AiVoiceBarStop

Also takes the props of [`<button>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button).

### AiVoiceCaption

Also takes the props of [`<p>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/p).

### Types

- `AiVoiceState` = `'idle' \| 'connecting' \| 'listening' \| 'thinking' \| 'speaking'`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-state` | Voice state (idle | connecting | listening | thinking | speaking) |
