import { HueTag } from '@/components/ui/hue-tag'
import { cn } from 'cn'
import { Meter, MeterValue } from '@/components/ui/meter'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface BudgetMeterCardProps extends CardTileProps {
  label: string
  spent: number
  budget: number
  categories: { name: string; amount: string; hue: Hue }[]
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
      <div className="flex items-baseline justify-between">
        <span className="text-[14px] font-semibold" style={{ color: theme.soft }}>
          {label}
        </span>
        <div className="font-glaze-display text-[22px] font-semibold">
          ¥{spent.toLocaleString()}{' '}
          <span className="text-[14px] font-medium text-glaze-n500">
            / ¥{budget.toLocaleString()}
          </span>
        </div>
      </div>
      <Meter value={spent} max={budget}>
        <MeterValue>{`${Math.round((spent / budget) * 100)}% 已用`}</MeterValue>
      </Meter>
      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <HueTag key={c.name} hue={c.hue} size="sm">
            {c.name} {c.amount}
          </HueTag>
        ))}
      </div>
    </Tile>
  )
}
