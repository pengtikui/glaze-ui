import { SocialQrCard } from '@/components/cards/social-qr-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <SocialQrCard
    platform="wechat"
    title="加我微信"
    handle="linmo_studio"
    tone="mint"
    onCopy={(id) => toast({ title: '已复制微信号', description: id, status: 'normal' })}
  />
)

export default preview
