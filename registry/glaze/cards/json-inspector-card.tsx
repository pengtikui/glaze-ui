import * as React from 'react'
import { CopyIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { CopyButton } from '@/components/ui/copy-button'
import { HueTag } from '@/components/ui/hue-tag'
import { JsonViewer } from '@/components/ui/json-viewer'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES } from '@/lib/tokens'

export interface JsonInspectorCardProps extends CardTileProps<'l' | 'f'> {
  /** Card title */
  title: string
  /** Subtitle (e.g. endpoint path or response time) */
  subtitle?: string
  /** Status or format badge in the top-right corner (e.g. 200 OK) */
  badge?: string
  /** Any JSON data to display */
  data: unknown
  /** Root key name */
  rootName?: string
  /** Default expand depth */
  defaultExpandDepth?: number
}

export function JsonInspectorCard({
  title,
  subtitle,
  badge,
  data,
  rootName,
  defaultExpandDepth = 2,
  size = 'l',
  tone = 'white',
  className,
  ...props
}: JsonInspectorCardProps) {
  const theme = TILE_THEMES[tone]

  const serialized = React.useMemo(() => {
    try {
      return JSON.stringify(data, null, 2) ?? String(data)
    } catch {
      return String(data)
    }
  }, [data])

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="json-inspector-card"
      className={cn('justify-between gap-3.5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="truncate font-glaze-display text-base font-semibold">{title}</span>
            {badge && (
              <HueTag hue="sky" size="xs" tone={theme.dark ? 'solid' : 'soft'}>
                {badge}
              </HueTag>
            )}
          </div>
          {subtitle && (
            <div
              className="mt-0.5 truncate font-glaze-mono text-xs"
              style={{ color: theme.soft }}
            >
              {subtitle}
            </div>
          )}
        </div>

        <CopyButton
          value={serialized}
          size="sm"
          variant={theme.dark ? 'dark-surface' : 'secondary'}
        >
          <CopyIcon size={14} weight="bold" />
          复制 JSON
        </CopyButton>
      </div>

      <JsonViewer
        data={data}
        rootName={rootName}
        defaultExpandDepth={defaultExpandDepth}
        surface={theme.id === 'white' ? 'soft' : 'white'}
        className="min-h-60 flex-1 overflow-y-auto"
      />
    </Tile>
  )
}
