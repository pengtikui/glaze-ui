import { PortfolioSummaryCard } from '@/components/cards/portfolio-summary-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <PortfolioSummaryCard
    tone="periwinkle"
    title="账户总资产"
    defaultPeriod="day"
    stats={[
      { label: '持仓市值', value: '1,024,300.00' },
      { label: '可用资金', value: '262,130.52' },
    ]}
    periods={[
      {
        id: 'day',
        label: '日',
        total: '1,286,430.52',
        pnl: '+12,480.36',
        pnlPct: '+0.98%',
        trend: 'up',
        pnlLabel: '今日盈亏',
        points: [
          1273950, 1276420, 1275180, 1278640, 1281300, 1279860, 1282540, 1284910, 1283370,
          1285220, 1286430,
        ],
      },
      {
        id: 'week',
        label: '周',
        total: '1,286,430.52',
        pnl: '+28,915.20',
        pnlPct: '+2.30%',
        trend: 'up',
        pnlLabel: '本周盈亏',
        points: [1257515, 1264280, 1260930, 1271640, 1273950, 1286430],
      },
      {
        id: 'month',
        label: '月',
        total: '1,286,430.52',
        pnl: '-18,642.75',
        pnlPct: '-1.43%',
        trend: 'down',
        pnlLabel: '本月盈亏',
        points: [
          1305073, 1311840, 1298620, 1302450, 1287310, 1271960, 1264280, 1258740, 1269530,
          1262180, 1273950, 1286430,
        ],
      },
      {
        id: 'year',
        label: '年',
        total: '1,286,430.52',
        pnl: '+186,204.18',
        pnlPct: '+16.92%',
        trend: 'up',
        pnlLabel: '今年盈亏',
        points: [
          1100226, 1118400, 1096750, 1142380, 1175900, 1168240, 1214660, 1249870, 1305073,
          1262180, 1286430,
        ],
      },
    ]}
  />
)

export default preview
