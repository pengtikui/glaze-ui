import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { SegmentedProgress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, HUE_PALETTES, TILE_THEMES, type Hue } from '@/lib/tokens'

export interface ResourceAllocationTeam {
  /** Team or department name */
  name: string
  /** Quota share (0–100) */
  share: number
  /** Hue */
  hue: Hue
  /** Member avatar initials */
  members: string[]
  /** Quota description, e.g. `128 vCPU` */
  quota: string
}

export interface ResourceAllocationCardProps extends CardTileProps<'l' | 'f'> {
  /** Card title */
  title: string
  /** Helper text on the right */
  subtitle?: string
  /** Team quotas */
  teams: ResourceAllocationTeam[]
}

export function ResourceAllocationCard({
  title,
  subtitle = '按配额占比',
  teams,
  size = 'f',
  tone = 'white',
  className,
  ...props
}: ResourceAllocationCardProps) {
  const theme = TILE_THEMES[tone]
  const panelBg = theme.dark
    ? alpha(theme.ink, 10)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.65)

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="resource-allocation-card"
      className={cn('@container gap-4', className)}
      {...props}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-glaze-display text-xl font-semibold">{title}</span>
        {subtitle && (
          <span className="text-xs" style={{ color: theme.soft }}>
            {subtitle}
          </span>
        )}
      </div>

      <SegmentedProgress
        size="lg"
        className="gap-[3px]"
        segments={teams.map((t) => ({
          label: t.name,
          value: t.share,
          color: HUE_PALETTES[t.hue][500],
        }))}
      />

      <div className="grid flex-1 auto-rows-fr grid-cols-1 gap-3 @sm:grid-cols-2 @3xl:grid-cols-4">
        {teams.map((t) => (
          <div
            key={t.name}
            className="flex items-center justify-between gap-2 rounded-inner px-4 py-3"
            style={{ backgroundColor: panelBg }}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-sm font-semibold">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: HUE_PALETTES[t.hue][500] }}
                />
                <span className="truncate">{t.name}</span>
              </div>
              <div className="mt-0.5 text-xs tabular-nums" style={{ color: theme.soft }}>
                {t.quota} · {t.share}%
              </div>
            </div>
            <div className="flex shrink-0 -space-x-2">
              {t.members.map((m, idx) => (
                <Avatar key={idx} hue={t.hue} size="xs" className="ring-2 ring-glaze-n0">
                  <AvatarFallback>{m}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Tile>
  )
}
