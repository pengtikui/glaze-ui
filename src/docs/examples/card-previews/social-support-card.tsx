import { SocialSupportCard } from '@/components/cards/social-support-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialSupportCard
    platform="coffee"
    title="请我喝杯咖啡"
    tiers={['1 杯', '3 杯', '5 杯']}
    supporters={186}
    goalPercent={78}
    recentSupporters={[
      { label: '苏', hue: 'rose' },
      { label: '陆', hue: 'sky' },
      { label: '沈', hue: 'mint' },
    ]}
    tone="peach"
    onSupport={(tier) => toast({ title: `感谢支持（${tier}）`, status: 'normal' })}
  />
)

export default preview
