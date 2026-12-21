import * as React from 'react'
import { cn } from 'cn'
import { Checkbox } from '@/components/ui/checkbox'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface ChecklistItem {
  /** Unique task ID */
  id: string
  /** Task title */
  label: string
  /** Whether it is done */
  checked?: boolean
  /** Optional category tag */
  tag?: string
  /** Tag hue */
  hue?: Hue
}

export interface ChecklistCardProps extends CardTileProps {
  /** Card title */
  title: string
  /** To-do tasks */
  items: ChecklistItem[]
  /** Called when a checkbox changes */
  onCheckedChange?: (id: string, checked: boolean) => void
}

export function ChecklistCard({
  title,
  items,
  onCheckedChange,
  tone = 'white',
  size = 't',
  className,
  ...props
}: ChecklistCardProps) {
  const [checkedMap, setCheckedMap] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(items.map((it) => [it.id, Boolean(it.checked)])),
  )
  const doneCount = Object.values(checkedMap).filter(Boolean).length
  const theme = TILE_THEMES[tone]

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-4', className)} data-slot="checklist-card" {...props}>
      <div className="flex items-center justify-between">
        <span className="font-glaze-display text-[17px] font-semibold">{title}</span>
        <span className="font-glaze-mono text-[12px] font-semibold tabular-nums" style={{ color: theme.soft }}>
          {doneCount}/{items.length}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-3">
        {items.map((it) => {
          const isDone = Boolean(checkedMap[it.id])
          return (
            <div key={it.id} className="flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-[14px] font-medium select-none">
                  <Checkbox
                    checked={isDone}
                    onCheckedChange={(v) => {
                      const next = Boolean(v)
                      setCheckedMap((prev) => ({ ...prev, [it.id]: next }))
                      onCheckedChange?.(it.id, next)
                    }}
                  />
                  <span
                    className={isDone ? 'line-through' : undefined}
                    style={isDone ? { color: theme.soft } : undefined}
                  >
                    {it.label}
                  </span>
                </label>
              </div>
              {it.tag && (
                <HueTag hue={it.hue ?? 'periwinkle'} size="sm" className="shrink-0">
                  {it.tag}
                </HueTag>
              )}
            </div>
          )
        })}
      </div>
    </Tile>
  )
}
