# Progress (进度条)

> 线形、环形和多段进度条。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/progress
```

- **Registry JSON**: `/r/progress.json`
- **Import Path**: `@/components/ui/progress`
- **Exports**: `Progress`, `ProgressTrack`, `ProgressIndicator`, `ProgressLabel`, `ProgressValue`, `ProgressRing`, `SegmentedProgress`
- **Base UI Primitive**: `@base-ui/react/progress` ([Base UI Docs](https://base-ui.com/react/components/progress))
- **NPM Dependencies**: `@base-ui/react`, `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tokens`

## When to Use & Alternatives

- 展示有明确起点和终点的任务进度（上传、构建、同步、导出），支持不确定加载态

| Alternative | When to Choose It Instead |
| --- | --- |
| [Meter (计量条)](/llms/components/meter.md) | 展示静态配额、容量占用或健康评分而非进行中任务 |
| [RadialChart (环形进度与仪表盘)](/llms/components/radial-chart.md) | 需要环形进度或仪表盘视觉表现 |
| [Skeleton (骨架屏)](/llms/components/skeleton.md) | 页面内容首次加载占位，不强调百分比 |

## Keyboard & Reduced Motion

- **Reduced Motion**: 系统开启减动效时自动取消过渡与脉冲动画

## API Reference

### Progress

Extends: `React.ComponentProps<typeof BaseProgress.Root>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hue?` | `ProgressHue` | — | 进度条颜色；不传时跟随所在卡片的主色 |
| `size?` | `ProgressSize` | `'md'` | 粗细：sm 6px、md 10px、lg 14px |

### ProgressTrack

Extends: `React.ComponentProps<typeof BaseProgress.Track>`

Inherits standard Base UI / HTML element props.

### ProgressIndicator

Extends: `React.ComponentProps<typeof BaseProgress.Indicator>`

Inherits standard Base UI / HTML element props.

### ProgressLabel

Extends: `React.ComponentProps<typeof BaseProgress.Label>`

Inherits standard Base UI / HTML element props.

### ProgressValue

Extends: `Omit<React.ComponentProps<typeof BaseProgress.Value>, 'children'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children?` | `React.ReactNode \| ((formattedValue: string \| null, value: number \| null) => React.ReactNode)` | — | 显示的文字；不传时显示百分比，进度不确定时显示「进行中」 |

### ProgressRing

Extends: `Omit<React.ComponentProps<typeof BaseProgress.Root>, 'children' | 'style'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `style?` | `React.CSSProperties` | — | — |
| `hue?` | `ProgressHue` | — | 圆环颜色；不传时跟随所在卡片的主色 |
| `size?` | `number` | `64` | 直径（px） |
| `strokeWidth?` | `number` | `7` | 圆环粗细（px） |
| `showValue?` | `boolean` | `false` | 在圆心显示百分比 |
| `children?` | `React.ReactNode` | — | 圆心内容，传了就不显示百分比 |

### SegmentedProgress

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `segments` | `SegmentedProgressSegment[]` | — | — |
| `size?` | `ProgressSize` | `'md'` | 粗细：sm 6px、md 10px、lg 14px |

### Supporting Types

#### `SegmentedProgressSegment`

| Property | Type | Required |
| --- | --- | --- |
| `value` | `number` | Yes |
| `color` | `string` | Yes |
| `label` | `string` | No |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-complete` | 进度达到 100% |
| `data-indeterminate` | 不确定进度态 |

### CSS Variables

- `--tile-track`
- `--tile-accent`

## Source Code

```tsx
import * as React from 'react'
import { Progress as BaseProgress } from '@base-ui/react/progress'
import { cn } from 'cn'
import type { Hue } from '@/lib/tokens'

export type ProgressHue = Hue | 'ink'
export type ProgressSize = 'sm' | 'md' | 'lg'

export interface ProgressProps extends React.ComponentProps<typeof BaseProgress.Root> {
  /** 进度条颜色；不传时跟随所在卡片的主色 */
  hue?: ProgressHue
  /** 粗细：sm 6px、md 10px、lg 14px */
  size?: ProgressSize
}

