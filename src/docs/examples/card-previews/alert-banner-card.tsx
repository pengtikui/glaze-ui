import { AlertBannerCard } from '@/components/cards/alert-banner-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <AlertBannerCard
                  tone="coral"
                  title="证书将于 7 天后过期"
                  description="api.example.com · 12 月 4 日到期"
                  actionLabel="续签"
                  onAction={() => toast({ title: '已开始续签', status: 'normal' })}
                />
)

export default preview
