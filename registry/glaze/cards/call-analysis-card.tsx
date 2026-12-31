import * as React from 'react'
import { cn } from 'cn'
import { DirectionProvider } from '@/components/ui/direction-provider'
import { Slider, SliderControl, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface CallAnalysisCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Who the call was with, or its subject */
  title: string
  /** Date and time of the call */
  subtitle?: string
  /** Length in seconds */
  duration: number
  /** People on the call, one track each */
  speakers: CallSpeaker[]
  /** Moments worth going back to, in order */
  moments: CallMoment[]
  /** Position of the playhead at first, in seconds */
  defaultPosition?: number
  /** Called with the seconds when the playhead moves */
  onSeek?: (seconds: number) => void
}

export interface CallSpeaker {
  name: string
  hue: Hue
  /** Stretches the person talks, in seconds from the start */
  turns: readonly (readonly [start: number, end: number])[]
}

export interface CallMoment {
  /** Seconds from the start */
  at: number
  label: string
  /** What was said */
  quote: string
}

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

/** One track per speaker shows who talks when. Click a track or a moment to move the playhead. */
export function CallAnalysisCard({
  title,
  subtitle,
  duration,
  speakers,
  moments,
  defaultPosition = 0,
  onSeek,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: CallAnalysisCardProps) {
  const [position, setPosition] = React.useState(defaultPosition)
  const talk = speakers.map((s) => s.turns.reduce((sum, [start, end]) => sum + end - start, 0))
  const total = talk.reduce((sum, t) => sum + t, 0) || 1
  const current = moments.findLast((m) => m.at <= position)
  const toPct = (seconds: number) => `${(seconds / duration) * 100}%`

  const seek = (seconds: number) => {
    setPosition(seconds)
    onSeek?.(seconds)
  }

  return (
    <Tile size={size} tone={tone} data-slot="call-analysis-card" className={cn('@container justify-start gap-5', className)} {...props}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3">
        <span className="col-span-2 truncate text-lg font-semibold @sm:col-span-1">{title}</span>
        {subtitle && <span className="truncate text-sm text-(--tile-soft)">{subtitle}</span>}
        <span className="col-start-2 text-sm tabular-nums @sm:row-start-1">
          {clock(position)} <span className="text-(--tile-soft)">/ {clock(duration)}</span>
        </span>
      </div>

      <div className="flex flex-col gap-2">
        <div className="flex justify-between gap-3">
          {speakers.map((speaker, i) => (
            <span key={speaker.name} className="flex min-w-0 items-center gap-1.5 text-sm">
              <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: HUE_PALETTES[speaker.hue][500] }} />
              <span className="truncate">{speaker.name}</span>
              <span className="font-semibold tabular-nums">{Math.round((talk[i] / total) * 100)}%</span>
            </span>
          ))}
        </div>
        {/* The timeline runs left to right in every language */}
        <DirectionProvider direction="ltr">
          <Slider dir="ltr" min={0} max={duration} value={position} onValueChange={(value) => seek(value as number)}>
            <SliderControl className="h-auto cursor-pointer">
              <SliderTrack className="flex h-auto flex-col gap-1 rounded-none bg-transparent pt-3">
                {speakers.map((speaker) => (
                  <span key={speaker.name} aria-hidden className="relative h-9 overflow-hidden rounded-item bg-(--tile-track)/60">
                    {speaker.turns.map(([start, end]) => (
                      <span
                        key={start}
                        className="absolute inset-y-1.5 rounded-[4px]"
                        style={{ left: toPct(start), width: toPct(end - start), backgroundColor: HUE_PALETTES[speaker.hue][500] }}
                      />
                    ))}
                  </span>
                ))}
                {moments.map((moment) => (
                  <span
                    key={moment.at}
                    aria-hidden
                    className={cn('absolute top-0 size-2 -translate-x-1/2 rotate-45 rounded-[2px]', moment === current ? 'bg-(--tile-ink)' : 'bg-(--tile-ink)/35')}
                    style={{ left: toPct(moment.at) }}
                  />
                ))}
                <SliderThumb
                  aria-label="播放位置"
                  getAriaValueText={(_, value) => clock(value)}
                  className="h-full w-0.5 border-0 bg-(--tile-ink) shadow-none hover:scale-100 active:scale-100"
                />
              </SliderTrack>
            </SliderControl>
          </Slider>
        </DirectionProvider>
      </div>

      <ol className="-mx-3 m-0 flex flex-1 list-none flex-col justify-between gap-1 p-0">
        {moments.map((moment) => (
          <li key={moment.at}>
            <button
              type="button"
              aria-current={moment === current || undefined}
              onClick={() => seek(moment.at)}
              className="glaze-focus flex min-h-11 w-full cursor-pointer items-baseline gap-3 rounded-control px-3 py-2 text-start hover:bg-(--tile-track)/50 aria-[current]:bg-(--tile-track)/70"
            >
              <span className="w-10 shrink-0 text-sm text-(--tile-soft) tabular-nums">{clock(moment.at)}</span>
              <span className="flex min-w-0 gap-x-3 text-sm @max-sm:flex-col">
                <span className="shrink-0 font-medium">{moment.label}</span>
                {/* The tall card has room for one quote, the one being played */}
                {(size !== 't' || moment === current) && <span className="line-clamp-2 min-w-0 text-(--tile-soft) @sm:line-clamp-1">{moment.quote}</span>}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </Tile>
  )
}
