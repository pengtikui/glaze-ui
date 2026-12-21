import { StatusDot } from '@/components/ui/status-dot'
import { cn } from 'cn'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, TILE_THEMES, type Status, type TileTone, glass } from '@/lib/tokens'

export interface SocialPresenceItem {
  id: string
  platform: SocialPlatformId
  platformName?: string
  handle: string
  status: Status
  statusText: string
  followers?: string
  href?: string
}

export interface SocialPresenceListCardProps extends CardTileProps {
  /** Card title */
  title?: string
  /** Overall availability status */
  overallStatus?: Status
  /** Overall status text */
  overallLabel?: string
  /** Live status entries per platform (65 platforms available, 4–5 recommended) */
  accounts: SocialPresenceItem[]
  /** Called when an entry is clicked */
  onAccountClick?: (item: SocialPresenceItem) => void
  /** Card tone */
  tone?: TileTone
}

export function SocialPresenceListCard({
  title = '平台状态',
  overallStatus = 'normal',
  overallLabel = '在线',
  accounts,
  onAccountClick,
  tone = 'white',
  size = 't',
  className,
  ...props
}: SocialPresenceListCardProps) {
  const theme = TILE_THEMES[tone]

  const rowBg = theme.dark
    ? alpha(theme.ink, 9)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.66)

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="social-presence-list-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate font-glaze-display text-[17px] font-semibold">{title}</span>
        <StatusPill status={overallStatus} size="sm">{overallLabel}</StatusPill>
      </div>

      <div className="flex flex-col gap-2">
        {accounts.slice(0, 5).map((acc) => {
          const preset = getSocialPlatform(acc.platform)

          return (
            <button
              key={acc.id}
              type="button"
              onClick={() => {
                onAccountClick?.(acc)
                if (acc.href) {
                  window.open(acc.href, '_blank', 'noopener,noreferrer')
                }
              }}
              className="flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-inner px-3 py-2.5 text-left transition-colors hover:brightness-[0.97] glaze-focus"
              style={{ backgroundColor: rowBg }}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <SocialPlatformBadge platform={acc.platform} size="sm" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="truncate text-[14px] font-bold" style={{ color: theme.ink }}>
                      {acc.platformName ?? preset.label}
                    </span>
                    <StatusDot
                      status={acc.status}
                      size="sm"
                      mode={acc.status === 'disabled' ? 'static' : acc.status === 'error' ? 'blink' : 'ripple'}
                    />
                  </div>
                  <div className="truncate text-[12px]" style={{ color: theme.soft }}>
                    {acc.statusText}
                  </div>
                </div>
              </div>

              <div className="shrink-0 text-right">
                {acc.followers && (
                  <div
                    className="font-glaze-mono text-[12px] font-semibold tabular-nums"
                    style={{ color: theme.ink }}
                  >
                    {acc.followers}
                  </div>
                )}
                <div className="max-w-[84px] truncate font-glaze-mono text-[12px]" style={{ color: theme.soft }}>
                  {acc.handle}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </Tile>
  )
}
