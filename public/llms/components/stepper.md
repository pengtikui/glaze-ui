# Stepper

> Horizontal or vertical step flow with summaries for completed steps.

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/stepper
```

- **Registry JSON**: `/r/stepper.json`
- **Import Path**: `@/components/ui/stepper`
- **Exports**: `Stepper`, `StepperItem`, `StepperSeparator`, `StepperIndicator`, `StepperContent`, `StepperTitle`, `StepperDescription`, `StepperSummary`
- **NPM Dependencies**: `@phosphor-icons/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- Multi-step wizards, approval pipelines, or import flows showing current step and completion status

| Alternative | When to Choose It Instead |
| --- | --- |
| [Timeline](/llms/components/timeline.md) | Historical event logs rather than workflow progress |
| [Tabs](/llms/components/tabs.md) | Independent panels that can be visited in any order |
| [Questionnaire](/llms/components/questionnaire.md) | Each step is a question that collects an answer |

## API Reference

### Stepper

Extends: `React.ComponentProps<'ol'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Current step, starting at 0 |
| `orientation?` | `StepperOrientation` | `'horizontal'` | Orientation |
| `hue?` | `Hue` | — | Accent color |

### StepperItem

Extends: `Omit<React.ComponentProps<'li'>, 'value'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | — | Position of the step, starting at 0 |

### StepperSeparator

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### StepperIndicator

Extends: `React.ComponentProps<'span'>`

Inherits standard Base UI / HTML element props.

### StepperContent

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### StepperTitle

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### StepperDescription

Extends: `React.ComponentProps<'p'>`

Inherits standard Base UI / HTML element props.

### StepperSummary

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### Supporting Types

#### `StepperContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `number` | Yes |
| `orientation` | `StepperOrientation` | Yes |
| `hue` | `Hue` | No |

#### `StepItemContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `number` | Yes |
| `status` | `StepStatus` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-orientation` | Layout orientation (horizontal | vertical) |
| `data-status` | Step status (complete | active | pending) |

## Source Code

```tsx
import * as React from 'react'
import { Check } from '@phosphor-icons/react'
import { cn } from 'cn'
import { useTileTheme } from '@/components/ui/tile'
import { alpha, HUE_PALETTES, type Hue } from '@/lib/tokens'

export type StepperOrientation = 'horizontal' | 'vertical'
export type StepStatus = 'complete' | 'active' | 'pending'

export interface StepperProps extends React.ComponentProps<'ol'> {
  /** Current step, starting at 0 */
  value: number
  /** Orientation */
  orientation?: StepperOrientation
  /** Accent color */
  hue?: Hue
}

interface StepperContextValue {
  value: number
  orientation: StepperOrientation
  hue?: Hue
}

const StepperContext = React.createContext<StepperContextValue>({
  value: 0,
  orientation: 'horizontal',
})

interface StepItemContextValue {
  value: number
  status: StepStatus
}

const StepItemContext = React.createContext<StepItemContextValue>({
  value: 0,
  status: 'pending',
})

export function Stepper({
  value,
  orientation = 'horizontal',
  hue,
  className,
  ...props
}: StepperProps) {
  const ctx = React.useMemo(
    () => ({ value, orientation, hue }),
    [value, orientation, hue],
  )

  return (
    <StepperContext.Provider value={ctx}>
      <ol
        data-slot="stepper"
        data-orientation={orientation}
        className={cn(
          'm-0 flex w-full p-0 list-none',
          orientation === 'horizontal' ? 'flex-row items-start' : 'flex-col',
          className,
        )}
        {...props}
      />
    </StepperContext.Provider>
  )
}

export interface StepperItemProps extends Omit<React.ComponentProps<'li'>, 'value'> {
  /** Position of the step, starting at 0 */
  value: number
}

export function StepperItem({ value, className, ...props }: StepperItemProps) {
  const { value: current, orientation } = React.useContext(StepperContext)
  const status: StepStatus =
    value < current ? 'complete' : value === current ? 'active' : 'pending'

  const ctx = React.useMemo(() => ({ value, status }), [value, status])

  return (
    <StepItemContext.Provider value={ctx}>
      <li
        data-slot="stepper-item"
        data-status={status}
        aria-current={status === 'active' ? 'step' : undefined}
        className={cn(
          'group/step relative flex',
          orientation === 'horizontal'
            ? 'min-w-0 flex-1 flex-col items-center gap-2 text-center'
            : 'flex-row gap-3.5 pb-5 last:pb-0',
          className,
        )}
        {...props}
      />
    </StepItemContext.Provider>
  )
}

