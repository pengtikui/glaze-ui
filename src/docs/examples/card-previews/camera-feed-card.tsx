import { CameraFeedCard } from '@/components/cards/camera-feed-card'
import type { CardPreview } from '@/docs/examples/types'
import { SCENES } from '@/lib/scenes'

const preview: CardPreview = () => <CameraFeedCard name="前门" picture={SCENES.cabin} timestamp="2026-12-24 17:42:08" />

export default preview
