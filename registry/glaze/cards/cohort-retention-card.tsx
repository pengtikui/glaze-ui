import * as React from 'react'
import { cn } from 'cn'
import { Tile, type CardTileProps } from '@/components/ui/tile'
import { alpha, glass, HUE_PALETTES, TILE_THEMES, type Hue, type TileTone } from '@/lib/tokens'

export interface CohortRetentionRow {
  /** 群组名称（如 "3 月第 1 周"） */
  cohort: string
  /** 初始样本人数 */
  size: number
  /** 各周期留存率（0–100），尚未到达的周期传 null */
  values: (number | null)[]
}

export interface CohortRetentionCardProps extends CardTileProps {
  /** 卡片标题 */
  title?: string
  /** 副标题（样本范围或统计口径） */
  subtitle?: string
  /** 周期列标题（如 ["第 0 周", "第 1 周", ...]） */
  headers: string[]
  /** 群组留存数据行 */
  rows: CohortRetentionRow[]
  /** 热力色系 */
  hue?: Hue
  /** 卡片底色 */
  tone?: TileTone
}

const LEGEND_STEPS = [15, 38, 62, 88] as const

export function CohortRetentionCard({
  title = '留存同期群',
  subtitle,
  headers,
  rows,
  hue = 'periwinkle',
  tone = 'white',
  size = 'f',
  className,
  ...props
}: CohortRetentionCardProps) {
  const theme = TILE_THEMES[tone]
  const accentColor = HUE_PALETTES[hue][500]
  const emptyBg = theme.dark
    ? alpha(theme.ink, 6)
    : theme.id === 'white'
      ? 'var(--glaze-n25)'
      : glass(0.35)

  return (
    <Tile
      size={size}
      tone={tone}
      data-slot="cohort-retention-card"
      className={cn('min-w-0 justify-start gap-4', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <span className="font-glaze-display text-[20px] font-semibold text-(--tile-ink)">
            {title}
          </span>
          {subtitle && (
            <span className="text-[12px] text-(--tile-soft)">{subtitle}</span>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-(--tile-soft)">
          <span className="tabular-nums">低</span>
          <div className="flex items-center gap-1">
            {LEGEND_STEPS.map((pct) => (
              <span
                key={pct}
                aria-hidden="true"
                className="h-3 w-3 rounded-[4px]"
                style={{ backgroundColor: alpha(accentColor, pct) }}
              />
            ))}
          </div>
          <span className="tabular-nums">高</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-separate border-spacing-1.5 text-left">
          <thead>
            <tr>
              <th className="min-w-24 pb-1 pr-2 text-[12px] font-semibold text-(--tile-soft)">
                群组
              </th>
              <th className="min-w-16 pb-1 pr-2 text-right text-[12px] font-semibold text-(--tile-soft)">
                人数
              </th>
              {headers.map((header) => (
                <th
                  key={header}
                  className="min-w-16 pb-1 text-center text-[12px] font-semibold whitespace-nowrap text-(--tile-soft)"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.cohort}>
                <td className="pr-2 text-[13px] font-semibold whitespace-nowrap text-(--tile-ink)">
                  {row.cohort}
                </td>
                <td className="pr-2 text-right font-glaze-mono text-[12px] whitespace-nowrap tabular-nums text-(--tile-soft)">
                  {row.size.toLocaleString()}
                </td>
                {headers.map((header, idx) => {
                  const value = row.values[idx] ?? null
                  if (value === null) {
                    return (
                      <td
                        key={`${row.cohort}-${header}`}
                        className="h-9 rounded-[10px] px-2 text-center font-glaze-mono text-[12px] tabular-nums"
                        style={{
                          backgroundColor: emptyBg,
                          color: alpha(theme.soft, 45),
                        }}
                      >
                        —
                      </td>
                    )
                  }

                  const clamped = Math.max(0, Math.min(100, value))
                  const opacity = Math.round(12 + (clamped / 100) * 80)
                  const formatted = Number.isInteger(clamped)
                    ? `${clamped}%`
                    : `${clamped.toFixed(1)}%`

                  return (
                    <td
                      key={`${row.cohort}-${header}`}
                      className={cn(
                        'h-9 rounded-[10px] px-2 text-center font-glaze-mono text-[12px] font-semibold whitespace-nowrap tabular-nums',
                        clamped >= 55 && 'text-glaze-on-accent',
                      )}
                      style={{
                        backgroundColor: alpha(accentColor, opacity),
                        color: clamped >= 55 ? undefined : theme.ink,
                      }}
                    >
                      {formatted}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Tile>
  )
}
