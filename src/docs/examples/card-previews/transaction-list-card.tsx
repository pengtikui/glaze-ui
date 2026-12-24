import { TransactionListCard } from '@/components/cards/transaction-list-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TransactionListCard
    tone="white"
    title="交易流水"
    subtitle="本周 6 笔"
    transactions={[
      { id: 'tx-1', type: 'buy', title: '买入 招商银行', sub: '600036 · 1,000 股 @ 38.62', amount: '-¥38,620.00', time: '今天 10:42' },
      { id: 'tx-2', type: 'sell', title: '卖出 宁德时代', sub: '300750 · 200 股 @ 268.50', amount: '+¥53,700.00', time: '今天 09:35' },
      { id: 'tx-3', type: 'dividend', title: '分红 长江电力', sub: '600900 · 每 10 股派 8.20 元', amount: '+¥1,640.00', time: '昨天 16:00' },
      { id: 'tx-4', type: 'deposit', title: '银证转入', sub: '招商银行储蓄卡 · 尾号 6411', amount: '+¥100,000.00', time: '12-02 09:12' },
      { id: 'tx-5', type: 'buy', title: '买入 腾讯控股', sub: '00700 · 300 股 @ HK$412.60', amount: '-HK$123,780.00', time: '12-01 14:28' },
      { id: 'tx-6', type: 'withdraw', title: '银证转出', sub: '招商银行储蓄卡 · 尾号 6411', amount: '-¥20,000.00', time: '11-28 15:06' },
    ]}
  />
)

export default preview
