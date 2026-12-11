import { Avatar, AvatarFallback, AvatarGroup, AvatarGroupCount, AvatarImage } from '@/components/ui/avatar'
import { Tile } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface MembersCardProps {
  label: string
  members: { label: string; hue: Hue; src?: string }[]
  countLabel: string
  description?: string
  tone?: TileTone
}

export function MembersCard({
  label,
  members,
  countLabel,
  description,
  tone = 'lemon',
}: MembersCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size="s" tone={tone}>
      <span className="text-[14px] font-medium" style={{ color: theme.soft }}>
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
        <span className="shrink-0 font-glaze-display text-[26px] leading-7.5 font-extrabold whitespace-nowrap">
          {countLabel}
        </span>
        {description && (
          <span className="truncate text-[13px]" style={{ color: theme.soft }}>
            {description}
          </span>
        )}
      </span>
    </Tile>
  )
}
