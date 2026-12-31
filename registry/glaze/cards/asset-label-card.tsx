import { cn } from 'cn'
import { MatrixCode } from '@/components/ui/matrix-code'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface AssetLabelCardProps extends CardTileProps<'s' | 'w'> {
  /** Asset or part number, also the content of the code */
  code: string
  /** Name of the asset or part, shown under the code */
  name: string
  /** Short rows printed on the label, the first two in `s` */
  fields: { label: string; value: string }[]
  /** Handling note on the striped edge */
  notice?: string
}

/** Looks like the printed label on a machine or a crate. */
export function AssetLabelCard({
  code,
  name,
  fields,
  notice,
  size = 'w',
  tone = 'lemon',
  className,
  ...props
}: AssetLabelCardProps) {
  const theme = TILE_THEMES[tone]

  const small = size === 's'

  return (
    <Tile size={size} tone={tone} data-slot="asset-label-card" className={cn('flex-row justify-start gap-0 p-0', className)} {...props}>
      <div
        aria-hidden={!notice}
        className={cn('flex shrink-0 items-center justify-center', small ? 'w-9' : 'w-11')}
        style={{
          backgroundImage: `repeating-linear-gradient(-45deg, ${theme.ink} 0 12px, ${theme.accent} 12px 24px)`,
        }}
      >
        {notice && (
          <span className="rotate-180 rounded-thumb bg-(--tile-ink) px-1 py-2 text-xs font-medium tracking-wide text-(--tile-bg) [writing-mode:vertical-rl]">
            {notice}
          </span>
        )}
      </div>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-5">
        <div className={cn('flex items-start justify-between', small ? 'gap-2' : 'gap-4')}>
          <div className="flex min-w-0 flex-col gap-1">
            <span className={cn('font-glaze-mono font-semibold tracking-tight break-all', small ? 'text-lg' : 'text-2xl')}>{code}</span>
            <span className="text-sm text-(--tile-soft)">{name}</span>
          </div>
          <MatrixCode value={code} className={cn('rounded-item', small ? 'size-14 p-1' : 'size-22 p-2')} />
        </div>
        <dl className="m-0 grid auto-cols-fr grid-flow-col border-t-2 border-(--tile-ink) pt-2.5">
          {(small ? fields.slice(0, 2) : fields).map((field) => (
            <div key={field.label} className="flex min-w-0 flex-col">
              <dt className="text-xs text-(--tile-soft)">{field.label}</dt>
              <dd className="m-0 truncate font-glaze-mono text-sm font-medium">{field.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Tile>
  )
}
