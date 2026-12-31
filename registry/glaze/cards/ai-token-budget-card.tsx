import { SparkleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  AiContextMeter,
  AiContextMeterBreakdown,
  AiContextMeterContent,
  AiContextMeterDetails,
  AiContextMeterHeader,
  AiContextMeterTrigger,
  type AiContextUsage,
} from '@/components/ui/ai-context-meter'
import { Progress } from '@/components/ui/progress'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface AiTokenBudgetCardProps extends CardTileProps<'s' | 'w'> {
  /** Caption in the card header */
  label?: string
  /** Token counts of the context window, with an optional estimated cost */
  usage: AiContextUsage
  /** Cache hit rate, pre-formatted, e.g. 64%; omit to hide it */
  cacheHitRate?: string
  /** Color of the usage progress bar */
  hue?: Hue
  /** Card background */
  tone?: TileTone
}

export function AiTokenBudgetCard({
  label = '上下文窗口',
  usage,
  cacheHitRate,
  hue = 'accent',
  tone = 'white',
  size = 's',
  className,
  ...props
}: AiTokenBudgetCardProps) {
  const theme = TILE_THEMES[tone]
  const pct = Math.min(100, Math.round((usage.usedTokens / Math.max(1, usage.maxTokens)) * 100))

  return (
    <Tile size={size} tone={tone} className={cn('justify-between gap-3', className)} data-slot="ai-token-budget-card" {...props}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <SparkleIcon size={14} weight="duotone" style={{ color: theme.accent }} />
          <span className="text-sm font-semibold" style={{ color: theme.soft }}>
            {label}
          </span>
        </div>
        <AiContextMeter usage={usage}>
          <AiContextMeterTrigger surface={theme.id === 'white' ? 'soft' : 'white'} />
          <AiContextMeterContent>
            <AiContextMeterHeader />
            <AiContextMeterBreakdown />
            <AiContextMeterDetails />
          </AiContextMeterContent>
        </AiContextMeter>
      </div>

      <div className="flex flex-col gap-1">
        <div className="flex items-baseline gap-1.5">
          <span className="font-glaze-display text-3xl leading-none font-bold tracking-tight">
            {(usage.usedTokens / 1000).toFixed(1)}k
          </span>
          <span className="text-sm font-semibold" style={{ color: theme.soft }}>
            / {Math.round(usage.maxTokens / 1000)}k
          </span>
        </div>
        {(cacheHitRate || usage.estimatedCost) && (
          <span className="text-xs" style={{ color: theme.soft }}>
            {[cacheHitRate && `缓存命中 ${cacheHitRate}`, usage.estimatedCost].filter(Boolean).join(' · ')}
          </span>
        )}
      </div>

      <Progress aria-label={label} value={pct} hue={hue} size="sm" />
    </Tile>
  )
}
