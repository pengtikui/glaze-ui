import { OnboardingChecklistCard } from '@/components/cards/onboarding-checklist-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <OnboardingChecklistCard
    tone="white"
    title="空间初始化"
    subtitle="已完成 2 / 4 项"
    steps={[
      { id: 's1', title: '创建首个项目', description: '已创建「结算中心」', completed: true },
      { id: 's2', title: '绑定企业单点登录', description: '已接入 OIDC 身份源', completed: true },
      { id: 's3', title: '配置告警接收群', description: '推送延迟与错误告警', completed: false, actionLabel: '去配置' },
      { id: 's4', title: '邀请首批成员', description: '至少邀请 2 位协作者', completed: false, actionLabel: '发邀请' },
    ]}
    onStepAction={(id) => toast({ title: `打开步骤：${id}`, status: 'info' })}
  />
)

export default preview
