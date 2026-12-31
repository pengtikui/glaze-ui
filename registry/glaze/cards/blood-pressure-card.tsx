import { cn } from 'cn'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, type Status } from '@/lib/tokens'

export interface BloodPressureCardProps extends CardTileProps<'s' | 'w'> {
  /** Upper value in mmHg */
  systolic: number
  /** Lower value in mmHg */
  diastolic: number
  /** Heart rate at the same time */
  pulse?: number
  /** Time of the reading */
  measuredAt?: string
}

const SCALE: [number, number] = [40, 180]
const NORMAL = { systolic: [90, 120], diastolic: [60, 80] } as const

function judge(systolic: number, diastolic: number): { label: string; status: Status } {
  if (systolic >= 140 || diastolic >= 90) return { label: '偏高', status: 'error' }
  if (systolic < 90 || diastolic < 60) return { label: '偏低', status: 'warning' }
  if (systolic >= 120 || diastolic >= 80) return { label: '正常高值', status: 'warning' }
  return { label: '正常', status: 'normal' }
}

const toPct = (value: number) =>
  Math.min(100, Math.max(0, ((value - SCALE[0]) / (SCALE[1] - SCALE[0])) * 100))

/** One value on a shared scale, with the normal range shaded */
function RangeRow({ label, value, range }: { label: string; value: number; range: readonly [number, number] }) {
  return (
    <div className="flex items-center gap-2.5 text-xs">
      <span className="w-10 shrink-0 text-(--tile-soft)">{label}</span>
      <span className="relative h-1.5 flex-1 rounded-full bg-(--tile-track)">
        <span
          className="absolute inset-y-0 rounded-full"
          style={{
            left: `${toPct(range[0])}%`,
            right: `${100 - toPct(range[1])}%`,
            backgroundColor: HUE_PALETTES.mint[300],
          }}
        />
        <span
          className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-(--tile-bg) bg-(--tile-ink)"
          style={{ left: `${toPct(value)}%` }}
        />
      </span>
    </div>
  )
}

export function BloodPressureCard({
  systolic,
  diastolic,
  pulse,
  measuredAt,
  size = 's',
  tone = 'white',
  className,
  ...props
}: BloodPressureCardProps) {
  const { label, status } = judge(systolic, diastolic)
  return (
    <Tile size={size} tone={tone} data-slot="blood-pressure-card" className={cn('gap-3', className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-(--tile-soft)">血压</span>
        <StatusPill status={status} size="sm">
          {label}
        </StatusPill>
      </div>

      <div className="flex items-baseline gap-1.5">
        <span className="text-3xl font-bold tracking-tight">
          {systolic}/{diastolic}
        </span>
        <span className="text-xs text-(--tile-soft)">mmHg</span>
      </div>

      <div className="flex flex-col gap-2">
        <RangeRow label="收缩压" value={systolic} range={NORMAL.systolic} />
        <RangeRow label="舒张压" value={diastolic} range={NORMAL.diastolic} />
      </div>

      {(pulse !== undefined || measuredAt) && (
        <div className="flex justify-between text-xs text-(--tile-soft)">
          <span>{pulse !== undefined && `心率 ${pulse}`}</span>
          <span>{measuredAt}</span>
        </div>
      )}
    </Tile>
  )
}
