import * as React from 'react'
import { PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface VinylCardProps extends CardTileProps {
  /** Track name */
  title: string
  /** Artist name */
  artist: string
  /** Cover image printed on the record label */
  cover: string
  /** Whether the record is spinning at first */
  defaultPlaying?: boolean
  /** Called when playback starts or stops */
  onPlayingChange?: (playing: boolean) => void
}

export function VinylCard({
  title,
  artist,
  cover,
  defaultPlaying = false,
  onPlayingChange,
  size = 's',
  tone = 'peach',
  className,
  ...props
}: VinylCardProps) {
  const [playing, setPlaying] = React.useState(defaultPlaying)

  const toggle = () => {
    setPlaying(!playing)
    onPlayingChange?.(!playing)
  }

  return (
    <Tile size={size} tone={tone} data-slot="vinyl-card" className={cn('justify-end', className)} {...props}>
      <div
        aria-hidden
        className="glaze-on-dark absolute -top-14 -right-14 size-60 animate-[spin_5s_linear_infinite] rounded-full bg-glaze-ink motion-reduce:animate-none"
        style={{
          animationPlayState: playing ? 'running' : 'paused',
          backgroundImage:
            'repeating-radial-gradient(circle, transparent 0 4px, color-mix(in srgb, var(--glaze-n0) 9%, transparent) 4px 5px)',
        }}
      >
        <img src={cover} alt="" className="absolute inset-0 m-auto size-24 rounded-full object-cover" />
        <span className="absolute inset-0 m-auto size-3 rounded-full bg-(--tile-bg)" />
      </div>

      <div className="relative flex items-end justify-between gap-3">
        <div className="flex min-w-0 flex-col rounded-control bg-(--tile-bg) py-1 pr-3">
          <span className="truncate text-lg font-semibold">{title}</span>
          <span className="truncate text-sm text-(--tile-soft)">{artist}</span>
        </div>
        <Button
          size="icon"
          variant="ghost"
          className="bg-(--tile-bg) text-(--tile-ink) hover:bg-(--tile-bg) hover:text-(--tile-ink) hover:brightness-95"
          aria-label={playing ? '暂停' : '播放'}
          onClick={toggle}
        >
          {playing ? <PauseIcon size={18} weight="fill" /> : <PlayIcon size={18} weight="fill" />}
        </Button>
      </div>
    </Tile>
  )
}
