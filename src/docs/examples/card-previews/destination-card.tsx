import { DestinationCard } from '@/components/cards/destination-card'
import type { CardPreview } from '@/docs/examples/types'
import { SCENES } from '@/lib/scenes'

const preview: CardPreview = () => <DestinationCard picture={SCENES.moganshan} region="浙江" name="莫干山" price="¥1,280" />

export default preview
