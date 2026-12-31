import { BookOpenIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AiSourceItem, type AiSourceEntry } from '@/components/ui/ai-sources'
import { HueTag } from '@/components/ui/hue-tag'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type TileTone } from '@/lib/tokens'

export interface AiSourcesCardProps extends CardTileProps<'t' | 'l' | 'f'> {
  /** Heading of the card */
  title?: string
  /** Line under the heading, e.g. the query that was searched; omit to hide it */
  queryLabel?: string
  /** Sources listed in the card; their count is shown in the header */
  sources: AiSourceEntry[]
  /** Card background */
  tone?: TileTone
}

export function AiSourcesCard({
  title = '参考来源',
  queryLabel,
  sources,
  tone = 'white',
  size = 't',
  className,
  ...props
}: AiSourcesCardProps) {
  const theme = TILE_THEMES[tone]

  return (
    <Tile size={size} tone={tone} className={cn('justify-start gap-3', className)} data-slot="ai-sources-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <BookOpenIcon size={17} weight="duotone" style={{ color: theme.accent }} />
          <span className="font-glaze-display text-base font-semibold">{title}</span>
        </div>
        <HueTag hue="sky" size="xs">
          {sources.length} 篇
        </HueTag>
      </div>

      {queryLabel && (
        <span className="-mt-1 text-sm" style={{ color: theme.soft }}>
          {queryLabel}
        </span>
      )}

      <div className="flex flex-1 flex-col gap-2 overflow-y-auto">
        {sources.map((src) => (
          <AiSourceItem
            key={src.id}
            title={src.title}
            href={src.url}
            domain={src.domain}
            snippet={src.snippet}
            score={src.score}
            hue={src.hue}
            className={theme.id === 'white' ? 'bg-glaze-n25 hover:bg-glaze-n150' : undefined}
          />
        ))}
      </div>
    </Tile>
  )
}
