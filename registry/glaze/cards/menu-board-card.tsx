import { FireIcon, LeafIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'

export interface MenuBoardCardProps extends CardTileProps<'f'> {
  /** Restaurant or menu name */
  title: string
  /** Opening hours or the day it is for */
  meta?: string
  /** Picture beside the menu */
  picture?: string
  /** Menu sections, each with a heading and its dishes */
  sections: MenuBoardSection[]
  /** Currency symbol; leave empty to show numbers alone */
  currency?: string
}

export interface MenuBoardSection {
  name: string
  items: MenuBoardItem[]
}

export interface MenuBoardItem {
  name: string
  price: number
  spicy?: boolean
  vegetarian?: boolean
  soldOut?: boolean
}

/** Reads like the board on a restaurant wall: big headings, dotted lines, prices on the right. */
export function MenuBoardCard({
  title,
  meta,
  picture,
  sections,
  currency = '',
  size = 'f',
  tone = 'aqua-dark',
  className,
  ...props
}: MenuBoardCardProps) {
  return (
    <Tile size={size} tone={tone} data-slot="menu-board-card" className={cn('@container p-0', className)} {...props}>
      <div className="flex flex-1 flex-col @2xl:flex-row">
        <div className="flex shrink-0 flex-col justify-between gap-6 p-8 @2xl:w-1/4">
          <div className="flex flex-col gap-2">
            <span className="font-glaze-display text-5xl font-semibold tracking-tight text-(--tile-accent)">{title}</span>
            {meta && <span className="text-sm text-(--tile-soft)">{meta}</span>}
          </div>
          {picture && <img src={picture} alt="" className="aspect-square w-full max-w-44 rounded-full object-cover" />}
        </div>
        <div className="grid flex-1 gap-x-10 gap-y-8 p-8 @sm:grid-cols-2 @4xl:grid-cols-3">
          {sections.map((section) => (
            <section key={section.name} className="flex flex-col gap-3">
              <h2 className="m-0 border-b-2 border-(--tile-accent) pb-2 text-2xl font-semibold">{section.name}</h2>
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {section.items.map((item) => (
                  <li key={item.name} className={cn('flex items-baseline gap-2 text-base', item.soldOut && 'opacity-85')}>
                    <span className={cn('flex items-center gap-1.5', item.soldOut && 'line-through')}>
                      {item.name}
                      {item.spicy && <FireIcon size={16} weight="fill" className="text-glaze-coral-300" aria-label="辣" />}
                      {item.vegetarian && <LeafIcon size={16} weight="fill" className="text-glaze-mint-300" aria-label="素" />}
                    </span>
                    <span aria-hidden className="flex-1 border-b-2 border-dotted border-(--tile-ink)/25" />
                    <span className="font-semibold tabular-nums">{item.soldOut ? '售罄' : `${currency}${item.price}`}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </Tile>
  )
}
