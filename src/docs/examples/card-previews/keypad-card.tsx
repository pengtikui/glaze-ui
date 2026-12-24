import { KeypadCard } from '@/components/cards/keypad-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => <KeypadCard name="输入 1234" onSubmit={(code) => code === '1234'} />

export default preview
