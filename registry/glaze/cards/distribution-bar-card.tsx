import { cn } from 'cn'
import { SegmentedProgress } from '@/components/ui/progress'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import {
  HUE_PALETTES,
  TILE_THEMES,
  type Hue,
  type Status,
} from '@/lib/tokens'

export interface DistributionSegment {
  /** 分项名称 */
  name: string
  /** 占比百分比（0–100） */
  percent: number
  /** 分项色系（推荐） */
  hue?: Hue
  /** 兼容自定义 CSS 变量色值 */
  color?: string
  /** 可选展示数值（如 `¥482K` / `48 GB`） */
  amount?: string
  /** 可选说明副文 */
  detail?: string
}

export interface DistributionBarCardProps extends CardTileProps {
  /** 卡片标题 */
  title: string
  /** 右侧摘要文本（紧凑网格模式） */
  summary?: string
  /** 汇总大数字（如 `¥1.28M` / `256`） */
  total?: string | number
  /** 汇总单位 */
  unit?: string
  /** 环比或变化胶囊 */
  delta?: string
  /** 变化胶囊语义状态 */
  deltaStatus?: Status
  /** 占比分段列表 */
  segments: DistributionSegment[]
  /** 明细布局：grid 横向均分列 / list 纵向明细行（L/F 尺寸推荐） */
  layout?: 'grid' | 'list'
  /** 底部注释 */
  footnote?: string
}

const DEFAULT_HUES: Hue[] = ['sky', 'mint', 'periwinkle', 'peach', 'lilac', 'lemon', 'aqua', 'rose']

export function DistributionBarCard({
  title,
  summary,
  total,
  unit,
  delta,
  deltaStatus = 'normal',
  segments,
  layout,
  footnote,
  size = 'w',
  tone = 'white',
  className,
  ...props
}: DistributionBarCardProps) {
  const theme = TILE_THEMES[tone]
  const resolvedLayout = layout ?? (size === 'l' ? 'list' : 'grid')

  const getColor = (seg: DistributionSegment, idx: number) =>
    seg.color ?? HUE_PALETTES[seg.hue ?? DEFAULT_HUES[idx % DEFAULT_HUES.length]][500]

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="distribution-bar-card"
      className={cn(resolvedLayout === 'list' ? 'justify-between gap-4' : 'justify-between gap-3', className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div
            className={cn(
              'truncate',
              total !== undefined ? 'text-[14px] font-medium' : 'text-[17px] font-bold',
            )}
            style={total !== undefined ? { color: theme.soft } : undefined}
          >
            {title}
          </div>
          {total !== undefined && (
            <div className="mt-1 flex items-baseline gap-1.5">
              <span className="font-glaze-display text-[40px] leading-none font-bold tracking-[-0.03em] tabular-nums">
                {total}
              </span>
              {unit && (
                <span className="text-[14px] font-semibold" style={{ color: theme.soft }}>
                  {unit}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {delta && (
            <StatusPill status={deltaStatus} showDot={false} size="sm">
              {delta}
            </StatusPill>
          )}
          {summary && (
            <span className="text-[14px] whitespace-nowrap" style={{ color: theme.soft }}>
              {summary}
            </span>
          )}
        </div>
      </div>

      <SegmentedProgress
        size="lg"
        className="gap-[3px]"
        segments={segments.map((s, idx) => ({
          label: s.name,
          value: s.percent,
          color: getColor(s, idx),
        }))}
      />

      {resolvedLayout === 'list' ? (
        <div className="flex flex-col gap-2.5">
          {segments.map((seg, idx) => (
            <div key={seg.name} className="flex items-center justify-between gap-2 text-[14px]">
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: getColor(seg, idx) }}
                />
                <span className="truncate font-semibold">{seg.name}</span>
                {seg.detail && (
                  <span className="truncate text-[12px]" style={{ color: theme.soft }}>
                    {seg.detail}
                  </span>
                )}
              </div>
              <div className="flex shrink-0 items-center gap-3 whitespace-nowrap tabular-nums">
                {seg.amount && <span className="font-glaze-display font-semibold">{seg.amount}</span>}
                <span className="w-10 text-right font-glaze-mono text-[12px]" style={{ color: theme.soft }}>
                  {seg.percent}%
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          className="grid gap-3"
          style={{ gridTemplateColumns: `repeat(${Math.min(Math.max(segments.length, 1), 6)}, minmax(0, 1fr))` }}
        >
          {segments.map((seg, idx) => (
            <div key={seg.name} className="flex min-w-0 flex-col gap-1">
              <span className="flex items-center gap-1.5 text-[13px]" style={{ color: theme.soft }}>
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: getColor(seg, idx) }}
                />
                <span className="truncate">{seg.name}</span>
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-glaze-display text-[22px] font-semibold tabular-nums">
                  {seg.amount ?? `${seg.percent}%`}
                </span>
                {seg.amount && (
                  <span className="font-glaze-mono text-[12px] tabular-nums" style={{ color: theme.soft }}>
                    {seg.percent}%
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {footnote && (
        <div className="text-[12px]" style={{ color: theme.soft }}>
          {footnote}
        </div>
      )}
    </Tile>
  )
}
