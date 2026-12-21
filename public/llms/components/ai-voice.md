# AiVoice

> Five-state voice orb, live audio level bars, and speech captions.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/ai-voice
```

- **Registry JSON**: `/r/ai-voice.json`
- **Import Path**: `@/components/ui/ai-voice`
- **Exports**: `AiVoiceOrb`, `AiVoiceBar`, `AiVoiceCaption`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`, `motion`
- **Registry Dependencies**: `@glaze/motion`, `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- Recording waveform bars, live status badge, and mic controls for voice input or real-time voice chat

| Alternative | When to Choose It Instead |
| --- | --- |
| [AiPromptInput](/llms/components/ai-prompt-input.md) | Keyboard text and file-attachment chat composer |

## Keyboard & Reduced Motion

- **Reduced Motion**: Stops waveform animation and pulse rings, showing static level bars when useReducedMotion is active

## API Reference

### AiVoiceOrb

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state?` | `AiVoiceState` | `'idle'` | Current voice interaction state |
| `level?` | `number` | `0` | Live volume level (0–1), drives the orb's breathing amplitude |
| `hue?` | `Hue` | `'periwinkle'` | Theme color |
| `size?` | `number` | `96` | Orb diameter (px) |

### AiVoiceBar

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state?` | `AiVoiceState` | `'listening'` | Current state |
| `bars?` | `number[]` | `DEFAULT_BARS` | Volume bar values (each 0–1) |
| `duration?` | `string` | — | Timer text, e.g. `00:14` |
| `hue?` | `Hue` | `'periwinkle'` | — |
| `onStop?` | `() => void` | — | — |

### AiVoiceCaption

Extends: `React.ComponentProps<'p'>`

Inherits standard Base UI / HTML element props.

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-state` | Voice state (idle | connecting | listening | thinking | speaking) |

## Source Code

