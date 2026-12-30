import { RouteOptionsCard } from '@/components/cards/route-options-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <RouteOptionsCard
    from="公司"
    to="虹桥火车站"
    routes={[
      {
        id: 'metro',
        arriveAt: '18:14',
        cost: '¥5',
        legs: [
          { kind: 'walk', minutes: 6 },
          { kind: 'metro', minutes: 31, name: '10 号线' },
          { kind: 'walk', minutes: 5 },
        ],
      },
      { id: 'car', arriveAt: '18:27', cost: '¥58', legs: [{ kind: 'car', minutes: 55, name: '延安高架' }] },
      {
        id: 'bus',
        arriveAt: '18:36',
        cost: '¥2',
        legs: [
          { kind: 'bike', minutes: 9 },
          { kind: 'bus', minutes: 48, name: '71 路' },
          { kind: 'walk', minutes: 7 },
        ],
      },
    ]}
    onStart={(route) => toast({ title: `开始导航，${route.arriveAt} 到`, status: 'normal' })}
  />
)

export default preview
