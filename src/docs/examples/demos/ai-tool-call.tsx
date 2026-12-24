import { DatabaseIcon, TerminalWindowIcon, WrenchIcon } from '@phosphor-icons/react'
import {
  AiToolCall,
  AiToolCallContent,
  AiToolCallHeader,
  AiToolCallInput,
  AiToolCallOutput,
} from '@/components/ui/ai-tool-call'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex w-full max-w-xl flex-col gap-3">
        <AiToolCall defaultOpen>
          <AiToolCallHeader
            name="query_cluster_metrics"
            title="查询集群延迟指标"
            state="output-available"
            duration="184ms"
          />
          <AiToolCallContent>
            <AiToolCallInput input={{ region: 'ap-east-1', metric: 'p99_ms', window: '1h' }} />
            <AiToolCallOutput output={{ p99_ms: 42.6, error_rate: 0.001, healthy: true }} />
          </AiToolCallContent>
        </AiToolCall>
        <AiToolCall defaultOpen={false}>
          <AiToolCallHeader
            name="deploy_edge_worker"
            title="推送边缘函数"
            state="output-error"
            duration="620ms"
          />
          <AiToolCallContent>
            <AiToolCallInput input={{ env: 'staging', region: 'global' }} />
            <AiToolCallOutput errorText="Error: Missing CLOUDFLARE_API_TOKEN in environment." />
          </AiToolCallContent>
        </AiToolCall>
      </div>
    ),
    code: `import {
  AiToolCall,
  AiToolCallContent,
  AiToolCallHeader,
  AiToolCallInput,
  AiToolCallOutput,
} from '@/components/ui/ai-tool-call'

export function Example() {
  return (
    <AiToolCall defaultOpen>
      <AiToolCallHeader
        name="query_cluster_metrics"
        title="查询集群延迟指标"
        state="output-available"
        duration="184ms"
      />
      <AiToolCallContent>
        <AiToolCallInput input={{ region: 'ap-east-1', metric: 'p99_ms', window: '1h' }} />
        <AiToolCallOutput output={{ p99_ms: 42.6, error_rate: 0.001, healthy: true }} />
      </AiToolCallContent>
    </AiToolCall>
  )
}`,
  },
  examples: [
    {
      id: 'states-and-text-payload',
      title: '全部执行状态、自定义图标与文本载荷',
      description: '覆盖 input-streaming、input-available、approval-requested 等状态；input / output 传字符串时直接以代码块渲染，支持自定义 label。',
      render: () => (
        <div className="flex w-full max-w-xl flex-col gap-3">
          <AiToolCall defaultOpen={false}>
            <AiToolCallHeader
              name="stream_log_tail"
              title="流式接收查询参数"
              state="input-streaming"
              icon={<TerminalWindowIcon size={14} weight="bold" />}
            />
            <AiToolCallContent>
              <AiToolCallInput input="SELECT count(*) FROM ..." label="SQL 片段" />
            </AiToolCallContent>
          </AiToolCall>
          <AiToolCall defaultOpen={false}>
            <AiToolCallHeader
              name="scale_replicas"
              title="等待人工批准扩容"
              state="approval-requested"
              icon={<WrenchIcon size={14} weight="bold" />}
            />
            <AiToolCallContent>
              <AiToolCallInput input={{ deployment: 'order-api', replicas: 8 }} />
            </AiToolCallContent>
          </AiToolCall>
          <AiToolCall defaultOpen>
            <AiToolCallHeader
              name="explain_sql"
              title="分析执行计划"
              state="input-available"
              duration="92ms"
              icon={<DatabaseIcon size={14} weight="bold" />}
            />
            <AiToolCallContent>
              <AiToolCallInput
                label="执行 SQL"
                input="EXPLAIN ANALYZE SELECT id, total FROM orders WHERE tenant_id = 't_01' LIMIT 20;"
              />
              <AiToolCallOutput
                label="执行计划"
                output="Index Scan using idx_orders_tenant_created on orders (actual time=0.04..0.18 rows=20)"
              />
            </AiToolCallContent>
          </AiToolCall>
        </div>
      ),
      code: `import { DatabaseIcon, TerminalWindowIcon } from '@phosphor-icons/react'
import {
  AiToolCall,
  AiToolCallContent,
  AiToolCallHeader,
  AiToolCallInput,
  AiToolCallOutput,
} from '@/components/ui/ai-tool-call'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <AiToolCall>
        <AiToolCallHeader name="stream_log_tail" state="input-streaming" icon={<TerminalWindowIcon size={14} />} />
      </AiToolCall>
      <AiToolCall>
        <AiToolCallHeader name="scale_replicas" state="approval-requested" />
      </AiToolCall>
      <AiToolCall defaultOpen>
        <AiToolCallHeader name="explain_sql" state="input-available" icon={<DatabaseIcon size={14} />} />
        <AiToolCallContent>
          <AiToolCallInput label="执行 SQL" input="EXPLAIN ANALYZE SELECT * FROM orders LIMIT 20;" />
          <AiToolCallOutput label="执行计划" output="Index Scan using idx_orders_tenant_created (0.18ms)" />
        </AiToolCallContent>
      </AiToolCall>
    </div>
  )
}`,
    },
  ],
}

export default demo
