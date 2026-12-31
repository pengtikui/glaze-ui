import { cn } from 'cn'
import { Progress, ProgressRing } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue } from '@/lib/tokens'

export interface NutritionCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading of the card */
  title?: string
  /** Calories eaten today */
  calories: number
  /** Calorie goal of the day */
  goal: number
  /** Protein, carbs and fat in grams */
  nutrients: Nutrient[]
  /** Meals of the day */
  meals?: { name: string; items: string; calories: number }[]
}

export interface Nutrient {
  label: string
  /** Grams eaten */
  value: number
  /** Grams planned */
  goal: number
  hue: Hue
}

export function NutritionCard({
  title = '今日摄入',
  calories,
  goal,
  nutrients,
  meals = [],
  size = 't',
  tone = 'white',
  className,
  ...props
}: NutritionCardProps) {
  const left = goal - calories
  return (
    <Tile size={size} tone={tone} data-slot="nutrition-card" className={cn('justify-start gap-5', className)} {...props}>
      <span className="text-base font-semibold">{title}</span>

      <div className="flex items-center gap-5">
        <ProgressRing value={calories} max={goal} size={96} strokeWidth={9} aria-label={title}>
          <span className="flex flex-col items-center leading-none">
            <span className="text-xl font-semibold">{Math.abs(left).toLocaleString('en-US')}</span>
            <span className="mt-1 text-2xs text-(--tile-soft)">{left >= 0 ? '还可以吃' : '超出'}</span>
          </span>
        </ProgressRing>
        <ul className="m-0 flex min-w-0 flex-1 list-none flex-col gap-2.5 p-0">
          {nutrients.map((n) => (
            <li key={n.label} className="flex flex-col gap-1">
              <span className="flex justify-between gap-2 text-xs">
                <span className="truncate">{n.label}</span>
                <span className="shrink-0 text-(--tile-soft)">
                  {n.value}/{n.goal} g
                </span>
              </span>
              <Progress value={Math.min(n.value, n.goal)} max={n.goal} hue={n.hue} size="sm" aria-label={n.label} />
            </li>
          ))}
        </ul>
      </div>

      {meals.length > 0 && (
        <ul className="m-0 mt-auto flex list-none flex-col gap-3 p-0">
          {meals.map((meal) => (
            <li key={meal.name} className="flex items-center justify-between gap-3">
              <span className="flex min-w-0 flex-col">
                <span className="text-sm font-medium">{meal.name}</span>
                <span className="truncate text-xs text-(--tile-soft)">{meal.items}</span>
              </span>
              <span className="shrink-0 text-sm text-(--tile-soft)">{meal.calories} 千卡</span>
            </li>
          ))}
        </ul>
      )}
    </Tile>
  )
}
