# Skeleton (骨架屏)

> 内容加载时的占位块，自动适配卡片底色。

## Installation (shadcn CLI)

```bash
npx shadcn@latest add @glaze/skeleton
```

- **Registry JSON**: `/r/skeleton.json`
- **Import Path**: `@/components/ui/skeleton`
- **Exports**: `Skeleton`, `SkeletonText`
- **NPM Dependencies**: `cn`
- **Registry Dependencies**: `@glaze/style`, `@glaze/tile`, `@glaze/tokens`

## When to Use & Alternatives

- 已知目标布局结构的异步加载占位，减少内容到达后的抖动
- 放在任意柔彩或深色 Tile 内自动适配占位底色

| Alternative | When to Choose It Instead |
| --- | --- |
| [Progress (进度条)](/llms/components/progress.md) | 可量化完成百分比的任务（上传、导入、导出） |
| [EmptyState (空状态)](/llms/components/empty-state.md) | 加载已完成但结果为空 |

## Keyboard & Reduced Motion

- **Reduced Motion**: 开启减动效时关闭 shimmer / pulse 闪烁，保持静态占位块

## API Reference

### Skeleton

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `SkeletonVariant` | `'pulse'` | 动效方式：pulse 呼吸闪烁，shimmer 扫光 |
| `shape?` | `SkeletonShape` | `'pill'` | 形状圆角：pill 胶囊、box 内圆角、circle 正圆、tile 卡片圆角 |

### SkeletonText

Extends: `React.ComponentProps<'div'>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `lines?` | `number` | `3` | 占位行数 |
| `variant?` | `SkeletonVariant` | `'pulse'` | 动效方式 |

### Data Attributes (Base UI State)

| Attribute | Description |
| --- | --- |
| `data-variant` | 动效方式（pulse | shimmer） |
| `data-shape` | 形状圆角（pill | box | circle | tile） |

## Source Code

```tsx
import * as React from 'react'
import { cn } from 'cn'
import { useTileTheme } from '@/components/ui/tile'
import { alpha } from '@/lib/tokens'

export type SkeletonVariant = 'pulse' | 'shimmer'
export type SkeletonShape = 'pill' | 'box' | 'circle' | 'tile'

export interface SkeletonProps extends React.ComponentProps<'div'> {
  /** 动效方式：pulse 呼吸闪烁，shimmer 扫光 */
  variant?: SkeletonVariant
  /** 形状圆角：pill 胶囊、box 内圆角、circle 正圆、tile 卡片圆角 */
  shape?: SkeletonShape
}

const SHAPE_CLASSES: Record<SkeletonShape, string> = {
  pill: 'rounded-full',
  box: 'rounded-inner',
  circle: 'aspect-square rounded-full',
  tile: 'rounded-tile',
}

export function Skeleton({
  variant = 'pulse',
  shape = 'pill',
  className,
  style,
  ...props
}: SkeletonProps) {
  const theme = useTileTheme()
  const isTintedTile = theme.id !== 'white'

  return (
    <div
      data-slot="skeleton"
      data-variant={variant}
      data-shape={shape}
      aria-hidden="true"
      className={cn(
        'relative overflow-hidden',
        !isTintedTile && 'bg-glaze-n100',
        variant === 'pulse' ? 'animate-pulse' : 'animate-glaze-skeleton',
        SHAPE_CLASSES[shape],
        className,
      )}
      style={
        isTintedTile
          ? { backgroundColor: alpha(theme.ink, theme.dark ? 14 : 10), ...style }
          : style
      }
      {...props}
    />
  )
}

export interface SkeletonTextProps extends React.ComponentProps<'div'> {
  /** 占位行数 */
  lines?: number
  /** 动效方式 */
  variant?: SkeletonVariant
}

/** 多行文字骨架占位，最后一行自动缩短。 */
export function SkeletonText({
  lines = 3,
  variant = 'pulse',
  className,
  ...props
}: SkeletonTextProps) {
  const count = Math.max(1, lines)
  return (
    <div
      data-slot="skeleton-text"
      aria-hidden="true"
      className={cn('flex w-full flex-col gap-2.5', className)}
      {...props}
    >
      {Array.from({ length: count }).map((_, index) => (
        <Skeleton
          key={index}
          variant={variant}
          className={cn('h-3.5', count > 1 && index === count - 1 ? 'w-3/5' : 'w-full')}
        />
      ))}
    </div>
  )
}
```
