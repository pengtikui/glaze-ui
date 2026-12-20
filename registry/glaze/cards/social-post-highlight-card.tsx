import * as React from 'react'
import { cn } from 'cn'
import { ArrowUpRight, BookmarkSimple, ChatCircle, Eye, Heart, PushPin, Repeat } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, TILE_THEMES, type TileTone, glass } from '@/lib/tokens'

export interface SocialPostHighlightCardProps extends Omit<CardTileProps, 'content'> {
  /** 社交平台预设（支持 X、小红书、微博、即刻、Threads、Bluesky、知乎等 65 个平台） */
  platform?: SocialPlatformId
  /** 作者展示名 */
  author: string
  /** 作者账号 Handle */
  handle: string
  /** 发布时间，如 2 小时前 */
  timestamp: string
  /** 置顶 / 精选文案正文 */
  content: string
  /** 是否显示置顶标记 */
  pinned?: boolean
  /** 初始点赞数 */
  likes: number
  /** 评论数展示文案 */
  replies?: string
  /** 转发数展示文案 */
  reposts?: string
  /** 浏览数展示文案 */
  views?: string
  /** 外部原文链接 */
  href?: string
  /** 点赞切换回调 */
  onLikeChange?: (liked: boolean) => void
  /** 卡片色调 */
  tone?: TileTone
}

export function SocialPostHighlightCard({
  platform = 'x',
  author,
  handle,
  timestamp,
  content,
  pinned = true,
  likes,
  replies = '64',
  reposts = '128',
  views,
  href,
  onLikeChange,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: SocialPostHighlightCardProps) {
  const [liked, setLiked] = React.useState(false)
  const [saved, setSaved] = React.useState(false)
  const theme = TILE_THEMES[tone]

  const chipBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.68)

  const displayLikes = liked ? likes + 1 : likes

  const toggleLike = () => {
    const next = !liked
    setLiked(next)
    onLikeChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="social-post-highlight-card" {...props}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <SocialPlatformBadge platform={platform} size="sm" />
          <div className="flex min-w-0 items-baseline gap-1.5">
            <span className="truncate text-[14px] font-bold">{author}</span>
            <span className="truncate font-glaze-mono text-[12px]" style={{ color: theme.soft }}>
              {handle} · {timestamp}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {pinned && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[12px] font-semibold"
              style={{ backgroundColor: chipBg, color: theme.soft }}
            >
              <PushPin size={14} weight="fill" />
              <span>置顶</span>
            </span>
          )}
          {href && (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="查看原动态"
              className="inline-flex h-7 w-7 items-center justify-center rounded-full glaze-focus"
              style={{ backgroundColor: chipBg, color: theme.ink }}
            >
              <ArrowUpRight size={14} weight="bold" />
            </a>
          )}
        </div>
      </div>

      <p className="m-0 line-clamp-2 text-[14px] leading-relaxed font-medium" style={{ color: theme.ink }}>
        {content}
      </p>

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLike}
            aria-pressed={liked}
            className={`inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full px-2.5 font-glaze-mono text-[12px] font-semibold glaze-focus ${PRESS_CLASS}`}
            style={{
              backgroundColor: liked
                ? theme.dark
                  ? alpha(HUE_PALETTES.rose[500], 28)
                  : HUE_PALETTES.rose[100]
                : chipBg,
              color: liked
                ? theme.dark
                  ? theme.ink
                  : HUE_PALETTES.rose[700]
                : theme.soft,
            }}
          >
            <Heart size={14} weight={liked ? 'fill' : 'bold'} />
            <span className="tabular-nums">{displayLikes.toLocaleString()}</span>
          </button>

          <span
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 font-glaze-mono text-[12px] font-semibold"
            style={{ backgroundColor: chipBg, color: theme.soft }}
          >
            <ChatCircle size={14} weight="bold" />
            <span>{replies}</span>
          </span>

          <span
            className="inline-flex h-7 items-center gap-1.5 rounded-full px-2.5 font-glaze-mono text-[12px] font-semibold"
            style={{ backgroundColor: chipBg, color: theme.soft }}
          >
            <Repeat size={14} weight="bold" />
            <span>{reposts}</span>
          </span>

          <button
            type="button"
            onClick={() => setSaved((s) => !s)}
            aria-pressed={saved}
            aria-label={saved ? '取消收藏动态' : '收藏动态'}
            className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full glaze-focus ${PRESS_CLASS}`}
            style={{
              backgroundColor: saved ? HUE_PALETTES.peach[100] : chipBg,
              color: saved ? HUE_PALETTES.peach[700] : theme.soft,
            }}
          >
            <BookmarkSimple size={14} weight={saved ? 'fill' : 'bold'} />
          </button>
        </div>

        {views && (
          <span
            className="inline-flex items-center gap-1 font-glaze-mono text-[12px] font-semibold"
            style={{ color: theme.soft }}
          >
            <Eye size={14} weight="bold" />
            <span>{views}</span>
          </span>
        )}
      </div>
    </Tile>
  )
}
