import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface TypeSpecimenCardProps extends CardTileProps<'s' | 'w' | 't' | 'l'> {
  /** Typeface name */
  name: string
  /** CSS font-family; inherits the page font when omitted */
  fontFamily?: string
  /** Letters shown large */
  sample?: string
  /** Font weights offered as buttons under the sample */
  weights: FontWeightOption[]
  /** Weight shown at first */
  defaultWeight?: number
}

export interface FontWeightOption {
  value: number
  label: string
}

export function TypeSpecimenCard({
  name,
  fontFamily,
  sample = 'Ag',
  weights,
  defaultWeight,
  size = 's',
  tone = 'lilac',
  className,
  ...props
}: TypeSpecimenCardProps) {
  const theme = TILE_THEMES[tone]
  const [weight, setWeight] = React.useState(defaultWeight ?? weights[0]?.value ?? 400)

  return (
    <Tile size={size} tone={tone} data-slot="type-specimen-card" className={cn('justify-end p-0', className)} {...props}>
      <svg viewBox="0 26 260 156" preserveAspectRatio="xMidYMid meet" role="img" aria-label={sample} className="absolute inset-x-0 top-0 h-[calc(100%-(--spacing(11)))] w-full">
        <text x="132" y="142" textAnchor="middle" fontSize="150" letterSpacing="-6" fontWeight={weight} fill={theme.ink} style={{ fontFamily }}>
          {sample}
        </text>
      </svg>
      <span className="absolute top-4 left-5 text-xs font-medium text-(--tile-soft)">{name}</span>
      <div role="group" aria-label="字重" className="relative flex">
        {weights.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-label={`${option.value} ${option.label}`}
            aria-pressed={option.value === weight}
            title={option.label}
            onClick={() => setWeight(option.value)}
            className="h-11 flex-1 cursor-pointer bg-(--tile-bg) text-sm text-(--tile-soft) outline-none hover:text-(--tile-ink) focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-inset aria-pressed:bg-(--tile-ink) aria-pressed:text-(--tile-bg)"
            style={{ fontFamily, fontWeight: option.value }}
          >
            {option.value}
          </button>
        ))}
      </div>
    </Tile>
  )
}
