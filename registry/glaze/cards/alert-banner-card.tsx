import { TriangleAlert } from 'kubai-icons-react/duotone'
import { Button } from '@/components/ui/button'
import { FeatureIcon, type FeatureIconProps } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface AlertBannerCardProps {
  title: string
  description?: string
  actionLabel: string
  onAction?: () => void
  icon?: FeatureIconProps['icon']
  tone?: TileTone
}

export function AlertBannerCard({
  title,
  description,
  actionLabel,
  onAction,
  icon,
  tone = 'coral',
}: AlertBannerCardProps) {
  const theme = TILE_THEMES[tone]
  const iconHue: Hue = tone in HUE_PALETTES ? (tone as Hue) : 'coral'
  return (
    <Tile
      size="w"
      tone={tone}
      className="flex-row items-center gap-5 sm:gap-6 px-7"
    >
      <FeatureIcon icon={icon ?? TriangleAlert} hue={iconHue} surface="solid" size="xl" />
      <span className="flex-1 min-w-0 flex flex-col gap-1.5">
        <span className="font-glaze-display text-[20px] sm:text-[22px] leading-7 font-extrabold">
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
