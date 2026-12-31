import { cn } from 'cn'
import { CheckIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES, type Hue, type TileTone } from '@/lib/tokens'

export interface PricingPlansCardProps extends CardTileProps<'l' | 'f'> {
  /** Plans side by side, only the first three are shown; highlighted marks the featured one */
  plans: {
    id: string
    name: string
    price: string
    period: string
    badge?: string
    hue: Hue
    features: string[]
    highlighted?: boolean
  }[]
  /** Called with the plan id when its button is clicked */
  onSelect?: (id: string) => void
  /** Card background */
  tone?: TileTone
}

export function PricingPlansCard({
  plans,
  onSelect,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: PricingPlansCardProps) {
  return (
    <Tile size={size} tone={tone} data-slot="pricing-plans-card" className={cn('@container', className)} {...props}>
      <div className="grid flex-1 grid-cols-1 gap-4 @lg:grid-cols-3">
        {plans.slice(0, 3).map((p) => (
          <div
            key={p.id}
            className="flex flex-col justify-between gap-5 rounded-overlay p-5"
            style={{
              backgroundColor: p.highlighted ? HUE_PALETTES[p.hue][100] : 'var(--glaze-n25)',
              color: p.highlighted ? HUE_PALETTES[p.hue][900] : 'var(--glaze-n900)',
            }}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="font-glaze-display text-base font-semibold">{p.name}</span>
                {p.badge && (
                  <HueTag hue={p.hue} tone={p.highlighted ? 'solid' : 'soft'} size="sm">
                    {p.badge}
                  </HueTag>
                )}
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="font-glaze-display text-4xl leading-none font-bold">
                  {p.price}
                </span>
                <span className="text-sm opacity-70">{p.period}</span>
              </div>
              <ul className="mt-4 flex flex-col gap-2">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <CheckIcon size={14} weight="bold" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Button
              variant={p.highlighted ? 'primary' : 'secondary'}
              onClick={() => onSelect?.(p.id)}
              className="w-full"
            >
              选择 {p.name}
            </Button>
          </div>
        ))}
      </div>
    </Tile>
  )
}
