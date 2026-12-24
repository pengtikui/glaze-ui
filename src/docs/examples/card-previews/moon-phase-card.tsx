import { MoonPhaseCard } from '@/components/cards/moon-phase-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => <MoonPhaseCard phase={0.17} rise="09:42" set="20:15" />

export default preview
