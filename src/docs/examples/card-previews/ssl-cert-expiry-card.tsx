import { SslCertExpiryCard } from '@/components/cards/ssl-cert-expiry-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SslCertExpiryCard
    tone="white"
    domain="api.qingyun.io"
    issuer="Let’s Encrypt"
    daysLeft={18}
    totalDays={90}
    expiresAt="2026-12-15"
    autoRenew
  />
)

export default preview
