import { WifiHighIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface SignalStrengthCardProps extends CardTileProps<'s'> {
  /** Name of the wireless network */
  ssid: string
  /** Number of lit signal bars, from 0 to 4 */
  bars: number
  /** Latency with its unit, e.g. 12 ms */
  latency: string
  /** Line under the network name, such as the frequency band */
  band: string
  /** Card background */
  tone?: TileTone
}

export function SignalStrengthCard({
  ssid,
  bars,
  latency,
  band,
  tone = 'white',
  size = 's',
  className,
  ...props
}: SignalStrengthCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="signal-strength-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium" style={{ color: theme.soft }}>
          无线网络
        </span>
        <WifiHighIcon size={18} weight="bold" style={{ color: theme.accent }} />
      </div>
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="truncate font-glaze-display text-xl font-semibold">{ssid}</div>
          <div className="truncate text-xs" style={{ color: theme.soft }}>
            {band}
          </div>
        </div>
        <div className="flex shrink-0 items-end gap-1">
          {[10, 16, 22, 28].map((h, i) => (
            <span
              key={i}
              className="w-2 rounded-full"
              style={{
                height: h,
                backgroundColor: i < bars ? 'var(--glaze-mint-500)' : theme.track,
              }}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center gap-1.5 text-xs" style={{ color: theme.soft }}>
        <StatusDot status="normal" size="sm" />
        <span>延迟 {latency}</span>
      </div>
    </Tile>
  )
}
