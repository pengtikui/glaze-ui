import { GeoRegionCard } from '@/components/cards/geo-region-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <GeoRegionCard
    tone="white"
    title="区域请求分布"
    subtitle="近 24 小时"
    totalValue="486.2"
    unit="万次"
    regions={[
      { code: 'CN', name: '华东 · 上海', value: '184.6万', percent: 38, delta: '+12.4%', deltaStatus: 'normal', hue: 'periwinkle' },
      { code: 'BJ', name: '华北 · 北京', value: '126.4万', percent: 26, delta: '+8.1%', deltaStatus: 'normal', hue: 'sky' },
      { code: 'SZ', name: '华南 · 深圳', value: '97.2万', percent: 20, delta: '+5.6%', deltaStatus: 'normal', hue: 'aqua' },
      { code: 'SG', name: '亚太 · 新加坡', value: '48.6万', percent: 10, delta: '+16.2%', deltaStatus: 'info', hue: 'mint' },
      { code: 'US', name: '北美 · 硅谷', value: '29.4万', percent: 6, delta: '-2.1%', deltaStatus: 'warning', hue: 'peach' },
    ]}
    onSelect={(code) => toast({ title: `已筛选区域：${code}`, status: 'info' })}
  />
)

export default preview
