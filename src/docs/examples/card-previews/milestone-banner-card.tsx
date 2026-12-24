import { MilestoneBannerCard } from '@/components/cards/milestone-banner-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <MilestoneBannerCard
                  tone="mint"
                  version="v2.0.0"
                  title="结算中心上线"
                  progress={88}
                  dueDate="12 月 03 日"
                  owners={[
                    { initials: '林', hue: 'rose' },
                    { initials: '周', hue: 'aqua' },
                    { initials: '吴', hue: 'peach' },
                  ]}
                />
)

export default preview
