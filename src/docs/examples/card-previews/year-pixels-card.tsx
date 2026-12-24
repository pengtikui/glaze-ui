import { YearPixelsCard } from '@/components/cards/year-pixels-card'
import type { CardPreview } from '@/docs/examples/types'

/** A made-up year of sleep: mostly fine, with rough patches, and nothing after December 24, 2026 */
function getSleepYear(year: number) {
  return Array.from({ length: 365 }, (_, day) => {
    if (year === 2026 && day > 357) return null
    const wave = Math.sin(day / 26 + year) + Math.sin(day * 1.7 + year) * 0.9
    return wave > 0.7 ? 0 : wave > -0.4 ? 1 : wave > -1.2 ? 2 : 3
  })
}

const preview: CardPreview = () => (
  <YearPixelsCard
    title="每天睡得怎么样"
    defaultYear={2026}
    levels={[
      { label: '很好', hue: 'mint' },
      { label: '还行', hue: 'lemon' },
      { label: '一般', hue: 'peach' },
      { label: '没睡好', hue: 'coral' },
    ]}
    getDays={getSleepYear}
  />
)

export default preview
