import * as React from 'react'
import { cn } from 'cn'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'
import { useTileTheme } from '@/components/ui/tile'

export interface ItemIconProps extends React.ComponentProps<'span'> {
  /** Color; switches to a translucent white background on dark cards */
  hue?: Hue | 'neutral'
  /** Size: sm 32px, md 40px (backplate side) */
  size?: 'sm' | 'md'
  /** Background of the enclosing card; reads the tone of the outer <Tile> by default */
  onTone?: TileTone
}

/**
 * Small icon backplate for list rows and next to titles; holds a 14–20px Phosphor icon or one or two characters.
 * 14px corner radius by default; change it with `rounded-icon`, `rounded-full` etc. in `className`.
 * Use FeatureIcon for large icons such as card header icons and feature entries.
 */
export function ItemIcon({
  hue = 'sky',
  size = 'md',
  onTone,
  className,
  style,
  ...props
}: ItemIconProps) {
  const tileTheme = useTileTheme()
  const theme = onTone ? TILE_THEMES[onTone] : tileTheme

  const [bg, fg] = theme.dark
    ? [theme.track, theme.ink]
    : hue === 'neutral'
      ? [theme.id === 'white' ? 'var(--glaze-n50)' : glass(0.68), theme.ink]
      : [
          HUE_PALETTES[hue][100] === theme.bg ? glass(0.68) : HUE_PALETTES[hue][100],
          HUE_PALETTES[hue][700],
        ]

  return (
    <span
      data-slot="item-icon"
      data-item-icon=""
      className={cn(
        'relative inline-flex shrink-0 items-center justify-center rounded-control bg-(--item-icon-bg) text-(--item-icon-fg)',
        size === 'sm' && 'h-8 w-8 text-[15px]',
        size === 'md' && 'h-10 w-10 text-[17px]',
        className,
      )}
      style={{ '--item-icon-bg': bg, '--item-icon-fg': fg, ...style } as React.CSSProperties}
      {...props}
    />
  )
}
