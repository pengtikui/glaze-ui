import * as React from 'react'
import { cn } from 'cn'
import type { Hue } from '@/lib/tokens'

export interface CountBadgeProps extends React.ComponentProps<'span'> {
  /** Number or short text in the badge */
  count: number | string
  /** Color; ink is inverse, neutral is a gray background */
  hue?: Hue | 'ink' | 'neutral'
}

const HUE_CLASSES: Record<Hue | 'ink' | 'neutral', string> = {
  ink: 'bg-glaze-inverse text-glaze-on-inverse',
  neutral: 'bg-glaze-n50 text-glaze-n700',
  // Text on solid fills is white in both color modes
  sky: 'bg-glaze-sky-700 text-glaze-on-inverse',
  mint: 'bg-glaze-mint-700 text-glaze-on-inverse',
  peach: 'bg-glaze-peach-700 text-glaze-on-inverse',
  lilac: 'bg-glaze-lilac-700 text-glaze-on-inverse',
  rose: 'bg-glaze-rose-700 text-glaze-on-inverse',
  lemon: 'bg-glaze-lemon-700 text-glaze-on-inverse',
  aqua: 'bg-glaze-aqua-700 text-glaze-on-inverse',
  periwinkle: 'bg-glaze-periwinkle-700 text-glaze-on-inverse',
  accent: 'bg-glaze-accent-700 text-glaze-on-inverse',
  coral: 'bg-glaze-coral-700 text-glaze-on-inverse',
}

export function CountBadge({ count, hue = 'coral', className, ...props }: CountBadgeProps) {
  return (
    <span
      data-slot="count-badge"
      dir="auto"
      className={cn(
        'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-medium tabular-nums',
        HUE_CLASSES[hue],
        className,
      )}
      {...props}
    >
      {count}
    </span>
  )
}
