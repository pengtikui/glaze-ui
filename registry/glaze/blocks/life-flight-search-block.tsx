import * as React from 'react'
import { AirplaneTiltIcon, ArrowsLeftRightIcon, BackpackIcon, SuitcaseIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { DatePicker, DatePickerCalendar, DatePickerContent, DatePickerTrigger } from '@/components/ui/date-picker'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tile } from '@/components/ui/tile'

export interface LifeFlightSearchBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Cities offered in the origin and destination selects */
  cities?: FlightCity[]
  /** Flights in the result list */
  flights?: FlightOption[]
  /** City code the origin select starts with */
  defaultFrom?: string
  /** City code the destination select starts with */
  defaultTo?: string
  /** Departure date the date picker starts with */
  defaultDate?: Date
  /** Currency symbol before every price */
  currency?: string
  /** Called with the search fields */
  onSearch?: (query: FlightQuery) => void
  /** Called when a flight is chosen */
  onFlightSelect?: (flight: FlightOption) => void
}

export interface FlightCity {
  /** City code */
  value: string
  label: string
}

export interface FlightOption {
  id: string
  airline: string
  /** Flight number */
  number: string
  departTime: string
  departAirport: string
  arriveTime: string
  arriveAirport: string
  /** Minutes in total */
  duration: number
  /** Stopover city; omit for a direct flight */
  stop?: string
  price: number
  /** Seats left, shown when there are few */
  seatsLeft?: number
  /** Whether a checked bag is included */
  checkedBag?: boolean
}

export interface FlightQuery {
  /** Origin city code */
  from: string
  /** Destination city code */
  to: string
  /** Departure date */
  date: Date | null
}

type FlightSort = 'price' | 'duration' | 'depart'

const SORTS: { value: FlightSort; label: string }[] = [
  { value: 'price', label: '价格' },
  { value: 'duration', label: '时长' },
  { value: 'depart', label: '起飞' },
]

const DEFAULT_CITIES: FlightCity[] = [
  { value: 'SHA', label: '上海' },
  { value: 'CTU', label: '成都' },
  { value: 'PEK', label: '北京' },
  { value: 'CAN', label: '广州' },
  { value: 'KIX', label: '大阪' },
]

const DEFAULT_FLIGHTS: FlightOption[] = [
  { id: 'f1', airline: '东方航空', number: 'MU5403', departTime: '07:55', departAirport: '虹桥 T2', arriveTime: '11:20', arriveAirport: '天府 T2', duration: 205, price: 780, checkedBag: true },
  { id: 'f2', airline: '春秋航空', number: '9C8971', departTime: '10:40', departAirport: '浦东 T2', arriveTime: '14:15', arriveAirport: '双流 T1', duration: 215, price: 486, seatsLeft: 4 },
  { id: 'f3', airline: '四川航空', number: '3U6962', departTime: '14:30', departAirport: '浦东 T2', arriveTime: '17:50', arriveAirport: '天府 T1', duration: 200, price: 920, checkedBag: true },
  { id: 'f4', airline: '南方航空', number: 'CZ3524', departTime: '08:20', departAirport: '虹桥 T2', arriveTime: '14:35', arriveAirport: '天府 T2', duration: 375, stop: '武汉', price: 540, checkedBag: true },
]

