import { PnlCalendarCard } from '@/components/cards/pnl-calendar-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <PnlCalendarCard
    tone="white"
    title="收益日历"
    monthLabel="2026 年 11 月"
    month="2026-11"
    totalPnl="+¥18,420"
    totalTrend="up"
    winRate="68%"
    days={[
      { day: 2, pnl: 2180 },
      { day: 3, pnl: -960 },
      { day: 4, pnl: 3420 },
      { day: 5, pnl: 1250 },
      { day: 6, pnl: -1840 },
      { day: 9, pnl: 4120 },
      { day: 10, pnl: 860 },
      { day: 11, pnl: -620 },
      { day: 12, pnl: 2740 },
      { day: 13, pnl: 1580 },
      { day: 16, pnl: -2310 },
      { day: 17, pnl: 1940 },
      { day: 18, pnl: 3260 },
      { day: 19, pnl: -480 },
      { day: 20, pnl: 2890 },
      { day: 23, pnl: -1120 },
      { day: 24, pnl: 1640 },
      { day: 25, pnl: -890 },
      { day: 26, pnl: 940 },
      { day: 27, pnl: -1180 },
    ]}
  />
)

export default preview
