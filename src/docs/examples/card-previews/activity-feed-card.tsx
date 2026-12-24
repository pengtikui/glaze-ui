import { ActivityFeedCard } from '@/components/cards/activity-feed-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ActivityFeedCard
                  tone="white"
                  title="团队动态"
                  feed={[
                    { user: '林一', initials: '林', hue: 'rose', action: '合并了', target: 'PR #142 订单导出', time: '5 分钟前' },
                    { user: '周舟', initials: '周', hue: 'aqua', action: '更新了', target: '接口文档', time: '22 分钟前' },
                    { user: '吴越', initials: '吴', hue: 'peach', action: '发布了', target: 'v2.3.0', time: '1 小时前' },
                    { user: '陈晨', initials: '陈', hue: 'lemon', action: '通过了', target: '支付回调评审', time: '2 小时前' },
                  ]}
                />
)

export default preview
