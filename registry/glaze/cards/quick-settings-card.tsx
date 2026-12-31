import * as React from 'react'
import { cn } from 'cn'
import { Switch } from '@/components/ui/switch'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface QuickSettingItem {
  /** Unique setting ID */
  id: string
  /** Setting title */
  label: string
  /** Helper text */
  desc?: string
  /** Switch hue */
  hue: Hue
  /** Whether it is on by default */
  defaultChecked: boolean
}

export interface QuickSettingsCardProps extends CardTileProps<'w' | 't'> {
  /** Card title */
  title: string
  /** Switch settings */
  settings: QuickSettingItem[]
  /** Called when a switch changes */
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
    <Tile size={size} tone={tone} className={cn('@container justify-start gap-4', className)} data-slot="quick-settings-card" {...props}>
      <span className="font-glaze-display text-base font-semibold">{title}</span>
      <div className={cn('grid grid-cols-1 gap-3.5', size === 'w' && 'flex-1 content-evenly @sm:grid-cols-2 @sm:gap-x-10')}>
        {settings.map((s) => (
          <div key={s.id} className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="truncate text-sm font-semibold">{s.label}</div>
              {s.desc && (
                <div className="truncate text-xs" style={{ color: theme.soft }}>
                  {s.desc}
                </div>
              )}
            </div>
            <Switch
              aria-label={s.label}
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
