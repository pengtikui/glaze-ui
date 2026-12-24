import { NotificationDigestCard } from '@/components/cards/notification-digest-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <NotificationDigestCard
                  tone="white"
                  unreadCount={7}
                  categories={[
                    { label: '评论', count: 3, hue: 'sky' },
                    { label: 'PR 评审', count: 2, hue: 'periwinkle' },
                    { label: '告警', count: 2, hue: 'coral' },
                  ]}
                  latest="周舟 批准了你的合并请求 #142"
                />
)

export default preview
