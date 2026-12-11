import * as React from 'react'
import { Check, LinkSimple, MapPin, Plus, SealCheck } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type Status, type TileTone, glass } from '@/lib/tokens'

export interface SocialBioBannerCardProps {
  /** 创作者展示名 */
  name: string
  /** 主账号 Handle，如 @pengtikui */
  handle: string
  /** 一句话个人简介 */
  bio: string
  /** 头像图片 URL（可选） */
  avatarSrc?: string
  /** 头像缩写回退字符 */
  initials: string
  /** 头像颜色 */
  avatarHue?: Hue
  /** 是否展示认证徽章 */
  verified?: boolean
  /** 在线状态 */
  status?: Status
  /** 所在城市或坐标 */
  location?: string
  /** 身份标签列表（最多展示 3 个） */
  tags?: string[]
  /** 个人主页链接（用于复制分享） */
  profileUrl?: string
  /** 初始关注态 */
  defaultFollowing?: boolean
  /** 关注回调 */
  onFollowChange?: (following: boolean) => void
  /** 复制链接回调 */
  onShare?: (url: string) => void
  /** 卡片色调 */
  tone?: TileTone
}

export function SocialBioBannerCard({
  name,
  handle,
  bio,
  avatarSrc,
  initials,
  avatarHue = 'periwinkle',
  verified = true,
  status = 'normal',
  location,
  tags = [],
  profileUrl,
  defaultFollowing = false,
  onFollowChange,
  onShare,
  tone = 'white',
}: SocialBioBannerCardProps) {
  const [following, setFollowing] = React.useState(defaultFollowing)
  const [copied, setCopied] = React.useState(false)
  const theme = TILE_THEMES[tone]

  const chipBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.68)

  const handleFollow = () => {
    const next = !following
    setFollowing(next)
    onFollowChange?.(next)
  }

  const handleCopyLink = () => {
    const url = profileUrl ?? `https://example.com/${handle.replace(/^@/, '')}`
    navigator.clipboard?.writeText(url).catch(() => {})
    setCopied(true)
    onShare?.(url)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <Tile size="w" tone={tone} className="justify-between gap-4">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <div className="relative shrink-0">
            <Avatar hue={avatarHue} size="lg"><AvatarImage src={avatarSrc} alt={name} /><AvatarFallback>{initials}</AvatarFallback></Avatar>
            <span
              className="absolute -right-0.5 -bottom-0.5 inline-flex items-center justify-center rounded-full p-0.5"
              style={{ backgroundColor: theme.bg }}
            >
              <StatusDot status={status} size="sm" mode={status === 'normal' ? 'ripple' : 'static'} />
            </span>
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate font-glaze-display text-[20px] leading-tight font-extrabold">
                {name}
              </span>
              {verified && (
                <SealCheck
                  size={17}
                  weight="fill"
                  className="shrink-0"
                  style={{ color: theme.dark ? theme.ink : HUE_PALETTES.sky[500] }}
                />
              )}
            </div>
            <div className="truncate font-glaze-mono text-[12px]" style={{ color: theme.soft }}>
              {handle}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={handleFollow}
            aria-pressed={following}
            className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-3.5 text-[12px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
            style={{
              backgroundColor: following ? chipBg : theme.ink,
              color: following ? theme.ink : theme.onInk,
            }}
          >
            {following ? <Check size={13} weight="bold" /> : <Plus size={13} weight="bold" />}
            <span>{following ? '已关注' : '关注'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="复制主页链接"
            className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-3 text-[12px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
            style={{ backgroundColor: chipBg, color: theme.ink }}
          >
            {copied ? <Check size={13} weight="bold" /> : <LinkSimple size={13} weight="bold" />}
            <span>{copied ? '已复制' : '分享'}</span>
          </button>
        </div>
      </div>

      <p className="m-0 line-clamp-2 text-[13.5px] leading-relaxed" style={{ color: theme.ink }}>
        {bio}
      </p>

      <div className="flex flex-wrap items-center gap-1.5">
        {location && (
          <span
            className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11.5px] font-medium"
            style={{ backgroundColor: chipBg, color: theme.soft }}
          >
            <MapPin size={12} weight="fill" />
            <span>{location}</span>
          </span>
        )}
        {tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold"
            style={{ backgroundColor: chipBg, color: theme.ink }}
          >
            {tag}
          </span>
        ))}
      </div>
    </Tile>
  )
}
