import ChartLineIcon from 'kubai-icons-react/icons/chart-line'
import { CourseProgressCard } from '@/components/cards/course-progress-card'
import { FeatureIcon } from '@/components/ui/feature-icon'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <CourseProgressCard
    course="统计学入门"
    icon={<FeatureIcon surface="soft"><ChartLineIcon /></FeatureIcon>}
    chapters={[
      { title: '数据的分布', progress: 100 },
      { title: '概率基础', progress: 100 },
      { title: '抽样与估计', progress: 100 },
      { title: '假设检验', progress: 40 },
      { title: '线性回归', progress: 0 },
      { title: '方差分析', progress: 0 },
    ]}
    timeLeft="还剩 4 小时 20 分"
    onContinue={() => toast({ title: '假设检验 · 12:40', status: 'info' })}
  />
)

export default preview
