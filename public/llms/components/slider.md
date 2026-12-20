# Slider (滑块)

> 单值或区间滑块。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/slider
```

- **Registry JSON**: `/r/slider.json`
- **Import Path**: `@/components/ui/slider`
- **Exports**: `Slider`, `SliderLabel`, `SliderValue`, `SliderControl`, `SliderTrack`, `SliderIndicator`, `SliderThumb`, `SliderMarks`, `SliderMark`
- **Base UI Primitive**: `@base-ui/react/slider` ([Base UI Docs](https://base-ui.com/react/components/slider))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- 在连续范围或刻度点（SliderMarks）内直观调节音量、预算、温度、阈值
- 支持单点或双滑块区间选择

| Alternative | When to Choose It Instead |
| --- | --- |
| [NumberField (数字输入框)](/llms/components/number-field.md) | 需要精确输入具体数值或大范围数值 |
| [Rating (星级评分)](/llms/components/rating.md) | 离散的 1–5 星评分 |

## Keyboard & Reduced Motion

| Key | Action |
| --- | --- |
| `← / → / ↑ / ↓` | 按步长调节滑块值 |
| `PageUp / PageDown` | 按大步长调节 |
| `Home / End` | 跳到范围最小值 / 最大值 |

## API Reference

### Slider

Extends: `React.ComponentProps<typeof BaseSlider.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `Hue \| 'ink'` | `'periwinkle'` | 已选区段的颜色 |

### SliderLabel

Extends: `React.ComponentProps<typeof BaseSlider.Label>`

Inherits standard Base UI / HTML element props.

### SliderValue

Extends: `React.ComponentProps<typeof BaseSlider.Value>`

Inherits standard Base UI / HTML element props.

### SliderControl

Extends: `React.ComponentProps<typeof BaseSlider.Control>`

Inherits standard Base UI / HTML element props.

### SliderTrack

Extends: `React.ComponentProps<typeof BaseSlider.Track>`

Inherits standard Base UI / HTML element props.

### SliderIndicator

Extends: `React.ComponentProps<typeof BaseSlider.Indicator>`

Inherits standard Base UI / HTML element props.

### SliderThumb

Extends: `React.ComponentProps<typeof BaseSlider.Thumb>`

Inherits standard Base UI / HTML element props.

### SliderMarks

Extends: `React.ComponentProps<'div'>`

Inherits standard Base UI / HTML element props.

### SliderMark

Extends: `React.ComponentProps<'button'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `active?` | `boolean` | `false` | 是否为当前激活刻度 |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-dragging` | 正在拖拽滑块 |
| `data-disabled` | 禁用状态 |

### CSS Variables

- `--slider-accent`

## Source Code

```tsx
import * as React from 'react'
import { Slider as BaseSlider } from '@base-ui/react/slider'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface SliderProps extends React.ComponentProps<typeof BaseSlider.Root> {
  /** 已选区段的颜色 */
  hue?: Hue | 'ink'
}

/** 滑块拇指的个数，由 value / defaultValue 是否为数组决定 */
const SliderThumbCountContext = React.createContext(1)

/**
 * 滑块根节点。不传 children 时只渲染 SliderControl；
 * 要加标签或数值时，把 SliderLabel、SliderValue 和 SliderControl 一起放进来。
 */
export function Slider({
  hue = 'periwinkle',
  className,
  style,
  children,
  ...props
}: SliderProps) {
  const current = props.value ?? props.defaultValue
  const thumbCount = Array.isArray(current) ? current.length : 1
  const vars = {
    '--slider-accent': hue === 'ink' ? 'var(--glaze-inverse)' : HUE_PALETTES[hue][500],
  } as React.CSSProperties

  return (
    <SliderThumbCountContext.Provider value={thumbCount}>
      <BaseSlider.Root
        data-slot="slider"
        className={cn('flex w-full flex-col gap-2', className)}
        style={
          typeof style === 'function'
            ? (state) => ({ ...vars, ...style(state) })
            : { ...vars, ...style }
        }
        {...props}
      >
        {children ?? <SliderControl />}
      </BaseSlider.Root>
    </SliderThumbCountContext.Provider>
  )
}

export function SliderLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseSlider.Label>) {
  return (
    <BaseSlider.Label
      data-slot="slider-label"
      className={cn('text-[14px] font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

/** 当前数值；children 传函数可自定义格式，如加单位。 */
export function SliderValue({
  className,
  ...props
}: React.ComponentProps<typeof BaseSlider.Value>) {
  return (
    <BaseSlider.Value
      data-slot="slider-value"
      className={cn(
        'font-glaze-display text-[14px] font-bold text-glaze-n900 tabular-nums',
        className,
      )}
      {...props}
    />
  )
}

/** 可拖动区域。不传 children 时渲染轨道、已选区段和拇指。 */
export function SliderControl({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseSlider.Control>) {
  const thumbCount = React.useContext(SliderThumbCountContext)
  return (
    <BaseSlider.Control
      data-slot="slider-control"
      className={cn('relative flex h-6 w-full touch-none items-center select-none', className)}
      {...props}
    >
      {children ?? (
        <SliderTrack>
          <SliderIndicator />
          {thumbCount > 1 ? (
            Array.from({ length: thumbCount }, (_, index) => (
              <SliderThumb key={index} index={index} />
            ))
          ) : (
            <SliderThumb />
          )}
        </SliderTrack>
      )}
    </BaseSlider.Control>
  )
}

export function SliderTrack({
  className,
  ...props
}: React.ComponentProps<typeof BaseSlider.Track>) {
  return (
    <BaseSlider.Track
      data-slot="slider-track"
      className={cn('relative h-2 w-full rounded-full bg-glaze-n100', className)}
      {...props}
    />
  )
}

/** 已选区段，颜色取 Slider 的 `hue`。 */
export function SliderIndicator({
  className,
  ...props
}: React.ComponentProps<typeof BaseSlider.Indicator>) {
  return (
    <BaseSlider.Indicator
      data-slot="slider-indicator"
      className={cn('h-full rounded-full bg-(--slider-accent)', className)}
      {...props}
    />
  )
}

export function SliderThumb({
  className,
  ...props
}: React.ComponentProps<typeof BaseSlider.Thumb>) {
  return (
    <BaseSlider.Thumb
      data-slot="slider-thumb"
      className={cn(
        'h-5 w-5 cursor-grab rounded-full border-2 border-glaze-n0 bg-glaze-inverse shadow-glaze-knob outline-none transition-[scale] duration-150 ease-[cubic-bezier(0.2,0,0,1)] hover:scale-110 active:scale-95 active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        className,
      )}
      {...props}
    />
  )
}

export function SliderMarks({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="slider-marks"
      className={cn(
        'flex items-center justify-between gap-2 pt-0.5 text-[12px] text-glaze-n600',
        className,
      )}
      {...props}
    />
  )
}

export interface SliderMarkProps extends React.ComponentProps<'button'> {
  /** 是否为当前激活刻度 */
  active?: boolean
}

/** 滑块下方的离散档位标签（如思考深度：快速 / 均衡 / 深度）。 */
export function SliderMark({ active = false, className, ...props }: SliderMarkProps) {
  return (
    <button
      type="button"
      data-slot="slider-mark"
      data-active={active ? '' : undefined}
      className={cn(
        'cursor-pointer rounded-full px-1.5 py-0.5 text-[12px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
        active ? 'font-bold text-glaze-n900' : 'font-medium text-glaze-n600 hover:text-glaze-n900',
        className,
      )}
      {...props}
    />
  )
}
```
