import * as React from 'react'
import { cn } from 'cn'
import { BookmarkSimple, Check, Eye, Heart, Play, Plus } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialVideoDropCardProps extends CardTileProps {
  /** 平台预设（如 bilibili / youtube / douyin / tiktok / xiaoyuzhou / apple-podcasts / spotify） */
  platform?: SocialPlatformId
  /** 视频或播客标题 */
  title: string
  /** 频道名或期数说明，如 EP.42 · 设计工程实战 */
  subtitle: string
  /** 时长角标，如 18:42 */
  duration: string
  /** 播放量文案，如 84.2K 播放 */
  views: string
  /** 点赞数文案（可选），如 6.4K 赞 */
  likes?: string
  /** 发布时间，如 昨天更新 */
  publishedAt?: string
  /** 封面图片 URL（可选，不传则使用柔彩渐变封面） */
  coverSrc?: string
  /** 封面底色 */
  coverHue?: Hue
  /** 外部播放链接 */
  href?: string
  /** 点击播放回调 */
  onPlay?: () => void
  /** 订阅频道回调 */
  onSubscribeChange?: (subscribed: boolean) => void
  /** 卡片色调 */
  tone?: TileTone
}

export function SocialVideoDropCard({
  platform = 'bilibili',
  title,
  subtitle,
  duration,
  views,
  likes,
  publishedAt = '刚刚更新',
  coverSrc,
  coverHue,
  href,
  onPlay,
  onSubscribeChange,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: SocialVideoDropCardProps) {
  const [subscribed, setSubscribed] = React.useState(false)
  const [watchLater, setWatchLater] = React.useState(false)
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)
  const hue = coverHue ?? preset.hue
  const palette = HUE_PALETTES[hue]

  const chipBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.72)

  const toggleSubscribe = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation()
    const next = !subscribed
    setSubscribed(next)
    onSubscribeChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="social-video-drop-card" {...props}>
      <div className="flex flex-1 items-stretch gap-4">
        <button
          type="button"
          onClick={() => {
            onPlay?.()
            if (href) window.open(href, '_blank', 'noopener,noreferrer')
          }}
          aria-label={`播放 ${title}`}
          className="group relative flex w-36 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-overlay border-0 p-0 sm:w-44 glaze-focus"
          style={{
            background: coverSrc
              ? undefined
              : `linear-gradient(135deg, ${palette[100]} 0%, ${palette[300]} 100%)`,
          }}
        >
          {coverSrc && (
            <img src={coverSrc} alt={title} className="absolute inset-0 h-full w-full object-cover" />
          )}
          <span
            className="glaze-on-dark relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-glaze-ink/78 text-glaze-n0 transition-transform duration-150 group-hover:scale-105"
          >
            <Play size={18} weight="fill" className="translate-x-0.5" />
          </span>
          <span
            className="glaze-on-dark absolute right-2 bottom-2 rounded-full bg-glaze-ink/72 px-2 py-0.5 font-glaze-mono text-[12px] font-semibold text-glaze-n0"
          >
            {duration}
          </span>
        </button>

        <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 py-0.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <SocialPlatformBadge platform={platform} size="xs" />
              <span className="truncate text-[12px] font-semibold" style={{ color: theme.soft }}>
                {preset.label} · {publishedAt}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={toggleSubscribe}
                aria-pressed={subscribed}
                className={`inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
                style={{
                  backgroundColor: subscribed ? chipBg : HUE_PALETTES[preset.hue][500],
                  color: subscribed ? theme.ink : 'var(--glaze-on-accent)',
                }}
              >
                {subscribed ? <Check size={14} weight="bold" /> : <Plus size={14} weight="bold" />}
                <span>{subscribed ? preset.defaultActiveActionLabel : preset.defaultActionLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => setWatchLater((w) => !w)}
                aria-pressed={watchLater}
                aria-label="稍后再看"
                className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full glaze-focus ${PRESS_CLASS}`}
                style={{
                  backgroundColor: watchLater ? HUE_PALETTES.peach[100] : chipBg,
                  color: watchLater ? HUE_PALETTES.peach[700] : theme.soft,
                }}
              >
                <BookmarkSimple size={14} weight={watchLater ? 'fill' : 'bold'} />
              </button>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <div className="line-clamp-2 font-glaze-display text-[17px] leading-snug font-semibold">
              {title}
            </div>
            <div className="truncate text-[12px]" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          </div>

          <div className="flex items-center gap-3 font-glaze-mono text-[12px] font-semibold" style={{ color: theme.soft }}>
            <span className="inline-flex items-center gap-1">
              <Eye size={14} weight="bold" />
              <span>{views}</span>
            </span>
            {likes && (
              <span className="inline-flex items-center gap-1">
                <Heart size={14} weight="fill" />
                <span>{likes}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </Tile>
  )
}
