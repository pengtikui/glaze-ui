# Confetti

> Throws confetti when something is worth celebrating.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/confetti
```

- **Registry JSON**: `/r/confetti.json`
- **Import Path**: `@/components/ui/confetti`
- **Exports**: `Confetti`, `useConfetti`, `ConfettiButton`
- **NPM Dependencies**: `@base-ui/react`, `canvas-confetti`, `cn`
- **Registry Dependencies**: `@glaze/button`, `@glaze/tokens`

## When to Use & Alternatives

- Finishing onboarding, reaching a goal, or completing a purchase

| Alternative | When to Choose It Instead |
| --- | --- |
| [Toast](/llms/components/toast.md) | People only need to know that it worked |

## Keyboard & Reduced Motion

- **Reduced Motion**: Nothing is played

## API Reference

### Confetti

Extends: `React.ComponentProps<'canvas'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `actionsRef?` | `React.RefObject<ConfettiActions \| null>` | — | A ref to imperative actions: `fire` throws confetti, `reset` clears it |
| `autoFire?` | `boolean` | `false` | Fires once when the canvas scrolls into view |
| `preset?` | `ConfettiPreset` | — | Shape of the show |
| `options?` | `ConfettiOptions` | — | Overrides for canvas-confetti, such as `particleCount`, `spread` or `colors` |

### useConfetti

Inherits standard Base UI / HTML element props.

### ConfettiButton

Extends: `ButtonProps`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `preset?` | `ConfettiPreset` | `'burst'` | Shape of the show |
| `options?` | `ConfettiOptions` | — | Overrides for canvas-confetti |

### Supporting Types

#### `ConfettiFireOptions`

| Property | Type | Required |
| --- | --- | --- |
| `preset` | `ConfettiPreset` | No |

#### `ConfettiActions`

| Property | Type | Required |
| --- | --- | --- |
| `fire` | `(options?: ConfettiFireOptions) => void` | Yes |
| `reset` | `() => void` | Yes |

#### `UseConfettiOptions`

| Property | Type | Required |
| --- | --- | --- |
| `from` | `Element \| null` | No |

## Source Code

