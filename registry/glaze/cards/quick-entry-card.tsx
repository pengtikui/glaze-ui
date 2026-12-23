import * as React from 'react'
import { cn } from 'cn'
import { ArrowUpRight } from '@phosphor-icons/react'
import TerminalIcon from 'kubai-icons-react/icons/terminal'
import { FeatureIcon, type FeatureIconProps } from '@/components/ui/feature-icon'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, glass, HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface QuickEntryCardProps extends CardTileProps {
  /** Entry title */
  title: string
  /** Subtitle, domain or account handle */
  subtitle?: string
  /** Optional data pill at the bottom, e.g. `128K likes` / `4.6K Stars` */
  badge?: string
  /** Optional social platform preset (shows the brand badge and corner watermark when passed) */
  platform?: SocialPlatformId
  /** Custom icon: a Kubai icon component or an element */
  icon?: FeatureIconProps['icon']
}

export function QuickEntryCard({
  title,
  subtitle,
  badge,
  platform,
  icon,
  size = 's',
  tone = 'sky-dark',
  interactive = true,
  className,
  ...props
}: QuickEntryCardProps) {
  const theme = TILE_THEMES[tone]
  const iconHue: Hue = tone in HUE_PALETTES ? (tone as Hue) : 'sky'
  const preset = platform ? getSocialPlatform(platform) : null
  const WatermarkIcon = preset?.Icon

  const pillBg = theme.dark
    ? alpha(theme.ink, 16)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.78)

  return (
    <Tile
      size={size}
      tone={tone}
      interactive={interactive}
      data-slot="quick-entry-card"
      className={cn('justify-between gap-3', className)}
      {...props}
    >
      {WatermarkIcon && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-3 -bottom-3 opacity-[0.07]"
          style={{ color: theme.ink }}
        >
          <WatermarkIcon size={88} weight="fill" />
        </span>
      )}

      <span className="relative flex items-start justify-between gap-2">
        {platform ? (
          <SocialPlatformBadge
            platform={platform}
            size="lg"
            icon={React.isValidElement(icon) ? icon : undefined}
          />
        ) : (
          <FeatureIcon icon={icon ?? TerminalIcon} hue={iconHue} surface="tinted" />
        )}
        <span
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
          style={
            platform
              ? {
                  backgroundColor: theme.dark
                    ? alpha(theme.ink, 14)
                    : theme.id === 'white'
                      ? 'var(--glaze-n50)'
                      : glass(0.72),
                  color: theme.ink,
                }
              : undefined
          }
        >
          <ArrowUpRight size={platform ? 15 : 20} weight="bold" className="shrink-0" />
        </span>
      </span>

      <span className="relative flex min-w-0 flex-col gap-0.5">
        <span className={cn('truncate font-bold', badge ? 'font-glaze-display text-[17px] leading-snug font-semibold' : 'text-[22px]')}>
          {title}
        </span>
        {subtitle && (
          <span
            className={cn('truncate', platform ? 'font-glaze-mono text-[12px]' : 'text-[14px]')}
            style={{ color: theme.soft }}
          >
            {subtitle}
          </span>
        )}
      </span>

      {badge && (
        <div className="relative">
          <span
            className="inline-flex items-center rounded-full px-3 py-1 text-[12px] font-semibold"
            style={{ backgroundColor: pillBg, color: theme.ink }}
          >
            {badge}
          </span>
        </div>
      )}
    </Tile>
  )
}
