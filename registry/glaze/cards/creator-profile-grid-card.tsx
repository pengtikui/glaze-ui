import * as React from 'react'
import { ArrowUpRight, Check, MapPin, Plus, SealCheck, Sparkle } from '@phosphor-icons/react'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ItemIcon } from '@/components/ui/item-icon'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type Status, type TileTone, glass } from '@/lib/tokens'

export interface CreatorProfileGridTileItem {
  id: string
  platform: SocialPlatformId
  name?: string
  handle: string
  followers: string
  hue?: Hue
  href?: string
}

export interface CreatorProfileFeaturedLink {
  label: string
  title: string
  meta?: string
  href?: string
}

export interface CreatorProfileGridCardProps {
  /** 创作者姓名 / 昵称 */
  name: string
  /** Handle，如 @linmo.design */
  handle: string
  /** 个人简介 */
  bio: string
  /** 头像图片 URL */
  avatarSrc?: string
  /** 头像缩写 */
  initials: string
  /** 头像颜色 */
  avatarHue?: Hue
  /** 是否认证 */
  verified?: boolean
  /** 坐标 */
  location?: string
  /** 接单 / 在线状态 */
  status?: Status
  /** 状态胶囊文案 */
  statusLabel?: string
  /** 2×2 平台入口列表（最多 4 个） */
  tiles: CreatorProfileGridTileItem[]
  /** 底部精选作品 / 订阅入口条 */
  featured?: CreatorProfileFeaturedLink
  /** 点击平台入口或精选作品时的回调 */
  onNavigate?: (label: string, href?: string) => void
  /** 关注切换回调 */
  onFollowChange?: (following: boolean) => void
  /** 卡片色调 */
  tone?: TileTone
}

export function CreatorProfileGridCard({
  name,
  handle,
  bio,
  avatarSrc,
  initials,
  avatarHue = 'periwinkle',
  verified = true,
  location,
  status = 'normal',
  statusLabel = '开放合作',
  tiles,
  featured,
  onNavigate,
  onFollowChange,
  tone = 'white',
}: CreatorProfileGridCardProps) {
  const [following, setFollowing] = React.useState(false)
  const theme = TILE_THEMES[tone]

  const softSurface = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  const handleFollow = () => {
    const next = !following
    setFollowing(next)
    onFollowChange?.(next)
  }

  return (
    <Tile size="l" tone={tone} className="justify-between gap-4">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3.5">
            <Avatar hue={avatarHue} size="lg"><AvatarImage src={avatarSrc} alt={name} /><AvatarFallback>{initials}</AvatarFallback></Avatar>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate font-glaze-display text-[22px] leading-tight font-semibold">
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
              <div className="flex items-center gap-2 text-[12px]" style={{ color: theme.soft }}>
                <span className="truncate font-glaze-mono">{handle}</span>
                {location && (
                  <span className="inline-flex shrink-0 items-center gap-0.5">
                    <MapPin size={14} weight="fill" />
                    <span>{location}</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <StatusPill status={status} size="sm">{statusLabel}</StatusPill>
            <button
              type="button"
              onClick={handleFollow}
              aria-pressed={following}
              className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-3 text-[12px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
              style={{
                backgroundColor: following ? softSurface : theme.ink,
                color: following ? theme.ink : theme.onInk,
              }}
            >
              {following ? <Check size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
              <span>{following ? '已关注' : '关注'}</span>
            </button>
          </div>
        </div>

        <p className="m-0 line-clamp-2 text-[14px] leading-relaxed" style={{ color: theme.soft }}>
          {bio}
        </p>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-2.5">
        {tiles.slice(0, 4).map((item) => {
          const preset = getSocialPlatform(item.platform)
          const WatermarkIcon = preset.Icon
          const hue = item.hue ?? preset.hue
          const palette = HUE_PALETTES[hue]
          const displayName = item.name ?? preset.label

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onNavigate?.(displayName, item.href)
                if (item.href) {
                  window.open(item.href, '_blank', 'noopener,noreferrer')
                }
              }}
              className="group relative flex min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-overlay p-3.5 text-left transition-[transform,filter] duration-150 hover:brightness-[0.97] glaze-focus"
              style={{
                backgroundColor: theme.dark ? alpha(theme.ink, 10) : palette[100],
                color: theme.dark ? theme.ink : palette[900],
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -bottom-2 opacity-[0.07]"
                style={{ color: theme.dark ? theme.ink : palette[900] }}
              >
                <WatermarkIcon size={58} weight="fill" />
              </span>

              <div className="relative flex items-center justify-between gap-2">
                <SocialPlatformBadge platform={item.platform} size="sm" />
                <ArrowUpRight
                  size={14}
                  weight="bold"
                  className="shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{ color: theme.dark ? alpha(theme.ink, 75) : palette[700] }}
                />
              </div>

              <div className="relative mt-2 min-w-0">
                <div className="flex items-baseline justify-between gap-1.5">
                  <span className="truncate font-glaze-display text-[22px] leading-tight font-semibold tabular-nums">
                    {item.followers}
                  </span>
                  <span
                    className="truncate text-[12px] font-semibold"
                    style={{ color: theme.dark ? alpha(theme.ink, 80) : palette[700] }}
                  >
                    {displayName}
                  </span>
                </div>
                <div
                  className="truncate font-glaze-mono text-[12px]"
                  style={{ color: theme.dark ? alpha(theme.ink, 68) : palette[700] }}
                >
                  {item.handle}
                </div>
              </div>
            </button>
          )
        })}
      </div>

      {featured && (
        <button
          type="button"
          onClick={() => {
            onNavigate?.(featured.title, featured.href)
            if (featured.href) {
              window.open(featured.href, '_blank', 'noopener,noreferrer')
            }
          }}
          className="group flex w-full cursor-pointer items-center justify-between gap-3 rounded-full py-2 pr-3.5 pl-2.5 text-left transition-colors hover:brightness-[0.97] glaze-focus"
          style={{ backgroundColor: softSurface }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <ItemIcon hue="peach" size="sm" className="rounded-full">
              <Sparkle size={14} weight="fill" />
            </ItemIcon>
            <div className="flex min-w-0 items-baseline gap-2">
              <span className="shrink-0 text-[12px] font-semibold" style={{ color: theme.soft }}>
                {featured.label}
              </span>
              <span className="truncate text-[14px] font-bold" style={{ color: theme.ink }}>
                {featured.title}
              </span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {featured.meta && (
              <span className="hidden font-glaze-mono text-[12px] font-semibold sm:inline" style={{ color: theme.soft }}>
                {featured.meta}
              </span>
            )}
            <ArrowUpRight
              size={14}
              weight="bold"
              className="transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              style={{ color: theme.ink }}
            />
          </div>
        </button>
      )}
    </Tile>
  )
}
