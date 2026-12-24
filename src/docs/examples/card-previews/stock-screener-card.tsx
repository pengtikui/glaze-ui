import { StockScreenerCard } from '@/components/cards/stock-screener-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <StockScreenerCard
    tone="white"
    title="行情筛选"
    subtitle="沪深两市 · 按涨跌幅排序 · 延时 15 分钟"
    stocks={[
      { symbol: '600519', name: '贵州茅台', sector: '白酒', price: 1688.2, changePct: 1.24, volume: '3.28万手', marketCap: '2.12万亿', pe: 24.6, points: [1662, 1668, 1665, 1674, 1671, 1680, 1688.2] },
      { symbol: '000858', name: '五粮液', sector: '白酒', price: 148.36, changePct: 0.82, volume: '18.6万手', marketCap: '5,758亿', pe: 17.9, points: [145.2, 146.0, 145.6, 147.1, 146.8, 147.9, 148.36] },
      { symbol: '300750', name: '宁德时代', sector: '新能源', price: 268.5, changePct: 2.86, volume: '42.1万手', marketCap: '1.18万亿', pe: 22.3, points: [254, 256, 255, 259, 262, 265, 268.5] },
      { symbol: '002594', name: '比亚迪', sector: '新能源', price: 312.4, changePct: 0.92, volume: '21.7万手', marketCap: '9,092亿', pe: 26.8, points: [305, 307, 306, 309, 308, 311, 312.4] },
      { symbol: '601012', name: '隆基绿能', sector: '新能源', price: 18.42, changePct: -2.38, volume: '96.4万手', marketCap: '1,396亿', pe: null, points: [19.6, 19.4, 19.5, 19.1, 18.9, 18.7, 18.42] },
      { symbol: '600036', name: '招商银行', sector: '银行', price: 38.62, changePct: -0.44, volume: '58.3万手', marketCap: '9,740亿', pe: 6.7, points: [39.1, 39.0, 38.9, 39.0, 38.8, 38.7, 38.62] },
      { symbol: '601398', name: '工商银行', sector: '银行', price: 6.28, changePct: 0.32, volume: '214万手', marketCap: '2.24万亿', pe: 6.2, points: [6.21, 6.23, 6.22, 6.25, 6.24, 6.27, 6.28] },
      { symbol: '688981', name: '中芯国际', sector: '半导体', price: 96.75, changePct: 4.12, volume: '67.9万手', marketCap: '7,718亿', pe: 148.5, points: [89.4, 90.8, 90.1, 92.6, 93.2, 94.9, 96.75] },
      { symbol: '002371', name: '北方华创', sector: '半导体', price: 428.6, changePct: 3.05, volume: '9.84万手', marketCap: '2,286亿', pe: 41.2, points: [404, 409, 407, 415, 418, 423, 428.6] },
      { symbol: '600276', name: '恒瑞医药', sector: '医药', price: 47.93, changePct: -1.16, volume: '31.5万手', marketCap: '3,057亿', pe: 56.4, points: [49.2, 49.0, 48.8, 48.9, 48.5, 48.2, 47.93] },
      { symbol: '300760', name: '迈瑞医疗', sector: '医药', price: 262.18, changePct: 0, volume: '6.12万手', marketCap: '3,179亿', pe: 25.1, points: [261.4, 262.6, 261.9, 262.8, 262.0, 262.5, 262.18] },
      { symbol: '688235', name: '百济神州', sector: '医药', price: 176.3, changePct: 1.87, volume: '4.37万手', marketCap: '2,412亿', pe: null, points: [169.8, 171.2, 170.6, 172.9, 173.5, 174.8, 176.3] },
    ]}
  />
)

export default preview
