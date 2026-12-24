import { WebhookRetryCard } from '@/components/cards/webhook-retry-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <WebhookRetryCard
    endpoint="POST https://hooks.acme.dev/v1/orders"
    errorMessage="HTTP 503 Service Unavailable · 下次退避 15 分钟后"
    attempts={[
      { delay: '即时', state: 'failed', code: '503' },
      { delay: '1m', state: 'failed', code: '503' },
      { delay: '5m', state: 'failed', code: '503' },
      { delay: '15m', state: 'retrying' },
      { delay: '1h', state: 'pending' },
    ]}
  />
)

export default preview
