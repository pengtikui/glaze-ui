import * as React from 'react'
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

export interface HierarchyCardProps extends CardTileProps {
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
  return (
    <Tile size={size} tone={tone} data-slot="hierarchy-card" className={className} {...props}>
      <div className="overflow-x-auto">
        <div className="min-w-215 flex items-start text-sm leading-4.5">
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
        <div
          aria-hidden="true"
          className="shrink-0 w-7 h-0.5 mt-7.75 bg-glaze-n300"
        />

        {/* Groups Column */}
        <div className="flex-1 min-w-0 flex flex-col gap-3">
          {groups.map((group, idx) => {
            const isFirst = idx === 0
            const isLast = idx === groups.length - 1
            return (
              <div
                key={idx}
                className="relative ms-7 p-3.5 rounded-inner bg-glaze-n25 flex flex-col gap-3"
                style={{
                  boxShadow: group.highlightWarning
                    ? 'inset 0 0 0 1.5px var(--glaze-coral-300)'
                    : 'none',
                }}
              >
                {/* Vertical tree branch spine */}
                {!(isFirst && isLast) && (
                  <span
                    aria-hidden="true"
                    className="absolute -start-7 w-0.5 bg-glaze-n300"
                    style={{
                      top: isFirst ? '32px' : '0px',
                      bottom: isLast ? 'auto' : '-12px',
                      height: isLast ? '33px' : 'auto',
                    }}
                  />
                )}
                {/* Horizontal connector into group */}
                <span
                  aria-hidden="true"
                  className="absolute -start-7 top-7.75 w-7 h-0.5 bg-glaze-n300"
                />

                {/* Group Header */}
                <div className="flex items-center gap-3 min-h-9">
                  <ItemIcon hue={group.hue} size="sm" className="text-sm">
                    {group.mark}
                  </ItemIcon>
                  <span className="flex-1 min-w-0 flex flex-col gap-0.5">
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
                <div className="grid grid-cols-[repeat(auto-fill,minmax(min(175px,100%),1fr))] gap-x-4 gap-y-2.5 pt-3 border-t border-glaze-n100">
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
