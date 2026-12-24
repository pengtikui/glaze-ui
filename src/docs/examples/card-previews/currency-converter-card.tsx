import { CurrencyConverterCard } from '@/components/cards/currency-converter-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <CurrencyConverterCard
    tone="sky"
    defaultFrom="USD"
    defaultTo="CNY"
    defaultAmount={1000}
    updatedAt="14:32 更新"
    currencies={[
      { code: 'CNY', name: '人民币', rateToBase: 1 },
      { code: 'USD', name: '美元', rateToBase: 7.1825 },
      { code: 'HKD', name: '港币', rateToBase: 0.9216 },
      { code: 'EUR', name: '欧元', rateToBase: 7.7843 },
      { code: 'GBP', name: '英镑', rateToBase: 9.1204 },
      { code: 'JPY', name: '日元', rateToBase: 0.0479 },
    ]}
  />
)

export default preview
