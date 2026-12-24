import { WindCompassCard } from '@/components/cards/wind-compass-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => <WindCompassCard degrees={52} speed={18} gust={31} />

export default preview
