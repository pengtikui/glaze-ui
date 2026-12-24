import { AiTraceWaterfallCard } from '@/components/cards/ai-trace-waterfall-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AiTraceWaterfallCard
    tone="white"
    title="故障根因分析链路"
    totalMs={2400}
    defaultSelectedId="sp-2"
    spans={[
      { id: 'sp-1', label: '规划排查步骤', kind: 'agent', depth: 0, startMs: 0, durationMs: 2400, status: 'complete', meta: '4 spans', detail: '主智能体编排指标查询与日志关联。' },
      { id: 'sp-2', label: '查询延迟指标', kind: 'tool', depth: 1, startMs: 120, durationMs: 420, status: 'complete', meta: 'prometheus', detail: '检索近 4 小时 ap-east-1 网关 P99 延迟。' },
      { id: 'sp-3', label: '召回运维手册', kind: 'retrieval', depth: 1, startMs: 560, durationMs: 380, status: 'complete', meta: '3 docs', detail: '命中限流与连接池调优文档。' },
      { id: 'sp-4', label: '生成诊断结论', kind: 'llm', depth: 1, startMs: 980, durationMs: 1320, status: 'complete', meta: '1.8k tok', detail: '输出扩容与限速配置建议。' },
    ]}
  />
)

export default preview
