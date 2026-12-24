import { ApiKeyCard } from '@/components/cards/api-key-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <ApiKeyCard
    tone="white"
    name="生产结算密钥"
    keyPrefix="ak_prod_9f2a"
    secretKey="ak_prod_9f2a8c4e1b7d6032a5e9f4c18d2b7a90"
    scopes={['orders:read', 'billing:write', 'webhooks']}
    lastUsed="3 分钟前 · 10.20.4.18"
    status="normal"
    statusLabel="启用中"
    onRotate={() => toast({ title: '已生成新密钥，旧密钥 24 小时后失效', status: 'warning' })}
  />
)

export default preview
