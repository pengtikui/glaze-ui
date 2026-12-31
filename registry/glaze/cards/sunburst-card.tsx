import * as React from 'react'
import { cn } from 'cn'
import { SunburstChart, type SunburstNode } from '@/components/ui/sunburst-chart'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { HUE_PALETTES } from '@/lib/tokens'

export interface SunburstCardProps extends CardTileProps<'t' | 'l'> {
  /** Heading above the group list */
  title: string
  /** Groups on the inner ring; `children` go on the ring around it */
  data: SunburstNode[]
  /** Caption below the total */
  totalLabel?: string
  /** Formats the total in the center, the listed child values and chart values */
  valueFormatter?: (value: number) => string
}

const sum = (node: SunburstNode): number => node.children?.reduce((total, child) => total + sum(child), 0) ?? node.value ?? 0

/** Two levels of shares at once; pick a group to list what is inside. */
export function SunburstCard({
  title,
  data,
  totalLabel,
  valueFormatter = (value) => value.toLocaleString(),
  size = 'l',
  tone = 'white',
  className,
  ...props
}: SunburstCardProps) {
  const [active, setActive] = React.useState(data[0]?.name)
  const total = data.reduce((all, node) => all + sum(node), 0)

  return (
    <Tile size={size} tone={tone} data-slot="sunburst-card" className={cn('@container', className)} {...props}>
      <div className="flex flex-1 flex-col gap-5 @sm:flex-row">
        <SunburstChart
          data={data}
          tone={tone}
          innerRadius={52}
          centerValue={valueFormatter(total)}
          centerLabel={totalLabel}
          valueFormatter={(value) => valueFormatter(Number(value))}
          onNodeClick={(node) => {
            const group = data.find((item) => item.name === node.name || item.children?.some((child) => child.name === node.name))
            if (group) setActive(group.name)
          }}
          className="h-44 min-w-0 shrink-0 @sm:h-auto @sm:min-h-72 @sm:flex-1 @sm:shrink"
        />
        <div className="flex w-full shrink-0 flex-col gap-3 @sm:w-2/5">
          <span className="text-xl font-semibold">{title}</span>
          <div className="flex flex-1 flex-col justify-center">
            {data.map((node) => {
              const palette = HUE_PALETTES[node.hue ?? 'accent']
              const open = node.name === active
              return (
                <div key={node.name} className="rounded-inner transition-colors" style={open ? { backgroundColor: palette[100], color: palette[900] } : undefined}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setActive(node.name)}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-inner px-3 py-2 text-sm @sm:py-2.5 font-medium outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                  >
                    <span className="size-2.5 rounded-full" style={{ backgroundColor: palette[500] }} />
                    <span className="min-w-0 flex-1 truncate text-start">{node.name}</span>
                    <span className="tabular-nums">{Math.round((sum(node) / total) * 100)}%</span>
                  </button>
                  {open && (
                    <ul className="m-0 flex list-none flex-col gap-1.5 px-3 pt-0 pb-3 ps-8 text-sm" style={{ color: palette[700] }}>
                      {node.children?.map((child) => (
                        <li key={child.name} className="flex justify-between gap-3 tabular-nums">
                          <span className="truncate">{child.name}</span>
                          {valueFormatter(sum(child))}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </Tile>
  )
}