```tsx
import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import canvasConfetti from 'canvas-confetti'
import { cn } from 'cn'
import { Button, type ButtonProps } from '@/components/ui/button'
import { HUE_HEX } from '@/lib/tokens'

export type ConfettiPreset = 'burst' | 'cannons' | 'fireworks' | 'rain'
export type ConfettiOptions = canvasConfetti.Options

export interface ConfettiFireOptions extends ConfettiOptions {
  /** Shape of the show: one burst, two side cannons, a few fireworks, or falling from the top */
  preset?: ConfettiPreset
}

export interface ConfettiActions {
  /** Throws confetti inside the canvas */
  fire: (options?: ConfettiFireOptions) => void
  /** Clears what is still falling */
  reset: () => void
}

export interface ConfettiProps extends React.ComponentProps<'canvas'> {
  /** A ref to imperative actions: `fire` throws confetti, `reset` clears it */
  actionsRef?: React.RefObject<ConfettiActions | null>
  /** Fires once when the canvas scrolls into view */
  autoFire?: boolean
  /** Shape of the show */
  preset?: ConfettiPreset
  /** Overrides for canvas-confetti, such as `particleCount`, `spread` or `colors` */
  options?: ConfettiOptions
}

// Paper keeps its color in dark mode, so this reads the light scale on purpose
const COLORS = Object.values(HUE_HEX.light).flatMap((scale) => [scale[300], scale[500]])

type FireFunction = (options: ConfettiOptions) => unknown

/** Plays a preset. Returns a function that stops the parts not fired yet. */
function play(fire: FireFunction, { preset = 'burst', ...options }: ConfettiFireOptions = {}) {
  const timers: number[] = []
  const shoot = (extra: ConfettiOptions) =>
    fire({ colors: COLORS, disableForReducedMotion: true, ...extra, ...options })

  switch (preset) {
    case 'cannons':
      for (let wave = 0; wave < 4; wave++) {
        timers.push(
          window.setTimeout(() => {
            shoot({ particleCount: 24, angle: 60, spread: 55, startVelocity: 48, origin: { x: 0, y: 0.7 } })
            shoot({ particleCount: 24, angle: 120, spread: 55, startVelocity: 48, origin: { x: 1, y: 0.7 } })
          }, wave * 180),
        )
      }
      break
    case 'fireworks':
      for (let burst = 0; burst < 5; burst++) {
        timers.push(
          window.setTimeout(
            () =>
              shoot({
                particleCount: 40,
                spread: 360,
                startVelocity: 22,
                ticks: 70,
                gravity: 0.6,
                scalar: 0.9,
                origin: { x: 0.15 + Math.random() * 0.7, y: 0.15 + Math.random() * 0.35 },
              }),
            burst * 260,
          ),
        )
      }
      break
    case 'rain':
      for (let wave = 0; wave < 12; wave++) {
        timers.push(
          window.setTimeout(
            () =>
              shoot({
                particleCount: 8,
                angle: 270,
                spread: 120,
                startVelocity: 8,
                gravity: 0.7,
                ticks: 220,
                origin: { x: Math.random(), y: -0.1 },
              }),
            wave * 120,
          ),
        )
      }
      break
    default:
      shoot({ particleCount: 90, spread: 75, startVelocity: 38, origin: { x: 0.5, y: 0.65 } })
  }

  return () => timers.forEach((timer) => window.clearTimeout(timer))
}

/** Confetti inside a card or panel. The parent needs `position: relative`; for the whole page use `useConfetti`. */
export function Confetti({
  actionsRef,
  autoFire = false,
  preset,
  options,
  className,
  ref,
  ...props
}: ConfettiProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const instanceRef = React.useRef<ConfettiActions | null>(null)
  const latest = React.useRef({ preset, options })
  latest.current = { preset, options }

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    // The worker takes the canvas over for good, which breaks when React mounts the effect twice
    const instance = canvasConfetti.create(canvas, { resize: true, useWorker: false })
    let stop = () => {}

    instanceRef.current = {
      fire(fireOptions) {
        stop()
        stop = play(instance, {
          preset: latest.current.preset,
          ...latest.current.options,
          ...fireOptions,
        })
      },
      reset() {
        stop()
        instance.reset()
      },
    }

    let observer: IntersectionObserver | undefined
    if (autoFire) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return
          observer?.disconnect()
          instanceRef.current?.fire()
        },
        { threshold: 0.5 },
      )
      observer.observe(canvas)
    }

    return () => {
      observer?.disconnect()
      instanceRef.current?.reset()
      instanceRef.current = null
    }
  }, [autoFire])

  React.useImperativeHandle(
    actionsRef,
    () => ({
      fire: (fireOptions) => instanceRef.current?.fire(fireOptions),
      reset: () => instanceRef.current?.reset(),
    }),
    [],
  )

  return (
    <canvas
      ref={(node) => {
        canvasRef.current = node
        if (typeof ref === 'function') ref(node)
        else if (ref) ref.current = node
      }}
      data-slot="confetti"
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-0 size-full', className)}
      {...props}
    />
  )
}

/** Center of an element as the 0–1 page coordinates canvas-confetti expects. */
function getOrigin(element: Element) {
  const { left, top, width, height } = element.getBoundingClientRect()
  return { x: (left + width / 2) / window.innerWidth, y: (top + height / 2) / window.innerHeight }
}

export interface UseConfettiOptions extends ConfettiFireOptions {
  /** Element the confetti comes out of */
  from?: Element | null
}

/** Throws confetti over the whole page. Does nothing when the system asks for reduced motion. */
export function useConfetti() {
  const stopRef = React.useRef(() => {})
  React.useEffect(() => () => stopRef.current(), [])

  return React.useCallback(({ from, ...options }: UseConfettiOptions = {}) => {
    stopRef.current()
    stopRef.current = play(canvasConfetti, {
      zIndex: 100,
      ...(from ? { origin: getOrigin(from) } : {}),
      ...options,
    })
  }, [])
}

export interface ConfettiButtonProps extends ButtonProps {
  /** Shape of the show */
  preset?: ConfettiPreset
  /** Overrides for canvas-confetti */
  options?: ConfettiOptions
}

/** A Button that throws confetti from where it stands when pressed. */
export function ConfettiButton({ preset = 'burst', options, ...props }: ConfettiButtonProps) {
  const fire = useConfetti()
  return (
    <Button
      data-slot="confetti-button"
      {...mergeProps<typeof Button>(
        {
          onClick: (event) =>
            fire({ preset, from: preset === 'burst' ? event.currentTarget : null, ...options }),
        },
        props,
      )}
    />
  )
}
```
