import * as React from 'react'
import { PauseIcon, PlayIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue } from '@/lib/tokens'

export interface StoryCardProps extends Omit<CardTileProps<'t' | 'l'>, 'tone'> {
  /** Name of the poster, its first character is the avatar text */
  author: string
  /** Color of the avatar */
  authorHue?: Hue
  /** Pictures of the story, in play order */
  frames: StoryFrame[]
  /** Seconds each picture stays */
  interval?: number
  /** Whether it plays on its own at first */
  defaultPlaying?: boolean
  /** Called when another picture shows */
  onFrameChange?: (index: number) => void
}

export interface StoryFrame {
  picture: string
  caption: string
  /** Time since posting */
  time: string
}

const TICK = 100

/** Tap the right half for the next picture, the left half for the one before. */
export function StoryCard({
  author,
  authorHue = 'accent',
  frames,
  interval = 5,
  defaultPlaying = true,
  onFrameChange,
  size = 't',
  className,
  ...props
}: StoryCardProps) {
  const [index, setIndex] = React.useState(0)
  const [elapsed, setElapsed] = React.useState(0)
  const [playing, setPlaying] = React.useState(defaultPlaying)
  const frame = frames[index]!

  const go = (step: number) => {
    const next = (index + step + frames.length) % frames.length
    setIndex(next)
    setElapsed(0)
    onFrameChange?.(next)
  }
  const latestGo = React.useRef(go)
  latestGo.current = go

  // Moving on by itself is motion too: leave it to the reader who asked for less
  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false)
  }, [])

  React.useEffect(() => {
    if (!playing) return
    if (elapsed >= interval * 1000) {
      latestGo.current(1)
      return
    }
    const timer = window.setTimeout(() => setElapsed((current) => current + TICK), TICK)
    return () => window.clearTimeout(timer)
  }, [playing, elapsed, interval])

  return (
    <Tile size={size} tone="ink" data-slot="story-card" className={cn('border-0 p-4', className)} {...props}>
      <img key={index} src={frame.picture} alt="" className="absolute inset-0 size-full object-cover transition-opacity duration-300 starting:opacity-0" />
      <span aria-hidden className="absolute inset-x-0 top-0 h-32 bg-linear-to-b from-glaze-ink/80 to-transparent" />
      <span aria-hidden className="absolute inset-x-0 bottom-0 h-44 bg-linear-to-t from-glaze-ink to-transparent" />
      <button type="button" aria-label="上一张" onClick={() => go(-1)} className="absolute inset-y-0 start-0 w-1/3 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-glaze-n0 focus-visible:ring-inset" />
      <button type="button" aria-label="下一张" onClick={() => go(1)} className="absolute inset-y-0 end-0 w-2/3 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-glaze-n0 focus-visible:ring-inset" />

      <div className="pointer-events-none relative flex flex-col gap-3">
        <div className="flex gap-1" role="img" aria-label={`第 ${index + 1} / ${frames.length} 张`}>
          {frames.map((_, i) => (
            <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-glaze-n0/35">
              <span
                className="block h-full rounded-full bg-glaze-n0"
                style={{ width: i < index ? '100%' : i === index ? `${(elapsed / (interval * 1000)) * 100}%` : 0 }}
              />
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2.5">
          <Avatar size="sm" hue={authorHue}>
            <AvatarFallback>{author.slice(0, 1)}</AvatarFallback>
          </Avatar>
          <span className="min-w-0 flex-1 truncate text-sm font-medium">
            {author}
            <span className="ms-2 text-xs font-normal">{frame.time}</span>
          </span>
          <button
            type="button"
            aria-label={playing ? '暂停' : '播放'}
            onClick={() => setPlaying(!playing)}
            className="glaze-hit-area pointer-events-auto flex size-8 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-n0"
          >
            {playing ? <PauseIcon size={18} weight="fill" /> : <PlayIcon size={18} weight="fill" />}
          </button>
        </div>
      </div>
      <p className="pointer-events-none relative m-0 text-lg font-semibold text-pretty">{frame.caption}</p>
    </Tile>
  )
}
