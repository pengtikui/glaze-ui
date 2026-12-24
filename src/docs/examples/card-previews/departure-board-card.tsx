import { DepartureBoardCard } from '@/components/cards/departure-board-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <DepartureBoardCard
    title="出发"
    time="14:26"
    destinationLength={8}
    departures={[
      { time: '14:40', flight: 'MU5137', destination: '北京首都', gate: 'B12', remark: '正在登机', state: 'boarding' },
      { time: '14:55', flight: 'CZ3524', destination: '广州白云', gate: 'B07', remark: '15:05 登机' },
      { time: '15:10', flight: 'CA1858', destination: '成都天府', gate: 'C21', remark: '晚点 40 分钟', state: 'delayed' },
      { time: '15:25', flight: 'HO1252', destination: '昆明长水', gate: 'A03', remark: '准点' },
      { time: '15:50', flight: 'MU5722', destination: '大理凤仪', gate: 'B04', remark: '准点' },
    ]}
  />
)

export default preview
