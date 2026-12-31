import * as React from 'react'
import { CheckIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface MedicationCardProps extends CardTileProps<'s' | 'w'> {
  /** Medicine name */
  name: string
  /** Amount and how to take it */
  dosage: string
  /** Doses of the day in order */
  doses: MedicationDose[]
  /** Called with the index of the dose that was just taken */
  onTake?: (index: number) => void
}

export interface MedicationDose {
  /** Time such as `08:00` */
  time: string
  taken?: boolean
}

export function MedicationCard({
  name,
  dosage,
  doses,
  onTake,
  size = 's',
  tone = 'white',
  className,
  ...props
}: MedicationCardProps) {
  const theme = TILE_THEMES[tone]
  const [taken, setTaken] = React.useState(() => doses.map((d) => Boolean(d.taken)))
  const next = taken.findIndex((t) => !t)

  const take = () => {
    setTaken((prev) => prev.map((t, i) => (i === next ? true : t)))
    onTake?.(next)
  }

  return (
    <Tile size={size} tone={tone} data-slot="medication-card" className={cn('gap-3', className)} {...props}>
      <div className="flex min-w-0 flex-col">
        <span className="truncate text-base font-semibold">{name}</span>
        <span className="truncate text-sm text-(--tile-soft)">{dosage}</span>
      </div>

      <ul className="m-0 flex list-none gap-2 p-0">
        {doses.map((dose, i) => (
          <li key={dose.time} className="flex flex-1 flex-col items-center gap-1 text-xs text-(--tile-soft)">
            <span
              className={cn(
                'grid size-7 place-items-center rounded-full',
                taken[i]
                  ? 'bg-(--tile-accent) text-glaze-on-accent'
                  : i === next
                    ? 'ring-2 ring-(--tile-accent) ring-inset'
                    : 'bg-(--tile-track)',
              )}
            >
              {taken[i] && <CheckIcon size={14} weight="bold" aria-label="已服用" />}
            </span>
            {dose.time}
          </li>
        ))}
      </ul>

      <Button size="sm" variant={theme.dark ? 'dark-surface' : 'primary'} disabled={next === -1} onClick={take}>
        {next === -1 ? '今天已服完' : `服用 ${doses[next]!.time}`}
      </Button>
    </Tile>
  )
}
