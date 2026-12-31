import * as React from 'react'
import { cn } from 'cn'
import { BarChart } from '@/components/ui/bar-chart'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface TimesheetCardProps extends CardTileProps<'l' | 'f'> {
  /** Heading, such as the week */
  title: string
  /** Column heads */
  days: string[]
  /** One row per project */
  rows: TimesheetRow[]
  /** Hours a normal day has; anything above counts as overtime */
  dayHours?: number
  /** Called with the new rows when an hour changes */
  onRowsChange?: (rows: TimesheetRow[]) => void
  /** Called with the rows when the timesheet is submitted */
  onSubmit?: (rows: TimesheetRow[]) => void
}

export interface TimesheetRow {
  id: string
  project: string
  hue: Hue
  /** Hours per day, in the order of `days` */
  hours: number[]
}

/** Type hours straight into the grid; the bars under it add up each day against a normal one. */
export function TimesheetCard({
  title,
  days,
  rows: initial,
  dayHours = 8,
  onRowsChange,
  onSubmit,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: TimesheetCardProps) {
  const theme = TILE_THEMES[tone]
  const [rows, setRows] = React.useState(initial)
  const [submitted, setSubmitted] = React.useState(false)
  const totals = days.map((_, d) => rows.reduce((sum, row) => sum + (row.hours[d] ?? 0), 0))
  const total = totals.reduce((sum, t) => sum + t, 0)
  const overtime = totals.reduce((sum, t) => sum + Math.max(0, t - dayHours), 0)

  const setHours = (id: string, day: number, text: string) => {
    const value = Math.min(24, Math.max(0, Number(text) || 0))
    const next = rows.map((row) => (row.id === id ? { ...row, hours: row.hours.map((h, d) => (d === day ? value : h)) } : row))
    setRows(next)
    setSubmitted(false)
    onRowsChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} data-slot="timesheet-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-sm text-(--tile-soft)">{title}</span>
          <span className="text-3xl font-bold tracking-tight tabular-nums">
            {total}
            <span className="ms-1 text-sm font-normal tracking-normal text-(--tile-soft)">小时</span>
          </span>
        </div>
        <Button
          size="sm"
          variant={theme.dark ? 'dark-surface' : 'primary'}
          disabled={submitted}
          onClick={() => {
            setSubmitted(true)
            onSubmit?.(rows)
          }}
        >
          {submitted ? '已提交' : '提交'}
        </Button>
      </div>

      <Table density="compact" className="mb-2 min-w-110 table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-32 border-0 px-0" />
            {days.map((day) => (
              <TableHead key={day} scope="col" className="border-0 text-center font-normal">
                {day}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody className="divide-y-0">
          {rows.map((row) => (
            <TableRow key={row.id} className="hover:bg-transparent">
              <TableHead scope="row" className="border-0 px-0 text-(--tile-ink)">
                <span className="flex items-center gap-2">
                  <span className="h-4 w-1 shrink-0 rounded-full" style={{ backgroundColor: HUE_PALETTES[row.hue][500] }} />
                  <span className="truncate">{row.project}</span>
                </span>
              </TableHead>
              {days.map((day, d) => {
                const hours = row.hours[d] ?? 0
                return (
                  <TableCell key={day} className="px-0.5 py-1">
                    <Input
                      inputMode="decimal"
                      aria-label={`${row.project} ${day}`}
                      defaultValue={hours || ''}
                      placeholder="–"
                      onChange={(event) => setHours(row.id, d, event.target.value)}
                      className="px-1 text-center tabular-nums"
                      style={hours ? { backgroundColor: HUE_PALETTES[row.hue][100], color: HUE_PALETTES[row.hue][900] } : undefined}
                    />
                  </TableCell>
                )
              })}
            </TableRow>
          ))}
        </TableBody>
        <TableFooter className="border-0 bg-transparent font-normal">
          <TableRow>
            <TableHead scope="row" className="border-0 px-0 pb-0 align-bottom font-normal">
              {overtime > 0 && <span className="block text-xs text-glaze-coral-700">加班 {overtime} 小时</span>}
              合计
            </TableHead>
            <TableCell colSpan={days.length} className="p-0">
              <BarChart
                aria-label={title}
                data={days.map((day, d) => ({ day, normal: Math.min(totals[d], dayHours), overtime: Math.max(0, totals[d] - dayHours) }))}
                xKey="day"
                series={[
                  { dataKey: 'normal', label: '正常', color: alpha('var(--tile-accent)', 45) },
                  { dataKey: 'overtime', label: '加班', hue: 'coral' },
                ]}
                stacked
                radius={3}
                showGrid={false}
                valueDomain={[0, Math.max(dayHours * 1.25, ...totals)]}
                referenceLine={{ value: dayHours }}
                xTickFormatter={(day) => String(totals[days.indexOf(String(day))])}
                xAxisProps={{ interval: 0, height: 26 }}
                margin={{ top: 4, right: 0, left: 0 }}
                className="h-26"
              />
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </Tile>
  )
}