const INDICATOR_CLASSES: Record<ProgressHue, string> = {
  ink: 'bg-glaze-inverse',
  sky: 'bg-glaze-sky-500',
  mint: 'bg-glaze-mint-500',
  peach: 'bg-glaze-peach-500',
  lilac: 'bg-glaze-lilac-500',
  rose: 'bg-glaze-rose-500',
  lemon: 'bg-glaze-lemon-500',
  aqua: 'bg-glaze-aqua-500',
  periwinkle: 'bg-glaze-periwinkle-500',
  coral: 'bg-glaze-coral-500',
}

const STROKE_CLASSES: Record<ProgressHue, string> = {
  ink: 'stroke-glaze-inverse',
  sky: 'stroke-glaze-sky-500',
  mint: 'stroke-glaze-mint-500',
  peach: 'stroke-glaze-peach-500',
  lilac: 'stroke-glaze-lilac-500',
  rose: 'stroke-glaze-rose-500',
  lemon: 'stroke-glaze-lemon-500',
  aqua: 'stroke-glaze-aqua-500',
  periwinkle: 'stroke-glaze-periwinkle-500',
  coral: 'stroke-glaze-coral-500',
}

const TRACK_SIZES: Record<ProgressSize, string> = {
  sm: 'h-1.5',
  md: 'h-2.5',
  lg: 'h-3.5',
}

/** 默认颜色跟随外层 <Tile>：轨道 `--tile-track`，进度 `--tile-accent`；不在卡片里时用中性轨道和长春花色。 */
const TILE_TRACK = 'bg-[color:var(--tile-track,var(--glaze-track))]'
const TILE_ACCENT = 'bg-[color:var(--tile-accent,var(--glaze-periwinkle-500))]'

const ProgressContext = React.createContext<{ hue?: ProgressHue; size: ProgressSize }>({
  size: 'md',
})

/**
 * 线形进度条。`ProgressLabel`、`ProgressValue` 作为 children 放在进度条上方；
 * 改轨道或进度颜色可以在 `className` 里写 `*:data-[slot=progress-track]:bg-…`、`**:data-[slot=progress-indicator]:bg-…`。
 */
export function Progress({ hue, size = 'md', className, children, ...props }: ProgressProps) {
  return (
    <ProgressContext.Provider value={{ hue, size }}>
      <BaseProgress.Root
        data-slot="progress"
        className={cn('flex w-full flex-wrap items-center gap-x-3 gap-y-1.5', className)}
        {...props}
      >
        {children}
        <ProgressTrack>
          <ProgressIndicator />
        </ProgressTrack>
      </BaseProgress.Root>
    </ProgressContext.Provider>
  )
}

export function ProgressTrack({
  className,
  ...props
}: React.ComponentProps<typeof BaseProgress.Track>) {
  const { size } = React.useContext(ProgressContext)
  return (
    <BaseProgress.Track
      data-slot="progress-track"
      className={cn('w-full overflow-hidden rounded-full', TRACK_SIZES[size], TILE_TRACK, className)}
      {...props}
    />
  )
}

export function ProgressIndicator({
  className,
  ...props
}: React.ComponentProps<typeof BaseProgress.Indicator>) {
  const { hue } = React.useContext(ProgressContext)
  return (
    <BaseProgress.Indicator
      data-slot="progress-indicator"
      className={cn(
        'h-full rounded-full transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
        hue ? INDICATOR_CLASSES[hue] : TILE_ACCENT,
        className,
      )}
      {...props}
    />
  )
}

export function ProgressLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseProgress.Label>) {
  return (
    <BaseProgress.Label
      data-slot="progress-label"
      className={cn('text-[14px] font-semibold text-glaze-n900', className)}
      {...props}
    />
  )
}

