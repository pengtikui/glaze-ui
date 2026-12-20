import { cn } from 'cn'
import { SparkChart } from '@/components/ui/spark-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { rebaseSeries, trendColors } from '@/lib/finance'
import { TILE_THEMES, type MarketTrend } from '@/lib/tokens'

export interface QuoteCardProps extends CardTileProps {
  /** 代码或币种对（等宽展示，如 `NVDA`、`000001.SH`、`USD / CNY`） */
  symbol: string
  /** 标的名称（如 `上证指数`、`英伟达`；汇率场景可省略） */
  name?: string
  /** 格式化后的最新价或点位 */
  price: string
  /** 格式化后的涨跌额或涨跌点（如 `+20.56`） */
  change?: string
  /** 格式化后的涨跌幅（如 `+1.24%`），显示于右上胶囊 */
  changePct: string
  /** 涨跌方向（通过 TREND_HUES 映射红涨绿跌） */
  trend: MarketTrend
  /** 可选分时走势序列，传入后渲染自适应微图 */
  points?: number[]
  /** 分时微图形态：line 折线（个股）/ area 面积（指数） */
  sparkVariant?: 'line' | 'area'
  /** 交易状态标签（如 `交易中` / `已收盘`） */
  marketStatus?: string
  /** 区间最高价/点位 */
  high?: string
  /** 区间最低价/点位 */
  low?: string
  /** 底部区间说明文本（如 `24h 7.19 – 7.23`，不传 high/low 时展示） */
  range?: string
}

export function QuoteCard({
  symbol,
  name,
  price,
  change,
  changePct,
  trend,
  points,
  sparkVariant = 'line',
  marketStatus,
  high,
  low,
  range,
  size = 's',
  tone = 'white',
  className,
  ...props
}: QuoteCardProps) {
  const theme = TILE_THEMES[tone]
  const colors = trendColors(trend, theme)
  const hasSpark = Boolean(points && points.length > 0)
  const { data, base } = hasSpark ? rebaseSeries(points!) : { data: [], base: 0 }

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="quote-card"
      className={cn('gap-2', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="truncate font-glaze-mono text-[14px] font-bold">{symbol}</span>
            {marketStatus && (
              <span
                className="shrink-0 rounded-full px-2 py-0.5 text-[12px] leading-4.5 font-semibold whitespace-nowrap"
                style={{ backgroundColor: theme.track, color: theme.soft }}
              >
                {marketStatus}
              </span>
            )}
          </div>
          {name && (
            <div className="mt-0.5 truncate text-[12px]" style={{ color: theme.soft }}>
              {name}
            </div>
          )}
        </div>
        <span
          className="shrink-0 rounded-full px-2.5 py-0.5 font-glaze-mono text-[12px] font-semibold whitespace-nowrap tabular-nums"
          style={{ backgroundColor: colors.pillBg, color: colors.ink }}
        >
          {changePct}
        </span>
      </div>

      <div className="flex min-w-0 items-baseline gap-2">
        <span className="truncate font-glaze-display text-[32px] leading-9 font-bold tracking-[-0.03em] tabular-nums">
          {price}
        </span>
        {change && (
          <span
            className="shrink-0 font-glaze-mono text-[12px] font-semibold whitespace-nowrap tabular-nums"
            style={{ color: colors.ink }}
          >
            {change}
          </span>
        )}
      </div>

      {hasSpark && (
        <SparkChart
          data={data}
          variant={sparkVariant}
          color={colors.line}
          label={name ?? symbol}
          tone={tone}
          valueFormatter={(v) => (Number(v) + base).toFixed(2)}
          className={high || low ? 'h-9' : 'h-10'}
        />
      )}

      {(high || low) ? (
        <div
          className="flex items-center justify-between gap-2 font-glaze-mono text-[12px] tabular-nums"
          style={{ color: theme.soft }}
        >
          {high && <span className="truncate">高 {high}</span>}
          {low && <span className="truncate">低 {low}</span>}
        </div>
      ) : range ? (
        <span className="truncate text-[12px] tabular-nums" style={{ color: theme.soft }}>
          {range}
        </span>
      ) : null}
    </Tile>
  )
}
