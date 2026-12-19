import { ArrowUpRight } from '@phosphor-icons/react'
import { TerminalIcon } from '@/components/icons/terminal'
import { FeatureIcon, type FeatureIconProps } from '@/components/ui/feature-icon'
import { Tile } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface QuickEntryCardProps {
  title: string
  subtitle?: string
  icon?: FeatureIconProps['icon']
  tone?: TileTone
  href?: string
  onClick?: () => void
}

export function QuickEntryCard({
  title,
  subtitle,
  icon,
  tone = 'sky-dark',
  href,
  onClick,
}: QuickEntryCardProps) {
  const theme = TILE_THEMES[tone]
  const iconHue: Hue = tone in HUE_PALETTES ? (tone as Hue) : 'sky'
  return (
    <Tile size="s" tone={tone} href={href} onClick={onClick} interactive>
      <span className="flex items-start justify-between gap-2">
        <FeatureIcon icon={icon ?? TerminalIcon} hue={iconHue} surface="tinted" />
        <ArrowUpRight size={20} weight="bold" className="shrink-0" />
      </span>
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="truncate text-[22px] font-bold">{title}</span>
        {subtitle && (
          <span className="truncate text-[14px]" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
      </span>
    </Tile>
  )
}
