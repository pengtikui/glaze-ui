import { RunSplitsCard } from '@/components/cards/run-splits-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <RunSplitsCard
    title="滨江晨跑"
    subtitle="今天 06:32"
    distance={10.02}
    stats={[
      { label: '用时', value: '52:18' },
      { label: '平均配速', value: `5'13"` },
      { label: '平均心率', value: '152' },
    ]}
    splits={[
      { pace: 332, heartRate: 138 },
      { pace: 324, heartRate: 145 },
      { pace: 318, heartRate: 148 },
      { pace: 316, heartRate: 151 },
      { pace: 312, heartRate: 153 },
      { pace: 315, heartRate: 154 },
      { pace: 320, heartRate: 154 },
      { pace: 308, heartRate: 157 },
      { pace: 302, heartRate: 160 },
      { pace: 291, heartRate: 166 },
    ]}
  />
)

export default preview
