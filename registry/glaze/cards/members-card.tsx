import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/components/ui/avatar'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface MembersCardProps extends CardTileProps {
  /** Small caption at the top of the card */
  label: string
  /** People as avatars: three are drawn, the rest counted; label is the fallback text */
  members: { label: string; hue: Hue; src?: string }[]
  /** Large text under the avatars, e.g. the number of members */
  countLabel: string
  /** Note beside the count, omit to hide */
  description?: string
  /** Card background */
  tone?: TileTone
}

export function MembersCard({
  label,
  members,
  countLabel,
  description,
  tone = 'lemon',
  size = 's',
  className,
  ...props
}: MembersCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} data-slot="members-card" className={className} {...props}>
      <span className="text-sm font-medium" style={{ color: theme.soft }}>
        {label}
      </span>
      <AvatarGroup>
        {members.slice(0, 3).map((m, i) => (
          <Avatar key={i} hue={m.hue} size="lg">
            {m.src && <AvatarImage src={m.src} alt={m.label} />}
            <AvatarFallback>{m.label}</AvatarFallback>
          </Avatar>
        ))}
        {members.length > 3 && (
          <AvatarGroupCount size="lg" className="bg-(--tile-ink) text-(--tile-bg)">
            +{members.length - 3}
          </AvatarGroupCount>
        )}
      </AvatarGroup>
      <span className="flex min-w-0 items-baseline gap-1.5">
        <span className="shrink-0 font-glaze-display text-3xl leading-7.5 font-bold whitespace-nowrap">
          {countLabel}
        </span>
        {description && (
          <span className="truncate text-sm" style={{ color: theme.soft }}>
            {description}
          </span>
        )}
      </span>
    </Tile>
  )
}
