import { cn } from 'cn'
import { Progress } from '@/components/ui/progress'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, TILE_THEMES, type Status, type TileTone } from '@/lib/tokens'

export interface ServerRackCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Name of the rack */
  rackName: string
  /** Blades listed top to bottom; load is from 0 to 100, and `t` shows the temperature without the load bar */
  blades: { id: string; role: string; load: number; status: Status; temp: string }[]
  /** Card background */
  tone?: TileTone
}

export function ServerRackCard({
  rackName,
  blades,
  tone = 'ink',
  size = 'l',
  className,
  ...props
}: ServerRackCardProps) {
  const theme = TILE_THEMES[tone]
  const tall = size === 't'

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="server-rack-card" {...props}>
      <div className="flex items-center justify-between">
        <div>
          <div className="font-glaze-display text-xl font-semibold">{rackName}</div>
          <div className="text-xs" style={{ color: theme.soft }}>
            {blades.length} 个刀片
          </div>
        </div>
        <StatusPill status="normal" size="sm">集群在线</StatusPill>
      </div>
      <div className="flex flex-1 flex-col gap-2.5">
        {blades.map((b) => (
          <div
            key={b.id}
            className="flex max-h-14 flex-1 items-center gap-3 rounded-control px-3.5 py-2.5"
            style={{
              backgroundColor: theme.dark ? alpha(theme.ink, 8) : 'var(--glaze-n25)',
            }}
          >
            <StatusDot status={b.status} mode={b.status === 'normal' ? 'ripple' : 'blink'} />
            <div className={tall ? 'flex min-w-0 flex-1 flex-col' : 'contents'}>
              <span className="w-16 shrink-0 font-glaze-mono text-xs font-medium whitespace-nowrap">{b.id}</span>
              <span className={cn('truncate text-xs', !tall && 'w-24 shrink-0')} style={{ color: theme.soft }}>
                {b.role}
              </span>
            </div>
            {!tall && (
              <div className="min-w-0 flex-1">
                <Progress
                  aria-label={b.id}
                  value={b.load}
                  className={cn(
                    b.load > 80
                      ? '**:data-[slot=progress-indicator]:bg-glaze-coral-500'
                      : '**:data-[slot=progress-indicator]:bg-glaze-aqua-300',
                    !theme.dark && '*:data-[slot=progress-track]:bg-glaze-n100',
                  )}
                />
              </div>
            )}
            <span className="w-10 shrink-0 text-end text-xs whitespace-nowrap">{b.temp}</span>
          </div>
        ))}
      </div>
    </Tile>
  )
}
