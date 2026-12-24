import * as React from 'react'
import TriangleAlertIcon from 'kubai-icons-react/icons/triangle-alert'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface AlertBannerCardProps extends CardTileProps {
  title: string
  description?: string
  actionLabel: string
  onAction?: () => void
  icon?: React.ReactNode
  tone?: TileTone
}

export function AlertBannerCard({
  title,
  description,
  actionLabel,
  onAction,
  icon,
  tone = 'coral',
  size = 'w',
  className,
  ...props
}: AlertBannerCardProps) {
  const theme = TILE_THEMES[tone]
  const iconHue: Hue = tone in HUE_PALETTES ? (tone as Hue) : 'coral'
  return (
    <Tile
      size={size}
      tone={tone}
      className={cn('flex-row items-center gap-5 sm:gap-6 px-7', className)}
     data-slot="alert-banner-card" {...props}>
      <FeatureIcon hue={iconHue} surface="solid" size="2xl">{icon ?? <TriangleAlertIcon />}</FeatureIcon>
      <span className="flex-1 min-w-0 flex flex-col gap-1.5">
        <span className="font-glaze-display text-[22px] leading-7 font-semibold">
          {title}
        </span>
        {description && (
          <span className="text-[14px] leading-5.5" style={{ color: theme.soft }}>
            {description}
          </span>
        )}
      </span>
      <Button
        variant="dark-on-coral"
        onClick={onAction}
        style={{ backgroundColor: theme.ink, color: theme.dark ? theme.bg : theme.onInk }}
        className="shrink-0"
      >
        {actionLabel}
      </Button>
    </Tile>
  )
}
