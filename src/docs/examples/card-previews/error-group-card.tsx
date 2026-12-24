import { ErrorGroupCard } from '@/components/cards/error-group-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <ErrorGroupCard
    range="24 小时"
    groups={[
      {
        message: "TypeError: Cannot read properties of null (reading 'id')",
        source: 'checkout/summary.tsx:84',
        events: 1284,
        users: 312,
        trend: [12, 18, 22, 40, 86, 140, 210, 188, 164, 172, 120, 112],
        lastSeen: '2 分钟前',
      },
      {
        message: 'TimeoutError: payment-gateway 5000ms',
        source: 'POST /api/orders',
        events: 436,
        users: 98,
        trend: [8, 12, 60, 92, 48, 20, 16, 24, 40, 52, 36, 28],
        lastSeen: '11 分钟前',
      },
      {
        message: 'ChunkLoadError: Loading chunk 42 failed',
        source: 'app/router.ts:17',
        events: 152,
        users: 87,
        trend: [30, 24, 20, 16, 12, 10, 9, 8, 7, 6, 6, 4],
        lastSeen: '1 小时前',
      },
      {
        message: 'RangeError: Invalid time value',
        source: 'reports/export.ts:203',
        events: 41,
        users: 9,
        trend: [0, 0, 2, 4, 3, 6, 2, 8, 5, 4, 3, 4],
        lastSeen: '3 小时前',
      },
      {
        message: 'AbortError: The user aborted a request',
        source: 'search/suggest.ts:58',
        events: 28,
        users: 21,
        trend: [4, 2, 3, 1, 2, 3, 2, 1, 4, 2, 3, 1],
        lastSeen: '5 小时前',
      },
    ]}
  />
)

export default preview
