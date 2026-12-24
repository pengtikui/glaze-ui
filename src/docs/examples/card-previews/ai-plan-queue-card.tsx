import { AiPlanQueueCard } from '@/components/cards/ai-plan-queue-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AiPlanQueueCard
    planTitle="发布流程迁移"
    steps={[
      { id: '1', title: '读取订单表结构', status: 'done', duration: '0.4s' },
      { id: '2', title: '编写导出接口', status: 'done', duration: '2.1s' },
      { id: '3', title: '运行类型检查', status: 'running' },
      { id: '4', title: '提交合并请求', status: 'pending' },
    ]}
    queueItems={[
      { id: 'q1', title: '更新接口文档', meta: '文档', status: 'running' },
      { id: 'q2', title: '部署到预发环境', meta: '部署', status: 'pending' },
    ]}
  />
)

export default preview
