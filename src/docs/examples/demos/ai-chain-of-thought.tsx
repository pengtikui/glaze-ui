import { DatabaseIcon } from '@phosphor-icons/react'
import {
  AiChainOfThought,
  AiChainOfThoughtContent,
  AiChainOfThoughtHeader,
  AiChainOfThoughtSearchResult,
  AiChainOfThoughtSearchResults,
  AiChainOfThoughtStep,
} from '@/components/ui/ai-chain-of-thought'
import { HueTag } from '@/components/ui/hue-tag'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="w-full max-w-xl">
        <AiChainOfThought defaultOpen>
          <AiChainOfThoughtHeader badge={<HueTag size="xs">3 步</HueTag>}>
            排查订单接口变慢
          </AiChainOfThoughtHeader>
          <AiChainOfThoughtContent>
            <AiChainOfThoughtStep
              label="查询近 7 天延迟指标"
              description="P99 从周三 14:00 起由 45ms 升到 180ms"
              duration="120ms"
              status="complete"
            />
            <AiChainOfThoughtStep
              label="查阅联合索引文档"
              duration="340ms"
              status="complete"
            >
              <AiChainOfThoughtSearchResults>
                <AiChainOfThoughtSearchResult href="https://www.postgresql.org/docs/current/indexes-multicolumn.html">
                  postgresql.org/docs/indexes-multicolumn
                </AiChainOfThoughtSearchResult>
                <AiChainOfThoughtSearchResult href="https://www.postgresql.org/docs/current/using-explain.html">
                  postgresql.org/docs/using-explain
                </AiChainOfThoughtSearchResult>
              </AiChainOfThoughtSearchResults>
            </AiChainOfThoughtStep>
            <AiChainOfThoughtStep
              label="在预发环境验证新索引"
              status="active"
            />
          </AiChainOfThoughtContent>
        </AiChainOfThought>
      </div>
    ),
    code: `import {
  AiChainOfThought,
  AiChainOfThoughtContent,
  AiChainOfThoughtHeader,
  AiChainOfThoughtSearchResult,
  AiChainOfThoughtSearchResults,
  AiChainOfThoughtStep,
} from '@/components/ui/ai-chain-of-thought'
import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <AiChainOfThought defaultOpen>
      <AiChainOfThoughtHeader badge={<HueTag size="xs">3 步</HueTag>}>
        排查订单接口变慢
      </AiChainOfThoughtHeader>
      <AiChainOfThoughtContent>
        <AiChainOfThoughtStep label="查询近 7 天延迟指标" duration="120ms" status="complete" />
        <AiChainOfThoughtStep label="查阅联合索引文档" duration="340ms" status="complete">
          <AiChainOfThoughtSearchResults>
            <AiChainOfThoughtSearchResult href="https://www.postgresql.org/docs/current/indexes-multicolumn.html">
              postgresql.org/docs/indexes-multicolumn
            </AiChainOfThoughtSearchResult>
          </AiChainOfThoughtSearchResults>
        </AiChainOfThoughtStep>
        <AiChainOfThoughtStep label="在预发环境验证新索引" status="active" />
      </AiChainOfThoughtContent>
    </AiChainOfThought>
  )
}`,
  },
  examples: [
    {
      id: 'step-statuses-and-icon',
      title: '全部步骤状态与自定义图标',
      description: 'AiChainOfThoughtStep 支持 complete、active、pending、error 四种状态，可通过 icon 覆盖节点图标。',
      render: () => (
        <div className="w-full max-w-xl">
          <AiChainOfThought defaultOpen>
            <AiChainOfThoughtHeader badge={<HueTag hue="coral" size="xs">1 项失败</HueTag>}>
              预发环境回归巡检
            </AiChainOfThoughtHeader>
            <AiChainOfThoughtContent>
              <AiChainOfThoughtStep
                label="拉取最新容器镜像"
                duration="0.8s"
                status="complete"
                icon={<DatabaseIcon size={13} weight="bold" />}
              />
              <AiChainOfThoughtStep
                label="执行连接池健康检查"
                description="staging-db-02 连接超时（3000ms）"
                duration="3.0s"
                status="error"
              />
              <AiChainOfThoughtStep label="重试备用只读副本" status="active" />
              <AiChainOfThoughtStep label="汇总巡检报告" status="pending" />
            </AiChainOfThoughtContent>
          </AiChainOfThought>
        </div>
      ),
      code: `import { DatabaseIcon } from '@phosphor-icons/react'
import {
  AiChainOfThought,
  AiChainOfThoughtContent,
  AiChainOfThoughtHeader,
  AiChainOfThoughtStep,
} from '@/components/ui/ai-chain-of-thought'

export function Example() {
  return (
    <AiChainOfThought defaultOpen>
      <AiChainOfThoughtHeader>预发环境回归巡检</AiChainOfThoughtHeader>
      <AiChainOfThoughtContent>
        <AiChainOfThoughtStep label="拉取最新容器镜像" status="complete" icon={<DatabaseIcon size={13} />} />
        <AiChainOfThoughtStep label="执行连接池健康检查" description="连接超时" status="error" />
        <AiChainOfThoughtStep label="重试备用只读副本" status="active" />
        <AiChainOfThoughtStep label="汇总巡检报告" status="pending" />
      </AiChainOfThoughtContent>
    </AiChainOfThought>
  )
}`,
    },
  ],
}

export default demo
