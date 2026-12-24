import { AiTraceInspectorCard } from '@/components/cards/ai-trace-inspector-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AiTraceInspectorCard
    summary="已完成 3 步调研"
    steps={[
      { id: '1', label: '检索近 4 小时网关 P99 指标', status: 'complete', duration: '140ms' },
      {
        id: '2',
        label: '关联发布日志与缓存命中率变化',
        status: 'complete',
        duration: '260ms',
        links: [{ label: 'grafana/p99', href: 'https://grafana.example.com/d/p99' }],
      },
      { id: '3', label: '输出限速与副本分流建议', status: 'complete', duration: '310ms' },
    ]}
    toolCall={{
      name: 'query_prometheus',
      title: '查询延迟指标',
      state: 'output-available',
      duration: '140ms',
      input: { cluster: 'ap-east-1', metric: 'http_p99_ms' },
      output: { peakMs: 842, baselineMs: 112 },
    }}
  />
)

export default preview
