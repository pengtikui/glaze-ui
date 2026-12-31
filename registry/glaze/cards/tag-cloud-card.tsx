import { HueTag } from '@/components/ui/hue-tag'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface TagCloudCardProps extends CardTileProps<'s' | 'w'> {
  /** Heading of the card */
  label: string
  /** Tags to show; only the first eight are rendered */
  tags: { text: string; hue: Hue }[]
  /** Card background */
  tone?: TileTone
}

export function TagCloudCard({
  label,
  tags,
  tone = 'white',
  size = 's',
  className,
  ...props
}: TagCloudCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-3', className)} data-slot="tag-cloud-card" {...props}>
      <span className="truncate text-sm font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <div className="flex flex-wrap content-start gap-1.5 overflow-hidden">
        {tags.slice(0, 8).map((t) => (
          <HueTag key={t.text} hue={t.hue} size="sm">
            {t.text}
          </HueTag>
        ))}
      </div>
    </Tile>
  )
}
