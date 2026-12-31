import { useRovingFocus } from '@/lib/controllable'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { HUE_PALETTES } from '@/lib/tokens'

export interface SleepStagesCardProps extends CardTileProps<'s' | 'w' | 'l' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Time of falling asleep, such as `23:24` */
  start: string
  /** Time of waking up */
  end: string
  /** Stages in order of time */
  stages: SleepStage[]
}

export type SleepStageKind = 'awake' | 'rem' | 'light' | 'deep'

export interface SleepStage {
  kind: SleepStageKind
  minutes: number
}

const KINDS: { kind: SleepStageKind; label: string; color: string }[] = [
  { kind: 'awake', label: '清醒', color: HUE_PALETTES.peach[500] },
  { kind: 'rem', label: '快速眼动', color: HUE_PALETTES.sky[500] },
  { kind: 'light', label: '浅睡', color: HUE_PALETTES.accent[300] },
  { kind: 'deep', label: '深睡', color: HUE_PALETTES.accent[700] },
]

const duration = (minutes: number) => {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return h ? `${h} 小时 ${m} 分` : `${m} 分`
}

export function SleepStagesCard({
  title = '昨晚睡眠',
  start,
  end,
  stages,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: SleepStagesCardProps) {
  const focusItem = useRovingFocus(stages.length)
  const totals = Object.fromEntries(
    KINDS.map((k) => [k.kind, stages.reduce((sum, s) => (s.kind === k.kind ? sum + s.minutes : sum), 0)]),
  ) as Record<SleepStageKind, number>
  const asleep = totals.rem + totals.light + totals.deep
  const compact = size === 's'
  const legend = compact ? KINDS.filter((k) => k.kind === 'deep' || k.kind === 'awake') : KINDS

  return (
    <Tile size={size} tone={tone} data-slot="sleep-stages-card" className={cn(compact ? 'gap-3' : 'gap-4', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="truncate text-sm font-medium text-(--tile-soft)">{title}</span>
        <span className="shrink-0 text-lg font-semibold">{duration(asleep)}</span>
      </div>

      <div className="flex flex-1 flex-col gap-1.5">
        <div className={cn('relative flex flex-1 gap-px', compact ? 'min-h-14' : 'min-h-16')}>
          {stages.map((stage, i) => {
            const row = KINDS.findIndex((k) => k.kind === stage.kind)
            return (
              <Tooltip key={i}>
                <TooltipTrigger
                  render={
                    <span {...focusItem(i)} role="img" aria-label={`${KINDS[row]!.label} ${duration(stage.minutes)}`} className="glaze-focus relative min-w-0.5" style={{ flex: `${stage.minutes} 1 0` }}>
                      <span
                        className="absolute inset-x-0 h-1/4 rounded-[4px]"
                        style={{ top: `${row * 25}%`, backgroundColor: KINDS[row]!.color }}
                      />
                    </span>
                  }
                />
                <TooltipContent>
                  {KINDS[row]!.label} {duration(stage.minutes)}
                </TooltipContent>
              </Tooltip>
            )
          })}
        </div>
        <div className="flex justify-between text-2xs text-(--tile-soft)">
          <span>{start}</span>
          <span>{end}</span>
        </div>
      </div>

      <ul className="m-0 flex list-none flex-wrap justify-between gap-x-4 gap-y-1 p-0 text-xs">
        {legend.map((k) => (
          <li key={k.kind} className="flex items-center gap-1.5 whitespace-nowrap">
            <span className="size-2 rounded-full" style={{ backgroundColor: k.color }} />
            <span className="text-(--tile-soft)">{k.label}</span>
            <span className="font-medium">{duration(totals[k.kind])}</span>
          </li>
        ))}
      </ul>
    </Tile>
  )
}
