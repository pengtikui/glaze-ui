import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'

export interface GanttScheduleCardProps extends CardTileProps<'l' | 'f'> {
  /** Heading of the schedule */
  title: string
  /** Column labels of the timeline, in order */
  weeks: string[]
  /** One bar per task; startPct and widthPct are percentages (0-100) of the timeline */
  lanes: { name: string; owner: string; startPct: number; widthPct: number; hue: Hue }[]
  /** Card background */
  tone?: TileTone
}

export function GanttScheduleCard({
  title,
  weeks,
  lanes,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: GanttScheduleCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('gap-4', size === 'l' && 'justify-start', className)} data-slot="gantt-schedule-card" {...props}>
      <div className="flex items-center justify-between gap-4">
        <span className="font-glaze-display text-xl font-semibold">{title}</span>
      </div>
      <div className={cn('flex flex-col gap-3', size === 'l' && 'flex-1')}>
        <div className="hidden items-center gap-4 sm:flex">
          <div className={cn('shrink-0 text-xs font-medium text-(--tile-soft)', size === 'l' ? 'w-26 sm:w-34' : 'w-36')}>任务</div>
          <div
            className="grid flex-1 text-xs font-medium text-(--tile-soft)"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
          >
            {weeks.map((w) => (
              <span key={w} className="px-2">{w}</span>
            ))}
          </div>
        </div>
        {lanes.map((lane) => (
          <div key={lane.name} className={cn('flex items-center gap-4', size === 'l' && 'max-h-24 flex-1')}>
            <div className={cn('shrink-0', size === 'l' ? 'w-26 sm:w-34' : 'w-36')}>
              <div className="truncate text-sm font-semibold text-(--tile-ink)">{lane.name}</div>
              <div className="truncate text-xs text-(--tile-soft)">{lane.owner}</div>
              <span className="sr-only">{lane.startPct}% – {lane.startPct + lane.widthPct}%</span>
            </div>
            <div className="relative h-8 flex-1 overflow-hidden rounded-full bg-glaze-n25">
              <div
                className="@container absolute top-1 bottom-1 flex items-center overflow-hidden rounded-full text-xs font-medium"
                style={{
                  insetInlineStart: `${lane.startPct}%`,
                  width: `${lane.widthPct}%`,
                  backgroundColor: HUE_PALETTES[lane.hue][100],
                  color: HUE_PALETTES[lane.hue][700],
                }}
              >
                <span className="hidden truncate px-3 @min-[4rem]:block">{lane.name}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
