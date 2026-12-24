import { HueTag } from '@/components/ui/hue-tag'
import { cn } from 'cn'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, TILE_THEMES, type Hue, type TileTone, glass } from '@/lib/tokens'

export interface FloorPlanSensorCardProps extends CardTileProps {
  /** Heading of the card */
  title: string
  /** Rooms with their readings and light state; only the first 4 are shown */
  rooms: { name: string; temp: string; humidity: string; lightOn: boolean; hue: Hue }[]
  /** Card background */
  tone?: TileTone
}

export function FloorPlanSensorCard({
  title,
  rooms,
  tone = 'aqua',
  size = 'l',
  className,
  ...props
}: FloorPlanSensorCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="floor-plan-sensor-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="font-glaze-display text-xl font-semibold">{title}</span>
        <span className="text-xs font-medium" style={{ color: theme.soft }}>
          {rooms.length} 个房间
        </span>
      </div>
      <div className="grid flex-1 grid-cols-2 gap-3">
        {rooms.slice(0, 4).map((r) => (
          <div
            key={r.name}
            className="flex min-w-0 flex-col justify-between rounded-overlay p-4"
            style={{
              backgroundColor: theme.dark
                ? alpha(theme.ink, 10)
                : theme.id === 'white'
                  ? 'var(--glaze-n25)'
                  : glass(0.75),
              color: theme.ink,
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="truncate font-bold">{r.name}</span>
              <StatusDot status={r.lightOn ? 'normal' : 'disabled'} />
            </div>
            <div className="font-glaze-display text-3xl leading-none font-bold whitespace-nowrap">
              {r.temp}
            </div>
            <div className="flex items-center justify-between gap-2 text-xs" style={{ color: theme.soft }}>
              <span className="whitespace-nowrap">湿度 {r.humidity}</span>
              <HueTag hue={r.hue} size="sm" className="shrink-0">
                {r.lightOn ? '灯开' : '灯关'}
              </HueTag>
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
