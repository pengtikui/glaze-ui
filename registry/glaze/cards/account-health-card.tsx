import { cn } from 'cn'
import { RadarChart } from '@/components/ui/radar-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface AccountHealthCardProps extends CardTileProps<'t' | 'l'> {
  /** Customer name */
  company: string
  /** What the score is made of; the health score is their average */
  factors: AccountHealthFactor[]
  /** Change of the score since last month */
  delta?: number
  /** Next renewal */
  renewal: { date: string; amount: string }
}

export interface AccountHealthFactor {
  label: string
  /** 0 to 100 */
  score: number
  /** The fact behind the score */
  note: string
}

/** The score of every factor on one shape, so the weak side shows as a dent. */
export function AccountHealthCard({
  company,
  factors,
  delta,
  renewal,
  size = 't',
  tone = 'mint',
  className,
  ...props
}: AccountHealthCardProps) {
  const weakest = Math.min(...factors.map((f) => f.score))
  const score = Math.round(factors.reduce((sum, f) => sum + f.score, 0) / factors.length)

  return (
    <Tile size={size} tone={tone} data-slot="account-health-card" className={cn('@container gap-4', className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <span className="min-w-0 truncate text-base font-semibold">{company}</span>
        <span className="flex shrink-0 flex-col items-end">
          <span className="text-4xl leading-8 font-bold tracking-tight tabular-nums">{score}</span>
          {delta !== undefined && (
            <span className="text-xs text-(--tile-soft) tabular-nums">
              较上月 {delta > 0 ? '+' : ''}
              {delta}
            </span>
          )}
        </span>
      </div>

      <div className={cn('flex flex-col gap-4', size === 'l' && '@sm:flex-1 @sm:flex-row @sm:items-center @sm:gap-6')}>
        <RadarChart
          aria-label={company}
          data={factors}
          angleKey="label"
          series={[{ dataKey: 'score', label: '得分', color: 'var(--tile-accent)', fillOpacity: 0.35 }]}
          gridType="circle"
          outerRadius="66%"
          className={cn('h-52', size === 'l' && '@sm:h-64 @sm:w-1/2')}
        />

        <ul className={cn('m-0 flex list-none flex-col gap-2 p-0', size === 'l' && '@sm:min-w-0 @sm:flex-1 @sm:gap-5')}>
          {factors.map((factor) => (
            <li key={factor.label} className="flex items-baseline gap-2 text-sm">
              <span className="shrink-0 font-medium">{factor.label}</span>
              <span className="min-w-0 flex-1 truncate text-xs text-(--tile-soft)">{factor.note}</span>
              <span className={cn('tabular-nums', factor.score === weakest && 'font-semibold text-glaze-coral-700')}>{factor.score}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-baseline justify-between gap-2 border-t border-(--tile-track) pt-3 text-sm">
        <span className="text-(--tile-soft)">{renewal.date} 续约</span>
        <span className="font-semibold tabular-nums">{renewal.amount}</span>
      </div>
    </Tile>
  )
}
