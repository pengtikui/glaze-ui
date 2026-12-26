import * as React from 'react'
import { cn } from 'cn'
import { ArrowUpRightIcon, BellIcon, BellRingingIcon, CheckIcon, PlusIcon, SealCheckIcon } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, SEMANTIC_TOKENS, TILE_THEMES, type Status, type TileTone, glass } from '@/lib/tokens'

export interface SocialFollowerCardProps extends CardTileProps {
  /** Platform preset; sets the icon, color and default verb */
  platform?: SocialPlatformId
  /** Platform name override (defaults to the preset name) */
  platformName?: string
  /** Account handle, e.g. @linmo_ui */
  handle: string
  /** Follower / subscriber count in large type, e.g. 42.8K */
  followers: string
  /** Follower unit label (defaults to the platform preset) */
  metricLabel?: string
  /** Recent growth tag, e.g. +1.2K */
  delta?: string
  /** Semantic status of the growth tag */
  deltaStatus?: Status
  /** Whether to show the verified badge */
  verified?: boolean
  /** Initial follow/subscribe state */
  defaultFollowing?: boolean
  /** Whether to show the notification bell button (suits YouTube / Bilibili / podcasts) */
  showBell?: boolean
  /** Optional 7-day mini bar growth values (0–100) */
  trendBars?: number[]
  /** Follow button text override */
  followLabel?: string
  /** Following button text override */
  followingLabel?: string
  /** Custom icon override */
  icon?: React.ReactNode
  /** External profile link */
  href?: string
  /** Called when follow is toggled */
  onFollowChange?: (following: boolean) => void
  /** Card tone */
  tone?: TileTone
}

export function SocialFollowerCard({
  platform = 'x',
  platformName,
  handle,
  followers,
  metricLabel,
  delta,
  deltaStatus = 'normal',
  verified = false,
  defaultFollowing = false,
  showBell = false,
  trendBars,
  followLabel,
  followingLabel,
  icon,
  href,
  onFollowChange,
  tone = 'white',
  size = 's',
  className,
  ...props
}: SocialFollowerCardProps) {
  const [following, setFollowing] = React.useState(defaultFollowing)
  const [bellOn, setBellOn] = React.useState(false)
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)
  const sem = SEMANTIC_TOKENS[deltaStatus]

  const actionText = following
    ? (followingLabel ?? preset.defaultActiveActionLabel)
    : (followLabel ?? preset.defaultActionLabel)

  const softBtnBg = theme.dark
    ? alpha(theme.ink, 16)
    : theme.id === 'white'
      ? 'var(--glaze-n50)'
      : glass(0.68)

  const toggleFollow = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    const next = !following
    setFollowing(next)
    if (!next) setBellOn(false)
    onFollowChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="social-follower-card" {...props}>
      <div className="flex items-start justify-between gap-2">
        <SocialPlatformBadge platform={platform} size="md" icon={icon} />

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={toggleFollow}
            aria-pressed={following}
            className={`glaze-hit-area inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-xs font-medium whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
            style={{
              backgroundColor: following ? softBtnBg : theme.ink,
              color: following ? theme.ink : theme.onInk,
            }}
          >
            {following ? <CheckIcon size={14} weight="bold" /> : <PlusIcon size={14} weight="bold" />}
            <span>{actionText}</span>
          </button>

          {showBell && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setBellOn((b) => !b)
              }}
              aria-pressed={bellOn}
              aria-label={bellOn ? '关闭更新提醒' : '开启更新提醒'}
              className={`glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full glaze-focus ${PRESS_CLASS}`}
              style={{
                backgroundColor: bellOn ? HUE_PALETTES.peach[500] : softBtnBg,
                color: bellOn ? 'var(--glaze-on-accent)' : theme.ink,
              }}
            >
              {bellOn ? <BellRingingIcon size={14} weight="fill" /> : <BellIcon size={14} weight="bold" />}
            </button>
          )}

          {href && !showBell && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`打开 ${platformName ?? preset.label}`}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full glaze-focus ${PRESS_CLASS}`}
              style={{ backgroundColor: softBtnBg, color: theme.ink }}
            >
              <ArrowUpRightIcon size={14} weight="bold" />
            </a>
          )}
        </div>
      </div>

      <div className="flex items-end justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-0.5">
          <div className="flex items-baseline gap-2">
            <span className="font-glaze-display text-3xl leading-10 font-bold tracking-tight tabular-nums">
              {followers}
            </span>
            {delta && (
              <span
                className="rounded-full px-2 py-0.5 font-glaze-mono text-xs font-medium whitespace-nowrap"
                style={{
                  backgroundColor: theme.dark ? alpha(theme.ink, 16) : sem.pillBg,
                  color: theme.dark ? theme.ink : sem.ink,
                }}
              >
                <bdi dir="ltr">{delta}</bdi>
              </span>
            )}
          </div>
          <span className="text-xs font-medium" style={{ color: theme.soft }}>
            {platformName ?? preset.label} · {metricLabel ?? preset.defaultMetricLabel}
          </span>
        </div>

        {trendBars && trendBars.length > 0 && (
          <div className="flex h-8 items-end gap-0.5 pb-0.5" aria-hidden="true">
            {trendBars.slice(0, 7).map((val, idx) => (
              <span
                key={idx}
                className="w-1.5 rounded-full"
                style={{
                  height: `${Math.max(20, Math.min(100, val))}%`,
                  backgroundColor:
                    idx === trendBars.length - 1
                      ? HUE_PALETTES[preset.hue][500]
                      : theme.dark
                        ? alpha(theme.ink, 22)
                        : HUE_PALETTES[preset.hue][100],
                }}
              />
            ))}
          </div>
        )}
      </div>

      <div className="flex min-w-0 items-center gap-1">
        <span className="truncate font-glaze-mono text-xs font-medium" style={{ color: theme.ink }}>
          {handle}
        </span>
        {verified && (
          <SealCheckIcon
            size={14}
            weight="fill"
            className="shrink-0"
            style={{ color: theme.dark ? theme.ink : HUE_PALETTES[preset.hue][500] }}
          />
        )}
      </div>
    </Tile>
  )
}
