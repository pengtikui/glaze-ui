import { cn } from 'cn'
import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/components/ui/avatar'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface MembersCardProps extends CardTileProps<'s' | 'w'> {
  /** Small caption at the top of the card */
  label: string
  /** People as avatars: three are drawn (eight in `w`), the rest counted; label is the fallback text */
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
  const shown = size === 'w' ? 8 : 3

  return (
    <Tile size={size} tone={tone} data-slot="members-card" className={cn('@container', className)} {...props}>
      <div className={cn('flex flex-1 flex-col justify-between', size === 'w' && '@sm:grid @sm:grid-cols-[minmax(0,1fr)_auto] @sm:grid-rows-[1fr_auto] @sm:gap-x-6')}>
        <span className="text-sm font-medium" style={{ color: theme.soft }}>
          {label}
        </span>
        <AvatarGroup className={cn(size === 'w' && '@sm:col-start-2 @sm:row-span-2 @sm:row-start-1 @sm:self-center')}>
          {members.slice(0, shown).map((m, i) => (
            <Avatar key={i} hue={m.hue} size="lg">
              {m.src && <AvatarImage src={m.src} alt={m.label} />}
              <AvatarFallback>{m.label}</AvatarFallback>
            </Avatar>
          ))}
          {members.length > shown && (
            <AvatarGroupCount size="lg" className="bg-(--tile-ink) text-(--tile-bg)">
              +{members.length - shown}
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
      </div>
    </Tile>
  )
}
