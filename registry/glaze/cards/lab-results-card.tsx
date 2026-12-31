import { ArrowDownIcon, ArrowUpIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES } from '@/lib/tokens'

export interface LabResultsCardProps extends CardTileProps<'t' | 'l'> {
  /** Name of the panel */
  title: string
  /** When the sample was taken */
  takenAt?: string
  /** Tests of the panel; the ones out of range are listed first */
  tests: LabResult[]
}

export interface LabResult {
  name: string
  value: number
  unit: string
  /** Lowest and highest normal value */
  range: [low: number, high: number]
}

const offBy = ({ value, range: [low, high] }: LabResult) => (value > high ? 1 : value < low ? -1 : 0)

/** The normal range always takes the middle half of the track, whatever the unit. */
function toPct({ value, range: [low, high] }: LabResult) {
  return Math.min(97, Math.max(3, 25 + ((value - low) / (high - low)) * 50))
}

export function LabResultsCard({
  title,
  takenAt,
  tests,
  size = 't',
  tone = 'white',
  className,
  ...props
}: LabResultsCardProps) {
  const sorted = [...tests].sort((a, b) => Math.abs(offBy(b)) - Math.abs(offBy(a)))
  const abnormal = tests.filter((r) => offBy(r) !== 0).length

  return (
    <Tile size={size} tone={tone} data-slot="lab-results-card" className={cn('gap-5', className)} {...props}>
      <div className="flex flex-col">
        <div className="flex items-baseline justify-between gap-3">
          <span className="truncate text-base font-semibold">{title}</span>
          {takenAt && <span className="shrink-0 text-xs text-(--tile-soft)">{takenAt}</span>}
        </div>
        <span className={cn('text-sm', abnormal > 0 ? 'text-glaze-coral-700' : 'text-(--tile-soft)')}>{abnormal > 0 ? `${abnormal} 项超出范围` : '全部正常'}</span>
      </div>

      <ul className="m-0 flex flex-1 list-none flex-col justify-between gap-3 p-0">
        {sorted.map((result) => {
          const off = offBy(result)
          return (
            <li key={result.name} className="flex flex-col gap-1.5">
              <span className="flex items-baseline justify-between gap-2">
                <span className="truncate text-sm">{result.name}</span>
                <span className={cn('flex shrink-0 items-baseline gap-1 text-sm font-semibold tabular-nums', off !== 0 && 'text-glaze-coral-700')}>
                  {off > 0 && <ArrowUpIcon size={12} weight="bold" aria-label="偏高" className="self-center" />}
                  {off < 0 && <ArrowDownIcon size={12} weight="bold" aria-label="偏低" className="self-center" />}
                  {result.value}
                  <span className="text-xs font-normal text-(--tile-soft)">{result.unit}</span>
                </span>
              </span>
              <span dir="ltr" className="relative h-2 rounded-full bg-(--tile-track)">
                <span aria-hidden className="absolute inset-y-0 right-1/4 left-1/4" style={{ backgroundColor: HUE_PALETTES.mint[300] }} />
                <span
                  aria-hidden
                  className={cn('absolute top-1/2 size-3.5 -translate-1/2 rounded-full border-2 border-(--tile-bg)', off !== 0 ? 'bg-glaze-coral-500' : 'bg-(--tile-ink)')}
                  style={{ left: `${toPct(result)}%` }}
                />
              </span>
              <span aria-hidden dir="ltr" className="relative h-3.5 text-2xs text-(--tile-soft) tabular-nums">
                <span className="absolute left-1/4 -translate-x-1/2">{result.range[0]}</span>
                <span className="absolute left-3/4 -translate-x-1/2">{result.range[1]}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </Tile>
  )
}
