import * as React from 'react'
import { cn } from 'cn'
import { Switch } from '@/components/ui/switch'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface DeviceControlItem {
  /** Unique device ID */
  id: string
  /** Device name */
  label: string
  /** Caption when on, e.g. `Warm 2700K` */
  description?: string
  /** Caption when off (defaults to "Off" in Chinese) */
  offLabel?: string
  /** Switch hue */
  hue: Hue
  /** Whether it is on by default */
  defaultChecked: boolean
}

export interface DeviceControlStripCardProps extends CardTileProps<'w' | 't' | 'f'> {
  /** Card title */
  title: string
  /** Smart device switches (shows up to 3) */
  devices: DeviceControlItem[]
  /** Called when a device switch changes */
  onCheckedChange?: (id: string, checked: boolean) => void
}

export function DeviceControlStripCard({
  title,
  devices,
  onCheckedChange,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: DeviceControlStripCardProps) {
  const [state, setState] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(devices.map((d) => [d.id, d.defaultChecked])),
  )
  const theme = TILE_THEMES[tone]
  const offBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.65)

  return (
    <Tile size={size} tone={tone} className={cn('justify-between', size === 't' && 'gap-4', className)} data-slot="device-control-strip-card" {...props}>
      <span className="text-sm font-semibold" style={{ color: theme.soft }}>
        {title}
      </span>
      <div className={cn('grid gap-2.5', size === 't' ? 'flex-1 auto-rows-fr' : 'grid-cols-3')}>
        {devices.slice(0, 3).map((d) => {
          const on = Boolean(state[d.id])
          return (
            <div
              key={d.id}
              className="flex flex-col justify-between gap-3 rounded-inner p-3 transition-colors duration-200"
              style={{
                backgroundColor: on
                  ? theme.dark
                    ? alpha(HUE_PALETTES[d.hue][500], 24)
                    : HUE_PALETTES[d.hue][50]
                  : offBg,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-sm font-semibold">{d.label}</span>
                <Switch
                  aria-label={d.label}
                  size="sm"
                  hue={d.hue}
                  checked={on}
                  onCheckedChange={(v) => {
                    setState((prev) => ({ ...prev, [d.id]: v }))
                    onCheckedChange?.(d.id, v)
                  }}
                />
              </div>
              <span className="truncate text-xs" style={{ color: theme.soft }}>
                {on ? (d.description ?? '已开启') : (d.offLabel ?? '已关闭')}
              </span>
            </div>
          )
        })}
      </div>
    </Tile>
  )
}
