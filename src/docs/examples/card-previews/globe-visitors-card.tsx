import { GlobeVisitorsCard } from '@/components/cards/globe-visitors-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <GlobeVisitorsCard
    total={2846}
    places={[
      { id: 'shanghai', name: '上海', location: [31.23, 121.47], visitors: 1204 },
      { id: 'singapore', name: '新加坡', location: [1.35, 103.82], visitors: 486 },
      { id: 'tokyo', name: '东京', location: [35.68, 139.69], visitors: 352 },
      { id: 'berlin', name: '柏林', location: [52.52, 13.4], visitors: 218 },
      { id: 'san-francisco', name: '旧金山', location: [37.77, -122.42], visitors: 164 },
    ]}
  />
)

export default preview
