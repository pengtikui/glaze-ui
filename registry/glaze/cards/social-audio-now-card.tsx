import * as React from 'react'
import { Heart, Pause, Play } from '@phosphor-icons/react'
import { Tile } from '@/components/ui/tile'
import { PRESS_CLASS } from '@/lib/motion'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface SocialAudioNowCardProps {
  /** 音乐或播客平台（如 spotify / netease-music / xiaoyuzhou / apple-podcasts / soundcloud） */
  platform?: SocialPlatformId
  /** 曲目或播客单集标题 */
  title: string
  /** 歌手或播客节目名 */
  artist: string
  /** 封面图 URL（可选，不传则渲染唱片柔彩渐变封面） */
  coverSrc?: string
  /** 封面色相 */
  coverHue?: Hue
  /** 初始是否正在播放 */
  defaultPlaying?: boolean
  /** 播放/暂停回调 */
  onPlayingChange?: (playing: boolean) => void
  /** 收藏回调 */
  onLikeChange?: (liked: boolean) => void
  /** 卡片色调 */
  tone?: TileTone
}

const EQ_HEIGHTS = [42, 86, 58, 96, 68]

export function SocialAudioNowCard({
  platform = 'spotify',
  title,
  artist,
  coverSrc,
  coverHue,
  defaultPlaying = true,
  onPlayingChange,
  onLikeChange,
  tone = 'ink',
}: SocialAudioNowCardProps) {
  const [playing, setPlaying] = React.useState(defaultPlaying)
  const [liked, setLiked] = React.useState(false)
  const theme = TILE_THEMES[tone]
  const preset = getSocialPlatform(platform)
  const hue = coverHue ?? preset.hue
  const palette = HUE_PALETTES[hue]

  const ctrlBg = theme.dark
    ? 'rgba(255,255,255,0.14)'
    : theme.bg === '#FFFFFF'
      ? '#F2F3F5'
      : 'rgba(255,255,255,0.72)'

  const togglePlay = () => {
    const next = !playing
    setPlaying(next)
    onPlayingChange?.(next)
  }

  const toggleLike = () => {
    const next = !liked
    setLiked(next)
    onLikeChange?.(next)
  }

  return (
    <Tile size="s" tone={tone} className="justify-between gap-3">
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
            <span className="h-4 w-4 rounded-full bg-white/85" />
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <div className="flex h-5 items-end gap-0.5 px-1" aria-hidden="true">
            {EQ_HEIGHTS.map((h, i) => (
              <span
                key={i}
                className="w-0.5 rounded-full transition-all duration-300"
                style={{
                  height: playing ? `${h}%` : '22%',
                  backgroundColor: theme.dark ? palette[300] : palette[500],
                }}
              />
            ))}
          </div>
          <SocialPlatformBadge platform={platform} size="xs" />
        </div>
      </div>

      <div className="flex min-w-0 flex-col gap-0.5">
        <span className="truncate font-glaze-display text-[17px] leading-snug font-extrabold">
          {title}
        </span>
        <span className="truncate text-[12px]" style={{ color: theme.soft }}>
          {artist} · {preset.label}
        </span>
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={togglePlay}
          className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-[11.5px] font-bold whitespace-nowrap glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: theme.dark ? '#FFFFFF' : theme.ink,
            color: theme.dark ? '#1B1F27' : '#FFFFFF',
          }}
        >
          {playing ? <Pause size={12} weight="fill" /> : <Play size={12} weight="fill" />}
          <span>{playing ? '正在播放' : '点击试听'}</span>
        </button>

        <button
          type="button"
          onClick={toggleLike}
          aria-pressed={liked}
          aria-label={liked ? '取消收藏' : '收藏曲目'}
          className={`inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full glaze-focus ${PRESS_CLASS}`}
          style={{
            backgroundColor: liked ? HUE_PALETTES.rose[500] : ctrlBg,
            color: liked ? '#FFFFFF' : theme.ink,
          }}
        >
          <Heart size={14} weight={liked ? 'fill' : 'bold'} />
        </button>
      </div>
    </Tile>
  )
}
