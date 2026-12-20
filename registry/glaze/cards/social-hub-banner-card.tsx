import * as React from 'react'
import { cn } from 'cn'
import { ArrowUpRight, Check, LinkSimple, MapPin, Plus, SealCheck } from '@phosphor-icons/react'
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
  /** 精选标签，如 `最新开源` */
  badge: string
  /** 精选标题 */
  title: string
  /** 精选说明 */
  subtitle: string
  /** 外部链接 */
  href?: string
}

export interface SocialHubBannerCardProps extends CardTileProps {
  /** 创作者姓名 */
  name: string
  /** 主账号 Handle */
  handle: string
  /** 个人简介 */
  bio: string
  /** 头像 URL */
  avatarSrc?: string
  /** 头像缩写 */
  initials: string
  /** 头像颜色 */
  avatarHue?: Hue
  /** 是否认证 */
  verified?: boolean
  /** 坐标 */
  location?: string
  /** 身份标签 */
  tags?: string[]
  /** 总体实时状态 */
  status?: Status
  /** 状态文案 */
  statusLabel?: string
  /** 全网总粉丝汇总 */
  totalAudience: string
  /** 近 30 日净增汇总 */
  audienceDelta?: string
  /** 分享链接 */
  profileUrl?: string
  /** 4–8 个平台矩阵卡片（支持 65 个国内外平台预设） */
  platforms: SocialHubPlatformItem[]
  /** 是否显示平台分类快速筛选胶囊 */
  showCategoryFilter?: boolean
  /** 可选底部精选作品/项目聚焦条 */
  featured?: SocialHubFeaturedLink
  /** 点击某个平台卡片回调 */
  onPlatformClick?: (item: SocialHubPlatformItem) => void
  /** 复制主页链接回调 */
  onShare?: (url: string) => void
  /** 关注切换回调 */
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
  avatarHue = 'periwinkle',
  verified = true,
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
  const shareUrl = profileUrl ?? `https://example.com/${handle.replace(/^@/, '')}`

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
              <span className="font-glaze-display text-[22px] leading-tight font-semibold">{name}</span>
              {verified && (
                <SealCheck
                  size={18}
                  weight="fill"
                  style={{ color: theme.dark ? theme.ink : HUE_PALETTES.sky[500] }}
                />
              )}
              <span className="font-glaze-mono text-[12px]" style={{ color: theme.soft }}>
                {handle}
              </span>
              <StatusPill status={status} size="sm">{statusLabel}</StatusPill>
            </div>

            <p className="m-0 max-w-2xl text-[14px] leading-relaxed" style={{ color: theme.soft }}>
              {bio}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {location && (
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-medium"
                  style={{ backgroundColor: surfaceBg, color: theme.soft }}
                >
                  <MapPin size={14} weight="fill" />
                  <span>{location}</span>
                </span>
              )}
              {tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-semibold"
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
            <span className="text-[12px] font-semibold" style={{ color: theme.soft }}>
              全网粉丝
            </span>
            <span className="font-glaze-display text-[22px] leading-none font-semibold tabular-nums">
              {totalAudience}
            </span>
            {audienceDelta && (
              <span
                className="rounded-full px-2 py-0.5 font-glaze-mono text-[12px] font-semibold"
                style={{
                  backgroundColor: theme.dark ? alpha(theme.ink, 16) : SEMANTIC_TOKENS.normal.pillBg,
                  color: theme.dark ? theme.ink : SEMANTIC_TOKENS.normal.ink,
                }}
              >
                {audienceDelta}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleFollowAll}
              aria-pressed={followingAll}
              className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[14px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
              style={{
                backgroundColor: followingAll ? surfaceBg : theme.ink,
                color: followingAll ? theme.ink : theme.onInk,
              }}
            >
              {followingAll ? <Check size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
              <span>{followingAll ? '已关注' : '全部关注'}</span>
            </button>

            <CopyButton
              value={shareUrl}
              label="分享"
              icon={<LinkSimple size={14} weight="bold" />}
              onCopied={onShare}
              size="md"
              className="h-10 gap-1.5 px-4 text-[14px]"
              style={{ backgroundColor: surfaceBg, color: theme.ink }}
            />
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
                className="cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold transition-colors glaze-focus"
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
              className="group flex min-w-0 cursor-pointer flex-col justify-between gap-3 rounded-overlay p-4 text-left transition-colors hover:brightness-[0.97] glaze-focus"
              style={{
                backgroundColor: theme.dark ? alpha(theme.ink, 8) : palette[50],
                color: theme.dark ? theme.ink : palette[900],
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <SocialPlatformBadge platform={item.platform} size="md" />
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-bold">{displayName}</div>
                    <div
                      className="truncate font-glaze-mono text-[12px]"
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
                  className={`inline-flex h-6.5 shrink-0 cursor-pointer items-center gap-0.5 rounded-full px-2.5 text-[12px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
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
                  {isFollowed ? <Check size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
                  <span>{isFollowed ? preset.defaultActiveActionLabel : preset.defaultActionLabel}</span>
                </button>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-glaze-display text-[32px] leading-none font-bold tracking-[-0.02em] tabular-nums">
                    {item.followers}
                  </span>
                  {item.delta && (
                    <span
                      className="font-glaze-mono text-[12px] font-semibold"
                      style={{ color: theme.dark ? alpha(theme.ink, 82) : SEMANTIC_TOKENS.normal.ink }}
                    >
                      {item.delta}
                    </span>
                  )}
                </div>

                {item.status && item.statusText && (
                  <span
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[12px] font-semibold"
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
              className="shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{ backgroundColor: theme.ink, color: theme.onInk }}
            >
              {featured.badge}
            </span>
            <div className="min-w-0">
              <div className="truncate text-[14px] font-semibold">{featured.title}</div>
              <div className="truncate text-[12px]" style={{ color: theme.soft }}>
                {featured.subtitle}
              </div>
            </div>
          </div>
          <ArrowUpRight size={16} weight="bold" className="shrink-0" style={{ color: theme.soft }} />
        </a>
      )}
    </Tile>
  )
}
