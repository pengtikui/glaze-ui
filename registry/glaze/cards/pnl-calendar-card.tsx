import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { trendColors, trendFromNumber } from '@/lib/finance'
import {
  TILE_THEMES,
  TREND_HUES,
  alpha,
  glass,
  type MarketTrend,
} from '@/lib/tokens'

export interface PnlCalendarCardProps extends CardTileProps {
  /** 卡片标题 */
  title: string
  /** 月份标签（如 `2026 年 11 月`） */
  monthLabel: string
  /** 本月累计盈亏文本（如 `+¥18,420`） */
  totalPnl: string
  /** 累计盈亏涨跌方向 */
  totalTrend: MarketTrend
  /** 胜率文本（如 `68%`） */
  winRate: string
  /** 每日盈亏数据列表 */
  days: PnlCalendarDay[]
  /** 颜色深浅归一化的最大绝对盈亏值；不传时按数据最大值计算 */
  maxAbsPnl?: number
  /** 点击某一天时的回调 */
  onSelectDay?: (day: PnlCalendarDay) => void
}

export interface PnlCalendarDay {
  /** 日期（1–31） */
  day: number
  /** 当日盈亏数值（正数盈利、负数亏损、0 持平） */
  pnl: number
  /** 可选当日盈亏说明或格式化文本 */
  label?: string
}

const WEEKDAYS = ['一', '二', '三', '四', '五', '六', '日'] as const

function formatCompactPnl(value: number): string {
  if (value === 0) return '0'
  const sign = value > 0 ? '+' : '-'
  const abs = Math.abs(value)
  if (abs >= 10000) return `${sign}${(abs / 10000).toFixed(1)}w`
  if (abs >= 1000) return `${sign}${(abs / 1000).toFixed(1)}k`
  return `${sign}${Math.round(abs)}`
}

function formatFullPnl(value: number): string {
  if (value === 0) return '¥0'
  const sign = value > 0 ? '+' : '-'
  return `${sign}¥${Math.abs(value).toLocaleString('zh-CN')}`
}

export function PnlCalendarCard({
  title,
  monthLabel,
  totalPnl,
  totalTrend,
  winRate,
  days,
  maxAbsPnl,
  onSelectDay,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: PnlCalendarCardProps) {
  const theme = TILE_THEMES[tone]
  const totalColors = trendColors(totalTrend, theme)
  const upColors = trendColors('up', theme)
  const downColors = trendColors('down', theme)

  const defaultDay = React.useMemo(() => {
    const nonZero = [...days].reverse().find((d) => d.pnl !== 0)
    return nonZero?.day ?? days[0]?.day
  }, [days])

  const [selectedDayNum, setSelectedDayNum] = React.useState<number | undefined>(defaultDay)

  const selectedDay = React.useMemo(
    () => days.find((d) => d.day === selectedDayNum) ?? days[0],
    [days, selectedDayNum],
  )

  const scaleMax = React.useMemo(() => {
    if (maxAbsPnl && maxAbsPnl > 0) return maxAbsPnl
    const maxFound = days.reduce((m, d) => Math.max(m, Math.abs(d.pnl)), 0)
    return maxFound > 0 ? maxFound : 1
  }, [days, maxAbsPnl])

  const neutralCellBg = theme.dark
    ? alpha(theme.ink, 8)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.48)

  const footerBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.6)

  const handleSelect = (day: PnlCalendarDay) => {
    setSelectedDayNum(day.day)
    onSelectDay?.(day)
  }

  const selectedTrend = selectedDay ? trendFromNumber(selectedDay.pnl) : 'flat'
  const selectedColors = trendColors(selectedTrend, theme)

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="pnl-calendar-card"
      className={cn('justify-between gap-3.5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="truncate font-glaze-display text-[17px] leading-6 font-semibold">
            {title}
          </div>
          <div className="mt-0.5 text-[12px]" style={{ color: theme.soft }}>
            {monthLabel} · 胜率 {winRate}
          </div>
        </div>
        <span
          className="shrink-0 rounded-full px-3 py-1 font-glaze-mono text-[13px] font-bold whitespace-nowrap tabular-nums"
          style={{ backgroundColor: totalColors.pillBg, color: totalColors.ink }}
        >
          {totalPnl}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-1.5">
        <div className="grid grid-cols-7 gap-1.5 text-center">
          {WEEKDAYS.map((w) => (
            <span key={w} className="text-[11px] font-medium" style={{ color: theme.soft }}>
              {w}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1.5">
          {days.map((item) => {
            const trend = trendFromNumber(item.pnl)
            const ratio = Math.min(1, Math.abs(item.pnl) / scaleMax)
            const alphaPct = Math.round(14 + ratio * 24)
            const isSelected = selectedDay?.day === item.day

            const cellBg =
              trend === 'up'
                ? alpha(TREND_HUES.up[500], alphaPct)
                : trend === 'down'
                  ? alpha(TREND_HUES.down[500], alphaPct)
                  : neutralCellBg

            const valueColor =
              trend === 'up'
                ? upColors.ink
                : trend === 'down'
                  ? downColors.ink
                  : theme.soft

            return (
              <button
                key={item.day}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelect(item)}
                className={cn(
                  'flex min-h-11 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-item border-0 px-1 py-1 text-center transition-[transform,filter,box-shadow] duration-150 ease-[cubic-bezier(0.2,0,0,1)] outline-none',
                  'hover:brightness-[0.96] focus-visible:ring-2 focus-visible:ring-glaze-periwinkle-500',
                )}
                style={{
                  backgroundColor: cellBg,
                  boxShadow: isSelected ? `inset 0 0 0 1.5px ${theme.ink}` : undefined,
                }}
              >
                <span className="font-glaze-mono text-[11px] leading-none font-semibold tabular-nums">
                  {item.day}
                </span>
                <span
                  className="max-w-full truncate font-glaze-mono text-[10px] leading-none font-semibold tabular-nums"
                  style={{ color: valueColor }}
                >
                  {item.pnl === 0 ? '—' : formatCompactPnl(item.pnl)}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {selectedDay && (
        <div
          className="flex items-center justify-between gap-2 rounded-control px-3 py-2"
          style={{ backgroundColor: footerBg }}
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 font-glaze-mono text-[12px] font-semibold tabular-nums">
              {selectedDay.day} 日
            </span>
            <span
              className="shrink-0 rounded-full px-2 py-0.5 font-glaze-mono text-[12px] font-semibold tabular-nums"
              style={{ backgroundColor: selectedColors.pillBg, color: selectedColors.ink }}
            >
              {selectedDay.label ?? formatFullPnl(selectedDay.pnl)}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 text-[11px]" style={{ color: theme.soft }}>
            <span className="inline-flex items-center gap-1">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: TREND_HUES.up[500] }}
              />
              盈利
            </span>
            <span className="inline-flex items-center gap-1">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: TREND_HUES.down[500] }}
              />
              亏损
            </span>
          </div>
        </div>
      )}
    </Tile>
  )
}
