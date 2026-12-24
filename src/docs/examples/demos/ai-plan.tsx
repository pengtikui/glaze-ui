import * as React from 'react'
import {
  AiPlan,
  AiPlanContent,
  AiPlanDescription,
  AiPlanFooter,
  AiPlanHeader,
  AiPlanStep,
  AiPlanTitle,
} from '@/components/ui/ai-plan'
import { Button } from '@/components/ui/button'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function PlanInteractiveDemo() {
  const [completed, setCompleted] = React.useState(2)
  return (
    <div className="w-full max-w-xl">
      <AiPlan completed={completed} total={4} hue={completed === 4 ? 'mint' : 'accent'}>
        <AiPlanHeader>
          <AiPlanTitle>数据库索引迁移计划</AiPlanTitle>
          <AiPlanDescription>支持推进或重置步骤进度</AiPlanDescription>
        </AiPlanHeader>
        <AiPlanContent>
          <AiPlanStep title="检查表空间余量" status={completed >= 1 ? 'done' : 'pending'} duration="0.4s" />
          <AiPlanStep title="清理历史无效索引" status={completed >= 2 ? 'done' : completed === 1 ? 'running' : 'pending'} duration="0.9s" />
          <AiPlanStep title="跳过只读从库校验" status="skipped" detail="由复制流自动同步" />
          <AiPlanStep
            title="主库并发创建索引"
            status={completed >= 4 ? 'done' : completed === 3 ? 'error' : 'pending'}
            detail={completed === 3 ? '锁等待超时，可重试' : undefined}
          />
        </AiPlanContent>
        <AiPlanFooter>
          <Button size="sm" variant="secondary" onClick={() => setCompleted(0)}>重置</Button>
          <Button size="sm" variant="primary" onClick={() => setCompleted((c) => Math.min(4, c + 1))}>
            推进下一步
          </Button>
        </AiPlanFooter>
      </AiPlan>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="w-full max-w-xl">
        <AiPlan completed={2} total={4} streaming>
          <AiPlanHeader>
            <AiPlanTitle>重构认证中间件</AiPlanTitle>
            <AiPlanDescription>预计还需 2 分钟</AiPlanDescription>
          </AiPlanHeader>
          <AiPlanContent>
            <AiPlanStep title="提取 JWT 校验工具函数" status="done" duration="0.6s" />
            <AiPlanStep title="替换旧版 Cookie 解析逻辑" status="done" duration="1.1s" />
            <AiPlanStep title="补充刷新令牌并发锁测试" detail="正在运行 vitest auth.spec.ts" status="running" />
            <AiPlanStep title="更新 API 迁移文档" status="pending" />
          </AiPlanContent>
          <AiPlanFooter>
            <Button size="sm" variant="secondary">暂停</Button>
            <Button size="sm" variant="primary">查看日志</Button>
          </AiPlanFooter>
        </AiPlan>
      </div>
    ),
    code: `import { Button } from '@/components/ui/button'
import {
  AiPlan,
  AiPlanContent,
  AiPlanDescription,
  AiPlanFooter,
  AiPlanHeader,
  AiPlanStep,
  AiPlanTitle,
} from '@/components/ui/ai-plan'

export function Example() {
  return (
    <AiPlan completed={2} total={4} streaming>
      <AiPlanHeader>
        <AiPlanTitle>重构认证中间件</AiPlanTitle>
        <AiPlanDescription>预计还需 2 分钟</AiPlanDescription>
      </AiPlanHeader>
      <AiPlanContent>
        <AiPlanStep title="提取 JWT 校验工具函数" status="done" duration="0.6s" />
        <AiPlanStep title="替换旧版 Cookie 解析逻辑" status="done" duration="1.1s" />
        <AiPlanStep title="补充刷新令牌并发锁测试" detail="正在运行 vitest auth.spec.ts" status="running" />
        <AiPlanStep title="更新 API 迁移文档" status="pending" />
      </AiPlanContent>
      <AiPlanFooter>
        <Button size="sm" variant="secondary">暂停</Button>
        <Button size="sm" variant="primary">查看日志</Button>
      </AiPlanFooter>
    </AiPlan>
  )
}`,
  },
  examples: [
    {
      id: 'statuses-and-hue',
      title: '全部步骤状态与进度联动',
      description: 'AiPlanStep 支持 done、running、pending、skipped、error 五种状态，hue 定制进度条配色。',
      render: () => <PlanInteractiveDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  AiPlan,
  AiPlanContent,
  AiPlanFooter,
  AiPlanHeader,
  AiPlanStep,
  AiPlanTitle,
} from '@/components/ui/ai-plan'

export function Example() {
  const [completed, setCompleted] = React.useState(2)
  return (
    <AiPlan completed={completed} total={4} hue={completed === 4 ? 'mint' : 'accent'}>
      <AiPlanHeader>
        <AiPlanTitle>数据库索引迁移计划</AiPlanTitle>
      </AiPlanHeader>
      <AiPlanContent>
        <AiPlanStep title="检查表空间余量" status="done" duration="0.4s" />
        <AiPlanStep title="跳过只读从库校验" status="skipped" detail="由复制流自动同步" />
        <AiPlanStep title="主库并发创建索引" status={completed >= 4 ? 'done' : 'error'} detail="锁等待超时，可重试" />
      </AiPlanContent>
      <AiPlanFooter>
        <Button size="sm" variant="primary" onClick={() => setCompleted((c) => Math.min(4, c + 1))}>
          推进下一步
        </Button>
      </AiPlanFooter>
    </AiPlan>
  )
}`,
    },
  ],
}

export default demo
