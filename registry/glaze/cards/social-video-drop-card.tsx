import * as React from 'react'
import { cn } from 'cn'
import { BookmarkSimpleIcon, CheckIcon, EyeIcon, HeartIcon, PlayIcon, PlusIcon } from '@phosphor-icons/react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface SocialVideoDropCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Platform preset (e.g. bilibili / youtube / douyin / tiktok / xiaoyuzhou / apple-podcasts / spotify) */
  platform?: SocialPlatformId
  /** Video or podcast title */
  title: string
  /** Channel name or episode info, e.g. EP.42 · Design engineering in practice */
  subtitle: string
  /** Duration badge, e.g. 18:42 */
  duration: string
  /** Play count text, e.g. 84.2K plays */
  views: string
  /** Like count text (optional), e.g. 6.4K likes */
  likes?: string
  /** Publish time, e.g. Updated yesterday; omit to hide it */
  publishedAt?: string
  /** Cover image URL (optional; uses a pastel gradient cover when not passed) */
  coverSrc?: string
  /** Cover background */
  coverHue?: Hue
  /** External play link */
  href?: string
  /** Called when play is clicked */
  onPlay?: () => void
  /** Called when subscribe is clicked */
  onSubscribeChange?: (subscribed: boolean) => void
  /** Card tone */
  tone?: TileTone
}

export function SocialVideoDropCard({
  platform = 'bilibili',
  title,
  subtitle,
  duration,
  views,
  likes,
  publishedAt,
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
    <Tile size={size} tone={tone} className={cn('@container', className)} data-slot="social-video-drop-card" {...props}>
      <div className="flex flex-1 flex-col items-stretch gap-4 @sm:flex-row">
        <button
          type="button"
          onClick={() => {
            onPlay?.()
            if (href) window.open(href, '_blank', 'noopener,noreferrer')
          }}
          aria-label={`播放 ${title} ${duration}`}
          className="group relative flex min-h-36 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-overlay border-0 p-0 @max-sm:flex-1 @sm:w-44 glaze-focus"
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
            <PlayIcon size={18} weight="fill" className="translate-x-0.5" />
          </span>
          <span
            className="glaze-on-dark absolute right-2 bottom-2 rounded-full bg-glaze-ink/72 px-2 py-0.5 text-xs font-medium text-glaze-n0"
          >
            {duration}
          </span>
        </button>

        <div className="flex min-w-0 flex-col justify-between gap-2 py-0.5 @sm:flex-1">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <SocialPlatformBadge platform={platform} size="xs" />
              <span className="truncate text-xs font-medium" style={{ color: theme.soft }}>
                {publishedAt ? (
                  <>
                    <span className="@max-[17rem]:sr-only">{preset.label} · </span>
                    {publishedAt}
                  </>
                ) : (
                  preset.label
                )}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              <button
                type="button"
                onClick={toggleSubscribe}
                aria-pressed={subscribed}
                className={`glaze-hit-area inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-xs font-medium whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
                style={{
                  backgroundColor: subscribed ? chipBg : HUE_PALETTES[preset.hue][700],
                  color: subscribed ? theme.ink : 'var(--glaze-on-inverse)',
                }}
              >
                {subscribed ? <CheckIcon size={14} weight="bold" /> : <PlusIcon size={14} weight="bold" />}
                <span>{subscribed ? preset.defaultActiveActionLabel : preset.defaultActionLabel}</span>
              </button>

              <button
                type="button"
                onClick={() => setWatchLater((w) => !w)}
                aria-pressed={watchLater}
                aria-label="稍后再看"
                className={`glaze-hit-area [--glaze-hit-size:32px] inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full glaze-focus ${PRESS_CLASS}`}
                style={{
                  backgroundColor: watchLater ? HUE_PALETTES.peach[100] : chipBg,
                  color: watchLater ? HUE_PALETTES.peach[700] : theme.soft,
                }}
              >
                <BookmarkSimpleIcon size={14} weight={watchLater ? 'fill' : 'bold'} />
              </button>
            </div>
          </div>

          <div className="flex min-w-0 flex-col gap-1">
            <div className="line-clamp-2 font-glaze-display text-base leading-snug font-semibold">
              {title}
            </div>
            <div className="truncate text-xs" style={{ color: theme.soft }}>
              {subtitle}
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs font-medium" style={{ color: theme.soft }}>
            <span className="inline-flex items-center gap-1">
              <EyeIcon size={14} weight="bold" />
              <span>{views}</span>
            </span>
            {likes && (
              <span className="inline-flex items-center gap-1">
                <HeartIcon size={14} weight="fill" />
                <span>{likes}</span>
              </span>
            )}
          </div>
        </div>
      </div>
    </Tile>
  )
}
