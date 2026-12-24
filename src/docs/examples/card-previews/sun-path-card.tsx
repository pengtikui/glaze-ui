import { SunPathCard } from '@/components/cards/sun-path-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => <SunPathCard sunrise="06:52" sunset="16:56" now="14:30" change="+1 分钟" />

export default preview
