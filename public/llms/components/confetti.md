# Confetti

> Throws confetti when something is worth celebrating.

- Install: `npx shadcn@latest add @glaze/confetti`
- Import from: `@/components/ui/confetti`
- Exports: `Confetti`, `useConfetti`, `ConfettiButton`
- npm dependencies: `@base-ui/react`, `canvas-confetti`, `cn`
- Registry dependencies: `@glaze/button`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/confetti.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/confetti-demo.json

## Usage

```tsx
import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Confetti, type ConfettiActions } from '@/components/ui/confetti'

export function Example() {
  const actionsRef = React.useRef<ConfettiActions>(null)

  return (
    <div className="relative flex w-full max-w-sm flex-col items-center gap-4 overflow-hidden rounded-inner bg-glaze-mint-50 px-6 py-10">
      <Confetti actionsRef={actionsRef} autoFire />
      <span className="text-xl font-semibold text-glaze-n900">30-day streak</span>
      <Button size="sm" onClick={() => actionsRef.current?.fire()}>
        Again
      </Button>
    </div>
  )
}
```

## Examples

### Four styles

useConfetti Covers the whole page.

```tsx
import { Button } from '@/components/ui/button'
import { useConfetti } from '@/components/ui/confetti'

export function Example() {
  const fire = useConfetti()

  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="secondary" onClick={(event) => fire({ preset: 'burst', from: event.currentTarget })}>
        Burst
      </Button>
      <Button variant="secondary" onClick={() => fire({ preset: 'cannons' })}>
        From both sides
      </Button>
      <Button variant="secondary" onClick={() => fire({ preset: 'fireworks' })}>
        Fireworks
      </Button>
      <Button variant="secondary" onClick={() => fire({ preset: 'rain' })}>
        Falling
      </Button>
    </div>
  )
}
```

### From a button

```tsx
import { ConfettiButton } from '@/components/ui/confetti'

export function Example() {
  return <ConfettiButton options={{ particleCount: 60, spread: 70 }}>Finish onboarding</ConfettiButton>
}
```

## When to Use & Alternatives

- Finishing onboarding, reaching a goal, or completing a purchase

| Alternative | When to Choose It Instead |
| --- | --- |
| [Toast](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/toast.md) | People only need to know that it worked |

## Keyboard & Reduced Motion

- **Reduced Motion**: Nothing is played

## API Reference

### Confetti

Also takes the props of [`<canvas>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/canvas).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actionsRef?` | `React.RefObject<ConfettiActions \| null>` | — | A ref to imperative actions: `fire` throws confetti, `reset` clears it |
| `autoFire?` | `boolean` | `false` | Fires once when the canvas scrolls into view |
| `preset?` | `ConfettiPreset` | — | Shape of the show |
| `options?` | `ConfettiOptions` | — | Overrides for canvas-confetti, such as `particleCount`, `spread` or `colors` |

### useConfetti

Hook; see the examples above.

### ConfettiButton

Also takes the props of [Button](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/button.md).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `preset?` | `ConfettiPreset` | `'burst'` | Shape of the show |
| `options?` | `ConfettiOptions` | — | Overrides for canvas-confetti |

### Types

**`ConfettiFireOptions`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `preset` | `ConfettiPreset` | No | Shape of the show: one burst, two side cannons, a few fireworks, or falling from the top |

**`ConfettiActions`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fire` | `(options?: ConfettiFireOptions) => void` | Yes | Throws confetti inside the canvas |
| `reset` | `() => void` | Yes | Clears what is still falling |

**`UseConfettiOptions`**

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `from` | `Element \| null` | No | Element the confetti comes out of |

- `ConfettiPreset` = `'burst' \| 'cannons' \| 'fireworks' \| 'rain'`
- `ConfettiOptions` = `canvasConfetti.Options`
