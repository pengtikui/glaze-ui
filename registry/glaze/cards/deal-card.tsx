import * as React from 'react'
import { cn } from 'cn'
import { BarChart } from '@/components/ui/bar-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha } from '@/lib/tokens'

export interface DealCardProps extends CardTileProps<'w' | 'l' | 'f'> {
  /** What is being sold */
  name: string
  /** Company buying it */
  company: string
  /** Full value of the deal */
  amount: number
  /** Symbol placed before the amounts */
  currency?: string
  /** Stages in order, with the chance of winning at each */
  stages: DealStage[]
  /** Index of the current stage at first */
  defaultStage?: number
  /** Expected closing date */
  closeDate: string
  /** Days since the deal entered its stage */
  daysInStage: number
  /** Days after which a deal in this stage counts as stuck */
  stuckAfter?: number
  /** Called with the stage index when the deal is moved */
  onStageChange?: (index: number) => void
}

export interface DealStage {
  label: string
  /** Chance of winning, 0 to 100 */
  probability: number
}

/** The steps rise with the chance of winning; click one to move the deal there. */
export function DealCard({
  name,
  company,
  amount,
  currency = '¥',
  stages,
  defaultStage = 0,
  closeDate,
  daysInStage,
  stuckAfter,
  onStageChange,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: DealCardProps) {
  const [stage, setStage] = React.useState(defaultStage)
  const moved = stage !== defaultStage
  const days = moved ? 0 : daysInStage
  const stuck = stuckAfter !== undefined && days > stuckAfter
  const probability = stages[stage].probability
  const money = (value: number) => `${currency}${Math.round(value).toLocaleString('en-US')}`

  return (
    <Tile size={size} tone={tone} data-slot="deal-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-base font-semibold">{company}</span>
          <span className="truncate text-sm text-(--tile-soft)">{name}</span>
        </div>
        <div className="flex shrink-0 flex-col items-end">
          <span className="text-2xl font-semibold tracking-tight tabular-nums">{money(amount)}</span>
          <span className="text-xs text-(--tile-soft) tabular-nums" aria-live="polite">
            加权 {money((amount * probability) / 100)}
          </span>
        </div>
      </div>

      <div className="relative min-h-32 w-full flex-1">
        <BarChart
          aria-label={`阶段：${stages[stage].label}`}
          data={stages.map((s, i) => ({
            ...s,
            fill: i === stage ? 'var(--tile-accent)' : i < stage ? alpha('var(--tile-accent)', 45) : 'var(--tile-track)',
          }))}
          xKey="label"
          series={[{ dataKey: 'probability', label: '赢单率', unit: '%', color: 'var(--tile-accent)', showLabels: true }]}
          barSize={32}
          showGrid={false}
          showTooltip={false}
          valueDomain={[0, 100]}
          valueFormatter={(value) => `${value}%`}
          xAxisProps={{ interval: 0 }}
          onPointClick={(_, index) => {
            setStage(index)
            onStageChange?.(index)
          }}
          margin={{ left: 0, right: 0 }}
          className="absolute inset-0 h-full cursor-pointer"
        />
      </div>

      <div className="flex justify-between gap-3 text-sm">
        <span>
          <span className="text-(--tile-soft)">预计成交</span> {closeDate}
        </span>
        <span className={stuck ? 'text-glaze-coral-700' : 'text-(--tile-soft)'}>{days > 0 ? `停留 ${days} 天` : '今天进入'}</span>
      </div>
    </Tile>
  )
}
