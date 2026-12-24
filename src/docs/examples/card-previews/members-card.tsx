import { MembersCard } from '@/components/cards/members-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <MembersCard
                  tone="white"
                  label="项目成员"
                  countLabel="12 人"
                  members={[
                    { label: '林', hue: 'rose' },
                    { label: '周', hue: 'aqua' },
                    { label: '陈', hue: 'lemon' },
                    { label: '吴', hue: 'peach' },
                  ]}
                  description="今日 8 人在线"
                />
)

export default preview