export interface ProgressValueProps
  extends Omit<React.ComponentProps<typeof BaseProgress.Value>, 'children'> {
  /** 显示的文字；不传时显示百分比，进度不确定时显示「进行中」 */
  children?: React.ReactNode | ((formattedValue: string | null, value: number | null) => React.ReactNode)
}

export function ProgressValue({ className, children, ...props }: ProgressValueProps) {
  return (
    <BaseProgress.Value
      data-slot="progress-value"
      className={cn(
        'ms-auto font-glaze-display text-[14px] font-bold text-glaze-n900 tabular-nums',
        className,
      )}
      {...props}
    >
      {typeof children === 'function'
        ? children
        : children !== undefined
          ? () => children
          : (formatted) => (formatted === 'indeterminate' ? '进行中' : formatted)}
    </BaseProgress.Value>
  )
}

export interface ProgressRingProps
  extends Omit<React.ComponentProps<typeof BaseProgress.Root>, 'children' | 'style'> {
  style?: React.CSSProperties
  /** 圆环颜色；不传时跟随所在卡片的主色 */
  hue?: ProgressHue
  /** 直径（px） */
  size?: number
  /** 圆环粗细（px） */
  strokeWidth?: number
  /** 在圆心显示百分比 */
  showValue?: boolean
  /** 圆心内容，传了就不显示百分比 */
  children?: React.ReactNode
}

/** 环形进度。 */
export function ProgressRing({
  value,
  max = 100,
  hue,
  size = 64,
  strokeWidth = 7,
  showValue = false,
  className,
  style,
  children,
  ...props
}: ProgressRingProps) {
  const pct = value === null ? 0 : Math.min(100, Math.max(0, (value / max) * 100))
  const r = (size - strokeWidth) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (pct / 100) * circ

  return (
    <BaseProgress.Root
      data-slot="progress-ring"
      value={value}
      max={max}
      className={cn('relative inline-flex size-(--progress-ring-size) items-center justify-center', className)}
      style={{ '--progress-ring-size': `${size}px`, ...style } as React.CSSProperties}
      {...props}
    >
      <svg width={size} height={size} className="size-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <circle
          data-slot="progress-ring-track"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={strokeWidth}
          className="stroke-[color:var(--tile-track,var(--glaze-track))]"
        />
        <circle
          data-slot="progress-ring-indicator"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          className={cn(
            'transition-[stroke-dashoffset] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]',
            hue ? STROKE_CLASSES[hue] : 'stroke-[color:var(--tile-accent,var(--glaze-periwinkle-500))]',
          )}
        />
      </svg>
      {children !== undefined ? (
        <span className="absolute inset-0 flex items-center justify-center">{children}</span>
      ) : (
        showValue && (
          <BaseProgress.Value
            data-slot="progress-value"
            className={cn(
              'absolute font-glaze-display font-semibold tabular-nums',
              size >= 84 ? 'text-[17px]' : 'text-[12px]',
            )}
          >
            {() => `${Math.round(pct)}%`}
          </BaseProgress.Value>
        )
      )}
    </BaseProgress.Root>
  )
}

export interface SegmentedProgressSegment {
  value: number
  /** 这一段的颜色，CSS 颜色值 */
  color: string
  label?: string
}

export interface SegmentedProgressProps extends React.ComponentProps<'div'> {
  segments: SegmentedProgressSegment[]
  /** 粗细：sm 6px、md 10px、lg 14px */
  size?: ProgressSize
}

/** 多段进度条，各段按 value 占比分配宽度。 */
export function SegmentedProgress({
  segments,
  size = 'md',
  className,
  ...props
}: SegmentedProgressProps) {
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 100
  return (
    <div
      data-slot="segmented-progress"
      className={cn('flex w-full gap-1 overflow-hidden rounded-full', TRACK_SIZES[size], className)}
      {...props}
    >
      {segments.map((seg, i) => (
        <div
          key={i}
          data-slot="segmented-progress-segment"
          title={seg.label}
          className="h-full rounded-full transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${(seg.value / total) * 100}%`, backgroundColor: seg.color }}
        />
      ))}
    </div>
  )
}
```
