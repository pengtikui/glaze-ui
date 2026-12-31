import { StatusDot } from '@/components/ui/status-dot'
import { useRovingFocus } from '@/lib/controllable'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface UptimeStripCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Name of the service */
  service: string
  /** Preformatted uptime, e.g. `99.98%` */
  uptimePct: string
  /** One state per day, oldest first */
  days: ('ok' | 'warn' | 'down')[]
  /** Card background */
  tone?: TileTone
}

export function UptimeStripCard({
  service,
  uptimePct,
  days,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: UptimeStripCardProps) {
  const theme = TILE_THEMES[tone]
  const focusItem = useRovingFocus(days.length)
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', size === 'f' && 'gap-4', className)} data-slot="uptime-strip-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <StatusDot status="normal" mode="ripple" />
          <span className="truncate font-glaze-display text-base font-semibold">{service}</span>
        </div>
        <span
          className="shrink-0 font-glaze-display text-xl font-semibold whitespace-nowrap"
          style={{ color: theme.dark ? 'var(--glaze-aqua-300)' : 'var(--glaze-mint-700)' }}
        >
          {uptimePct}
        </span>
      </div>
      <div className={cn('flex h-11 items-end gap-0.75', size === 'f' && 'justify-between')}>
        {days.map((d, i) => (
          <Tooltip key={i}>
            <TooltipTrigger
              render={
                <div
                  {...focusItem(i)} role="img" aria-label={`第 ${i + 1} 天 · ${d === 'ok' ? '正常运行' : d === 'warn' ? '短暂抖动' : '异常中断'}`} className={cn('glaze-focus h-full flex-1 rounded-full transition-opacity hover:opacity-80', size === 'f' && 'max-w-3')}
                  style={{
                    backgroundColor:
                      d === 'ok' ? 'var(--glaze-mint-500)' : d === 'warn' ? 'var(--glaze-peach-500)' : 'var(--glaze-coral-500)',
                  }}
                />
              }
            />
            <TooltipContent>
              {`第 ${i + 1} 天 · ${d === 'ok' ? '正常运行' : d === 'warn' ? '短暂抖动' : '异常中断'}`}
            </TooltipContent>
          </Tooltip>
        ))}
      </div>
      <div className="flex justify-between text-xs" style={{ color: theme.soft }}>
        <span>{days.length} 天前</span>
        <span>今天</span>
      </div>
    </Tile>
  )
}
