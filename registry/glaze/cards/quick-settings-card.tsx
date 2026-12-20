import * as React from 'react'
import { cn } from 'cn'
import { Switch } from '@/components/ui/switch'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface QuickSettingItem {
  /** 设置项唯一标识 */
  id: string
  /** 设置项标题 */
  label: string
  /** 辅助说明 */
  desc?: string
  /** 开关色系 */
  hue: Hue
  /** 默认是否开启 */
  defaultChecked: boolean
}

export interface QuickSettingsCardProps extends CardTileProps {
  /** 卡片标题 */
  title: string
  /** 开关配置列表 */
  settings: QuickSettingItem[]
  /** 开关变更回调 */
  onCheckedChange?: (id: string, checked: boolean) => void
}

export function QuickSettingsCard({
  title,
  settings,
  onCheckedChange,
  tone = 'white',
  className,
  size = 't',
  ...props
}: QuickSettingsCardProps) {
  const [map, setMap] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(settings.map((s) => [s.id, s.defaultChecked])),
  )
  const theme = TILE_THEMES[tone]

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="quick-settings-card" {...props}>
      <span className="font-glaze-display text-[17px] font-semibold">{title}</span>
      <div className="flex flex-col gap-3.5">
        {settings.map((s) => (
          <div key={s.id} className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-[14px] font-bold">{s.label}</div>
              {s.desc && (
                <div className="truncate text-[12px]" style={{ color: theme.soft }}>
                  {s.desc}
                </div>
              )}
            </div>
            <Switch
              size="sm"
              hue={s.hue}
              checked={Boolean(map[s.id])}
              onCheckedChange={(v) => {
                setMap((prev) => ({ ...prev, [s.id]: v }))
                onCheckedChange?.(s.id, v)
              }}
            />
          </div>
        ))}
      </div>
    </Tile>
  )
}
