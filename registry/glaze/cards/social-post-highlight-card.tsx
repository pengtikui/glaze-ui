import * as React from 'react'
import { cn } from 'cn'
import { ArrowUpRightIcon, BookmarkSimpleIcon, ChatCircleIcon, EyeIcon, HeartIcon, PushPinIcon, RepeatIcon } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, TILE_THEMES, type TileTone, glass } from '@/lib/tokens'

export interface SocialPostHighlightCardProps extends Omit<CardTileProps<'w' | 't' | 'f'>, 'content'> {
  /** Social platform preset (65 platforms, including X, Xiaohongshu, Weibo, Jike, Threads, Bluesky and Zhihu) */
  platform?: SocialPlatformId
  /** Author display name */
  author: string
  /** Author account handle */
  handle: string
  /** Post time, e.g. 2 hours ago */
  timestamp: string
  /** Pinned or featured post text */
  content: string
  /** Whether to show the pinned marker */
  pinned?: boolean
  /** Initial like count */
  likes: number
  /** Comment count text; omit to hide it */
  replies?: string
  /** Repost count text; omit to hide it */
  reposts?: string
  /** View count text */
  views?: string
  /** External link to the original post */
  href?: string
  /** Called when like is toggled */
  onLikeChange?: (liked: boolean) => void
  /** Card tone */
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
  replies,
  reposts,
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

  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="social-post-highlight-card" {...props}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <SocialPlatformBadge platform={platform} size="sm" />
          <div className={cn('flex min-w-0', tall ? 'flex-col' : 'items-baseline gap-1.5')}>
            <span className="truncate text-sm font-semibold">{author}</span>
            <span className="truncate font-glaze-mono text-xs" style={{ color: theme.soft }}>
              {tall ? handle : `${handle} · ${timestamp}`}
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {pinned && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium"
              style={{ backgroundColor: chipBg, color: theme.soft }}
            >
              <PushPinIcon size={14} weight="fill" />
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
              <ArrowUpRightIcon size={14} weight="bold" />
            </a>
          )}
        </div>
      </div>

      <p className={cn('m-0 font-medium', tall ? 'line-clamp-7 text-base leading-relaxed' : 'line-clamp-2 text-sm leading-relaxed')} style={{ color: theme.ink }}>
        {content}
      </p>

      <div className={cn('flex justify-between gap-3', tall ? 'flex-col' : 'items-center')}>
        <div className={cn('flex items-center', tall ? 'gap-1' : 'gap-2')}>
          <button
            type="button"
            onClick={toggleLike}
            aria-pressed={liked}
            className={cn(
              'glaze-hit-area inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full text-xs font-medium glaze-focus',
              tall ? 'px-2' : 'px-2.5',
              PRESS_CLASS,
            )}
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
            <HeartIcon size={14} weight={liked ? 'fill' : 'bold'} />
            <span className="tabular-nums">{displayLikes.toLocaleString()}</span>
          </button>

          {replies && (
            <span
              className={cn('inline-flex h-7 items-center gap-1.5 rounded-full text-xs font-medium', tall ? 'px-2' : 'px-2.5')}
              style={{ backgroundColor: chipBg, color: theme.soft }}
            >
              <ChatCircleIcon size={14} weight="bold" />
              <span>{replies}</span>
            </span>
          )}

          {reposts && (
            <span
              className={cn('inline-flex h-7 items-center gap-1.5 rounded-full text-xs font-medium', tall ? 'px-2' : 'px-2.5')}
              style={{ backgroundColor: chipBg, color: theme.soft }}
            >
              <RepeatIcon size={14} weight="bold" />
              <span>{reposts}</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => setSaved((s) => !s)}
            aria-pressed={saved}
            aria-label={saved ? '取消收藏动态' : '收藏动态'}
            className={`glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full glaze-focus ${PRESS_CLASS}`}
            style={{
              backgroundColor: saved ? HUE_PALETTES.peach[100] : chipBg,
              color: saved ? HUE_PALETTES.peach[700] : theme.soft,
            }}
          >
            <BookmarkSimpleIcon size={14} weight={saved ? 'fill' : 'bold'} />
          </button>
        </div>

        {(views || tall) && (
          <span
            className={cn('inline-flex items-center gap-1 text-xs font-medium', tall && 'order-first')}
            style={{ color: theme.soft }}
          >
            {tall && <span className="me-auto">{timestamp}</span>}
            {views && (
              <>
                <EyeIcon size={14} weight="bold" />
                <span>{views}</span>
              </>
            )}
          </span>
        )}
      </div>
    </Tile>
  )
}
