import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { BarChart } from '@/components/ui/bar-chart'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, type Hue } from '@/lib/tokens'

export interface WorkloadCardProps extends CardTileProps<'l' | 'f'> {
  /** Heading of the card */
  title: string
  /** Column heads, one per week */
  weeks: string[]
  /** Index of the current week */
  currentWeek?: number
  /** Team members with their planned load */
  people: WorkloadPerson[]
}

export interface WorkloadPerson {
  name: string
  initials: string
  role?: string
  hue?: Hue
  /** Planned work per week as a percentage of the available time; above 100 is too much */
  loads: number[]
}

const MAX = 150

/** The dashed line is a full week; bars above it are too much. */
export function WorkloadCard({
  title,
  weeks,
  currentWeek,
  people,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: WorkloadCardProps) {
  const overloaded = people.filter((p) => p.loads.some((load) => load > 100)).length

  return (
    <Tile size={size} tone={tone} data-slot="workload-card" className={cn('@container justify-start gap-3', className)} {...props}>
      <div className="flex items-baseline justify-between gap-3">
        <span className="truncate text-lg font-semibold">{title}</span>
        <span className="shrink-0 text-sm text-(--tile-soft)">{overloaded > 0 ? `${overloaded} 人超载` : '没有人超载'}</span>
      </div>

      <Table density="compact" className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-20 border-0 px-0 @sm:w-40" />
            {weeks.map((week, i) => (
              <TableHead key={week} scope="col" className={cn('border-0 px-0 text-center', i === currentWeek ? 'text-(--tile-ink)' : 'font-normal')}>
                {week}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody className="divide-y-0">
          {people.map((person) => (
            <TableRow key={person.name} className="hover:bg-transparent">
              <TableHead scope="row" className="border-0 px-0 py-0 text-(--tile-ink)">
                <span className="flex items-center gap-2.5">
                  <Avatar hue={person.hue} size="sm" className="@max-sm:hidden">
                    <AvatarFallback>{person.initials}</AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-col">
                    <span className="truncate">{person.name}</span>
                    {person.role && <span className="truncate text-xs font-normal text-(--tile-soft)">{person.role}</span>}
                  </span>
                </span>
              </TableHead>
              <TableCell colSpan={weeks.length} className="p-0">
                <BarChart
                  aria-label={person.name}
                  data={weeks.map((week, i) => ({
                    week,
                    load: person.loads[i] ?? 0,
                    fill: (person.loads[i] ?? 0) > 100 ? 'var(--glaze-coral-500)' : alpha('var(--tile-accent)', 55),
                  }))}
                  xKey="week"
                  series={[{ dataKey: 'load', label: '负荷', unit: '%', color: 'var(--tile-accent)' }]}
                  barSize={32}
                  showGrid={false}
                  showTooltip={false}
                  valueDomain={[0, MAX]}
                  referenceLine={{ value: 100 }}
                  xTickFormatter={(week) => (person.loads[weeks.indexOf(String(week))] ? `${person.loads[weeks.indexOf(String(week))]}%` : '休假')}
                  xAxisProps={{ interval: 0, height: 24 }}
                  margin={{ top: 4, right: 0, left: 0 }}
                  className="h-18"
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Tile>
  )
}