export function StepperSeparator({ className, style, ...props }: React.ComponentProps<'span'>) {
  const { orientation, hue } = React.useContext(StepperContext)
  const { status } = React.useContext(StepItemContext)
  const theme = useTileTheme()
  const doneColor = hue
    ? HUE_PALETTES[hue][700]
    : theme.id !== 'white' && theme.id in HUE_PALETTES
      ? HUE_PALETTES[theme.id as Hue][700]
      : 'var(--glaze-accent-700)'
  const idleColor = theme.id !== 'white' ? theme.divider : 'var(--glaze-n150)'

  return (
    <span
      data-slot="stepper-separator"
      aria-hidden="true"
      className={cn(
        'group-last/step:hidden',
        orientation === 'horizontal'
          ? 'absolute top-3.25 -right-1/2 left-1/2 h-0.75'
          : 'absolute top-8 bottom-1 left-3.25 w-0.5',
        className,
      )}
      style={{
        backgroundColor: status === 'complete' ? doneColor : idleColor,
        ...style,
      }}
      {...props}
    />
  )
}

export function StepperIndicator({
  className,
  style,
  children,
  ...props
}: React.ComponentProps<'span'>) {
  const { hue } = React.useContext(StepperContext)
  const { value, status } = React.useContext(StepItemContext)
  const theme = useTileTheme()

  const activeHex = hue
    ? HUE_PALETTES[hue][500]
    : theme.id !== 'white' && theme.id in HUE_PALETTES
      ? HUE_PALETTES[theme.id as Hue][500]
      : 'var(--glaze-accent-500)'
  const doneHex = hue
    ? HUE_PALETTES[hue][700]
    : theme.id !== 'white' && theme.id in HUE_PALETTES
      ? HUE_PALETTES[theme.id as Hue][700]
      : 'var(--glaze-accent-700)'

  return (
    <span
      data-slot="stepper-indicator"
      data-status={status}
      className={cn(
        'relative z-10 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-glaze-mono text-xs font-medium tabular-nums',
        className,
      )}
      style={{
        backgroundColor:
          status === 'complete'
            ? doneHex
            : status === 'active'
              ? activeHex
              : theme.id === 'white'
                ? 'var(--glaze-n50)'
                : 'var(--glaze-n0)',
        color:
          status === 'complete'
            ? theme.onInk
            : status === 'active'
              ? 'var(--glaze-on-accent)'
              : doneHex,
        boxShadow: status === 'active' ? `0 0 0 5px ${alpha(activeHex, 25)}` : 'none',
        ...style,
      }}
      {...props}
    >
      {children ?? (status === 'complete' ? <Check size={13} weight="bold" /> : value + 1)}
    </span>
  )
}

export function StepperContent({ className, ...props }: React.ComponentProps<'div'>) {
  const { orientation } = React.useContext(StepperContext)
  return (
    <div
      data-slot="stepper-content"
      className={cn(
        'flex min-w-0 flex-col gap-0.5',
        orientation === 'horizontal' ? 'max-w-full items-center' : 'flex-1 pt-0.5',
        className,
      )}
      {...props}
    />
  )
}

export function StepperTitle({ className, style, ...props }: React.ComponentProps<'div'>) {
  const { status } = React.useContext(StepItemContext)
  const theme = useTileTheme()
  const isTinted = theme.id !== 'white'

  return (
    <div
      data-slot="stepper-title"
      className={cn(
        'max-w-full truncate text-sm',
        status === 'active' ? 'font-bold' : 'font-medium',
        !isTinted && (status === 'pending' ? 'text-glaze-n600' : 'text-glaze-n900'),
        className,
      )}
      style={isTinted ? { color: status === 'pending' ? theme.soft : theme.ink, ...style } : style}
      {...props}
    />
  )
}

export function StepperDescription({ className, style, ...props }: React.ComponentProps<'p'>) {
  const theme = useTileTheme()
  const isTinted = theme.id !== 'white'

  return (
    <p
      data-slot="stepper-description"
      className={cn('m-0 text-xs leading-relaxed', !isTinted && 'text-glaze-n600', className)}
      style={isTinted ? { color: theme.soft, ...style } : style}
      {...props}
    />
  )
}

/** Summary of the chosen value, shown only when the step is complete. */
export function StepperSummary({ className, ...props }: React.ComponentProps<'div'>) {
  const { status } = React.useContext(StepItemContext)
  if (status !== 'complete') return null

  return (
    <div
      data-slot="stepper-summary"
      className={cn(
        'mt-1 inline-flex w-fit items-center rounded-full bg-glaze-n50 px-2.5 py-0.5 text-xs font-medium text-glaze-n700',
        className,
      )}
      {...props}
    />
  )
}
```
