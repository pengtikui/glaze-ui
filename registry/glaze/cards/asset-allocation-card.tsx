import * as React from 'react'
import { cn } from 'cn'
import { PieChart } from '@/components/ui/pie-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, HUE_PALETTES, TILE_THEMES, TREND_HUES, glass, type Hue, type TileTone } from '@/lib/tokens'

export interface AllocationAsset {
  name: string
  /** Raw weight used for the arc size and the computed percentage. */
  value: number
  /** Pre-formatted market value shown in the legend, e.g. `¥528K`. */
  amount: string
  hue: Hue
  /** Optional signed change, e.g. `+2.4%`. A leading `+` / `-` decides the colour. */
  delta?: string
}

export interface AssetAllocationCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the card */
  title: string
  /** Pre-formatted total shown in the donut centre, e.g. `1.2864M`. */
  total: string
  /** Caption under the centre total (defaults to the Chinese for "Total assets"). */
  totalLabel?: string
  /** Small caption on the right of the header (defaults to "N asset classes" in Chinese). */
  subtitle?: string
  /** Asset classes, each an arc of the donut and a legend row */
  assets: AllocationAsset[]
  /** Card background */
  tone?: TileTone
}

export function AssetAllocationCard({
  title,
  total,
  totalLabel = '总资产',
  subtitle,
  assets,
  tone = 'white',
  size = 'l',
  className,
  ...props
}: AssetAllocationCardProps) {
  const theme = TILE_THEMES[tone]
  const [active, setActive] = React.useState<number | null>(null)

  const sum = assets.reduce((s, a) => s + a.value, 0)
  const rows = assets.map((a) => ({
    ...a,
    pct: sum > 0 ? ((a.value / sum) * 100).toFixed(1) : '0.0',
  }))

  // Stable reference so hovering the legend never restarts the pie animation.
  const data = React.useMemo(
    () => assets.map((a) => ({ name: a.name, value: a.value, hue: a.hue, display: a.amount })),
    [assets],
  )

  const focused = active !== null ? rows[active] : undefined
  const upInk = theme.dark ? TREND_HUES.up[300] : TREND_HUES.up[700]
  const downInk = theme.dark ? TREND_HUES.down[300] : TREND_HUES.down[700]
  const hasDelta = assets.some((a) => a.delta !== undefined)
  const divider = theme.id === 'white' ? 'var(--glaze-n150)' : theme.divider
  const rowHover = theme.dark
    ? alpha(theme.ink, 8)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.6)

  return (
    <Tile size={size} tone={tone} className={cn('@container justify-start gap-4', className)} data-slot="asset-allocation-card" {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="truncate text-base font-semibold">{title}</span>
        <span className="shrink-0 text-sm" style={{ color: theme.soft }}>
          {subtitle ?? `${assets.length} 类资产`}
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center gap-4 @sm:flex-row @sm:gap-7">
        <div className="w-36 shrink-0 @sm:w-50">
          <PieChart
            variant="donut"
            data={data}
            tone={tone}
            className="h-36 @sm:h-50"
            innerRadius="68%"
            outerRadius="94%"
            paddingAngle={3}
            cornerRadius={6}
            centerValue={
              <span className="block max-w-22 truncate text-base leading-6 tabular-nums @sm:max-w-30 @sm:text-xl @sm:leading-7">
                {focused ? `${focused.pct}%` : total}
              </span>
            }
            centerLabel={
              <span className="block max-w-22 truncate @sm:max-w-30">{focused ? focused.name : totalLabel}</span>
            }
            valueFormatter={(val, itemName) => {
              const found = rows.find((r) => r.name === itemName)
              return found ? `${found.amount}（${found.pct}%）` : val
            }}
          />
        </div>

        <ul className="m-0 flex w-full min-w-0 flex-1 list-none flex-col p-0">
          {rows.map((row, i) => {
            const sign = row.delta?.trim().charAt(0)
            const deltaColor =
              sign === '+' ? upInk : sign === '-' || sign === '−' ? downInk : theme.soft
            const dimmed = active !== null && active !== i
            return (
              <li
                key={row.name}
                className="flex flex-col justify-center @sm:py-0.5"
                style={{ borderTop: i === 0 ? 'none' : `1px solid ${divider}` }}
              >
                <div
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  className="-mx-2 flex min-h-7 items-center gap-2.5 rounded-control @sm:min-h-9 px-2 text-sm transition-[background-color,opacity] duration-150 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none"
                  style={{
                    backgroundColor: active === i ? rowHover : 'transparent',
                    opacity: dimmed ? 0.55 : 1,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: HUE_PALETTES[row.hue][500] }}
                  />
                  <span className="min-w-0 flex-1 truncate font-medium">{row.name}</span>
                  <span
                    className="w-11 shrink-0 text-end whitespace-nowrap tabular-nums @max-[17rem]:hidden"
                    style={{ color: theme.soft }}
                  >
                    {row.pct}%
                  </span>
                  <span className="min-w-15 shrink-0 text-end font-glaze-display @sm:w-20 font-bold whitespace-nowrap tabular-nums">
                    {row.amount}
                  </span>
                  {hasDelta && (
                    <span
                      className="w-13 shrink-0 text-end text-xs font-medium whitespace-nowrap tabular-nums"
                      style={{ color: deltaColor }}
                    >
                      <bdi dir="ltr">{row.delta ?? '—'}</bdi>
                    </span>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </Tile>
  )
}
