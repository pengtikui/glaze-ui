import { TickerTapeCard } from '@/components/cards/ticker-tape-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <TickerTapeCard
    tone="ink"
    label="实时行情"
    speedSeconds={40}
    items={[
      { symbol: '000001', name: '上证指数', price: '3,286.41', changePct: 0.62 },
      { symbol: '399001', name: '深证成指', price: '10,512.76', changePct: 0.94 },
      { symbol: '399006', name: '创业板指', price: '2,198.33', changePct: 1.38 },
      { symbol: 'HSI', name: '恒生指数', price: '19,864.55', changePct: -0.76 },
      { symbol: 'HSTECH', name: '恒生科技', price: '4,472.18', changePct: -1.12 },
      { symbol: 'IXIC', name: '纳斯达克', price: '19,480.91', changePct: 0.83 },
      { symbol: 'SPX', name: '标普 500', price: '6,049.88', changePct: 0.24 },
      { symbol: '600519', name: '贵州茅台', price: '1,688.20', changePct: 1.24 },
      { symbol: '00700', name: '腾讯控股', price: '412.60', changePct: 1.08 },
      { symbol: 'NVDA', name: '英伟达', price: '142.36', changePct: 3.45 },
      { symbol: 'USDCNH', name: '美元/离岸人民币', price: '7.2684', changePct: 0 },
    ]}
  />
)

export default preview
