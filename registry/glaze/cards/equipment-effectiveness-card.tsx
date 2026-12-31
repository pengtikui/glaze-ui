import { cn } from 'cn'
import { BarChart } from '@/components/ui/bar-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha } from '@/lib/tokens'

export interface EquipmentEffectivenessCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Machine or line name */
  machine: string
  /** Shift or day measured */
  period?: string
  /** Minutes the machine was meant to run */
  plannedMinutes: number
  /** Share of the planned time it ran, 0 to 100 */
  availability: number
  /** Speed compared to the rated speed while it ran, 0 to 100 */
  performance: number
  /** Share of good parts, 0 to 100 */
  quality: number
  /** OEE to reach, 0 to 100 */
  target?: number
}

/** Each bar starts from what the one above left over, so the largest loss is the widest gap. */
export function EquipmentEffectivenessCard({
  machine,
  period,
  plannedMinutes,
  availability,
  performance,
  quality,
  target,
  size = 'w',
  tone = 'ink',
  className,
  ...props
}: EquipmentEffectivenessCardProps) {
  const oee = (availability * performance * quality) / 10000
  let left = 100
  const steps = [
    { label: '开动时间', rate: availability },
    { label: '速度', rate: performance },
    { label: '合格', rate: quality },
  ].map((step) => {
    const from = left
    left = (left * step.rate) / 100
    return { ...step, from, to: left, lost: Math.round(((from - left) / 100) * plannedMinutes) }
  })
  const worst = Math.max(...steps.map((s) => s.lost))

  return (
    <Tile size={size} tone={tone} data-slot="equipment-effectiveness-card" className={cn('@container', className)} {...props}>
      <div className="flex flex-1 flex-col gap-5 @sm:flex-row">
        <div className="flex shrink-0 justify-between gap-2 @sm:w-32 @sm:flex-col">
          <div className="flex min-w-0 flex-col">
            <span className="truncate text-base font-semibold">{machine}</span>
            {period && <span className="truncate text-sm text-(--tile-soft)">{period}</span>}
          </div>
          <div className="flex flex-col @max-sm:items-end">
            <span className="text-5xl font-bold tracking-tight tabular-nums">{Math.round(oee)}%</span>
            {target !== undefined && <span className="text-xs text-(--tile-soft)">目标 {target}%</span>}
          </div>
        </div>

        <div className="flex min-h-38 min-w-0 flex-1 items-stretch gap-3">
          <div className="relative min-w-0 flex-1">
            <BarChart
              aria-label={machine}
              data={steps.map((step) => ({
                label: `${step.label} ${step.rate}%`,
                kept: step.to,
                lost: step.lost === worst ? undefined : step.from - step.to,
                worst: step.lost === worst ? step.from - step.to : undefined,
              }))}
              xKey="label"
              series={[
                { dataKey: 'kept', label: '剩余', color: 'var(--tile-accent)' },
                { dataKey: 'lost', label: '损失', color: alpha('var(--tile-ink)', 30) },
                { dataKey: 'worst', label: '损失', color: 'var(--glaze-coral-500)' },
              ]}
              orientation="horizontal"
              stacked
              radius={3}
              barSize={20}
              showGrid={false}
              showXAxis={false}
              showYAxis
              valueDomain={[0, 100]}
              referenceLine={target === undefined ? undefined : { value: target, color: 'var(--tile-ink)' }}
              valueFormatter={(value) => `${Math.round(Number(value))}%`}
              margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
              className="absolute inset-0 h-full"
            />
          </div>
          <ul className="m-0 flex shrink-0 list-none flex-col p-0 text-sm tabular-nums">
            {steps.map((step) => (
              <li key={step.label} className={cn('flex flex-1 items-center justify-end', step.lost === worst ? 'text-glaze-coral-300' : 'text-(--tile-soft)')}>
                −{step.lost} 分钟
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Tile>
  )
}
