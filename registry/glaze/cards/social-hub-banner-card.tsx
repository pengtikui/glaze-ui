import * as React from 'react'
import { cn } from 'cn'
import { ArrowUpRightIcon, CheckIcon, LinkSimpleIcon, MapPinIcon, PlusIcon, SealCheckIcon } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { CopyButton } from '@/components/ui/copy-button'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import {
  getSocialPlatform,
  SocialPlatformBadge,
  type SocialPlatformCategory,
  type SocialPlatformId,
} from '@/lib/social'
import { alpha, HUE_PALETTES, SEMANTIC_TOKENS, TILE_THEMES, type Hue, type Status, glass } from '@/lib/tokens'

export interface SocialHubPlatformItem {
  id: string
  platform: SocialPlatformId
  name?: string
  handle: string
  followers: string
  delta?: string
  status?: Status
  statusText?: string
  hue?: Hue
  href?: string
}

export interface SocialHubFeaturedLink {
  /** Featured tag, e.g. `New open source` */
  badge: string
  /** Featured title */
  title: string
  /** Featured description */
  subtitle: string
  /** External link */
  href?: string
}

export interface SocialHubBannerCardProps extends CardTileProps {
  /** Creator name */
  name: string
  /** Main account handle */
  handle: string
  /** Bio */
  bio: string
  /** Avatar URL */
  avatarSrc?: string
  /** Avatar initials */
  initials: string
  /** Avatar color */
  avatarHue?: Hue
  /** Whether verified */
  verified?: boolean
  /** Location */
  location?: string
  /** Identity tags */
  tags?: string[]
  /** Overall live status */
  status?: Status
  /** Status text */
  statusLabel?: string
  /** Total followers across platforms */
  totalAudience: string
  /** Net growth over the last 30 days */
  audienceDelta?: string
  /** Link copied by the share button; omit to hide the button */
  profileUrl?: string
  /** 4–8 platform tiles (65 platform presets available) */
  platforms: SocialHubPlatformItem[]
  /** Whether to show the platform category filter pills */
  showCategoryFilter?: boolean
  /** Optional featured work/project strip at the bottom */
  featured?: SocialHubFeaturedLink
  /** Called when a platform tile is clicked */
  onPlatformClick?: (item: SocialHubPlatformItem) => void
  /** Called when the profile link is copied */
  onShare?: (url: string) => void
  /** Called when follow is toggled */
  onFollowChange?: (following: boolean) => void
}

const FILTER_LABELS: Record<'all' | SocialPlatformCategory, string> = {
  all: '全部',
  china: '国内',
  global: '海外',
  dev: '开发与设计',
  media: '影音与播客',
  creator: '专栏与主页',
}

