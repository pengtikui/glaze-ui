import * as React from 'react'
import { cn } from 'cn'
import { TreeStructureIcon } from '@phosphor-icons/react'
import { HueTag } from '@/components/ui/hue-tag'
import { ItemIcon } from '@/components/ui/item-icon'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import type { Hue, Status, TileTone } from '@/lib/tokens'

export interface HierarchyChild {
  name: string
  tag: string
  tagHue: Hue
  meta: string
  status?: 'normal' | 'warn' | 'off'
}

export interface HierarchyGroup {
  mark: React.ReactNode
  hue: Hue
  name: string
  meta: string
  status: Status
  statusLabel: string
  highlightWarning?: boolean
  children: HierarchyChild[]
}

export interface HierarchyCardProps extends CardTileProps<'l' | 'f'> {
  /** Name of the root node */
  rootTitle: string
  /** Line under the root name */
  rootSubtitle: string
  /** Icon of the root node; a tree icon when omitted */
  rootIcon?: React.ReactNode
  /** Branches under the root, each with its own child items */
  groups: HierarchyGroup[]
  /** Card background */
  tone?: TileTone
}

export function HierarchyCard({
  rootTitle,
  rootSubtitle,
  rootIcon,
  groups,
  tone = 'white',
  size = 'f',
  className,
  ...props
}: HierarchyCardProps) {
  const large = size === 'l'

  return (
    <Tile size={size} tone={tone} data-slot="hierarchy-card" className={className} {...props}>
      <div className="overflow-x-auto">
        <div className={cn('flex text-sm leading-4.5', large ? 'flex-col gap-3' : 'min-w-215 items-start')}>
        {/* Root Node */}
        <div className="shrink-0 w-47 h-16 px-3 flex items-center gap-2.5 glaze-on-dark rounded-inner bg-glaze-sky-dark text-glaze-n0">
          <ItemIcon onTone="sky-dark" size="sm">
            {rootIcon ?? <TreeStructureIcon />}
          </ItemIcon>
          <span className="min-w-0">
            <b className="font-semibold block truncate">{rootTitle}</b>
            <span className="text-xs text-glaze-n0/75 block truncate">
              {rootSubtitle}
            </span>
          </span>
        </div>

        {/* Horizontal connector from root */}
        {!large && (
          <div
            aria-hidden="true"
            className="shrink-0 w-7 h-0.5 mt-7.75 bg-glaze-n300"
          />
        )}

        {/* Groups Column */}
        <div className={cn('flex min-w-0 flex-1 flex-col gap-3', large && 'ps-6')}>
          {groups.map((group, idx) => {
            const isFirst = idx === 0
            const isLast = idx === groups.length - 1
            return (
              <div
                key={idx}
                className={cn('relative ms-7 flex flex-col rounded-inner bg-glaze-n25', large ? 'gap-2 px-3.5 py-3' : 'gap-3 p-3.5')}
                style={{
                  boxShadow: group.highlightWarning
                    ? 'inset 0 0 0 1.5px var(--glaze-coral-300)'
                    : 'none',
                }}
              >
                {/* Vertical tree branch spine */}
                {(large || !(isFirst && isLast)) && (
                  <span
                    aria-hidden="true"
                    className="absolute -start-7 w-0.5 bg-glaze-n300"
                    style={{
                      top: isFirst ? (large ? '-12px' : '32px') : '0px',
                      bottom: isLast ? 'auto' : '-12px',
                      height: isLast ? (large && isFirst ? '45px' : '33px') : 'auto',
                    }}
                  />
                )}
                {/* Horizontal connector into group */}
                <span
                  aria-hidden="true"
                  className="absolute -start-7 top-7.75 w-7 h-0.5 bg-glaze-n300"
                />

                {/* Group Header */}
                <div className={cn('flex min-h-9 items-center gap-3', large && 'flex-wrap gap-y-2')}>
                  <ItemIcon hue={group.hue} size="sm" className="text-sm">
                    {group.mark}
                  </ItemIcon>
                  <span className={cn('flex min-w-0 flex-1 flex-col gap-0.5', large && 'basis-24')}>
                    <b className="text-base font-semibold text-(--tile-ink)">
                      {group.name}
                    </b>
                    <span className="text-xs text-(--tile-soft)">
                      {group.meta}
                    </span>
                  </span>
                  <StatusPill status={group.status}>
                    {group.statusLabel}
                  </StatusPill>
                </div>

                {/* Group Children */}
                <div className={cn('grid grid-cols-[repeat(auto-fill,minmax(min(175px,100%),1fr))] gap-x-4 gap-y-2.5 border-t border-glaze-n100', large ? 'pt-2' : 'pt-3')}>
                  {group.children.map((c, ci) => {
                    const isWarn = c.status === 'warn'
                    const isOff = c.status === 'off'
                    return (
                      <div
                        key={ci}
                        className="flex items-start gap-2.5"
                        style={{ opacity: isOff ? 0.6 : 1 }}
                      >
                        <StatusDot status={
                            isWarn ? 'error' : isOff ? 'disabled' : 'normal'
                          } mode={isWarn ? 'ripple' : 'static'} size="sm" className="mt-1.5" />
                        <span className="flex flex-col gap-0.75 min-w-0">
                          <span className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-sm font-semibold text-(--tile-ink)">
                              {c.name}
                            </span>
                            <HueTag hue={c.tagHue} size="xs">
                              {c.tag}
                            </HueTag>
                          </span>
                          <span
                            className="text-xs"
                            style={{ color: isWarn ? 'var(--glaze-coral-700)' : 'var(--glaze-n600)' }}
                          >
                            {c.meta}
                          </span>
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
      </div>
    </Tile>
  )
}
