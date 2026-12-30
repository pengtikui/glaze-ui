import { MortgageCalculatorCard } from '@/components/cards/mortgage-calculator-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => <MortgageCalculatorCard defaultTerms={{ amount: 2100000, years: 30, rate: 3.5 }} />

export default preview
