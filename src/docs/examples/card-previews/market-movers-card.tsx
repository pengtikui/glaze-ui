import { MarketMoversCard } from '@/components/cards/market-movers-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <MarketMoversCard
    tone="white"
    title="沪深涨跌榜"
    lists={[
      {
        id: 'gainers',
        label: '涨幅榜',
        items: [
          { symbol: '688981', name: '中芯国际', price: '98.36', changePct: 12.48 },
          { symbol: '300750', name: '宁德时代', price: '268.40', changePct: 7.92 },
          { symbol: '002594', name: '比亚迪', price: '312.85', changePct: 6.35 },
          { symbol: '601138', name: '工业富联', price: '24.18', changePct: 5.87 },
          { symbol: '300308', name: '中际旭创', price: '142.60', changePct: 5.21 },
          { symbol: '002475', name: '立讯精密', price: '41.75', changePct: 4.66 },
        ],
      },
      {
        id: 'losers',
        label: '跌幅榜',
        items: [
          { symbol: '601012', name: '隆基绿能', price: '16.82', changePct: -6.74 },
          { symbol: '000002', name: '万科A', price: '7.35', changePct: -5.18 },
          { symbol: '600276', name: '恒瑞医药', price: '46.90', changePct: -4.25 },
          { symbol: '601888', name: '中国中免', price: '68.14', changePct: -3.96 },
          { symbol: '300059', name: '东方财富', price: '22.47', changePct: -3.12 },
          { symbol: '601318', name: '中国平安', price: '52.08', changePct: -2.34 },
        ],
      },
      {
        id: 'turnover',
        label: '成交额',
        items: [
          { symbol: '300750', name: '宁德时代', price: '268.40', changePct: 7.92 },
          { symbol: '600519', name: '贵州茅台', price: '1,688.50', changePct: 1.23 },
          { symbol: '300059', name: '东方财富', price: '22.47', changePct: -3.12 },
          { symbol: '688981', name: '中芯国际', price: '98.36', changePct: 12.48 },
          { symbol: '002594', name: '比亚迪', price: '312.85', changePct: 6.35 },
          { symbol: '601318', name: '中国平安', price: '52.08', changePct: -2.34 },
        ],
      },
    ]}
  />
)

export default preview
