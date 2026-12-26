import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import { Popover as BasePopover } from '@base-ui/react/popover'
import { Select as BaseSelect } from '@base-ui/react/select'
import { CaretDownIcon, CheckIcon, CpuIcon, LightningIcon, SparkleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { HUE_PALETTES, SEMANTIC_TOKENS, type Hue } from '@/lib/tokens'
import { POPUP_SURFACE, POPUP_TRANSITION_CLASS, PopupTriggerScope } from '@/lib/motion'

export interface AiContextMeterProps extends React.ComponentProps<typeof BasePopover.Root> {
  /** Token counts and estimated cost of the current context */
  usage: AiContextUsage
}

export interface AiContextUsage {
  usedTokens: number
  maxTokens: number
  inputTokens?: number
  outputTokens?: number
  cachedTokens?: number
  reasoningTokens?: number
  estimatedCost?: string
}

const SURFACE_CLASS = {
  soft: 'bg-glaze-n50 hover:bg-glaze-n100',
  white: 'bg-glaze-n0 hover:bg-glaze-n25',
} as const

function formatCompactTokens(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}k`
  return String(n)
}

interface AiContextMeterContextValue {
  usage: AiContextUsage
  pct: number
  ringColor: string
}

const AiContextMeterContext = React.createContext<AiContextMeterContextValue>({
  usage: { usedTokens: 0, maxTokens: 1 },
  pct: 0,
  ringColor: HUE_PALETTES.accent[500],
})

export function AiContextMeter({ usage, ...props }: AiContextMeterProps) {
  const pct = Math.min(100, Math.round((usage.usedTokens / Math.max(1, usage.maxTokens)) * 100))
  const ringColor =
    pct >= 85
      ? SEMANTIC_TOKENS.error.dot
      : pct >= 65
        ? SEMANTIC_TOKENS.warning.dot
        : HUE_PALETTES.accent[500]
  const value = React.useMemo(() => ({ usage, pct, ringColor }), [usage, pct, ringColor])

  return (
    <AiContextMeterContext.Provider value={value}>
      <BasePopover.Root {...props} />
    </AiContextMeterContext.Provider>
  )
}

export interface AiContextMeterTriggerProps
  extends React.ComponentProps<typeof BasePopover.Trigger> {
  /** soft for white backgrounds, white for light gray or pastel backgrounds */
  surface?: 'soft' | 'white'
}

/** Ring plus percentage; pass children to replace it with your own content. */
export function AiContextMeterTrigger({
  surface = 'soft',
  className,
  children,
  ...props
}: AiContextMeterTriggerProps) {
  const { pct, ringColor } = React.useContext(AiContextMeterContext)
  const r = 7
  const c = 2 * Math.PI * r

  return (
    <PopupTriggerScope>
      <BasePopover.Trigger
        data-slot="ai-context-meter-trigger"
        className={cn(
          'glaze-hit-area inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium text-glaze-n900 outline-none transition-colors',
          SURFACE_CLASS[surface],
          className,
        )}
        {...props}
      >
        {children ?? (
          <>
            <svg width="18" height="18" viewBox="0 0 18 18" className="-rotate-90">
              <circle cx="9" cy="9" r={r} fill="none" stroke="var(--glaze-n100)" strokeWidth="2.5" />
              <circle
                cx="9"
                cy="9"
                r={r}
                fill="none"
                stroke={ringColor}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeDasharray={c}
                strokeDashoffset={c * (1 - pct / 100)}
              />
            </svg>
            <span className="font-glaze-mono tabular-nums">{pct}%</span>
          </>
        )}
      </BasePopover.Trigger>
    </PopupTriggerScope>
  )
}

export interface AiContextMeterContentProps
  extends React.ComponentProps<typeof BasePopover.Popup>,
    Pick<React.ComponentProps<typeof BasePopover.Positioner>, 'side' | 'align' | 'sideOffset'> {}

export function AiContextMeterContent({
  side = 'top',
  align = 'end',
  sideOffset = 8,
  className,
  ...props
}: AiContextMeterContentProps) {
  return (
    <BasePopover.Portal dir={useDirection()}>
      <BasePopover.Positioner side={side} align={align} sideOffset={sideOffset} className="z-50">
        <BasePopover.Popup
          data-slot="ai-context-meter-content"
          className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'w-72 p-4', className)}
          {...props}
        />
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

/** Title, percentage, used / limit and estimated cost. */
export function AiContextMeterHeader({ className, ...props }: React.ComponentProps<'div'>) {
  const { usage, pct, ringColor } = React.useContext(AiContextMeterContext)
  return (
    <div data-slot="ai-context-meter-header" className={cn('flex flex-col gap-1', className)} {...props}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-glaze-display text-sm font-semibold text-glaze-n900">
          上下文用量
        </span>
        <span className="font-glaze-mono text-xs font-medium" style={{ color: ringColor }}>
          {pct}%
        </span>
      </div>
      <div className="flex items-baseline justify-between text-xs text-glaze-n600">
        <span>
          {formatCompactTokens(usage.usedTokens)} / {formatCompactTokens(usage.maxTokens)} tokens
        </span>
        {usage.estimatedCost && (
          <span className="font-glaze-mono font-semibold text-glaze-n900">
            {usage.estimatedCost}
          </span>
        )}
      </div>
    </div>
  )
}

/** Segmented bar showing the share of input, cache, reasoning and output. */
export function AiContextMeterBreakdown({ className, ...props }: React.ComponentProps<'div'>) {
  const { usage } = React.useContext(AiContextMeterContext)
  const segments = [
    { label: '输入', value: usage.inputTokens, color: HUE_PALETTES.sky[500] },
    { label: '缓存命中', value: usage.cachedTokens, color: HUE_PALETTES.mint[500] },
    { label: '推理', value: usage.reasoningTokens, color: HUE_PALETTES.lilac[500] },
    { label: '输出', value: usage.outputTokens, color: HUE_PALETTES.accent[500] },
  ].filter((s): s is { label: string; value: number; color: string } => Boolean(s.value))
  if (segments.length === 0) return null
  const total = segments.reduce((sum, s) => sum + s.value, 0)

  return (
    <div
      data-slot="ai-context-meter-breakdown"
      className={cn('mt-3 flex h-2.5 w-full gap-1 overflow-hidden rounded-full', className)}
      {...props}
    >
      {segments.map((seg) => (
        <div
          key={seg.label}
          title={seg.label}
          className="h-full rounded-full transition-[width] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{ width: `${(seg.value / total) * 100}%`, backgroundColor: seg.color }}
        />
      ))}
    </div>
  )
}

/** Breakdown row for each token type. */
export function AiContextMeterDetails({ className, ...props }: React.ComponentProps<'div'>) {
  const { usage } = React.useContext(AiContextMeterContext)
  const rows = [
    { label: '输入 Tokens', value: usage.inputTokens, tone: 'text-glaze-n900' },
    { label: '缓存命中', value: usage.cachedTokens, tone: 'text-glaze-mint-700' },
    { label: '推理 Tokens', value: usage.reasoningTokens, tone: 'text-glaze-lilac-700' },
    { label: '输出 Tokens', value: usage.outputTokens, tone: 'text-glaze-n900' },
  ]

  return (
    <div
      data-slot="ai-context-meter-details"
      className={cn(
        'mt-3 flex flex-col gap-1.5 border-t border-glaze-n150 pt-2.5 text-xs',
        className,
      )}
      {...props}
    >
      {rows.map(
        (row) =>
          row.value !== undefined && (
            <div key={row.label} className="flex items-center justify-between">
              <span className="text-glaze-n600">{row.label}</span>
              <span className={cn('font-glaze-mono font-semibold', row.tone)}>
                {row.value.toLocaleString()}
              </span>
            </div>
          ),
      )}
    </div>
  )
}

export interface AiModelOption {
  id: string
  name: string
  provider: string
  contextWindow?: string
  tag?: string
  hue?: Hue
  description?: string
}

export type AiModelSelectorChangeEventDetails = BaseSelect.Root.ChangeEventDetails

export interface AiModelSelectorProps
  extends Omit<
    BaseSelect.Root.Props<string, false>,
    'value' | 'defaultValue' | 'onValueChange' | 'multiple'
  > {
  /** The `id` of the chosen model (controlled) */
  value?: string
  /** Initially chosen model (uncontrolled) */
  defaultValue?: string
  /** Called when another model is chosen */
  onValueChange?: (value: string, eventDetails: AiModelSelectorChangeEventDetails) => void
}

/** Chooses a model from a list; renders no DOM. Takes the props of a Base UI Select. */
export function AiModelSelector({ onValueChange, ...props }: AiModelSelectorProps) {
  return (
    <BaseSelect.Root
      onValueChange={(next, eventDetails) => {
        if (next !== null) onValueChange?.(next, eventDetails)
      }}
      {...props}
    />
  )
}

export interface AiModelSelectorTriggerProps
  extends React.ComponentProps<typeof BaseSelect.Trigger> {
  /** Color of the current model */
  hue?: Hue
  /** Background: soft on white, white on gray or pastel backgrounds */
  surface?: 'soft' | 'white'
}

/** Put the current model name in children. */
export function AiModelSelectorTrigger({
  hue = 'accent',
  surface = 'soft',
  className,
  children,
  ...props
}: AiModelSelectorTriggerProps) {
  const palette = HUE_PALETTES[hue]
  return (
    <PopupTriggerScope>
      <BaseSelect.Trigger
        data-slot="ai-model-selector-trigger"
        className={cn(
          'glaze-hit-area inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium text-glaze-n900 outline-none transition-colors data-popup-open:ring-2 data-popup-open:ring-glaze-accent-500',
          SURFACE_CLASS[surface],
          className,
        )}
        {...props}
      >
        <span
          className="inline-flex h-4 w-4 items-center justify-center rounded-full"
          style={{ backgroundColor: palette[100], color: palette[700] }}
        >
          <SparkleIcon size={14} weight="fill" />
        </span>
        <span className="max-w-[140px] truncate">{children}</span>
        <BaseSelect.Icon className="text-glaze-n500">
          <CaretDownIcon size={14} weight="bold" />
        </BaseSelect.Icon>
      </BaseSelect.Trigger>
    </PopupTriggerScope>
  )
}

export interface AiModelSelectorContentProps
  extends React.ComponentProps<typeof BaseSelect.Popup>,
    Pick<React.ComponentProps<typeof BaseSelect.Positioner>, 'side' | 'align' | 'sideOffset'> {}

export function AiModelSelectorContent({
  side = 'top',
  align = 'start',
  sideOffset = 8,
  className,
  children,
  ...props
}: AiModelSelectorContentProps) {
  return (
    <BaseSelect.Portal dir={useDirection()}>
      <BaseSelect.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignItemWithTrigger={false}
        className="z-50"
      >
        <BaseSelect.Popup
          data-slot="ai-model-selector-content"
          className={cn(POPUP_SURFACE, POPUP_TRANSITION_CLASS, 'w-80 overflow-hidden p-2', className)}
          {...props}
        >
          <BaseSelect.List
            data-slot="ai-model-selector-list"
            className="flex max-h-80 flex-col gap-1 overflow-y-auto outline-none"
          >
            {children}
          </BaseSelect.List>
        </BaseSelect.Popup>
      </BaseSelect.Positioner>
    </BaseSelect.Portal>
  )
}

/** Models that share an AiModelSelectorLabel. */
export function AiModelSelectorGroup({
  className,
  ...props
}: React.ComponentProps<typeof BaseSelect.Group>) {
  return (
    <BaseSelect.Group
      data-slot="ai-model-selector-group"
      className={cn('flex flex-col gap-1', className)}
      {...props}
    />
  )
}

/** Name of an AiModelSelectorGroup. */
export function AiModelSelectorLabel({
  className,
  ...props
}: React.ComponentProps<typeof BaseSelect.GroupLabel>) {
  return (
    <BaseSelect.GroupLabel
      data-slot="ai-model-selector-label"
      className={cn(
        'px-2.5 pt-1 pb-0.5 text-xs font-medium tracking-wide text-glaze-n600 uppercase',
        className,
      )}
      {...props}
    />
  )
}

export interface AiModelSelectorItemProps
  extends Omit<React.ComponentProps<typeof BaseSelect.Item>, 'value' | 'children'> {
  /** Model shown by the item; its id is the select value */
  model: AiModelOption
}

export function AiModelSelectorItem({
  model,
  className,
  ...props
}: AiModelSelectorItemProps) {
  const palette = HUE_PALETTES[model.hue ?? 'accent']

  return (
    <BaseSelect.Item
      data-slot="ai-model-selector-item"
      value={model.id}
      label={model.name}
      className={cn(
        'flex w-full cursor-pointer items-start justify-between gap-2.5 rounded-item px-2.5 py-2 text-start transition-colors select-none outline-none',
        'data-highlighted:bg-glaze-n50 data-selected:bg-glaze-accent-50 data-selected:data-highlighted:bg-glaze-accent-100',
        'data-disabled:pointer-events-none data-disabled:opacity-40',
        className,
      )}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span
          className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-icon"
          style={{ backgroundColor: palette[100], color: palette[700] }}
        >
          {model.tag === '极速' ? (
            <LightningIcon size={14} weight="fill" />
          ) : (
            <CpuIcon size={14} weight="duotone" />
          )}
        </span>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <BaseSelect.ItemText className="truncate text-sm font-semibold text-glaze-n900">
              {model.name}
            </BaseSelect.ItemText>
            {model.tag && (
              <span
                className="rounded-full px-1.5 py-0.5 text-xs font-medium"
                style={{ backgroundColor: palette[100], color: palette[700] }}
              >
                {model.tag}
              </span>
            )}
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 text-xs text-glaze-n600">
            <span>{model.provider}</span>
            {model.contextWindow && <span>· {model.contextWindow}</span>}
          </div>
          {model.description && (
            <div className="mt-0.5 line-clamp-1 text-xs text-glaze-n600">
              {model.description}
            </div>
          )}
        </div>
      </div>
      <BaseSelect.ItemIndicator className="mt-1 shrink-0 text-glaze-accent-700">
        <CheckIcon size={15} weight="bold" />
      </BaseSelect.ItemIndicator>
    </BaseSelect.Item>
  )
}
