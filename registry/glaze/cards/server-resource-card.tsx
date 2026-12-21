import { ProgressRing } from '@/components/ui/progress'
import { cn } from 'cn'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface ServerResourceCardProps extends CardTileProps {
  nodeName: string
  cpu: number
  ram: number
  disk: number
  tone?: TileTone
}

/** Accent while usage is fine, warning from 80%, error from 95%. */
function usageHue(value: number): Hue {
  if (value >= 95) return 'coral'
  if (value >= 80) return 'peach'
  return 'accent'
}

export function ServerResourceCard({
  nodeName,
  cpu,
  ram,
  disk,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: ServerResourceCardProps) {
  const theme = TILE_THEMES[tone]
  const items: { label: string; val: number }[] = [
    { label: 'CPU', val: cpu },
    { label: '内存', val: ram },
    { label: '磁盘', val: disk },
  ]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-4', className)} data-slot="server-resource-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-sm font-semibold" style={{ color: theme.soft }}>
          {nodeName}
        </span>
        <StatusPill status="normal" size="sm">健康</StatusPill>
      </div>

      <div className="my-auto grid grid-cols-3 gap-4">
        {items.map((it) => (
          <div key={it.label} className="flex min-w-0 items-center gap-3.5">
            <ProgressRing
              value={it.val}
              size={88}
              strokeWidth={8}
              hue={usageHue(it.val)}
              showValue
              className="shrink-0"
            />
            <div className="flex min-w-0 flex-col gap-0.5">
              <div className="truncate font-glaze-display text-base font-semibold">
                {it.label}
              </div>
              <div className="truncate text-xs font-medium" style={{ color: theme.soft }}>
                {it.val >= 80 ? '偏高' : it.val >= 55 ? '中等' : '正常'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