export function SocialHubBannerCard({
  name,
  handle,
  bio,
  avatarSrc,
  initials,
  avatarHue = 'accent',
  verified = false,
  location,
  tags = [],
  status = 'normal',
  statusLabel = '在线',
  totalAudience,
  audienceDelta,
  profileUrl,
  platforms,
  showCategoryFilter = true,
  featured,
  onPlatformClick,
  onShare,
  onFollowChange,
  size = 'f',
  tone = 'white',
  className,
  ...props
}: SocialHubBannerCardProps) {
  const [followingAll, setFollowingAll] = React.useState(false)
  const [followedMap, setFollowedMap] = React.useState<Record<string, boolean>>({})
  const [activeCategory, setActiveCategory] = React.useState<'all' | SocialPlatformCategory>('all')
  const theme = TILE_THEMES[tone]

  const availableCategories = React.useMemo(() => {
    const set = new Set<SocialPlatformCategory>()
    for (const p of platforms) {
      set.add(getSocialPlatform(p.platform).category)
    }
    return ['all', ...Array.from(set)] as ('all' | SocialPlatformCategory)[]
  }, [platforms])

  const visiblePlatforms = React.useMemo(() => {
    if (activeCategory === 'all') return platforms.slice(0, 8)
    return platforms.filter((p) => getSocialPlatform(p.platform).category === activeCategory).slice(0, 8)
  }, [platforms, activeCategory])

  const surfaceBg = theme.dark
    ? alpha(theme.ink, 9)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  const handleFollowAll = () => {
    const next = !followingAll
    setFollowingAll(next)
    const nextMap: Record<string, boolean> = {}
    for (const p of platforms) nextMap[p.id] = next
    setFollowedMap(nextMap)
    onFollowChange?.(next)
  }

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="social-hub-banner-card"
      className={cn('gap-5', className)}
      {...props}
    >
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex min-w-0 items-start gap-4">
          <Avatar hue={avatarHue} size="lg"><AvatarImage src={avatarSrc} alt={name} /><AvatarFallback>{initials}</AvatarFallback></Avatar>
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-glaze-display text-xl leading-tight font-semibold">{name}</span>
              {verified && (
                <SealCheckIcon
                  size={18}
                  weight="fill"
                  style={{ color: theme.dark ? theme.ink : HUE_PALETTES.sky[500] }}
                />
              )}
              <span className="font-glaze-mono text-xs" style={{ color: theme.soft }}>
                {handle}
              </span>
              <StatusPill status={status} size="sm">{statusLabel}</StatusPill>
            </div>

            <p className="m-0 max-w-2xl text-sm leading-relaxed" style={{ color: theme.soft }}>
              {bio}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {location && (
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium"
                  style={{ backgroundColor: surfaceBg, color: theme.soft }}
                >
                  <MapPinIcon size={14} weight="fill" />
                  <span>{location}</span>
                </span>
              )}
              {tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium"
                  style={{ backgroundColor: surfaceBg, color: theme.ink }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3 lg:flex-nowrap">
          <div
            className="flex items-baseline gap-2 rounded-inner px-4 py-2.5"
            style={{ backgroundColor: surfaceBg }}
          >
            <span className="text-xs font-medium" style={{ color: theme.soft }}>
              全网粉丝
            </span>
            <span className="font-glaze-display text-xl leading-none font-semibold tabular-nums">
              {totalAudience}
            </span>
            {audienceDelta && (
              <span
                className="rounded-full px-2 py-0.5 font-glaze-mono text-xs font-medium"
                style={{
                  backgroundColor: theme.dark ? alpha(theme.ink, 16) : SEMANTIC_TOKENS.normal.pillBg,
                  color: theme.dark ? theme.ink : SEMANTIC_TOKENS.normal.ink,
                }}
              >
                <bdi dir="ltr">{audienceDelta}</bdi>
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleFollowAll}
              aria-pressed={followingAll}
              className={`glaze-hit-area inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
              style={{
                backgroundColor: followingAll ? surfaceBg : theme.ink,
                color: followingAll ? theme.ink : theme.onInk,
              }}
            >
              {followingAll ? <CheckIcon size={14} weight="bold" /> : <PlusIcon size={14} weight="bold" />}
              <span>{followingAll ? '已关注' : '全部关注'}</span>
            </button>

            {profileUrl && (
              <CopyButton
                value={profileUrl}
                onCopied={onShare}
                size="md"
                className="h-10 gap-1.5 px-4 text-sm"
                style={{ backgroundColor: surfaceBg, color: theme.ink }}
              >
                <LinkSimpleIcon size={14} weight="bold" />
                分享
              </CopyButton>
            )}
          </div>
        </div>
      </div>

      {showCategoryFilter && availableCategories.length > 2 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {availableCategories.map((cat) => {
            const active = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className="cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors glaze-focus"
                style={{
                  backgroundColor: active
                    ? theme.ink
                    : surfaceBg,
                  color: active
                    ? theme.onInk
                    : theme.soft,
                }}
              >
                {FILTER_LABELS[cat]}
              </button>
            )
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {visiblePlatforms.map((item) => {
          const preset = getSocialPlatform(item.platform)
          const hue = item.hue ?? preset.hue
          const palette = HUE_PALETTES[hue]
          const statusObj = item.status ? SEMANTIC_TOKENS[item.status] : null
          const displayName = item.name ?? preset.label
          const isFollowed = Boolean(followedMap[item.id])

          return (
            <div
              key={item.id}
              onClick={() => {
                onPlatformClick?.(item)
                if (item.href) {
                  window.open(item.href, '_blank', 'noopener,noreferrer')
                }
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onPlatformClick?.(item)
                  if (item.href) window.open(item.href, '_blank', 'noopener,noreferrer')
                }
              }}
              className="group flex min-w-0 cursor-pointer flex-col justify-between gap-3 rounded-overlay p-4 text-start transition-colors hover:brightness-[0.97] glaze-focus"
              style={{
                backgroundColor: theme.dark ? alpha(theme.ink, 8) : palette[50],
                color: theme.dark ? theme.ink : palette[900],
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <SocialPlatformBadge platform={item.platform} size="md" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">{displayName}</div>
                    <div
                      className="truncate font-glaze-mono text-xs"
                      style={{ color: theme.dark ? alpha(theme.ink, 68) : palette[700] }}
                    >
                      {item.handle}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    setFollowedMap((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                  }}
                  aria-pressed={isFollowed}
                  className={`glaze-hit-area inline-flex h-6.5 shrink-0 cursor-pointer items-center gap-0.5 rounded-full px-2.5 text-xs font-medium whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
                  style={{
                    backgroundColor: isFollowed
                      ? theme.dark
                        ? alpha(theme.ink, 18)
                        : glass(0.85)
                      : theme.dark
                        ? theme.ink
                        : palette[900],
                    color: isFollowed
                      ? theme.dark
                        ? theme.ink
                        : palette[900]
                      : theme.onInk,
                  }}
                >
                  {isFollowed ? <CheckIcon size={14} weight="bold" /> : <PlusIcon size={14} weight="bold" />}
                  <span>{isFollowed ? preset.defaultActiveActionLabel : preset.defaultActionLabel}</span>
                </button>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-glaze-display text-3xl leading-none font-bold tracking-tight tabular-nums">
                    {item.followers}
                  </span>
                  {item.delta && (
                    <span
                      className="font-glaze-mono text-xs font-medium"
                      style={{ color: theme.dark ? alpha(theme.ink, 82) : SEMANTIC_TOKENS.normal.ink }}
                    >
                      <bdi dir="ltr">{item.delta}</bdi>
                    </span>
                  )}
                </div>

                {item.status && item.statusText && (
                  <span
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
                    style={{
                      backgroundColor: theme.dark ? alpha(theme.ink, 14) : glass(0.82),
                      color: theme.dark ? theme.ink : (statusObj?.ink ?? palette[700]),
                    }}
                  >
                    <StatusDot
                      status={item.status}
                      size="sm"
                      mode={item.status === 'disabled' ? 'static' : item.status === 'error' ? 'blink' : 'ripple'}
                    />
                    <span>{item.statusText}</span>
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {featured && (
        <a
          href={featured.href ?? '#'}
          target={featured.href ? '_blank' : undefined}
          rel={featured.href ? 'noopener noreferrer' : undefined}
          className="flex items-center justify-between gap-3 rounded-inner px-4 py-3 transition-transform duration-200 hover:-translate-y-0.5 glaze-focus"
          style={{
            backgroundColor: theme.dark
              ? alpha(theme.ink, 12)
              : theme.id === 'white'
                ? 'var(--glaze-n25)'
                : glass(0.74),
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="shrink-0 rounded-full px-2.5 py-0.5 text-2xs font-medium"
              style={{ backgroundColor: theme.ink, color: theme.onInk }}
            >
              {featured.badge}
            </span>
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{featured.title}</div>
              <div className="truncate text-xs" style={{ color: theme.soft }}>
                {featured.subtitle}
              </div>
            </div>
          </div>
          <ArrowUpRightIcon size={16} weight="bold" className="shrink-0" style={{ color: theme.soft }} />
        </a>
      )}
    </Tile>
  )
}
