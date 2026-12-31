import * as React from 'react'
import { PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface VoiceMemoCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Name of the recording */
  title: string
  /** When it was recorded */
  recordedAt?: string
  /** Length in seconds */
  duration: number
  /** Loudness of each bar, 0 to 1 */
  levels: readonly number[]
  /** Playback position at first, in seconds */
  defaultPosition?: number
  /** Called while playing and when the position is dragged */
  onPositionChange?: (seconds: number) => void
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

/** The waveform is the seek bar: click, drag, or use the arrow keys. */
export function VoiceMemoCard({
  title,
  recordedAt,
  duration,
  levels,
  defaultPosition = 0,
  onPositionChange,
  size = 'w',
  tone = 'coral',
  className,
  ...props
}: VoiceMemoCardProps) {
  const theme = TILE_THEMES[tone]
  const [position, setPosition] = React.useState(defaultPosition)
  const [playing, setPlaying] = React.useState(false)

  const seek = (seconds: number) => {
    const next = Math.min(duration, Math.max(0, seconds))
    setPosition(next)
    onPositionChange?.(next)
  }
  const latestSeek = React.useRef(seek)
  latestSeek.current = seek

  React.useEffect(() => {
    if (!playing) return
    if (position >= duration) {
      setPlaying(false)
      return
    }
    const timer = window.setTimeout(() => latestSeek.current(position + 0.25), 250)
    return () => window.clearTimeout(timer)
  }, [playing, position, duration])

  return (
    <Tile size={size} tone={tone} data-slot="voice-memo-card" className={cn('gap-3 px-0', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3 px-6">
        <span className="truncate text-base font-semibold">{title}</span>
        {recordedAt && <span className="shrink-0 text-xs text-(--tile-soft)">{recordedAt}</span>}
      </div>

      <div className="relative h-20 w-full">
        <div aria-hidden className="flex size-full items-center gap-0.5">
          {levels.map((level, i) => (
            <span
              key={i}
              className="min-w-0 flex-1 rounded-full"
              style={{
                height: `${Math.max(6, Math.round(level * 100))}%`,
                backgroundColor: (i + 0.5) / levels.length <= position / duration ? theme.ink : theme.mutedBar,
              }}
            />
          ))}
        </div>
        <span
          aria-hidden
          className="pointer-events-none absolute -inset-y-1 w-0.5 rounded-full bg-(--tile-accent)"
          style={{ insetInlineStart: `${(position / duration) * 100}%` }}
        />
        <input
          type="range"
          min={0}
          max={duration}
          step={0.25}
          value={position}
          aria-label="播放位置"
          aria-valuetext={clock(position)}
          onChange={(event) => seek(Number(event.target.value))}
          className="absolute inset-0 m-0 size-full cursor-pointer appearance-none rounded-control bg-transparent opacity-0 focus-visible:opacity-40 focus-visible:outline-2 focus-visible:outline-glaze-accent-500"
        />
      </div>

      <div className="flex items-center justify-between gap-3 px-6">
        <span className="text-3xl font-bold tracking-tight tabular-nums">{clock(position)}</span>
        <span className="flex items-center gap-3">
          <span className="text-sm text-(--tile-soft) tabular-nums">{clock(duration)}</span>
          <Button
            size="icon"
            variant={theme.dark ? 'dark-surface' : 'primary'}
            aria-label={playing ? '暂停' : '播放'}
            onClick={() => {
              if (!playing && position >= duration) seek(0)
              setPlaying(!playing)
            }}
          >
            {playing ? <PauseIcon size={18} weight="fill" /> : <PlayIcon size={18} weight="fill" />}
          </Button>
        </span>
      </div>
    </Tile>
  )
}
