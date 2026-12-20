import {
  alpha,
  glass,
  SEMANTIC_TOKENS,
  TREND_HUES,
  TREND_STATUS,
  type MarketTrend,
  type TileTheme,
} from '@/lib/tokens'

/** 根据涨跌趋势与卡片配色返回折线、文字及胶囊底色。 */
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

/** 将价格序列按自身最小/最大值重基准，避免微图从 0 起点被压平。 */
export function rebaseSeries(points: number[]) {
  if (points.length === 0) return { data: points, base: 0 }
  const min = Math.min(...points)
  const max = Math.max(...points)
  const base = min - ((max - min) * 0.18 || Math.abs(min) * 0.01 || 1)
  return { data: points.map((p) => p - base), base }
}

/** 根据涨跌幅数值推断涨跌方向。 */
export function trendFromNumber(value: number): MarketTrend {
  return value > 0 ? 'up' : value < 0 ? 'down' : 'flat'
}

/** 将涨跌幅数值格式化为带正负号的百分比文本。 */
export function formatSignedPct(pct: number, digits = 2): string {
  const sign = pct > 0 ? '+' : ''
  return `${sign}${pct.toFixed(digits)}%`
}
