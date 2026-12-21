import {
  alpha,
  glass,
  SEMANTIC_TOKENS,
  TREND_HUES,
  TREND_STATUS,
  type MarketTrend,
  type TileTheme,
} from '@/lib/tokens'

/** Returns line, text and pill background colors from the trend and card colors. */
export function trendColors(trend: MarketTrend, theme: TileTheme) {
  const token = SEMANTIC_TOKENS[TREND_STATUS[trend]]
  const hue = trend === 'flat' ? null : TREND_HUES[trend]
  return {
    line: hue ? hue[500] : theme.dark ? theme.mutedBar : token.dot,
    ink: theme.dark ? (hue ? hue[300] : theme.soft) : token.ink,
    pillBg: theme.dark
      ? alpha(theme.ink, 14)
      : theme.id === 'white'
        ? token.pillBg
        : glass(0.7),
  }
}

/** Rebases a price series to its own min/max so sparklines aren't flattened by starting from 0. */
export function rebaseSeries(points: number[]) {
  if (points.length === 0) return { data: points, base: 0 }
  const min = Math.min(...points)
  const max = Math.max(...points)
  const base = min - ((max - min) * 0.18 || Math.abs(min) * 0.01 || 1)
  return { data: points.map((p) => p - base), base }
}

/** Infers the trend direction from a change value. */
export function trendFromNumber(value: number): MarketTrend {
  return value > 0 ? 'up' : value < 0 ? 'down' : 'flat'
}

/** Formats a change value as signed percentage text. */
export function formatSignedPct(pct: number, digits = 2): string {
  const sign = pct > 0 ? '+' : ''
  return `${sign}${pct.toFixed(digits)}%`
}
