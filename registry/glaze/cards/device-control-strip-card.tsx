import * as React from 'react'
import { cn } from 'cn'
import { Switch } from '@/components/ui/switch'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface DeviceControlItem {
  /** 设备唯一标识 */
  id: string
  /** 设备名称 */
  label: string
  /** 开启态说明，如 `暖光 2700K` */
  description?: string
  /** 关闭态说明（默认 `已关闭`） */
  offLabel?: string
  /** 开关色系 */
  hue: Hue
  /** 默认是否开启 */
  defaultChecked: boolean
}

export interface DeviceControlStripCardProps extends CardTileProps {
  /** 卡片标题 */
  title: string
  /** 智能设备开关列表（最多展示 3 项） */
  devices: DeviceControlItem[]
  /** 设备开关状态变更回调 */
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
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="device-control-strip-card" {...props}>
      <span className="text-[14px] font-semibold" style={{ color: theme.soft }}>
        {title}
      </span>
      <div className="grid grid-cols-3 gap-2.5">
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
                <span className="truncate text-[14px] font-bold">{d.label}</span>
                <Switch
                  size="sm"
                  hue={d.hue}
                  checked={on}
                  onCheckedChange={(v) => {
                    setState((prev) => ({ ...prev, [d.id]: v }))
                    onCheckedChange?.(d.id, v)
                  }}
                />
              </div>
              <span className="truncate text-[12px]" style={{ color: theme.soft }}>
                {on ? (d.description ?? '已开启') : (d.offLabel ?? '已关闭')}
              </span>
            </div>
          )
        })}
      </div>
    </Tile>
  )
}
