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
