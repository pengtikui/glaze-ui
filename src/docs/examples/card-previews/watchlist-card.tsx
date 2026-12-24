import { WatchlistCard } from '@/components/cards/watchlist-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <WatchlistCard
    tone="white"
    title="自选"
    selected="600519"
    groups={[
      {
        id: 'cn',
        label: '沪深',
        items: [
          { symbol: '600519', name: '贵州茅台', price: '1,688.20', changePct: 1.24, points: [1662, 1668, 1665, 1674, 1671, 1680, 1677, 1684, 1688] },
          { symbol: '300750', name: '宁德时代', price: 268.5, changePct: 2.86, points: [254, 256, 255, 259, 262, 261, 265, 266, 268.5] },
          { symbol: '600036', name: '招商银行', price: 38.62, changePct: -0.44, points: [39.1, 39.0, 38.9, 39.0, 38.8, 38.7, 38.75, 38.6, 38.62] },
          { symbol: '002594', name: '比亚迪', price: 312.4, changePct: 0.92, points: [305, 307, 306, 309, 308, 311, 310, 313, 312.4] },
          { symbol: '601318', name: '中国平安', price: 52.18, changePct: -1.36, points: [53.4, 53.2, 53.3, 52.9, 52.7, 52.8, 52.4, 52.3, 52.18] },
          { symbol: '688981', name: '中芯国际', price: 96.75, changePct: 0, points: [96.2, 96.9, 96.4, 97.1, 96.6, 96.9, 96.5, 96.8, 96.75] },
        ],
      },
      {
        id: 'hk',
        label: '港股',
        items: [
          { symbol: '00700', name: '腾讯控股', price: 412.6, changePct: 1.08, points: [402, 404, 403, 407, 406, 409, 408, 411, 412.6] },
          { symbol: '09988', name: '阿里巴巴-W', price: 86.35, changePct: -0.63, points: [88.1, 87.6, 87.9, 87.2, 87.0, 86.8, 86.9, 86.5, 86.35] },
          { symbol: '03690', name: '美团-W', price: 168.9, changePct: 2.37, points: [160, 161, 163, 162, 165, 164, 167, 166, 168.9] },
          { symbol: '01810', name: '小米集团-W', price: 28.45, changePct: 3.12, points: [26.8, 27.0, 27.2, 27.1, 27.6, 27.9, 28.0, 28.3, 28.45] },
          { symbol: '00941', name: '中国移动', price: 74.2, changePct: -0.27, points: [74.9, 74.7, 74.8, 74.5, 74.6, 74.3, 74.4, 74.1, 74.2] },
          { symbol: '02318', name: '中国平安', price: 46.85, changePct: -1.05, points: [48.0, 47.8, 47.6, 47.7, 47.3, 47.2, 47.0, 46.9, 46.85] },
        ],
      },
      {
        id: 'us',
        label: '美股',
        items: [
          { symbol: 'AAPL', name: '苹果', price: 238.72, changePct: 0.58, points: [233, 234, 236, 235, 237, 236, 238, 237.5, 238.72] },
          { symbol: 'NVDA', name: '英伟达', price: 142.36, changePct: 3.45, points: [132, 134, 133, 136, 138, 137, 140, 141, 142.36] },
          { symbol: 'MSFT', name: '微软', price: 436.18, changePct: -0.32, points: [440, 439, 441, 438, 437, 438, 436, 437, 436.18] },
          { symbol: 'TSLA', name: '特斯拉', price: 352.94, changePct: -2.14, points: [366, 364, 361, 363, 358, 356, 357, 354, 352.94] },
          { symbol: 'AMZN', name: '亚马逊', price: 214.05, changePct: 1.17, points: [208, 209, 211, 210, 212, 211, 213, 213.5, 214.05] },
          { symbol: 'PDD', name: '拼多多', price: 104.62, changePct: 0.74, points: [101, 102, 101.5, 103, 102.6, 103.8, 103.5, 104.2, 104.62] },
        ],
      },
    ]}
  />
)

export default preview
