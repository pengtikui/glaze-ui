import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface CompareCardProps extends CardTileProps<'s' | 'w'> {
  /** Heading of the comparison */
  label: string
  /** Formatted change shown at the right of the heading, e.g. +12% */
  delta: string
  /** Highlighted bar; display replaces the formatted value */
  primary: { label: string; value: number; display?: string }
  /** Muted bar to compare against; display replaces the formatted value */
  secondary: { label: string; value: number; display?: string }
  /** Card background */
  tone?: TileTone
}

export function CompareCard({
  label,
  delta,
  primary,
  secondary,
  tone = 'mint',
  size = 's',
  className,
  ...props
}: CompareCardProps) {
  const theme = TILE_THEMES[tone]
  const maxVal = Math.max(primary.value, secondary.value, 1)
  const pPct = Math.round((primary.value / maxVal) * 100)
  const sPct = Math.round((secondary.value / maxVal) * 100)
  const mutedFill =
    theme.id === 'white'
      ? 'var(--glaze-n300)'
      : tone in HUE_PALETTES
        ? HUE_PALETTES[tone as Hue][300]
        : theme.mutedBar

  return (
    <Tile size={size} tone={tone} data-slot="compare-card" className={className} {...props}>
      <span
        className="flex items-center justify-between gap-2 text-sm font-medium"
        style={{ color: theme.soft }}
      >
        <span className="truncate">{label}</span>
        <span className="shrink-0 whitespace-nowrap"><bdi dir="ltr">{delta}</bdi></span>
      </span>
      <span className="flex flex-col gap-3">
        <span className="flex flex-col gap-1.5">
          <span className="flex justify-between gap-2 text-sm">
            <span className="truncate" style={{ color: theme.soft }}>{primary.label}</span>
            <span className="shrink-0 font-bold whitespace-nowrap">
              {primary.display ?? primary.value.toLocaleString('en-US')}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="h-2.5 rounded-full overflow-hidden"
            style={{ backgroundColor: theme.track }}
          >
            <span
              className="block h-full rounded-full"
              style={{ width: `${pPct}%`, backgroundColor: theme.accent }}
            />
          </span>
        </span>
        <span className="flex flex-col gap-1.5">
          <span className="flex justify-between gap-2 text-sm">
            <span className="truncate" style={{ color: theme.soft }}>{secondary.label}</span>
            <span className="shrink-0 font-bold whitespace-nowrap">
              {secondary.display ?? secondary.value.toLocaleString('en-US')}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="h-2.5 rounded-full overflow-hidden"
            style={{ backgroundColor: theme.track }}
          >
            <span
              className="block h-full rounded-full"
              style={{ width: `${sPct}%`, backgroundColor: mutedFill }}
            />
          </span>
        </span>
      </span>
    </Tile>
  )
}
