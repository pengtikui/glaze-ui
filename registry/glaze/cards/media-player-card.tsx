import * as React from 'react'
import { cn } from 'cn'
import { HeartIcon, PauseIcon, PlayIcon, SkipBackIcon, SkipForwardIcon } from '@phosphor-icons/react'
import MusicIcon from 'kubai-icons-react/icons/music'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { alpha, glass, HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface MediaPlayerCardProps extends CardTileProps<'s' | 'w' | 't'> {
  /** Track or podcast episode title */
  title: string
  /** Artist or podcast show name */
  artist: string
  /** Optional streaming platform key (e.g. spotify / netease-music / xiaoyuzhou) */
  platform?: SocialPlatformId
  /** Optional cover image URL */
  coverSrc?: string
  /** Hue of the cover and waveform */
  coverHue?: Hue
  /** Elapsed time text (shown in wide mode; estimated from progress and duration by default) */
  elapsed?: string
  /** Total duration text, e.g. `03:42`; omit to hide it */
  duration?: string
  /** Playback progress (0–100, shown in wide mode) */
  progress?: number
  /** Playing state (controlled) */
  playing?: boolean
  /** Default playing state */
  defaultPlaying?: boolean
  /** Called when play/pause is toggled */
  onPlayingChange?: (playing: boolean) => void
  /** Favorite state (controlled) */
  liked?: boolean
  /** Default favorite state */
  defaultLiked?: boolean
  /** Called when favorite is toggled */
  onLikeChange?: (liked: boolean) => void
  /** Called for the previous track */
  onPrev?: () => void
  /** Called for the next track */
  onNext?: () => void
}

const EQ_HEIGHTS = [42, 86, 58, 96, 68]

function formatElapsed(duration: string, progress: number): string {
  const parts = duration.split(':').map(Number)
  if (parts.length !== 2 || parts.some(Number.isNaN)) return '00:00'
  const totalSec = parts[0] * 60 + parts[1]
  const curSec = Math.round((totalSec * Math.max(0, Math.min(100, progress))) / 100)
  const mm = String(Math.floor(curSec / 60)).padStart(2, '0')
  const ss = String(curSec % 60).padStart(2, '0')
  return `${mm}:${ss}`
}

export function MediaPlayerCard({
  title,
  artist,
  platform,
  coverSrc,
  coverHue,
  elapsed,
  duration,
  progress = 0,
  playing: controlledPlaying,
  defaultPlaying = true,
  onPlayingChange,
  liked: controlledLiked,
  defaultLiked = false,
  onLikeChange,
  onPrev,
  onNext,
  size = 'w',
  tone = 'lilac-dark',
  className,
  ...props
}: MediaPlayerCardProps) {
  const [innerPlaying, setInnerPlaying] = React.useState(defaultPlaying)
  const [innerLiked, setInnerLiked] = React.useState(defaultLiked)

  const isPlaying = controlledPlaying ?? innerPlaying
  const isLiked = controlledLiked ?? innerLiked

  const theme = TILE_THEMES[tone]
  const preset = platform ? getSocialPlatform(platform) : null
  const hue: Hue = coverHue ?? preset?.hue ?? (tone in HUE_PALETTES ? (tone as Hue) : 'lilac')
  const palette = HUE_PALETTES[hue]
  const ctrlBg = theme.dark
    ? alpha(theme.ink, 14)
    : theme.id === 'white'
      ? 'var(--glaze-n50)'
      : glass(0.72)

  const togglePlay = () => {
    const next = !isPlaying
    if (controlledPlaying === undefined) setInnerPlaying(next)
    onPlayingChange?.(next)
  }

  const toggleLike = () => {
    const next = !isLiked
    if (controlledLiked === undefined) setInnerLiked(next)
    onLikeChange?.(next)
  }

  if (size === 's') {
    return (
      <Tile
        size="s"
        tone={tone}
        data-slot="media-player-card"
        className={cn('justify-between gap-3', className)}
        {...props}
      >
        <div className="flex items-start justify-between gap-2">
          <div
            className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-control"
            style={{
              background: coverSrc
                ? undefined
                : `linear-gradient(135deg, ${palette[300]} 0%, ${palette[500]} 100%)`,
            }}
          >
            {coverSrc ? (
              <img src={coverSrc} alt={title} className="h-full w-full object-cover" />
            ) : (
              <span className="h-4 w-4 rounded-full glaze-glass-85" />
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex h-5 items-end gap-0.5 px-1" aria-hidden="true">
              {EQ_HEIGHTS.map((h, i) => (
                <span
                  key={i}
                  className="w-0.5 rounded-full transition-all duration-300"
                  style={{
                    height: isPlaying ? `${h}%` : '22%',
                    backgroundColor: theme.dark ? palette[300] : palette[500],
                  }}
                />
              ))}
            </div>
            {platform && <SocialPlatformBadge platform={platform} size="xs" />}
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="truncate font-glaze-display text-base leading-snug font-semibold">
            {title}
          </span>
          <span className="truncate text-xs" style={{ color: theme.soft }}>
            {preset ? `${artist} · ${preset.label}` : artist}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={togglePlay}
            className={`glaze-hit-area inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
            style={{ backgroundColor: theme.ink, color: theme.onInk }}
          >
            {isPlaying ? <PauseIcon size={14} weight="fill" /> : <PlayIcon size={14} weight="fill" />}
            <span>{isPlaying ? '暂停' : '播放'}</span>
          </button>

          <button
            type="button"
            onClick={toggleLike}
            aria-pressed={isLiked}
            aria-label={isLiked ? '取消收藏' : '收藏曲目'}
            className={`glaze-hit-area inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full glaze-focus ${PRESS_CLASS}`}
            style={{
              backgroundColor: isLiked ? HUE_PALETTES.rose[500] : ctrlBg,
              color: isLiked ? 'var(--glaze-on-accent)' : theme.ink,
            }}
          >
            <HeartIcon size={14} weight={isLiked ? 'fill' : 'bold'} />
          </button>
        </div>
      </Tile>
    )
  }

  const elapsedLabel = elapsed ?? (duration ? formatElapsed(duration, progress) : undefined)

  const controls = (
    <div className={cn('flex shrink-0 items-center', size === 't' ? 'justify-center gap-3' : 'gap-1.5')}>
      <button
        type="button"
        aria-label="上一首"
        onClick={onPrev}
        className={`glaze-hit-area inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:brightness-95 glaze-focus ${PRESS_CLASS}`}
        style={{ backgroundColor: ctrlBg, color: theme.ink }}
      >
        <SkipBackIcon size={14} weight="fill" />
      </button>
      <button
        type="button"
        aria-label={isPlaying ? '暂停' : '播放'}
        onClick={togglePlay}
        className={`glaze-hit-area inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full hover:opacity-90 glaze-focus ${PRESS_CLASS}`}
        style={{ backgroundColor: theme.ink, color: theme.onInk }}
      >
        {isPlaying ? <PauseIcon size={15} weight="fill" /> : <PlayIcon size={15} weight="fill" />}
      </button>
      <button
        type="button"
        aria-label="下一首"
        onClick={onNext}
        className={`glaze-hit-area inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full hover:brightness-95 glaze-focus ${PRESS_CLASS}`}
        style={{ backgroundColor: ctrlBg, color: theme.ink }}
      >
        <SkipForwardIcon size={14} weight="fill" />
      </button>
      {onLikeChange && (
        <button
          type="button"
          aria-pressed={isLiked}
          aria-label={isLiked ? '取消收藏' : '收藏'}
          onClick={toggleLike}
          className={`glaze-hit-area inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: isLiked ? HUE_PALETTES.rose[500] : ctrlBg,
            color: isLiked ? 'var(--glaze-on-accent)' : theme.ink,
          }}
        >
          <HeartIcon size={14} weight={isLiked ? 'fill' : 'bold'} />
        </button>
      )}
    </div>
  )

  const timeline = (
    <div className="flex flex-col gap-1.5">
      <Progress aria-label={title} value={progress} />
      {(elapsedLabel || duration) && (
        <div className="flex justify-between text-xs tabular-nums" style={{ color: theme.soft }}>
          <span>{elapsedLabel}</span>
          <span>{duration}</span>
        </div>
      )}
    </div>
  )

  if (size === 't') {
    return (
      <Tile size="t" tone={tone} data-slot="media-player-card" className={cn('gap-4', className)} {...props}>
        <div
          className="relative flex min-h-40 flex-1 items-center justify-center overflow-hidden rounded-inner"
          style={{
            background: coverSrc
              ? undefined
              : `linear-gradient(135deg, ${palette[300]} 0%, ${palette[500]} 100%)`,
          }}
        >
          {coverSrc ? (
            <img src={coverSrc} alt={title} className="absolute inset-0 h-full w-full object-cover" />
          ) : (
            <span className="size-12 rounded-full glaze-glass-85" />
          )}
          {platform && (
            <span className="absolute end-3 top-3">
              <SocialPlatformBadge platform={platform} size="xs" />
            </span>
          )}
        </div>
        <div className="min-w-0">
          <div className="truncate font-glaze-display text-base font-semibold">{title}</div>
          <div className="truncate text-xs" style={{ color: theme.soft }}>
            {preset ? `${artist} · ${preset.label}` : artist}
          </div>
        </div>
        {timeline}
        {controls}
      </Tile>
    )
  }

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="media-player-card"
      className={cn('justify-between', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex min-w-0 flex-1 items-center gap-3.5">
          {coverSrc ? (
            <img
              src={coverSrc}
              alt={title}
              className="h-12 w-12 shrink-0 rounded-control object-cover"
            />
          ) : (
            <FeatureIcon hue={hue} surface="tinted"><MusicIcon /></FeatureIcon>
          )}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="truncate font-glaze-display text-base font-semibold">{title}</span>
              {platform && <SocialPlatformBadge platform={platform} size="xs" />}
            </div>
            <div className="truncate text-xs" style={{ color: theme.soft }}>
              {preset ? `${artist} · ${preset.label}` : artist}
            </div>
          </div>
        </div>
        {controls}
      </div>
      {timeline}
    </Tile>
  )
}
