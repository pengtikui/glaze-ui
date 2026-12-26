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
  /** Card title */
  title: string
  /** Month label (e.g. `November 2026`) */
  monthLabel: string
  /** Month as `YYYY-MM`; lines days up with their weekday and drops the weekend columns when no day falls on one */
  month?: string
  /** Month-to-date P&L text (e.g. `+¥18,420`) */
  totalPnl: string
  /** Direction of the month-to-date P&L */
  totalTrend: MarketTrend
  /** Win rate text (e.g. `68%`) */
  winRate: string
  /** Daily P&L data */
  days: PnlCalendarDay[]
  /** Max absolute P&L used to normalize color depth; defaults to the data maximum */
  maxAbsPnl?: number
  /** Called when a day is clicked */
  onSelectDay?: (day: PnlCalendarDay) => void
}

export interface PnlCalendarDay {
  /** Day of month (1–31) */
  day: number
  /** Daily P&L value (positive is profit, negative is loss, 0 is flat) */
  pnl: number
  /** Optional daily P&L note or formatted text */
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
  month,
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

  // Column (0 is Monday) of each day; `null` keeps days in the order given
  const columnOf = React.useMemo(() => {
    const [year, monthNumber] = (month ?? '').split('-').map(Number)
    if (!year || !monthNumber) return null
    const first = (new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay() + 6) % 7
    return (day: number) => (first + day - 1) % 7
  }, [month])
  const weekdays =
    columnOf && days.every((d) => columnOf(d.day) < 5) ? WEEKDAYS.slice(0, 5) : WEEKDAYS
  const gridStyle = { gridTemplateColumns: `repeat(${weekdays.length}, minmax(0, 1fr))` }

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
          <div className="truncate font-glaze-display text-base leading-6 font-semibold">
            {title}
          </div>
          <div className="mt-0.5 text-xs" style={{ color: theme.soft }}>
            {monthLabel} · 胜率 {winRate}
          </div>
        </div>
        <span
          className="shrink-0 rounded-full px-3 py-1 font-glaze-mono text-sm font-semibold whitespace-nowrap tabular-nums"
          style={{ backgroundColor: totalColors.pillBg, color: totalColors.ink }}
        >
          <bdi dir="ltr">{totalPnl}</bdi>
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-1.5">
        <div className="grid gap-1.5 text-center" style={gridStyle}>
          {weekdays.map((w, i) => (
            <span key={i} className="text-2xs font-medium" style={{ color: theme.soft }}>
              {w}
            </span>
          ))}
        </div>

        <div className="grid gap-1.5" style={gridStyle}>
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
                  'hover:brightness-[0.96] focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                )}
                style={{
                  gridColumnStart: columnOf ? columnOf(item.day) + 1 : undefined,
                  backgroundColor: cellBg,
                  boxShadow: isSelected ? `inset 0 0 0 1.5px ${theme.ink}` : undefined,
                }}
              >
                <span className="font-glaze-mono text-2xs leading-none font-medium tabular-nums">
                  {item.day}
                </span>
                <span
                  className="max-w-full truncate font-glaze-mono text-2xs leading-none font-medium tabular-nums"
                  style={{ color: valueColor }}
                >
                  <bdi dir="ltr">{item.pnl === 0 ? '—' : formatCompactPnl(item.pnl)}</bdi>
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
            <span className="shrink-0 font-glaze-mono text-xs font-medium tabular-nums">
              {selectedDay.day} 日
            </span>
            <span
              className="shrink-0 rounded-full px-2 py-0.5 font-glaze-mono text-xs font-medium tabular-nums"
              style={{ backgroundColor: selectedColors.pillBg, color: selectedColors.ink }}
            >
              <bdi dir="ltr">{selectedDay.label ?? formatFullPnl(selectedDay.pnl)}</bdi>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2.5 text-2xs" style={{ color: theme.soft }}>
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
