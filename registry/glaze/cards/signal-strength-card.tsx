import { WifiHigh } from '@phosphor-icons/react'
import { cn } from 'cn'
import { StatusDot } from '@/components/ui/status-dot'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface SignalStrengthCardProps extends CardTileProps {
  ssid: string
  bars?: number
  latency: string
  band: string
  tone?: TileTone
}

export function SignalStrengthCard({
  ssid,
  bars = 4,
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
        <span className="text-[14px] font-medium" style={{ color: theme.soft }}>
          无线网络
        </span>
        <WifiHigh size={18} weight="bold" style={{ color: theme.accent }} />
      </div>
      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="truncate font-glaze-display text-[22px] font-semibold">{ssid}</div>
          <div className="truncate text-[12px]" style={{ color: theme.soft }}>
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
      <div className="flex items-center gap-1.5 text-[12px]" style={{ color: theme.soft }}>
        <StatusDot status="normal" size="sm" />
        <span>延迟 {latency}</span>
      </div>
    </Tile>
  )
}
