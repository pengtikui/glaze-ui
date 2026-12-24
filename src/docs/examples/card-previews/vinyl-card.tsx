import { VinylCard } from '@/components/cards/vinyl-card'
import type { CardPreview } from '@/docs/examples/types'
import { SCENES } from '@/lib/scenes'

const preview: CardPreview = () => <VinylCard title="慢车去海边" artist="南风乐队" cover={SCENES.waves} defaultPlaying />

export default preview
