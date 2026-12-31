import * as React from 'react'
import { cn } from 'cn'
import { Slider } from '@/components/ui/slider'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface MoodCardProps extends Omit<CardTileProps<'s' | 'w'>, 'tone'> {
  /** Mood at first, from 0 (awful) to 100 (great) */
  defaultValue?: number
  /** Called while the slider moves */
  onValueChange?: (value: number) => void
}

const MOODS: { label: string; tone: TileTone }[] = [
  { label: '很糟', tone: 'coral' },
  { label: '有点低落', tone: 'lilac' },
  { label: '一般', tone: 'sky' },
  { label: '不错', tone: 'mint' },
  { label: '很开心', tone: 'lemon' },
]

/** The face and the card color follow the slider. */
export function MoodCard({ defaultValue = 50, onValueChange, size = 's', className, ...props }: MoodCardProps) {
  const [value, setValue] = React.useState(defaultValue)
  const mood = MOODS[Math.min(MOODS.length - 1, Math.floor((value / 100) * MOODS.length))]!
  const theme = TILE_THEMES[mood.tone]
  // -1 frown … 1 smile
  const smile = value / 50 - 1

  return (
    <Tile
      size={size}
      tone={mood.tone}
      data-slot="mood-card"
      className={cn('items-center gap-3 transition-colors duration-300', className)}
      {...props}
    >
      <svg viewBox="0 0 120 84" aria-hidden className="h-24 w-full" fill="none" stroke={theme.ink} strokeWidth="8" strokeLinecap="round">
        <path d={`M34 ${28 - smile * 4}V${38 + smile * 2}`} />
        <path d={`M86 ${28 - smile * 4}V${38 + smile * 2}`} />
        <path d={`M30 ${62 - smile * 6}Q60 ${62 + smile * 24} 90 ${62 - smile * 6}`} />
        <path d={`M24 ${12 + Math.max(0, -smile) * 2}L42 ${12 - Math.max(0, -smile) * 8}`} strokeWidth="5" />
        <path d={`M96 ${12 + Math.max(0, -smile) * 2}L78 ${12 - Math.max(0, -smile) * 8}`} strokeWidth="5" />
      </svg>
      <span className="text-lg font-semibold" aria-live="polite">
        {mood.label}
      </span>
      <Slider
        hue="ink"
        value={value}
        aria-label="今天的心情"
        onValueChange={(next) => {
          const mood = Number(next)
          setValue(mood)
          onValueChange?.(mood)
        }}
      />
    </Tile>
  )
}
