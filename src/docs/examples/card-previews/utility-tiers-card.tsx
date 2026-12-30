import { LightningIcon } from '@phosphor-icons/react'
import { UtilityTiersCard } from '@/components/cards/utility-tiers-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <UtilityTiersCard
    title="今年用电"
    icon={<LightningIcon size={16} weight="fill" />}
    used={3860}
    unit="度"
    tiers={[{ upTo: 3120, price: 0.62 }, { upTo: 4800, price: 0.68 }, { price: 0.98 }]}
  />
)

export default preview
