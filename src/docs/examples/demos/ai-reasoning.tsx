import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  AiReasoning,
  AiReasoningAction,
  AiReasoningContent,
  AiReasoningTrigger,
} from '@/components/ui/ai-reasoning'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ReasoningStreamingDemo() {
  const [streaming, setStreaming] = React.useState(true)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <AiReasoning streaming={streaming} defaultOpen>
        <AiReasoningTrigger />
        <AiReasoningContent>
          {streaming
            ? '正在对比近 7 天订单接口的慢查询日志，定位延迟升高的时间点…'
            : '延迟从周三 14:00 的发布后开始升高，原因是 orders 表新增的筛选条件没有命中索引。'}
          <AiReasoningAction onClick={() => setStreaming(false)} />
        </AiReasoningContent>
      </AiReasoning>
      <div className="flex justify-end">
        <Button size="sm" variant="secondary" onClick={() => setStreaming((s) => !s)}>
          {streaming ? '完成' : '重新思考'}
        </Button>
      </div>
    </div>
  )
}

function ReasoningAutoCollapseDemo() {
  const [streaming, setStreaming] = React.useState(false)
  const start = () => {
    setStreaming(true)
    window.setTimeout(() => setStreaming(false), 1800)
  }
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={start} disabled={streaming}>
          {streaming ? '思考中…' : '模拟思考并自动收起'}
        </Button>
      </div>
      <AiReasoning streaming={streaming} autoCollapse>
        <AiReasoningTrigger />
        <AiReasoningContent>
          <p className="m-0">
            正在检查近 24 小时错误日志与网关超时分布，确认由上游连接池耗尽触发。
          </p>
          <AiReasoningAction onClick={() => setStreaming(false)}>跳过思考</AiReasoningAction>
        </AiReasoningContent>
      </AiReasoning>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <ReasoningStreamingDemo />,
    code: `import * as React from 'react'
import {
  AiReasoning,
  AiReasoningAction,
  AiReasoningContent,
  AiReasoningTrigger,
} from '@/components/ui/ai-reasoning'

export function Example() {
  const [streaming, setStreaming] = React.useState(true)
  return (
    <AiReasoning streaming={streaming} defaultOpen>
      <AiReasoningTrigger />
      <AiReasoningContent>
        {streaming ? '正在对比近 7 天慢查询日志…' : '原因是 orders 表缺少复合索引。'}
        <AiReasoningAction onClick={() => setStreaming(false)} />
      </AiReasoningContent>
    </AiReasoning>
  )
}`,
  },
  examples: [
    {
      id: 'hues',
      title: '颜色',
      description: 'hue 换底色，可以用来区分不同模型。',
      render: () => (
        <div className="flex w-full max-w-xl flex-col gap-2.5">
          <AiReasoning hue="accent" duration={1.9} defaultOpen={false}>
            <AiReasoningTrigger>架构规划 · 1.9 秒</AiReasoningTrigger>
            <AiReasoningContent>已拆解为 4 个独立模块并检查循环依赖。</AiReasoningContent>
          </AiReasoning>
          <AiReasoning hue="aqua" duration={0.8} defaultOpen={false}>
            <AiReasoningTrigger>SQL 优化 · 0.8 秒</AiReasoningTrigger>
            <AiReasoningContent>已将全表扫描改写为覆盖索引分页查询。</AiReasoningContent>
          </AiReasoning>
        </div>
      ),
      code: `import { AiReasoning, AiReasoningContent, AiReasoningTrigger } from '@/components/ui/ai-reasoning'

export function Example() {
  return (
    <div className="flex flex-col gap-2.5">
      <AiReasoning hue="accent" duration={1.9} defaultOpen={false}>
        <AiReasoningTrigger>架构规划 · 1.9 秒</AiReasoningTrigger>
        <AiReasoningContent>已拆解为 4 个独立模块并检查循环依赖。</AiReasoningContent>
      </AiReasoning>
      <AiReasoning hue="aqua" duration={0.8} defaultOpen={false}>
        <AiReasoningTrigger>SQL 优化 · 0.8 秒</AiReasoningTrigger>
        <AiReasoningContent>已将全表扫描改写为覆盖索引分页查询。</AiReasoningContent>
      </AiReasoning>
    </div>
  )
}`,
    },
    {
      id: 'auto-collapse',
      title: '思考结束自动收起',
      description: 'autoCollapse 在流式思考开始时展开、结束后自动折叠；AiReasoningAction 支持自定义按钮文案。',
      render: () => <ReasoningAutoCollapseDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  AiReasoning,
  AiReasoningAction,
  AiReasoningContent,
  AiReasoningTrigger,
} from '@/components/ui/ai-reasoning'

export function Example() {
  const [streaming, setStreaming] = React.useState(false)
  return (
    <div className="flex flex-col gap-3">
      <Button size="sm" variant="secondary" onClick={() => setStreaming((s) => !s)}>
        {streaming ? '结束思考' : '开始思考'}
      </Button>
      <AiReasoning streaming={streaming} autoCollapse>
        <AiReasoningTrigger />
        <AiReasoningContent>
          正在检查近 24 小时错误日志与网关超时分布。
          <AiReasoningAction onClick={() => setStreaming(false)}>跳过思考</AiReasoningAction>
        </AiReasoningContent>
      </AiReasoning>
    </div>
  )
}`,
    },
  ],
}

export default demo