export function LifeFlightSearchBlock({
  cities = DEFAULT_CITIES,
  flights = DEFAULT_FLIGHTS,
  defaultFrom = 'SHA',
  defaultTo = 'CTU',
  defaultDate = new Date(2026, 9, 24),
  currency = '¥',
  onSearch,
  onFlightSelect,
  className,
  ...props
}: LifeFlightSearchBlockProps) {
  const [from, setFrom] = React.useState(defaultFrom)
  const [to, setTo] = React.useState(defaultTo)
  const [date, setDate] = React.useState<Date | null>(defaultDate)
  const [sort, setSort] = React.useState<FlightSort>('price')
  const [directOnly, setDirectOnly] = React.useState(false)
  const [selected, setSelected] = React.useState<string | null>(null)

  const visible = flights
    .filter((flight) => !directOnly || !flight.stop)
    .sort((a, b) =>
      sort === 'depart' ? a.departTime.localeCompare(b.departTime) : a[sort] - b[sort],
    )

  const citySelect = (label: string, value: string, onChange: (value: string) => void) => (
    <Select items={cities} value={value} onValueChange={(next) => next && onChange(next)}>
      <SelectTrigger className="min-w-0" aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {cities.map((city) => (
          <SelectItem key={city.value} value={city.value} description={city.value}>
            {city.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )

  return (
    <section data-slot="life-flight-search-block" className={cn('flex flex-col gap-4', className)} {...props}>
      <Tile className="grid min-h-0 grid-cols-1 items-center gap-2.5 p-4 md:grid-cols-[1fr_auto_1fr_1fr_auto]">
        {citySelect('出发', from, setFrom)}
        <Button
          size="icon"
          variant="ghost"
          aria-label="交换出发和到达"
          className="justify-self-center"
          onClick={() => {
            setFrom(to)
            setTo(from)
          }}
        >
          <ArrowsLeftRightIcon size={18} />
        </Button>
        {citySelect('到达', to, setTo)}
        <DatePicker value={date} onValueChange={setDate}>
          <DatePickerTrigger className="w-full" aria-label="日期" />
          <DatePickerContent>
            <DatePickerCalendar />
          </DatePickerContent>
        </DatePicker>
        <Button disabled={!date || from === to} onClick={() => onSearch?.({ from, to, date })}>
          搜索
        </Button>
      </Tile>

      <div className="flex flex-wrap items-center gap-4">
        <span className="mr-auto text-sm text-glaze-n600">{visible.length} 个航班</span>
        <label className="flex cursor-pointer items-center gap-2 text-sm">
          <Checkbox checked={directOnly} onCheckedChange={setDirectOnly} />
          只看直飞
        </label>
        <SegmentedControl size="sm" options={SORTS} value={sort} onValueChange={setSort} aria-label="排序" />
      </div>

      {visible.map((flight) => (
        <Tile key={flight.id} className="min-h-0 gap-4 p-5 md:flex-row md:items-center md:gap-8">
          <span className="flex w-32 shrink-0 flex-col">
            <span className="text-sm font-semibold">{flight.airline}</span>
            <span className="text-sm text-glaze-n600">{flight.number}</span>
          </span>
          <div className="flex min-w-0 flex-1 items-center gap-4">
            <span className="flex w-20 shrink-0 flex-col">
              <span className="text-xl font-semibold tracking-tight tabular-nums">{flight.departTime}</span>
              <span className="text-sm whitespace-nowrap text-glaze-n600">{flight.departAirport}</span>
            </span>
            <span className="flex min-w-0 flex-1 flex-col items-center gap-1 text-sm text-glaze-n600">
              <span className="whitespace-nowrap">
                {Math.floor(flight.duration / 60)} 小时 {flight.duration % 60} 分
              </span>
              <span className="relative flex h-4 w-full items-center" aria-hidden>
                <span className="h-0.5 w-full rounded-full bg-glaze-n100" />
                {flight.stop ? (
                  <span className="absolute left-1/2 size-2.5 -translate-x-1/2 rounded-full border-2 border-glaze-peach-500 bg-glaze-n0" />
                ) : (
                  <AirplaneTiltIcon
                    size={16}
                    weight="fill"
                    className="absolute left-1/2 -translate-x-1/2 rotate-45 bg-glaze-n0 text-glaze-n400"
                  />
                )}
              </span>
              <span className="whitespace-nowrap">{flight.stop ? `经停 ${flight.stop}` : '直飞'}</span>
            </span>
            <span className="flex w-20 shrink-0 flex-col text-right">
              <span className="text-xl font-semibold tracking-tight tabular-nums">{flight.arriveTime}</span>
              <span className="text-sm whitespace-nowrap text-glaze-n600">{flight.arriveAirport}</span>
            </span>
          </div>
          <span className="flex shrink-0 gap-1.5 text-glaze-n600">
            <BackpackIcon size={18} aria-label="含手提行李" />
            <SuitcaseIcon
              size={18}
              aria-label={flight.checkedBag ? '含托运行李' : '不含托运行李'}
              className={cn(!flight.checkedBag && 'opacity-25')}
            />
          </span>
          <div className="flex shrink-0 items-center justify-between gap-4 md:w-52 md:justify-end">
            <span className="flex flex-col md:items-end">
              <span className="text-xl font-semibold tracking-tight tabular-nums">
                {currency}
                {flight.price}
              </span>
              {flight.seatsLeft && (
                <span className="text-sm text-glaze-coral-700">剩 {flight.seatsLeft} 张</span>
              )}
            </span>
            <Button
              variant={selected === flight.id ? 'primary' : 'secondary'}
              aria-pressed={selected === flight.id}
              onClick={() => {
                setSelected(flight.id)
                onFlightSelect?.(flight)
              }}
            >
              {selected === flight.id ? '已选' : '选择'}
            </Button>
          </div>
        </Tile>
      ))}
    </section>
  )
}
