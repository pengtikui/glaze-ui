import * as React from 'react'
import {
  AiClarifyingQuestion,
  AiClarifyingQuestionAnswer,
  AiClarifyingQuestionDescription,
  AiClarifyingQuestionEdit,
  AiClarifyingQuestionForm,
  AiClarifyingQuestionHeader,
  AiClarifyingQuestionInput,
  AiClarifyingQuestionOption,
  AiClarifyingQuestionOptions,
  AiClarifyingQuestionSubmit,
  AiClarifyingQuestionTitle,
} from '@/components/ui/ai-clarifying-question'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ClarifyingControlledDemo() {
  const [answer, setAnswer] = React.useState<string | undefined>(undefined)
  return (
    <div className="flex w-full max-w-lg flex-col gap-4">
      <AiClarifyingQuestion defaultValue="今晚 02:00 低峰期执行">
        <AiClarifyingQuestionHeader>
          <AiClarifyingQuestionTitle>已回答自动折叠（点击修改可重新展开）</AiClarifyingQuestionTitle>
          <AiClarifyingQuestionAnswer />
          <AiClarifyingQuestionEdit />
        </AiClarifyingQuestionHeader>
        <AiClarifyingQuestionOptions>
          <AiClarifyingQuestionOption value="立即在线创建" shortcut="1" />
          <AiClarifyingQuestionOption value="今晚 02:00 低峰期执行" shortcut="2" />
        </AiClarifyingQuestionOptions>
      </AiClarifyingQuestion>

      <AiClarifyingQuestion value={answer} onValueChange={setAnswer} collapsible={false}>
        <AiClarifyingQuestionHeader>
          <AiClarifyingQuestionTitle>选择灰度放量策略</AiClarifyingQuestionTitle>
          <AiClarifyingQuestionDescription>选中后保持展开，便于继续切换</AiClarifyingQuestionDescription>
          <AiClarifyingQuestionAnswer />
          <AiClarifyingQuestionEdit />
        </AiClarifyingQuestionHeader>
        <AiClarifyingQuestionOptions>
          <AiClarifyingQuestionOption
            value="canary-5"
            shortcut="1"
            description="先切 5% 内部流量观察 15 分钟"
          >
            5% 内部灰度
          </AiClarifyingQuestionOption>
          <AiClarifyingQuestionOption
            value="canary-20"
            shortcut="2"
            description="直接面向华东区 20% 流量放量"
          >
            20% 区域灰度
          </AiClarifyingQuestionOption>
        </AiClarifyingQuestionOptions>
        <AiClarifyingQuestionForm>
          <AiClarifyingQuestionInput placeholder="输入自定义比例…" />
          <AiClarifyingQuestionSubmit>应用策略</AiClarifyingQuestionSubmit>
        </AiClarifyingQuestionForm>
      </AiClarifyingQuestion>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <AiClarifyingQuestion className="max-w-lg">
        <AiClarifyingQuestionHeader>
          <AiClarifyingQuestionTitle>索引迁移希望在哪个窗口执行？</AiClarifyingQuestionTitle>
          <AiClarifyingQuestionDescription>聚焦任一选项后按 1–3，或输入其他时段</AiClarifyingQuestionDescription>
          <AiClarifyingQuestionAnswer />
          <AiClarifyingQuestionEdit />
        </AiClarifyingQuestionHeader>
        <AiClarifyingQuestionOptions>
          <AiClarifyingQuestionOption value="立即在线创建（不锁表）" shortcut="1" />
          <AiClarifyingQuestionOption value="今晚 02:00 低峰期执行" shortcut="2" />
          <AiClarifyingQuestionOption value="仅生成 SQL 脚本，暂不执行" shortcut="3" />
        </AiClarifyingQuestionOptions>
        <AiClarifyingQuestionForm />
      </AiClarifyingQuestion>
    ),
    code: `import {
  AiClarifyingQuestion,
  AiClarifyingQuestionAnswer,
  AiClarifyingQuestionEdit,
  AiClarifyingQuestionForm,
  AiClarifyingQuestionHeader,
  AiClarifyingQuestionOption,
  AiClarifyingQuestionOptions,
  AiClarifyingQuestionTitle,
} from '@/components/ui/ai-clarifying-question'

export function Example() {
  return (
    <AiClarifyingQuestion>
      <AiClarifyingQuestionHeader>
        <AiClarifyingQuestionTitle>索引迁移希望在哪个窗口执行？</AiClarifyingQuestionTitle>
        <AiClarifyingQuestionAnswer />
        <AiClarifyingQuestionEdit />
      </AiClarifyingQuestionHeader>
      <AiClarifyingQuestionOptions>
        <AiClarifyingQuestionOption value="立即在线创建" shortcut="1" />
        <AiClarifyingQuestionOption value="今晚 02:00 执行" shortcut="2" />
      </AiClarifyingQuestionOptions>
      <AiClarifyingQuestionForm />
    </AiClarifyingQuestion>
  )
}`,
  },
  examples: [
    {
      id: 'answered-and-non-collapsible',
      title: '预设答案折叠与展开常驻模式',
      description: 'defaultValue 初始展示已回答摘要；collapsible={false} 选完保持展开；AiClarifyingQuestionForm 里放输入框和提交按钮。',
      render: () => <ClarifyingControlledDemo />,
      code: `import * as React from 'react'
import {
  AiClarifyingQuestion,
  AiClarifyingQuestionAnswer,
  AiClarifyingQuestionEdit,
  AiClarifyingQuestionForm,
  AiClarifyingQuestionHeader,
  AiClarifyingQuestionInput,
  AiClarifyingQuestionOption,
  AiClarifyingQuestionOptions,
  AiClarifyingQuestionSubmit,
  AiClarifyingQuestionTitle,
} from '@/components/ui/ai-clarifying-question'

export function Example() {
  const [answer, setAnswer] = React.useState<string | undefined>()
  return (
    <div className="flex flex-col gap-4">
      <AiClarifyingQuestion defaultValue="今晚 02:00 低峰期执行">
        <AiClarifyingQuestionHeader>
          <AiClarifyingQuestionTitle>已回答自动折叠</AiClarifyingQuestionTitle>
          <AiClarifyingQuestionAnswer />
          <AiClarifyingQuestionEdit />
        </AiClarifyingQuestionHeader>
        <AiClarifyingQuestionOptions>
          <AiClarifyingQuestionOption value="立即在线创建" shortcut="1" />
          <AiClarifyingQuestionOption value="今晚 02:00 低峰期执行" shortcut="2" />
        </AiClarifyingQuestionOptions>
      </AiClarifyingQuestion>

      <AiClarifyingQuestion value={answer} onValueChange={setAnswer} collapsible={false}>
        <AiClarifyingQuestionHeader>
          <AiClarifyingQuestionTitle>选择灰度放量策略</AiClarifyingQuestionTitle>
          <AiClarifyingQuestionAnswer />
          <AiClarifyingQuestionEdit />
        </AiClarifyingQuestionHeader>
        <AiClarifyingQuestionOptions>
          <AiClarifyingQuestionOption value="canary-5" shortcut="1" description="先切 5% 内部流量观察">
            5% 内部灰度
          </AiClarifyingQuestionOption>
          <AiClarifyingQuestionOption value="canary-20" shortcut="2" description="面向华东区 20% 流量放量">
            20% 区域灰度
          </AiClarifyingQuestionOption>
        </AiClarifyingQuestionOptions>
        <AiClarifyingQuestionForm>
          <AiClarifyingQuestionInput placeholder="输入自定义比例…" />
          <AiClarifyingQuestionSubmit>应用策略</AiClarifyingQuestionSubmit>
        </AiClarifyingQuestionForm>
      </AiClarifyingQuestion>
    </div>
  )
}`,
    },
  ],
}

export default demo
