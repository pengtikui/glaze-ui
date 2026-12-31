import { HueTag } from '@/components/ui/hue-tag'
import { cn } from 'cn'
import { Meter, MeterValue } from '@/components/ui/meter'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface BudgetMeterCardProps extends CardTileProps<'s' | 'w' | 'f'> {
  /** Name of the budget */
  label: string
  /** Amount spent so far, shown in yuan */
  spent: number
  /** Total budget in yuan */
  budget: number
  /** Tags under the meter, each with a name, a formatted amount and a color */
  categories: { name: string; amount: string; hue: Hue }[]
  /** Card background */
  tone?: TileTone
}

export function BudgetMeterCard({
  label,
  spent,
  budget,
  categories,
  tone = 'white',
  size = 'w',
  className,
  ...props
}: BudgetMeterCardProps) {
  const theme = TILE_THEMES[tone]
  return (
    <Tile size={size} tone={tone} className={cn('justify-between', className)} data-slot="budget-meter-card" {...props}>
      <div className={cn('flex', size === 's' ? 'flex-col' : 'items-baseline justify-between')}>
        <span className="text-sm font-semibold" style={{ color: theme.soft }}>
          {label}
        </span>
        <div className="font-glaze-display text-xl font-semibold">
          ¥{spent.toLocaleString()}{' '}
          <span className="text-sm font-medium text-glaze-n600">
            / ¥{budget.toLocaleString()}
          </span>
        </div>
      </div>
      <Meter aria-label={label} value={spent} max={budget}>
        <MeterValue>{`${Math.round((spent / budget) * 100)}% 已用`}</MeterValue>
      </Meter>
      <div className={cn('flex flex-wrap', size === 's' ? 'gap-1.5' : 'gap-2')}>
        {categories.map((c) => (
          <HueTag key={c.name} hue={c.hue} size="sm">
            {c.name} {c.amount}
          </HueTag>
        ))}
      </div>
    </Tile>
  )
}
