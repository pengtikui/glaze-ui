import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface CandidateCardProps extends CardTileProps<'t' | 'l'> {
  /** Name of the candidate */
  name: string
  /** Letters shown in the avatar */
  initials: string
  /** Color of the avatar */
  hue?: Hue
  /** Position applied for */
  position: string
  /** Facts such as experience, last company and expected salary */
  facts: { label: string; value: string }[]
  /** Skills shown as tags */
  skills?: string[]
  /** Hiring stages in order */
  stages: string[]
  /** Index of the current stage */
  currentStage: number
  /** Called when the pass button is clicked */
  onAdvance?: () => void
  /** Called when the reject button is clicked */
  onReject?: () => void
}

export function CandidateCard({
  name,
  initials,
  hue,
  position,
  facts,
  skills = [],
  stages,
  currentStage,
  onAdvance,
  onReject,
  size = 't',
  tone = 'white',
  className,
  ...props
}: CandidateCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} data-slot="candidate-card" className={cn('gap-4', className)} {...props}>
      <div className="flex items-center gap-3">
        <Avatar hue={hue} size="lg">
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-lg font-semibold">{name}</span>
          <span className="truncate text-sm text-(--tile-soft)">{position}</span>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex gap-1" role="img" aria-label={`${stages[currentStage]}，第 ${currentStage + 1} / ${stages.length} 步`}>
          {stages.map((stage, i) => (
            <span
              key={stage}
              className={cn('h-1.5 flex-1 rounded-full', i <= currentStage ? 'bg-(--tile-accent)' : 'bg-(--tile-track)')}
            />
          ))}
        </div>
        <div className="flex gap-1 text-xs">
          {stages.map((stage, i) => (
            <span
              key={stage}
              className={cn('flex-1 truncate', i === currentStage ? 'font-medium' : 'text-(--tile-soft)')}
            >
              {stage}
            </span>
          ))}
        </div>
      </div>

      <dl className="flex flex-col gap-2.5 text-sm">
        {facts.map((f) => (
          <div key={f.label} className="flex justify-between gap-4">
            <dt className="shrink-0 text-(--tile-soft)">{f.label}</dt>
            <dd className="m-0 truncate font-medium">{f.value}</dd>
          </div>
        ))}
      </dl>

      {skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {skills.map((s) => (
            <HueTag key={s} tone="neutral" size="sm">
              {s}
            </HueTag>
          ))}
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
        <Button variant={theme.dark ? 'dark-surface' : 'secondary'} onClick={onReject}>
          淘汰
        </Button>
        <Button variant={theme.dark ? 'dark-surface' : 'primary'} onClick={onAdvance}>
          通过
        </Button>
      </div>
    </Tile>
  )
}
