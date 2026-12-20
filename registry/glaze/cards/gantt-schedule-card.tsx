import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import { HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'

export interface GanttScheduleCardProps extends CardTileProps {
  title: string
  weeks: string[]
  lanes: { name: string; owner: string; startPct: number; widthPct: number; hue: Hue }[]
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
    <Tile size={size} tone={tone} className={cn('gap-4', className)} data-slot="gantt-schedule-card" {...props}>
      <div className="flex items-center justify-between gap-4">
        <span className="font-glaze-display text-[22px] font-semibold">{title}</span>
      </div>
      <div className="flex flex-col gap-3">
        <div className="hidden items-center gap-4 sm:flex">
          <div className="w-36 shrink-0 text-[12px] font-semibold text-(--tile-soft)">任务</div>
          <div
            className="grid flex-1 text-[12px] font-semibold text-(--tile-soft)"
            style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
          >
            {weeks.map((w) => (
              <span key={w} className="px-2">{w}</span>
            ))}
          </div>
        </div>
        {lanes.map((lane) => (
          <div key={lane.name} className="flex items-center gap-4">
            <div className="w-36 shrink-0">
              <div className="truncate text-[14px] font-bold text-(--tile-ink)">{lane.name}</div>
              <div className="truncate text-[12px] text-(--tile-soft)">{lane.owner}</div>
            </div>
            <div className="relative h-8 flex-1 overflow-hidden rounded-full bg-glaze-n25">
              <div
                className="absolute top-1 bottom-1 flex items-center overflow-hidden rounded-full px-3 text-[12px] font-semibold"
                style={{
                  left: `${lane.startPct}%`,
                  width: `${lane.widthPct}%`,
                  backgroundColor: HUE_PALETTES[lane.hue][100],
                  color: HUE_PALETTES[lane.hue][700],
                }}
              >
                <span className="truncate">{lane.name}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
