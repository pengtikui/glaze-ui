import * as React from 'react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { TILE_THEMES } from '@/lib/tokens'

export interface DeliverySlotsCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the card */
  title?: string
  /** Days that can be picked, with their time slots */
  days: DeliveryDay[]
  /** Symbol placed before the fees */
  currency?: string
  /** Called with the day and slot when the choice is confirmed */
  onConfirm?: (day: DeliveryDay, slot: DeliverySlot) => void
}

export interface DeliveryDay {
  /** Weekday, or a word such as today */
  label: string
  date: string
  slots: DeliverySlot[]
}

export interface DeliverySlot {
  time: string
  /** Delivery fee; 0 is free */
  fee: number
  /** No room left */
  full?: boolean
}

export function DeliverySlotsCard({
  title = '送达时间',
  days,
  currency = '¥',
  onConfirm,
  size = 't',
  tone = 'white',
  className,
  ...props
}: DeliverySlotsCardProps) {
  const theme = TILE_THEMES[tone]
  const [dayIndex, setDayIndex] = React.useState(() => Math.max(0, days.findIndex((d) => d.slots.some((s) => !s.full))))
  const [time, setTime] = React.useState<string | null>(null)
  const [confirmed, setConfirmed] = React.useState(false)
  const day = days[dayIndex]
  const slot = day.slots.find((s) => s.time === time && !s.full)

  return (
    <Tile size={size} tone={tone} data-slot="delivery-slots-card" className={cn('gap-4', className)} {...props}>
      <span className="text-base font-semibold">{title}</span>

      <ToggleGroup
        aria-label="日期"
        value={[day.date]}
        onValueChange={([date]) => {
          if (!date) return
          setDayIndex(days.findIndex((d) => d.date === date))
          setTime(null)
          setConfirmed(false)
        }}
        className="grid auto-cols-fr grid-flow-col bg-transparent p-0"
      >
        {days.map((d) => (
          <ToggleGroupItem key={d.date} value={d.date} pressScale={false} className="h-auto min-w-0 flex-col gap-0 rounded-control bg-transparent px-1 py-1.5 text-(--tile-ink)">
            <span className="max-w-full truncate text-xs">{d.label}</span>
            <span className="text-lg font-semibold tabular-nums">{d.date}</span>
          </ToggleGroupItem>
        ))}
      </ToggleGroup>

      <RadioGroup
        aria-label={title}
        value={time}
        onValueChange={(next) => {
          setTime(next as string)
          setConfirmed(false)
        }}
        className="flex-1 gap-1.5"
      >
        {day.slots.map((s) => (
          <label
            key={s.time}
            className={cn(
              'flex min-h-11 flex-1 items-center gap-2.5 rounded-control bg-(--tile-track)/50 px-3 text-sm has-data-checked:bg-glaze-accent-100 has-data-checked:text-glaze-accent-900',
              s.full ? 'text-(--tile-soft)' : 'cursor-pointer',
            )}
          >
            <Radio value={s.time} disabled={s.full} />
            <span className={cn('flex-1 font-medium tabular-nums', s.full && 'font-normal line-through')}>{s.time}</span>
            <span className="tabular-nums">{s.full ? '约满' : s.fee === 0 ? '免运费' : `${currency}${s.fee}`}</span>
          </label>
        ))}
      </RadioGroup>

      <Button
        variant={theme.dark ? 'dark-surface' : 'primary'}
        disabled={!slot || confirmed}
        onClick={() => {
          if (!slot) return
          setConfirmed(true)
          onConfirm?.(day, slot)
        }}
      >
        {confirmed ? '已选好' : '确定'}
      </Button>
    </Tile>
  )
}
