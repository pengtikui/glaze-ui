import * as React from 'react'
import { cn } from 'cn'
import { ArrowUpRightIcon } from '@phosphor-icons/react'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, SEMANTIC_TOKENS, TILE_THEMES, type Status, type TileTone, glass } from '@/lib/tokens'

export interface SocialStatusCardProps extends CardTileProps<'s'> {
  /** Social platform preset (65 major platforms available) */
  platform?: SocialPlatformId
  /** Platform name override */
  platformName?: string
  /** Semantic status: normal online / error live / info listening / warning away / disabled offline */
  status?: Status
  /** Status pill text, e.g. Listening / Live / Coding */
  statusLabel: string
  /** Current activity title, e.g. Midnight City / Rebuilding the login page */
  activity: string
  /** Activity subtitle, e.g. M83 · Hurry Up, We're Dreaming */
  detail?: string
  /** Duration or viewer count, e.g. 24m so far / 1.4K watching; omit to hide it */
  elapsed?: string
  /** Custom icon override */
  icon?: React.ReactNode
  /** Turns the card into a link that opens in a new tab */
  href?: string
  /** Card tone */
  tone?: TileTone
}

export function SocialStatusCard({
  platform = 'spotify',
  platformName,
  status = 'normal',
  statusLabel,
  activity,
  detail,
  elapsed,
  icon,
  href,
  tone = 'mint',
  size = 's',
  className,
  ...props
}: SocialStatusCardProps) {
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)
  const sem = SEMANTIC_TOKENS[status]

  return (
    <Tile
      size={size}
      tone={tone}
      interactive={Boolean(href)}
      render={href ? <a href={href} target="_blank" rel="noreferrer" /> : undefined}
      className={cn('justify-between gap-3', className)}
      data-slot="social-status-card"
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <SocialPlatformBadge platform={platform} size="sm" icon={icon} />
          <span className="truncate text-xs font-medium" style={{ color: theme.soft }}>
            {platformName ?? preset.label}
          </span>
        </div>

        <span
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap"
          style={{
            backgroundColor:
              status === 'error'
                ? HUE_PALETTES.coral[500]
                : theme.dark
                  ? alpha(theme.ink, 16)
                  : theme.id === 'white'
                    ? sem.pillBg
                    : glass(0.72),
            color: status === 'error' ? 'var(--glaze-on-accent)' : theme.dark ? theme.ink : sem.ink,
          }}
        >
          <StatusDot status={status} size="sm" mode={status === 'disabled' ? 'static' : status === 'error' ? 'blink' : 'ripple'} style={{ color: status === 'error' ? 'var(--glaze-on-accent)' : undefined }} />
          <span>{statusLabel}</span>
        </span>
      </div>

      <div className="flex min-w-0 flex-col gap-1">
        <div className="line-clamp-2 font-glaze-display text-xl leading-snug font-semibold tracking-tight">
          {activity}
        </div>
        {detail && (
          <div className="truncate text-xs" style={{ color: theme.soft }}>
            {detail}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between gap-2">
        {elapsed && (
          <span className="truncate font-glaze-mono text-xs font-medium" style={{ color: theme.soft }}>
            {elapsed}
          </span>
        )}
        {href && <ArrowUpRightIcon size={15} weight="bold" className="ms-auto shrink-0" style={{ color: theme.ink }} />}
      </div>
    </Tile>
  )
}
