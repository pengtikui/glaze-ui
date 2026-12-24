import { PipelineRunCard } from '@/components/cards/pipeline-run-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <PipelineRunCard
    tone="white"
    repo="acme/checkout-service"
    branch="main"
    commit="7c4e19a · 优化并发扣库存锁"
    runNumber="#482"
    totalDuration="4m 18s"
    status="normal"
    statusLabel="全部通过"
    defaultSelectedStageId="deploy"
    stages={[
      { id: 'lint', name: '代码检查', duration: '24s', status: 'normal' },
      { id: 'test', name: '单元测试', duration: '1m 12s', status: 'normal' },
      { id: 'build', name: '镜像构建', duration: '1m 38s', status: 'normal' },
      { id: 'deploy', name: '灰度发布', duration: '1m 04s', status: 'normal' },
    ]}
    onRerun={() => toast({ title: '已触发重新运行 #482', status: 'info' })}
  />
)

export default preview
