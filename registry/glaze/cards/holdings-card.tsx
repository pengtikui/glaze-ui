import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { formatSignedPct, trendColors, trendFromNumber } from '@/lib/finance'
import { TILE_THEMES, alpha, glass } from '@/lib/tokens'

export interface HoldingsCardProps extends CardTileProps {
  /** 卡片标题 */
  title: string
  /** 持仓总市值文本 */
  totalValue: string
  /** 累计盈亏文本 */
  totalPnl: string
  /** 累计盈亏收益率（百分比数值，如 `8.42`） */
  totalPnlPct: number
  /** 持仓标的列表 */
  positions: HoldingPosition[]
  /** 币种符号（默认 `¥`） */
  currency?: string
  /** 点击某一行持仓时的回调 */
  onSelect?: (symbol: string) => void
}

export interface HoldingPosition {
  /** 证券代码 */
  symbol: string
  /** 证券名称 */
  name: string
  /** 持仓数量 */
  qty: number
  /** 持仓均价 */
  avgCost: number
  /** 最新现价 */
  lastPrice: number
  /** 持仓市值文本 */
  marketValue: string
  /** 浮动盈亏文本 */
  pnl: string
  /** 浮动盈亏收益率（百分比数值） */
  pnlPct: number
  /** 仓位占比（0–100） */
  weight: number
}

export function HoldingsCard({
  title,
  totalValue,
  totalPnl,
  totalPnlPct,
  positions,
  currency = '¥',
  onSelect,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: HoldingsCardProps) {
  const theme = TILE_THEMES[tone]
  const [selectedSymbol, setSelectedSymbol] = React.useState<string | undefined>(undefined)

  const totalTrend = trendFromNumber(totalPnlPct)
  const totalColors = trendColors(totalTrend, theme)

  const selectedBg = theme.dark
    ? alpha(theme.ink, 12)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.62)

  const hoverBg = theme.dark
    ? alpha(theme.ink, 7)
    : theme.id === 'white'
      ? alpha('var(--glaze-n25)', 75)
      : glass(0.38)

  const displayTotalValue =
    currency && !totalValue.startsWith(currency) ? `${currency}${totalValue}` : totalValue

  const handleSelect = (symbol: string) => {
    setSelectedSymbol(symbol)
    onSelect?.(symbol)
  }

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="holdings-card"
      className={cn('justify-start gap-3.5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate text-[14px] font-medium" style={{ color: theme.soft }}>
            {title}
          </div>
          <div className="mt-1 truncate font-glaze-display text-[30px] leading-9 font-bold tracking-[-0.03em] tabular-nums">
            {displayTotalValue}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <span
            className="rounded-full px-2.5 py-0.5 font-glaze-mono text-[12px] font-semibold whitespace-nowrap tabular-nums"
            style={{ backgroundColor: totalColors.pillBg, color: totalColors.ink }}
          >
            {totalPnl}
          </span>
          <span
            className="font-glaze-mono text-[12px] font-semibold whitespace-nowrap tabular-nums"
            style={{ color: totalColors.ink }}
          >
            {formatSignedPct(totalPnlPct)}
          </span>
        </div>
      </div>

      <div
        className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto pr-0.5"
        style={{ '--holding-hover': hoverBg } as React.CSSProperties}
      >
        {positions.map((pos) => {
          const trend = trendFromNumber(pos.pnlPct)
          const colors = trendColors(trend, theme)
          const isSelected = selectedSymbol === pos.symbol
          const clampedWeight = Math.min(100, Math.max(0, pos.weight))

          return (
            <button
              key={pos.symbol}
              type="button"
              aria-pressed={isSelected}
              onClick={() => handleSelect(pos.symbol)}
              className={cn(
                'flex w-full shrink-0 cursor-pointer flex-col gap-1.5 rounded-control border-0 bg-transparent px-2.5 py-2 text-left text-inherit outline-none',
                'transition-colors duration-150 ease-[cubic-bezier(0.2,0,0,1)]',
                'focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500 focus-visible:ring-inset',
                !isSelected && 'hover:bg-(--holding-hover)',
              )}
              style={{ backgroundColor: isSelected ? selectedBg : undefined }}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="truncate font-glaze-mono text-[14px] font-bold">
                      {pos.symbol}
                    </span>
                    <span
                      className="shrink-0 font-glaze-mono text-[11px] tabular-nums"
                      style={{ color: theme.soft }}
                    >
                      {pos.qty.toLocaleString('zh-CN')} 股
                    </span>
                  </div>
                  <div className="truncate text-[12px]" style={{ color: theme.soft }}>
                    {pos.name}
                  </div>
                </div>

                <div className="hidden shrink-0 text-right sm:block">
                  <div
                    className="font-glaze-mono text-[12px] tabular-nums"
                    style={{ color: theme.soft }}
                  >
                    {currency}
                    {pos.avgCost.toFixed(2)} → {currency}
                    {pos.lastPrice.toFixed(2)}
                  </div>
                  <div className="mt-1 flex items-center justify-end gap-1.5">
                    <div
                      className="h-1.5 w-16 overflow-hidden rounded-full"
                      style={{ backgroundColor: theme.track }}
                    >
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${clampedWeight}%`,
                          backgroundColor: theme.accent,
                        }}
                      />
                    </div>
                    <span
                      className="w-9 text-right font-glaze-mono text-[11px] tabular-nums"
                      style={{ color: theme.soft }}
                    >
                      {pos.weight.toFixed(1)}%
                    </span>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <div className="font-glaze-display text-[14px] font-semibold tabular-nums">
                    {pos.marketValue}
                  </div>
                  <div
                    className="flex items-center justify-end gap-1 font-glaze-mono text-[12px] font-semibold tabular-nums"
                    style={{ color: colors.ink }}
                  >
                    <span>{pos.pnl}</span>
                    <span>{formatSignedPct(pos.pnlPct)}</span>
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </Tile>
  )
}
