import * as React from 'react'
import { MinusIcon, PlusIcon, TimerIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface RecipeCardProps extends CardTileProps<'t' | 'l'> {
  /** URL of the dish photo */
  picture: string
  /** Name of the dish */
  name: string
  /** Cooking time in minutes */
  minutes: number
  /** Servings the amounts are written for */
  servings: number
  /** Ingredients to tick off, with amounts for the base servings */
  ingredients: RecipeIngredient[]
  /** Called with the new number of servings */
  onServingsChange?: (servings: number) => void
}

export interface RecipeIngredient {
  name: string
  /** Leave out for "to taste" */
  amount?: number
  unit?: string
}

/** Amounts follow the number of servings; tick off what is ready. */
export function RecipeCard({
  picture,
  name,
  minutes,
  servings,
  ingredients,
  onServingsChange,
  size = 't',
  tone = 'mint',
  className,
  ...props
}: RecipeCardProps) {
  const theme = TILE_THEMES[tone]
  const [people, setPeople] = React.useState(servings)
  const [ready, setReady] = React.useState<readonly string[]>([])
  const button = theme.dark ? 'dark-surface' : 'ghost'

  const change = (next: number) => {
    setPeople(next)
    onServingsChange?.(next)
  }

  return (
    <Tile size={size} tone={tone} data-slot="recipe-card" className={cn('justify-start p-0', className)} {...props}>
      <img src={picture} alt="" className="h-44 w-full rounded-b-[50%_28%] object-cover" />
      <span className="absolute top-4 left-4 flex items-center gap-1 rounded-full bg-(--tile-bg) px-2.5 py-1 text-xs font-medium tabular-nums">
        <TimerIcon size={14} weight="bold" aria-hidden />
        {minutes} 分钟
      </span>
      <div className="flex flex-1 flex-col gap-3 px-6 pt-3 pb-5">
        <span className="text-center font-glaze-display text-xl font-semibold">{name}</span>
        <div className="flex items-center justify-center gap-2">
          <Button size="icon" variant={button} className="size-8 text-inherit" aria-label="少一人" disabled={people <= 1} onClick={() => change(people - 1)}>
            <MinusIcon size={14} weight="bold" />
          </Button>
          <span className="w-14 text-center text-sm font-medium tabular-nums" aria-live="polite">
            {people} 人份
          </span>
          <Button size="icon" variant={button} className="size-8 text-inherit" aria-label="多一人" disabled={people >= 12} onClick={() => change(people + 1)}>
            <PlusIcon size={14} weight="bold" />
          </Button>
        </div>
        <ul className="m-0 flex list-none flex-col p-0">
          {ingredients.map((item) => {
            const done = ready.includes(item.name)
            return (
              <li key={item.name}>
                <button
                  type="button"
                  aria-pressed={done}
                  onClick={() => setReady(done ? ready.filter((other) => other !== item.name) : [...ready, item.name])}
                  className={cn(
                    'flex min-h-8 w-full cursor-pointer items-baseline gap-2 rounded-item py-1.5 text-sm outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                    done && 'line-through opacity-45',
                  )}
                >
                  <span>{item.name}</span>
                  <span aria-hidden className="flex-1 border-b-2 border-dotted border-(--tile-track)" />
                  <span className="font-medium tabular-nums">
                    {item.amount == null
                      ? '适量'
                      : `${Number(((item.amount * people) / servings).toFixed(1))} ${item.unit ?? ''}`}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </Tile>
  )
}
