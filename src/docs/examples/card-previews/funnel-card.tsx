import { FunnelCard } from '@/components/cards/funnel-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <FunnelCard
                  tone="periwinkle"
                  title="注册转化漏斗"
                  steps={[
                    { label: '落地页访问', count: '32,000', pct: 100 },
                    { label: '开始试用', count: '14,800', pct: 68 },
                    { label: '创建项目', count: '6,120', pct: 44 },
                    { label: '付费升级', count: '1,480', pct: 22 },
                  ]}
                />
)

export default preview
