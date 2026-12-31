import { UserIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { RollingNumber } from '@/components/ui/rolling-number'
import { TILE_THEMES } from '@/lib/tokens'

export interface QueueNumberCardProps extends CardTileProps<'w' | 't'> {
  /** Where the queue is */
  place: string
  /** Letters in front of the numbers */
  prefix?: string
  /** Your number */
  number: number
  /** Number being served right now */
  serving: number
  /** Minutes each person ahead takes, used to estimate the wait */
  minutesEach: number
  /** Where to go when the number comes up */
  counter: string
  /** Called when the cancel button is clicked */
  onCancel?: () => void
}

/** The line of people gets shorter as `serving` moves up; at your turn the card says where to go. */
export function QueueNumberCard({
  place,
  prefix = '',
  number,
  serving,
  minutesEach,
  counter,
  onCancel,
  size = 't',
  tone = 'coral',
  className,
  ...props
}: QueueNumberCardProps) {
  const theme = TILE_THEMES[tone]
  const ahead = Math.max(0, number - serving)
  const shown = Math.min(ahead, 9)
  const code = (value: number) => `${prefix}${String(value).padStart(3, '0')}`

  const wide = size === 'w'

  return (
    <Tile size={size} tone={tone} data-slot="queue-number-card" className={cn('@container', className)} {...props}>
      <div className={cn('flex flex-1 flex-col gap-6', wide && '@sm:flex-row')}>
        <div className={cn('flex flex-1 flex-col justify-between gap-6', wide && '@sm:gap-3')}>
          <div className="flex flex-col gap-1">
            <span className="text-sm text-(--tile-soft)">{place}</span>
            <span className="text-6xl font-bold tracking-tight tabular-nums">{code(number)}</span>
          </div>

          <div className={cn('flex flex-col gap-3', wide && '@sm:gap-1')}>
            <div aria-hidden className="flex flex-wrap items-end gap-1.5">
              {Array.from({ length: shown }, (_, i) => (
                <UserIcon key={i} size={22} weight="fill" className="text-(--tile-accent)/60" />
              ))}
              <UserIcon size={34} weight="fill" className="text-(--tile-ink)" />
              {ahead > shown && <span className="text-sm text-(--tile-soft)">+{ahead - shown}</span>}
            </div>
            <span className="text-lg font-semibold" aria-live="polite">
              {ahead > 0 ? (
                <>
                  前面 <RollingNumber value={ahead} /> 位
                </>
              ) : (
                `请到${counter}`
              )}
            </span>
          </div>
        </div>

        <div
          className={cn(
            'flex flex-col gap-4 border-t-2 border-dashed border-(--tile-track) pt-4',
            wide && '@sm:w-52 @sm:justify-between @sm:border-s-2 @sm:border-t-0 @sm:ps-6 @sm:pt-0',
          )}
        >
          <dl className="m-0 flex justify-between gap-3">
            <div className="flex flex-col">
              <dt className="text-xs text-(--tile-soft)">正在叫号</dt>
              <dd className="m-0 text-xl font-semibold tracking-tight tabular-nums">{code(Math.min(serving, number))}</dd>
            </div>
            <div className="flex flex-col items-end">
              <dt className="text-xs text-(--tile-soft)">预计等待</dt>
              <dd className="m-0 text-xl font-semibold tracking-tight tabular-nums">{ahead * minutesEach} 分钟</dd>
            </div>
          </dl>
          <Button variant={theme.dark ? 'dark-surface' : 'secondary'} onClick={onCancel}>
            取消排队
          </Button>
        </div>
      </div>
    </Tile>
  )
}
