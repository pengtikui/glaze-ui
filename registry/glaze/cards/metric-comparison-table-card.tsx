import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import type { TileTone } from '@/lib/tokens'

export interface MetricComparisonTableCardProps extends CardTileProps<'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** Headers of the compared columns, not counting the metric column */
  columns: string[]
  /** One row per metric; `bestIndex` highlights that entry of `values`, from 0 */
  rows: { metric: string; values: string[]; bestIndex?: number }[]
  /** Card background */
  tone?: TileTone
}

export function MetricComparisonTableCard({
  title,
  columns,
  rows,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: MetricComparisonTableCardProps) {
  return (
    <Tile size={size} tone={tone} className={cn('gap-4', size === 'l' && 'justify-start', className)} data-slot="metric-comparison-table-card" {...props}>
      <span className="font-glaze-display text-xl font-semibold">{title}</span>
      <div className={cn('overflow-x-auto', size === 'l' && 'flex-1')}>
        <table className={cn('w-full border-collapse text-start text-sm', size === 'l' ? 'h-full min-w-100' : 'min-w-140')}>
          <thead>
            <tr className="border-b border-glaze-n150 text-xs text-(--tile-soft)">
              <th className="py-2.5 pe-4 font-semibold whitespace-nowrap text-start">指标</th>
              {columns.map((c) => (
                <th key={c} className="px-3 py-2.5 font-semibold whitespace-nowrap text-start">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.metric} className="border-b border-glaze-n150 last:border-b-0">
                <td className="py-3 pe-4 font-semibold text-(--tile-ink) whitespace-nowrap">{r.metric}</td>
                {r.values.map((v, idx) => (
                  <td key={idx} className="px-3 py-3 whitespace-nowrap">
                    {r.bestIndex === idx ? (
                      <span className="inline-flex rounded-full bg-glaze-mint-100 px-2.5 py-0.5 font-bold text-glaze-mint-700">
                        {v}
                      </span>
                    ) : (
                      <span className="text-(--tile-soft)">{v}</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Tile>
  )
}
