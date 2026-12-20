import * as React from 'react'
import { cn } from 'cn'
import { Check, LinkSimple, MapPin, Plus, SealCheck } from '@phosphor-icons/react'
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
  /** 指标标签 */
  label: string
  /** 指标数值 */
  value: string
}

export interface ProfileCardProps extends CardTileProps {
  /** 姓名或创作者展示名 */
  name: string
  /** 职位或副标题（职场名片模式） */
  role?: string
  /** 账号 Handle（创作者简介模式，如 `@pengtikui`） */
  handle?: string
  /** 个人简介正文 */
  bio?: string
  /** 头像图片 URL */
  avatarSrc?: string
  /** 头像缩写回退字符 */
  initials: string
  /** 头像色系 */
  avatarHue?: Hue
  /** 是否显示认证徽章 */
  verified?: boolean
  /** 在线或工作状态 */
  status?: Status
  /** 状态文本（传入后在右上角展示状态胶囊） */
  statusLabel?: string
  /** 所在城市或坐标 */
  location?: string
  /** 身份标签列表（最多展示 3 个） */
  tags?: string[]
  /** 底部 3 栏数据指标（职场名片模式） */
  stats?: ProfileStatItem[]
  /** 个人主页链接（用于分享复制） */
  profileUrl?: string
  /** 受控关注状态 */
  following?: boolean
  /** 默认关注状态 */
  defaultFollowing?: boolean
  /** 关注状态切换回调（传入后展示关注按钮） */
  onFollowChange?: (following: boolean) => void
  /** 复制主页链接回调 */
  onShare?: (url: string) => void
}

export function ProfileCard({
  name,
  role,
  handle,
  bio,
  avatarSrc,
  initials,
  avatarHue = 'periwinkle',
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

  const shareUrl = profileUrl ?? (handle ? `https://example.com/${handle.replace(/^@/, '')}` : undefined)
  const showActions = Boolean(onFollowChange || shareUrl)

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

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="profile-card"
      className={cn('justify-between gap-3.5', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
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

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="truncate font-glaze-display text-[20px] leading-tight font-semibold">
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
            {(handle || role) && (
              <div
                className={cn('truncate text-[12px]', handle && !role && 'font-glaze-mono')}
                style={{ color: theme.soft }}
              >
                {role && handle ? `${role} · ${handle}` : (role ?? handle)}
              </div>
            )}
          </div>
        </div>

        {showActions ? (
          <div className="flex shrink-0 items-center gap-1.5">
            {onFollowChange && (
              <button
                type="button"
                onClick={handleFollow}
                aria-pressed={isFollowing}
                className={`inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-3.5 text-[12px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
                style={{
                  backgroundColor: isFollowing ? chipBg : theme.ink,
                  color: isFollowing ? theme.ink : theme.onInk,
                }}
              >
                {isFollowing ? <Check size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
                <span>{isFollowing ? '已关注' : '关注'}</span>
              </button>
            )}
            {shareUrl && (
              <CopyButton
                value={shareUrl}
                label="分享"
                icon={<LinkSimple size={14} weight="bold" />}
                onCopied={onShare}
                aria-label="复制主页链接"
                className="gap-1 px-3"
                style={{ backgroundColor: chipBg, color: theme.ink }}
              />
            )}
          </div>
        ) : statusLabel ? (
          <StatusPill status={status} size="sm">
            {statusLabel}
          </StatusPill>
        ) : null}
      </div>

      {bio && (
        <p className="m-0 line-clamp-2 text-[14px] leading-relaxed" style={{ color: theme.ink }}>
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
              <div className="truncate text-[12px]" style={{ color: theme.soft }}>
                {s.label}
              </div>
              <div className="truncate font-glaze-display text-[17px] font-semibold tabular-nums" style={{ color: theme.ink }}>
                {s.value}
              </div>
            </div>
          ))}
        </div>
      ) : (location || tags.length > 0) ? (
        <div className="flex flex-wrap items-center gap-1.5">
          {location && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-medium"
              style={{ backgroundColor: chipBg, color: theme.soft }}
            >
              <MapPin size={14} weight="fill" />
              <span>{location}</span>
            </span>
          )}
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-semibold"
              style={{ backgroundColor: chipBg, color: theme.ink }}
            >
              {tag}
            </span>
          ))}
        </div>
      ) : null}
    </Tile>
  )
}
