import * as React from 'react'
import { Check, LinkSimple, MapPin, Plus, SealCheck } from '@phosphor-icons/react'
import { Avatar } from '@/components/ui/avatar'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import {
  getSocialPlatform,
  SocialPlatformBadge,
  type SocialPlatformCategory,
  type SocialPlatformId,
} from '@/lib/social'
import { HUE_PALETTES, SEMANTIC_TOKENS, TILE_THEMES, type Hue, type Status, type TileTone } from '@/lib/tokens'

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

export interface SocialHubBannerCardProps {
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
  /** 头像色相 */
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
  /** 点击某个平台卡片回调 */
  onPlatformClick?: (item: SocialHubPlatformItem) => void
  /** 复制主页链接回调 */
  onShare?: (url: string) => void
  /** 关注切换回调 */
  onFollowChange?: (following: boolean) => void
  /** 卡片色调 */
  tone?: TileTone
}

const FILTER_LABELS: Record<'all' | SocialPlatformCategory, string> = {
  all: '全部平台',
  china: '国内平台',
  global: '国际社交',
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
  statusLabel = '在线创作中',
  totalAudience,
  audienceDelta,
  profileUrl,
  platforms,
  showCategoryFilter = true,
  onPlatformClick,
  onShare,
  onFollowChange,
  tone = 'white',
}: SocialHubBannerCardProps) {
  const [followingAll, setFollowingAll] = React.useState(false)
  const [followedMap, setFollowedMap] = React.useState<Record<string, boolean>>({})
  const [copied, setCopied] = React.useState(false)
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
    ? 'rgba(255,255,255,0.09)'
    : theme.bg === '#FFFFFF'
      ? '#F6F7F9'
      : 'rgba(255,255,255,0.72)'

  const handleFollowAll = () => {
    const next = !followingAll
    setFollowingAll(next)
    const nextMap: Record<string, boolean> = {}
    for (const p of platforms) nextMap[p.id] = next
    setFollowedMap(nextMap)
    onFollowChange?.(next)
  }

  const handleShare = () => {
    const url = profileUrl ?? `https://glaze.bio/${handle.replace(/^@/, '')}`
    navigator.clipboard?.writeText(url).catch(() => {})
    setCopied(true)
    onShare?.(url)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <Tile size="f" tone={tone} className="gap-5">
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex min-w-0 items-start gap-4">
          <Avatar src={avatarSrc} alt={name} fallback={initials} hue={avatarHue} size="lg" />
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-glaze-display text-[22px] leading-tight font-extrabold">{name}</span>
              {verified && (
                <SealCheck
                  size={18}
                  weight="fill"
                  style={{ color: theme.dark ? '#FFFFFF' : HUE_PALETTES.sky[500] }}
                />
              )}
              <span className="font-glaze-mono text-[12.5px]" style={{ color: theme.soft }}>
                {handle}
              </span>
              <StatusPill status={status} label={statusLabel} size="sm" />
            </div>

            <p className="m-0 max-w-2xl text-[13.5px] leading-relaxed" style={{ color: theme.soft }}>
              {bio}
            </p>

            <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
              {location && (
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11.5px] font-medium"
                  style={{ backgroundColor: surfaceBg, color: theme.soft }}
                >
                  <MapPin size={12} weight="fill" />
                  <span>{location}</span>
                </span>
              )}
              {tags.slice(0, 4).map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold"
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
            <span className="text-[11.5px] font-semibold" style={{ color: theme.soft }}>
              全网触达
            </span>
            <span className="font-glaze-display text-[24px] leading-none font-extrabold tabular-nums">
              {totalAudience}
            </span>
            {audienceDelta && (
              <span
                className="rounded-full px-2 py-0.5 font-glaze-mono text-[10.5px] font-bold"
                style={{
                  backgroundColor: theme.dark ? 'rgba(255,255,255,0.16)' : SEMANTIC_TOKENS.normal.pillBg,
                  color: theme.dark ? '#FFFFFF' : SEMANTIC_TOKENS.normal.ink,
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
              className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
              style={{
                backgroundColor: followingAll ? surfaceBg : theme.dark ? '#FFFFFF' : theme.ink,
                color: followingAll ? theme.ink : theme.dark ? '#1B1F27' : '#FFFFFF',
              }}
            >
              {followingAll ? <Check size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
              <span>{followingAll ? '已全网关注' : '一键关注'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className={`inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
              style={{ backgroundColor: surfaceBg, color: theme.ink }}
            >
              {copied ? <Check size={14} weight="bold" /> : <LinkSimple size={14} weight="bold" />}
              <span>{copied ? '已复制链接' : '分享主页'}</span>
            </button>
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
                    ? theme.dark
                      ? '#FFFFFF'
                      : theme.ink
                    : surfaceBg,
                  color: active
                    ? theme.dark
                      ? '#1B1F27'
                      : '#FFFFFF'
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
                backgroundColor: theme.dark ? 'rgba(255,255,255,0.08)' : palette[50],
                color: theme.dark ? '#FFFFFF' : palette[900],
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2.5">
                  <SocialPlatformBadge platform={item.platform} size="md" />
                  <div className="min-w-0">
                    <div className="truncate text-[14px] font-bold">{displayName}</div>
                    <div
                      className="truncate font-glaze-mono text-[11px]"
                      style={{ color: theme.dark ? 'rgba(255,255,255,0.68)' : palette[700] }}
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
                  className={`inline-flex h-6.5 shrink-0 cursor-pointer items-center gap-0.5 rounded-full px-2.5 text-[10.5px] font-bold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
                  style={{
                    backgroundColor: isFollowed
                      ? theme.dark
                        ? 'rgba(255,255,255,0.18)'
                        : 'rgba(255,255,255,0.85)'
                      : theme.dark
                        ? '#FFFFFF'
                        : palette[900],
                    color: isFollowed
                      ? theme.dark
                        ? '#FFFFFF'
                        : palette[900]
                      : theme.dark
                        ? '#1B1F27'
                        : '#FFFFFF',
                  }}
                >
                  {isFollowed ? <Check size={10} weight="bold" /> : <Plus size={10} weight="bold" />}
                  <span>{isFollowed ? preset.defaultActiveActionLabel : preset.defaultActionLabel}</span>
                </button>
              </div>

              <div className="flex items-end justify-between gap-2">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-glaze-display text-[26px] leading-none font-extrabold tracking-[-0.02em] tabular-nums">
                    {item.followers}
                  </span>
                  {item.delta && (
                    <span
                      className="font-glaze-mono text-[11px] font-bold"
                      style={{ color: theme.dark ? 'rgba(255,255,255,0.82)' : SEMANTIC_TOKENS.normal.ink }}
                    >
                      {item.delta}
                    </span>
                  )}
                </div>

                {item.status && item.statusText && (
                  <span
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold"
                    style={{
                      backgroundColor: theme.dark ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.82)',
                      color: theme.dark ? '#FFFFFF' : (statusObj?.ink ?? palette[700]),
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
    </Tile>
  )
}
