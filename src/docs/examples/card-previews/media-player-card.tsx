import { MediaPlayerCard } from '@/components/cards/media-player-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <MediaPlayerCard tone="lilac-dark" title="Night Drive Synth" artist="Studio Mix · Hi-Res" progress={62} />
)

export default preview
