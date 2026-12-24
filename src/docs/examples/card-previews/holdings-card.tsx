import { HoldingsCard } from '@/components/cards/holdings-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <HoldingsCard
    tone="white"
    title="持仓明细"
    totalValue="1,024,300.00"
    totalPnl="+84,620.00"
    totalPnlPct={9.01}
    positions={[
      { symbol: '600519', name: '贵州茅台', qty: 200, avgCost: 1542.0, lastPrice: 1688.5, marketValue: '337,700', pnl: '+29,300', pnlPct: 9.5, weight: 33 },
      { symbol: '300750', name: '宁德时代', qty: 1000, avgCost: 238.4, lastPrice: 268.5, marketValue: '268,500', pnl: '+30,100', pnlPct: 12.63, weight: 26 },
      { symbol: '600036', name: '招商银行', qty: 6000, avgCost: 39.2, lastPrice: 38.62, marketValue: '231,720', pnl: '-3,480', pnlPct: -1.48, weight: 23 },
      { symbol: '002594', name: '比亚迪', qty: 600, avgCost: 262.8, lastPrice: 310.63, marketValue: '186,380', pnl: '+28,700', pnlPct: 18.2, weight: 18 },
    ]}
    onSelect={(sym) => toast({ title: `查看持仓 ${sym}`, status: 'info' })}
  />
)

export default preview
