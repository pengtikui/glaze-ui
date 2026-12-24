import { StepsCard } from '@/components/cards/steps-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <StepsCard tone="sky" title="节点初始化" steps={['安装镜像', '配置网络', '挂载存储', '接入监控']} currentStep={2} />
)

export default preview
