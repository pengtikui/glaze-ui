import { SocialStatusCard } from '@/components/cards/social-status-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <SocialStatusCard
    platform="spotify"
    status="normal"
    statusLabel="正在听歌"
    activity="Midnight City"
    detail="M83 · Hurry Up, We're Dreaming"
    elapsed="02:18 / 04:03"
    tone="mint"
    href="https://open.spotify.com"
  />
)

export default preview
