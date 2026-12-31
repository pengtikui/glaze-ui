import * as React from 'react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Slider, SliderControl, SliderIndicator, SliderLabel, SliderThumb, SliderTrack } from '@/components/ui/slider'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue } from '@/lib/tokens'

export interface GradingRubricCardProps extends CardTileProps<'t' | 'l'> {
  /** Student being graded */
  student: { name: string; initials: string; hue?: Hue }
  /** What was handed in */
  assignment: string
  /** What is graded, with the most points each part can get */
  criteria: GradingCriterion[]
  /** Points given at first, by criterion id */
  defaultScores?: Record<string, number>
  /** Called with the points when one changes */
  onScoresChange?: (scores: Record<string, number>) => void
  /** Called with the points and their total when the grade is saved */
  onSubmit?: (scores: Record<string, number>, total: number) => void
}

export interface GradingCriterion {
  id: string
  label: string
  max: number
}

/** One slider per criterion; the total follows, and the grade can be saved once everything has points. */
export function GradingRubricCard({
  student,
  assignment,
  criteria,
  defaultScores = {},
  onScoresChange,
  onSubmit,
  size = 't',
  tone = 'lilac',
  className,
  ...props
}: GradingRubricCardProps) {
  const theme = TILE_THEMES[tone]
  const hue: Hue = theme.dark || theme.id === 'white' ? 'accent' : (theme.id as Hue)
  const [scores, setScores] = React.useState(defaultScores)
  const [saved, setSaved] = React.useState(false)
  const total = criteria.reduce((sum, c) => sum + (scores[c.id] ?? 0), 0)
  const max = criteria.reduce((sum, c) => sum + c.max, 0)
  const complete = criteria.every((c) => scores[c.id] !== undefined)

  const give = (id: string, points: number) => {
    const next = { ...scores, [id]: points }
    setScores(next)
    setSaved(false)
    onScoresChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} data-slot="grading-rubric-card" className={cn('gap-5', className)} {...props}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-2">
          <Avatar hue={student.hue} size="md">
            <AvatarFallback>{student.initials}</AvatarFallback>
          </Avatar>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-base font-semibold">{student.name}</span>
            <span className="truncate text-sm text-(--tile-soft)">{assignment}</span>
          </span>
        </div>
        <span className="shrink-0 text-5xl font-bold tracking-tight tabular-nums" aria-live="polite">
          {total}
          <span className="text-base font-medium tracking-normal text-(--tile-soft)">/{max}</span>
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-around gap-3">
        {criteria.map((c) => (
          <Slider
            key={c.id}
            hue={hue}
            max={c.max}
            value={scores[c.id] ?? 0}
            onValueChange={(points) => give(c.id, points as number)}
            className="gap-1"
          >
            <span className="flex justify-between gap-2 text-sm">
              <SliderLabel className="truncate font-medium text-(--tile-ink)">{c.label}</SliderLabel>
              <span className="text-(--tile-soft) tabular-nums">{scores[c.id] === undefined ? '未评' : `${scores[c.id]} / ${c.max}`}</span>
            </span>
            <SliderControl>
              <SliderTrack className="bg-(--tile-track)">
                <SliderIndicator />
                <SliderThumb />
              </SliderTrack>
            </SliderControl>
          </Slider>
        ))}
      </div>

      <Button
        variant={theme.dark ? 'dark-surface' : 'primary'}
        disabled={!complete || saved}
        onClick={() => {
          setSaved(true)
          onSubmit?.(scores, total)
        }}
      >
        {saved ? '已保存' : '保存成绩'}
      </Button>
    </Tile>
  )
}