```tsx
import * as React from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { Microphone, Sparkle, Stop, Waveform } from '@phosphor-icons/react'
import { cn } from 'cn'
import { PRESS_CLASS } from '@/lib/motion'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export type AiVoiceState = 'idle' | 'connecting' | 'listening' | 'thinking' | 'speaking'

export interface AiVoiceOrbProps extends React.ComponentProps<'button'> {
  /** Current voice interaction state */
  state?: AiVoiceState
  /** Live volume level (0–1), drives the orb's breathing amplitude */
  level?: number
  /** Theme color */
  hue?: Hue
  /** Orb diameter (px) */
  size?: number
}

const STATE_LABEL: Record<AiVoiceState, string> = {
  idle: '点击开始语音',
  connecting: '连接中',
  listening: '正在聆听',
  thinking: '思考中',
  speaking: '正在回答',
}

export function AiVoiceOrb({
  state = 'idle',
  level = 0,
  hue = 'periwinkle',
  size = 96,
  className,
  ...props
}: AiVoiceOrbProps) {
  const reducedMotion = useReducedMotion()
  const palette = HUE_PALETTES[hue]
  const clamped = Math.min(1, Math.max(0, level))
  const coreSize = Math.round(size * 0.72)
  const iconSize = Math.round(size * 0.28)
  const isActive = state !== 'idle'

  const outerScale =
    reducedMotion || !isActive
      ? 1
      : state === 'listening' || state === 'speaking'
        ? 1.1 + clamped * 0.22
        : 1.12

  return (
    <button
      type="button"
      data-slot="ai-voice-orb"
      data-state={state}
      aria-label={props['aria-label'] ?? STATE_LABEL[state]}
      className={cn(
        'relative inline-flex cursor-pointer items-center justify-center rounded-full outline-none select-none focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-offset-4',
        className,
      )}
      style={{ width: size, height: size }}
      {...props}
    >
      {/* Outer sound-wave halo */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 rounded-full"
        style={{ backgroundColor: palette[100] }}
        animate={
          reducedMotion || !isActive
            ? { scale: 1, opacity: 0.7 }
            : {
                scale: [1, outerScale, 1],
                opacity: [0.7, 0.32, 0.7],
              }
        }
        transition={{
          duration: state === 'thinking' ? 1.4 : state === 'speaking' ? 1.2 : 1.9,
          repeat: !isActive || reducedMotion ? 0 : Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Inner orb (breathing scale only, the icon doesn't rotate) */}
      <motion.span
        aria-hidden="true"
        className="relative flex items-center justify-center overflow-hidden rounded-full text-glaze-on-accent"
        style={{
          width: coreSize,
          height: coreSize,
          background: `radial-gradient(circle at 32% 28%, ${palette[300]}, ${palette[500]} 65%, ${palette[700]})`,
        }}
        animate={
          reducedMotion || !isActive
            ? { scale: 1 }
            : state === 'thinking'
              ? { scale: [0.97, 1.04, 0.97] }
              : { scale: 1 + clamped * 0.1 }
        }
        transition={
          state === 'thinking'
            ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' }
            : { type: 'spring', stiffness: 260, damping: 20 }
        }
      >
        {/* Soft shimmer layer inside the thinking state; the icon stays still and upright */}
        {state === 'thinking' && !reducedMotion && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2 rounded-full opacity-55"
            style={{
              background: `conic-gradient(from 0deg, transparent 0deg, ${palette[100]} 75deg, transparent 160deg)`,
            }}
            animate={{ rotate: 360 }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
          />
        )}

        <span className="relative z-10 inline-flex items-center justify-center">
          {state === 'idle' ? (
            <Microphone size={iconSize} weight="fill" />
          ) : state === 'thinking' ? (
            <Sparkle size={iconSize} weight="fill" />
          ) : (
            <Waveform size={iconSize} weight="bold" />
          )}
        </span>
      </motion.span>
    </button>
  )
}

export interface AiVoiceBarProps extends React.ComponentProps<'div'> {
  /** Current state */
  state?: AiVoiceState
  /** Volume bar values (each 0–1) */
  bars?: number[]
  /** Timer text, e.g. `00:14` */
  duration?: string
  hue?: Hue
  onStop?: () => void
}

const DEFAULT_BARS = [0.28, 0.52, 0.84, 0.45, 0.92, 0.62, 0.38, 0.76, 0.5, 0.32, 0.68, 0.42]

export function AiVoiceBar({
  state = 'listening',
  bars = DEFAULT_BARS,
  duration,
  hue = 'periwinkle',
  onStop,
  className,
  ...props
}: AiVoiceBarProps) {
  const reducedMotion = useReducedMotion()
  const palette = HUE_PALETTES[hue]
  const active = state === 'listening' || state === 'speaking'

  return (
    <div
      data-slot="ai-voice-bar"
      data-state={state}
      className={cn(
        'inline-flex h-11 items-center gap-3 rounded-full bg-glaze-n25 py-1.5 pr-2 pl-4',
        className,
      )}
      {...props}
    >
      <span className="text-[12px] font-semibold whitespace-nowrap text-glaze-n700">
        {STATE_LABEL[state]}
      </span>

      <div aria-hidden="true" className="flex h-6 items-center gap-1">
        {bars.map((amp, i) => {
          const height = Math.max(4, Math.round(amp * 22))
          const restingHeight = active ? Math.max(4, Math.round(height * 0.6)) : 4
          return (
            <motion.span
              key={i}
              className="w-1 rounded-full"
              style={{ height: restingHeight, backgroundColor: palette[500] }}
              initial={{ height: restingHeight }}
              animate={
                active && !reducedMotion
                  ? {
                      height: [
                        Math.max(4, Math.round(height * 0.45)),
                        height,
                        Math.max(4, Math.round(height * 0.55)),
                      ],
                    }
                  : { height: active ? height : 4 }
              }
              transition={
                active && !reducedMotion
                  ? { duration: 0.7 + (i % 4) * 0.14, repeat: Infinity, ease: 'easeInOut' }
                  : { duration: 0.15 }
              }
            />
          )
        })}
      </div>

      {duration && (
        <span className="font-glaze-mono text-[12px] font-semibold text-glaze-n600 tabular-nums">
          {duration}
        </span>
      )}

      {onStop && (
        <button
          type="button"
          aria-label="停止语音"
          onClick={onStop}
          className={cn(
            'inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-glaze-inverse text-glaze-on-inverse outline-none hover:bg-glaze-inverse-hover',
            PRESS_CLASS,
          )}
        >
          <Stop size={14} weight="fill" />
        </button>
      )}
    </div>
  )
}

export function AiVoiceCaption({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <p
      data-slot="ai-voice-caption"
      aria-live="polite"
      className={cn(
        'm-0 max-w-md text-center text-[14px] leading-relaxed font-medium text-glaze-n700',
        className,
      )}
      {...props}
    />
  )
}
```
