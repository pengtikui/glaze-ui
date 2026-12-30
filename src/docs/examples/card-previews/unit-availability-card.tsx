import { UnitAvailabilityCard, type BuildingUnit } from '@/components/cards/unit-availability-card'
import type { CardPreview } from '@/docs/examples/types'

const AREAS = ['128 m²', '89 m²', '89 m²', '143 m²']
const PRICES = [512, 348, 352, 586]
/** One letter per unit: a = available, r = reserved, s = sold */
const FLOORS = ['asar', 'sasa', 'ssra', 'srss', 'ssas', 'rsss', 'ssss']

const preview: CardPreview = () => (
  <UnitAvailabilityCard
    building="临江苑 3 号楼"
    defaultUnit="1702"
    floors={FLOORS.map((row, i) => {
      const floor = 18 - i
      return {
        label: String(floor),
        units: [...row].map((letter, n): BuildingUnit => ({
          id: `${floor}0${n + 1}`,
          status: letter === 'a' ? 'available' : letter === 'r' ? 'reserved' : 'sold',
          area: AREAS[n],
          price: `¥${PRICES[n] - i * 4} 万`,
        })),
      }
    })}
  />
)

export default preview
