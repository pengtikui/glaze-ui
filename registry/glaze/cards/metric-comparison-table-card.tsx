import { Tile, type CardTileProps } from '@/components/ui/tile'
import { cn } from 'cn'
import type { TileTone } from '@/lib/tokens'

export interface MetricComparisonTableCardProps extends CardTileProps {
  title: string
  columns: string[]
  rows: { metric: string; values: string[]; bestIndex?: number }[]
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
    <Tile size={size} tone={tone} className={cn('gap-4', className)} data-slot="metric-comparison-table-card" {...props}>
      <span className="font-glaze-display text-[22px] font-semibold">{title}</span>
      <div className="overflow-x-auto">
        <table className="w-full min-w-140 border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-glaze-n150 text-[12px] text-(--tile-soft)">
              <th className="py-2.5 pr-4 font-semibold whitespace-nowrap">指标</th>
              {columns.map((c) => (
                <th key={c} className="px-3 py-2.5 font-semibold whitespace-nowrap">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.metric} className="border-b border-glaze-n150 last:border-b-0">
                <td className="py-3 pr-4 font-semibold text-(--tile-ink) whitespace-nowrap">{r.metric}</td>
                {r.values.map((v, idx) => (
                  <td key={idx} className="px-3 py-3 font-glaze-mono whitespace-nowrap">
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
