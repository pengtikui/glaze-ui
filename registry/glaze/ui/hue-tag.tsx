import * as React from 'react'
import { cn } from 'cn'
import type { Hue } from '@/lib/tokens'

export interface HueTagProps extends React.ComponentProps<'span'> {
  /** Color of the tag, unused by the neutral tone */
  hue?: Hue
  /** soft light background with dark text, solid solid fill with white text, neutral gray background */
  tone?: 'soft' | 'solid' | 'neutral'
  /** Padding and text size; md has larger text */
  size?: 'xs' | 'sm' | 'md'
}

const SOFT_CLASSES: Record<Hue, string> = {
  sky: 'bg-glaze-sky-100 text-glaze-sky-700',
  mint: 'bg-glaze-mint-100 text-glaze-mint-700',
  peach: 'bg-glaze-peach-100 text-glaze-peach-700',
  lilac: 'bg-glaze-lilac-100 text-glaze-lilac-700',
  rose: 'bg-glaze-rose-100 text-glaze-rose-700',
  lemon: 'bg-glaze-lemon-100 text-glaze-lemon-700',
  aqua: 'bg-glaze-aqua-100 text-glaze-aqua-700',
  periwinkle: 'bg-glaze-periwinkle-100 text-glaze-periwinkle-700',
  accent: 'bg-glaze-accent-100 text-glaze-accent-700',
  coral: 'bg-glaze-coral-100 text-glaze-coral-700',
}

const SOLID_CLASSES: Record<Hue, string> = {
  sky: 'bg-glaze-sky-700',
  mint: 'bg-glaze-mint-700',
  peach: 'bg-glaze-peach-700',
  lilac: 'bg-glaze-lilac-700',
  rose: 'bg-glaze-rose-700',
  lemon: 'bg-glaze-lemon-700',
  aqua: 'bg-glaze-aqua-700',
  periwinkle: 'bg-glaze-periwinkle-700',
  accent: 'bg-glaze-accent-700',
  coral: 'bg-glaze-coral-700',
}

const SIZE_CLASSES = {
  xs: 'px-2 py-0.5 text-xs',
  sm: 'px-2.5 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
}

export function HueTag({
  hue = 'accent',
  tone = 'soft',
  size = 'md',
  className,
  children,
  ...props
}: HueTagProps) {
  return (
    <span
      data-slot="hue-tag"
      data-hue={hue}
      data-tone={tone}
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-medium whitespace-nowrap select-none',
        SIZE_CLASSES[size],
        tone === 'neutral' && 'bg-glaze-n50 text-glaze-n700',
        tone === 'solid' && cn('text-glaze-on-inverse', SOLID_CLASSES[hue]),
        tone === 'soft' && SOFT_CLASSES[hue],
        className,
      )}
      {...props}
    >
      {typeof children === 'string' ? <bdi>{children}</bdi> : children}
    </span>
  )
}
