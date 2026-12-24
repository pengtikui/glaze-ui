import * as React from 'react'
import { DatabaseIcon, ShieldWarningIcon, SparkleIcon, TerminalWindowIcon } from '@phosphor-icons/react'
import { AiQueue, AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'
import { Button } from '@/components/ui/button'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function SuggestionsInteractiveDemo() {
  const [picked, setPicked] = React.useState<string | null>(null)
  const [showCompleted, setShowCompleted] = React.useState(false)
  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <AiSuggestions layout="scroll">
        {[
          { text: '排查订单超时', icon: <TerminalWindowIcon size={14} weight="duotone" /> },
          { text: '生成索引迁移脚本', icon: <DatabaseIcon size={14} weight="duotone" /> },
          { text: '对比本周错误率变化', icon: <SparkleIcon size={14} weight="duotone" /> },
          { text: '检查高风险依赖漏洞', icon: <ShieldWarningIcon size={14} weight="duotone" /> },
        ].map((item) => (
          <AiSuggestion
            key={item.text}
            suggestion={item.text}
            variant="tinted"
            icon={item.icon}
            onSelect={setPicked}
          />
        ))}
      </AiSuggestions>
      {picked && <span className="text-xs text-glaze-n600">已选择建议：{picked}</span>}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-xs text-glaze-n600">showCompleted={String(showCompleted)}</span>
          <Button size="sm" variant="secondary" onClick={() => setShowCompleted((v) => !v)}>
            {showCompleted ? '隐藏已完成' : '显示已完成'}
          </Button>
        </div>
        <AiQueue
          title="发布流水线"
          showCompleted={showCompleted}
          items={[
            { id: '1', title: '执行回归测试', meta: '运行中', status: 'running' },
            { id: '2', title: '推送边缘镜像', meta: '排队中', status: 'pending' },
            { id: '3', title: '类型检查通过', meta: '2.4s', status: 'completed' },
          ]}
        />
      </div>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex w-full max-w-xl flex-col gap-4">
        <AiSuggestions>
          <AiSuggestion suggestion="总结今天集群告警" variant="tinted" />
          <AiSuggestion suggestion="生成 SQL 性能诊断" variant="tinted" />
          <AiSuggestion suggestion="编写组件单元测试" variant="neutral" />
        </AiSuggestions>
        <AiQueue
          items={[
            { id: '1', title: '运行类型检查', meta: '运行中', status: 'running' },
            { id: '2', title: '部署到预发环境', meta: '待执行', status: 'pending' },
            { id: '3', title: '安装依赖', meta: '1.1s', status: 'completed' },
          ]}
        />
      </div>
    ),
    code: `import { AiQueue, AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <AiSuggestions>
        <AiSuggestion suggestion="总结今天集群告警" variant="tinted" />
        <AiSuggestion suggestion="生成 SQL 性能诊断" variant="tinted" />
        <AiSuggestion suggestion="编写组件单元测试" variant="neutral" />
      </AiSuggestions>
      <AiQueue
        items={[
          { id: '1', title: '运行类型检查', meta: '运行中', status: 'running' },
          { id: '2', title: '部署到预发环境', meta: '待执行', status: 'pending' },
          { id: '3', title: '安装依赖', meta: '1.1s', status: 'completed' },
        ]}
      />
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'scroll-and-queue-options',
      title: '横向滚动建议、图标回调与队列筛选',
      description: 'AiSuggestions 设 layout="scroll" 横向滚动；AiSuggestion 支持 icon 与 onSelect，AiQueue 支持自定义 title 与 showCompleted。',
      render: () => <SuggestionsInteractiveDemo />,
      code: `import * as React from 'react'
import { DatabaseIcon, TerminalWindowIcon } from '@phosphor-icons/react'
import { AiQueue, AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'

export function Example() {
  const [picked, setPicked] = React.useState<string | null>(null)
  return (
    <div className="flex flex-col gap-4">
      <AiSuggestions layout="scroll">
        <AiSuggestion suggestion="排查订单超时" variant="tinted" icon={<TerminalWindowIcon size={14} />} onSelect={setPicked} />
        <AiSuggestion suggestion="生成索引迁移脚本" variant="tinted" icon={<DatabaseIcon size={14} />} onSelect={setPicked} />
      </AiSuggestions>
      <AiQueue
        title="发布流水线"
        showCompleted={false}
        items={[
          { id: '1', title: '执行回归测试', meta: '运行中', status: 'running' },
          { id: '2', title: '类型检查通过', meta: '2.4s', status: 'completed' },
        ]}
      />
    </div>
  )
}`,
    },
  ],
}

export default demo
