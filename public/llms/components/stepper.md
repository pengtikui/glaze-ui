# Stepper (步骤条)

> 横向或纵向步骤流程，已完成步骤可展示摘要。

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

- 多步骤向导、审批节点或导入流程，明确当前所处步骤与完成状态

| Alternative | When to Choose It Instead |
| --- | --- |
| [Timeline (时间轴)](/llms/components/timeline.md) | 展示已发生的日志事件流而非流程进度 |
| [Tabs (标签页)](/llms/components/tabs.md) | 各个面板无先后依赖，可任意自由跳转 |

## API Reference

### Stepper

Extends: `React.ComponentProps<'ol'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `activeStep` | `number` | — | 当前步骤索引（0-based） |
| `orientation?` | `StepperOrientation` | `'horizontal'` | 排列方向 |
| `hue?` | `Hue` | — | 强调色 |

### StepperItem

Extends: `React.ComponentProps<'li'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `step` | `number` | — | 步骤索引（0-based） |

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
| `activeStep` | `number` | Yes |
| `orientation` | `StepperOrientation` | Yes |
| `hue` | `Hue` | No |

#### `StepItemContextValue`

| Property | Type | Required |
| --- | --- | --- |
| `step` | `number` | Yes |
| `status` | `StepStatus` | Yes |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-orientation` | 排列方向（horizontal | vertical） |
| `data-status` | 步骤状态（complete | active | pending） |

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
  /** 当前步骤索引（0-based） */
  activeStep: number
  /** 排列方向 */
  orientation?: StepperOrientation
  /** 强调色 */
  hue?: Hue
}

interface StepperContextValue {
  activeStep: number
  orientation: StepperOrientation
  hue?: Hue
}

const StepperContext = React.createContext<StepperContextValue>({
  activeStep: 0,
  orientation: 'horizontal',
})

interface StepItemContextValue {
  step: number
  status: StepStatus
}

const StepItemContext = React.createContext<StepItemContextValue>({
  step: 0,
  status: 'pending',
})

export function Stepper({
  activeStep,
  orientation = 'horizontal',
  hue,
  className,
  ...props
}: StepperProps) {
  const ctx = React.useMemo(
    () => ({ activeStep, orientation, hue }),
    [activeStep, orientation, hue],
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

export interface StepperItemProps extends React.ComponentProps<'li'> {
  /** 步骤索引（0-based） */
  step: number
}

export function StepperItem({ step, className, ...props }: StepperItemProps) {
  const { activeStep, orientation } = React.useContext(StepperContext)
  const status: StepStatus =
    step < activeStep ? 'complete' : step === activeStep ? 'active' : 'pending'

  const ctx = React.useMemo(() => ({ step, status }), [step, status])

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
      : 'var(--glaze-periwinkle-700)'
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
  const { step, status } = React.useContext(StepItemContext)
  const theme = useTileTheme()

  const activeHex = hue
    ? HUE_PALETTES[hue][500]
    : theme.id !== 'white' && theme.id in HUE_PALETTES
      ? HUE_PALETTES[theme.id as Hue][500]
      : 'var(--glaze-periwinkle-500)'
  const doneHex = hue
    ? HUE_PALETTES[hue][700]
    : theme.id !== 'white' && theme.id in HUE_PALETTES
      ? HUE_PALETTES[theme.id as Hue][700]
      : 'var(--glaze-periwinkle-700)'

  return (
    <span
      data-slot="stepper-indicator"
      data-status={status}
      className={cn(
        'relative z-10 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-glaze-mono text-[12px] font-semibold tabular-nums',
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
      {children ?? (status === 'complete' ? <Check size={13} weight="bold" /> : step + 1)}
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
        'max-w-full truncate text-[14px] leading-5',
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
      className={cn('m-0 text-[12px] leading-relaxed', !isTinted && 'text-glaze-n600', className)}
      style={isTinted ? { color: theme.soft, ...style } : style}
      {...props}
    />
  )
}

/** 仅在步骤处于 complete 状态时显示的已选值摘要。 */
export function StepperSummary({ className, ...props }: React.ComponentProps<'div'>) {
  const { status } = React.useContext(StepItemContext)
  if (status !== 'complete') return null

  return (
    <div
      data-slot="stepper-summary"
      className={cn(
        'mt-1 inline-flex w-fit items-center rounded-full bg-glaze-n50 px-2.5 py-0.5 text-[12px] font-medium text-glaze-n700',
        className,
      )}
      {...props}
    />
  )
}
```
