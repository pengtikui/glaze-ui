import * as React from 'react'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface ClockCardProps extends CardTileProps<'s'> {
  /** Weekday text; omit to show today from the viewer's clock */
  weekday?: string
  /** Time text; omit to show the viewer's local time as HH:mm */
  time?: string
  /** Date text; omit to show today from the viewer's clock */
  dateText?: string
  /** Refreshes the viewer's clock every second */
  live?: boolean
  /** Card background */
  tone?: TileTone
}

// Layout effects never run on the server; fall back to useEffect there to stay warning-free.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect

export function ClockCard({
  weekday,
  time,
  dateText,
  live = false,
  tone = 'periwinkle',
  size = 's',
  className,
  ...props
}: ClockCardProps) {
  const theme = TILE_THEMES[tone]
  // `null` until mounted: only the browser knows the viewer's clock. Reading it during render
  // would bake the server's (stale, differently-zoned) time into SSR markup and break hydration.
  const [now, setNow] = React.useState<Date | null>(null)

  useIsomorphicLayoutEffect(() => {
    setNow(new Date())
  }, [])

  React.useEffect(() => {
    if (!live) return
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [live])

  const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
  const displayWeekday = weekday ?? (now ? weekdays[now.getDay()] : '\u00A0')
  const displayTime =
    time ??
    (now
      ? `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
      : '--:--')
  const displayDate =
    dateText ??
    (now ? `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日` : '\u00A0')

  return (
    <Tile size={size} tone={tone} data-slot="clock-card" className={className} {...props}>
      <span className="text-sm font-medium" style={{ color: theme.soft }}>
        {displayWeekday}
      </span>
      <span className="font-glaze-display text-5xl leading-12.5 font-bold tracking-tight">
        {displayTime}
      </span>
      <span className="text-sm" style={{ color: theme.soft }}>
        {displayDate}
      </span>
    </Tile>
  )
}
