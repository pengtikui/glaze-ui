import { IncidentLogCard } from '@/components/cards/incident-log-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <IncidentLogCard
                  tone="white"
                  title="近期告警"
                  range="近 24 小时"
                  incidents={[
                    { id: 'INC-21', title: '缓存节点短暂抖动', service: 'Edge CDN', status: 'warning', statusLabel: '已恢复', time: '20 分钟前' },
                    { id: 'INC-20', title: '弹性扩容 2 实例', service: 'API Pool', status: 'info', statusLabel: '已完成', time: '2 小时前' },
                    { id: 'INC-19', title: '例行灾备演练通过', service: 'Core DB', status: 'normal', statusLabel: '正常', time: '8 小时前' },
                  ]}
                />
)

export default preview
