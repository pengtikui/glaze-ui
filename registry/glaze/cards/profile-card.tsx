import * as React from 'react'
import { cn } from 'cn'
import { CheckIcon, LinkSimpleIcon, MapPinIcon, PlusIcon, SealCheckIcon } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { CopyButton } from '@/components/ui/copy-button'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import {
  alpha,
  glass,
  HUE_PALETTES,
  TILE_THEMES,
  type Hue,
  type Status,
} from '@/lib/tokens'

export interface ProfileStatItem {
  /** Metric label */
  label: string
  /** Metric value */
  value: string
}

export interface ProfileCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Name or creator display name */
  name: string
  /** Title or subtitle (business card mode) */
  role?: string
  /** Account handle (creator mode, e.g. `@pengtikui`) */
  handle?: string
  /** Bio */
  bio?: string
  /** Avatar image URL */
  avatarSrc?: string
  /** Avatar initials fallback */
  initials: string
  /** Avatar hue */
  avatarHue?: Hue
  /** Whether to show the verified badge */
  verified?: boolean
  /** Online or work status */
  status?: Status
  /** Status text (shows a status pill in the top-right corner when passed) */
  statusLabel?: string
  /** City or location */
  location?: string
  /** Identity tags (shows up to 3) */
  tags?: string[]
  /** Three stats at the bottom (business card mode) */
  stats?: ProfileStatItem[]
  /** Profile link copied by the share button; omit to hide the button */
  profileUrl?: string
  /** Follow state (controlled) */
  following?: boolean
  /** Default follow state */
  defaultFollowing?: boolean
  /** Called when follow is toggled (shows the follow button when passed) */
  onFollowChange?: (following: boolean) => void
  /** Called when the profile link is copied */
  onShare?: (url: string) => void
}

export function ProfileCard({
  name,
  role,
  handle,
  bio,
  avatarSrc,
  initials,
  avatarHue = 'accent',
  verified = false,
  status = 'normal',
  statusLabel,
  location,
  tags = [],
  stats,
  profileUrl,
  following: controlledFollowing,
  defaultFollowing = false,
  onFollowChange,
  onShare,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: ProfileCardProps) {
  const [innerFollowing, setInnerFollowing] = React.useState(defaultFollowing)
  const isFollowing = controlledFollowing ?? innerFollowing
  const theme = TILE_THEMES[tone]

  const showActions = Boolean(onFollowChange || profileUrl)

  const chipBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.68)

  const handleFollow = () => {
    const next = !isFollowing
    if (controlledFollowing === undefined) setInnerFollowing(next)
    onFollowChange?.(next)
  }

  const tall = size === 't'
  const actions = showActions ? (
    <div className={cn('flex shrink-0 items-center gap-1.5', tall && '*:flex-1 *:justify-center')}>
      {onFollowChange && (
        <button
          type="button"
          onClick={handleFollow}
          aria-pressed={isFollowing}
          className={`glaze-hit-area inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-3.5 text-xs font-medium whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: isFollowing ? chipBg : theme.ink,
            color: isFollowing ? theme.ink : theme.onInk,
          }}
        >
          {isFollowing ? <CheckIcon size={14} weight="bold" /> : <PlusIcon size={14} weight="bold" />}
          <span>{isFollowing ? '已关注' : '关注'}</span>
        </button>
      )}
      {profileUrl && (
        <CopyButton
          value={profileUrl}
          onCopied={onShare}
          title="复制主页链接"
          className="gap-1 px-3"
          style={{ backgroundColor: chipBg, color: theme.ink }}
        >
          <LinkSimpleIcon size={14} weight="bold" />
          分享
        </CopyButton>
      )}
    </div>
  ) : null

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="profile-card"
      className={cn('justify-between gap-3.5', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className={cn('flex min-w-0 gap-3', tall ? 'flex-col items-start' : 'items-center')}>
          <div className="relative shrink-0">
            <Avatar hue={avatarHue} size="lg">
              {avatarSrc && <AvatarImage src={avatarSrc} alt={name} />}
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            {!statusLabel && (
              <span
                className="absolute -right-0.5 -bottom-0.5 inline-flex items-center justify-center rounded-full p-0.5"
                style={{ backgroundColor: theme.bg }}
              >
                <StatusDot status={status} size="sm" mode={status === 'normal' ? 'ripple' : 'static'} />
              </span>
            )}
          </div>

          <div className="min-w-0 max-w-full">
            <div className="flex items-center gap-1.5">
              <span className="truncate font-glaze-display text-xl leading-tight font-semibold">
                {name}
              </span>
              {verified && (
                <SealCheckIcon
                  size={17}
                  weight="fill"
                  className="shrink-0"
                  style={{ color: theme.dark ? theme.ink : HUE_PALETTES.sky[500] }}
                />
              )}
            </div>
            {(handle || role) && (
              <div
                className={cn('truncate text-xs', handle && !role && 'font-glaze-mono')}
                style={{ color: theme.soft }}
              >
                {role && handle ? `${role} · ${handle}` : (role ?? handle)}
              </div>
            )}
          </div>
        </div>

        {actions && !tall ? (
          actions
        ) : statusLabel ? (
          <StatusPill status={status} size="sm">
            {statusLabel}
          </StatusPill>
        ) : null}
      </div>

      {bio && (
        <p className={cn('m-0 text-sm leading-relaxed', tall ? 'line-clamp-4' : 'line-clamp-2')} style={{ color: theme.ink }}>
          {bio}
        </p>
      )}

      {stats && stats.length > 0 ? (
        <div
          className="grid gap-3 rounded-inner px-4 py-2.5"
          style={{
            gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))`,
            backgroundColor: chipBg,
          }}
        >
          {stats.map((s) => (
            <div key={s.label} className="min-w-0">
              <div className="truncate text-xs" style={{ color: theme.soft }}>
                {s.label}
              </div>
              <div className="truncate font-glaze-display text-base font-semibold tabular-nums" style={{ color: theme.ink }}>
                {s.value}
              </div>
            </div>
          ))}
        </div>
      ) : (location || tags.length > 0) ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {location && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium"
              style={{ backgroundColor: chipBg, color: theme.soft }}
            >
              <MapPinIcon size={14} weight="fill" />
              <span>{location}</span>
            </span>
          )}
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
              style={{ backgroundColor: chipBg, color: theme.ink }}
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
      {tall && actions}
    </Tile>
  )
}
