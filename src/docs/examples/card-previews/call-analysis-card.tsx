import { CallAnalysisCard } from '@/components/cards/call-analysis-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <CallAnalysisCard
    title="云杉供应链 · 方案沟通"
    subtitle="10 月 14 日 15:00"
    duration={1452}
    defaultPosition={611}
    speakers={[
      {
        name: '贺之舟',
        hue: 'periwinkle',
        turns: [[0, 96], [150, 210], [268, 392], [470, 540], [702, 800], [905, 948], [1040, 1102], [1290, 1330], [1402, 1440]],
      },
      {
        name: '沈知行',
        hue: 'peach',
        turns: [[100, 146], [214, 262], [396, 466], [546, 698], [806, 900], [952, 1036], [1106, 1286], [1334, 1398]],
      },
    ]}
    moments={[
      { at: 268, label: '讲方案', quote: '先从三个仓库上线，两周能跑通' },
      { at: 611, label: '提异议', quote: '去年换系统停了两天，这次不能再停' },
      { at: 806, label: '问价格', quote: '按仓库数算，还是按单量算？' },
      { at: 1334, label: '下一步', quote: '周五前把试点计划发给我' },
    ]}
  />
)

export default preview
