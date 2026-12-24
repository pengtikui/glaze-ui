import { ExperimentCard } from '@/components/cards/experiment-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <ExperimentCard
    tone="white"
    title="结账页单步表单实验"
    status="normal"
    statusLabel="已显著"
    confidence="98.6%"
    uplift="+14.2%"
    variants={[
      { id: 'control', name: '对照组 A · 分步结账', rate: '4.22%', percent: 68, samples: '14.2k 样本', hue: 'sky' },
      { id: 'treatment', name: '实验组 B · 单页结账', rate: '4.82%', percent: 86, samples: '14.4k 样本', winner: true, hue: 'mint' },
    ]}
    onShip={(id) => toast({ title: `已提交全量发布（${id}）`, status: 'normal' })}
  />
)

export default preview
