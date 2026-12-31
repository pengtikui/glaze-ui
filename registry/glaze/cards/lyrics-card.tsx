import * as React from 'react'
import { PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface LyricsCardProps extends CardTileProps<'w' | 't' | 'l'> {
  /** Song title */
  title: string
  /** Artist name */
  artist: string
  /** Lyric lines in singing order */
  lines: string[]
  /** Line sung at first, starting at 0 */
  defaultLine?: number
  /** Seconds per line while playing */
  secondsPerLine?: number
  /** Called when another line is sung */
  onLineChange?: (index: number) => void
}

const LINE_HEIGHT = 72

/** The current line stays in place while the words scroll past; click a line to jump to it. */
export function LyricsCard({
  title,
  artist,
  lines,
  defaultLine = 0,
  secondsPerLine = 3,
  onLineChange,
  size = 't',
  tone = 'lilac-dark',
  className,
  ...props
}: LyricsCardProps) {
  const theme = TILE_THEMES[tone]
  const [line, setLine] = React.useState(defaultLine)
  const [playing, setPlaying] = React.useState(false)

  const go = (index: number) => {
    setLine(index)
    onLineChange?.(index)
  }
  const latestGo = React.useRef(go)
  latestGo.current = go

  React.useEffect(() => {
    if (!playing) return
    const timer = window.setTimeout(() => latestGo.current((line + 1) % lines.length), secondsPerLine * 1000)
    return () => window.clearTimeout(timer)
  }, [playing, line, lines.length, secondsPerLine])

  return (
    <Tile size={size} tone={tone} data-slot="lyrics-card" className={cn('@container p-0', className)} {...props}>
      <div className={cn('flex flex-1 flex-col gap-4', size === 'w' && '@sm:flex-row')}>
        <div
          className={cn('min-h-0 min-w-0 flex-1 basis-72 overflow-hidden', size === 'w' && '@sm:h-50 @sm:basis-0')}
          style={{ maskImage: 'linear-gradient(transparent, var(--glaze-ink) 22%, var(--glaze-ink) 62%, transparent)' }}
        >
          <ol
            className="m-0 list-none p-0 px-6 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{ transform: `translateY(${LINE_HEIGHT - line * LINE_HEIGHT}px)` }}
          >
            {lines.map((text, i) => (
              <li key={i} className="flex items-center" style={{ height: LINE_HEIGHT }}>
                <button
                  type="button"
                  aria-current={i === line ? 'true' : undefined}
                  onClick={() => go(i)}
                  className={cn(
                    'line-clamp-2 cursor-pointer rounded-item text-start text-2xl font-semibold tracking-tight outline-none transition-opacity duration-300 focus-visible:ring-2 focus-visible:ring-glaze-n0',
                    i === line ? 'opacity-100' : 'opacity-80 hover:opacity-100',
                  )}
                >
                  {text}
                </button>
              </li>
            ))}
          </ol>
        </div>
        <div className={cn('flex items-center justify-between gap-3 px-6 pb-6', size === 'w' && '@sm:w-44 @sm:flex-col @sm:items-start @sm:ps-0 @sm:pt-6')}>
          <span className="flex max-w-full min-w-0 flex-col">
            <span className="truncate text-base font-semibold">{title}</span>
            <span className="truncate text-sm text-(--tile-soft)">{artist}</span>
          </span>
          <Button
            size="icon"
            variant={theme.dark ? 'dark-surface' : 'primary'}
            aria-label={playing ? '暂停' : '播放'}
            onClick={() => setPlaying(!playing)}
          >
            {playing ? <PauseIcon size={18} weight="fill" /> : <PlayIcon size={18} weight="fill" />}
          </Button>
        </div>
      </div>
    </Tile>
  )
}
