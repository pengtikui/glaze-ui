import * as React from 'react'
import { cn } from 'cn'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface AppLauncherItem {
  id: string
  name: string
  icon: React.ReactNode
  hue: Hue
  count?: number
  href?: string
  onClick?: () => void
}

export interface AppLauncherCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Heading of the card */
  title: string
  /** Short text at the right of the heading */
  summary: string
  /** Apps in the grid; only the first 8 are shown */
  apps: AppLauncherItem[]
  /** Card background */
  tone?: TileTone
}

export function AppLauncherCard({
  title,
  summary,
  apps,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: AppLauncherCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} data-slot="app-launcher-card" className={cn('@container', size === 's' ? 'gap-3 p-5' : 'gap-4', className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="truncate text-base font-semibold">{title}</span>
        <span className="shrink-0 text-sm whitespace-nowrap" style={{ color: theme.soft }}>
          {summary}
        </span>
      </div>
      <div className="grid grid-cols-4 gap-2.5 @sm:grid-cols-8">
        {apps.slice(0, 8).map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={app.onClick}
            className="group flex flex-col items-center gap-1 border-0 bg-transparent p-0 cursor-pointer glaze-focus rounded-inner"
          >
            <FeatureIcon hue={app.hue} surface="tinted" size={size === 's' ? 'md' : 'lg'} count={app.count}>{app.icon}</FeatureIcon>
            <span
              className="max-w-full truncate text-xs font-medium whitespace-nowrap"
              style={{ color: theme.soft }}
            >
              {app.name}
            </span>
          </button>
        ))}
      </div>
    </Tile>
  )
}
