import { AiAssistantCard, type AiAssistantTurn } from '@/components/cards/ai-assistant-card'
import type { CardPreview } from '@/docs/examples/types'

const TURNS: AiAssistantTurn[] = [
  {
    id: 'm1',
    role: 'user',
    text: '帮我分析下今天集群 P99 延迟为什么升高了？',
  },
  {
    id: 'm2',
    role: 'assistant',
    reasoning:
      '1. 检索过去 4 小时网关与数据库指标。\n2. 发现 10:15 起 ap-east-1 节点缓存命中率由 94% 跌至 61%。\n3. 关联发布记录，确认新版本批量索引任务触发了连接池排队。',
    duration: 2.4,
    text: 'P99 延迟升高主要由 10:15 上线的批量重建索引任务导致 Redis 缓存命中率下降（94% → 61%），建议将重建任务限速至 200 req/s 并开启读副本分流。',
  },
]

const preview: CardPreview = () => (
  <AiAssistantCard
    title="运维助手"
    modelLabel="Gemini 3 Pro"
    defaultTurns={TURNS}
    onSend={(text) =>
      new Promise<AiAssistantTurn>((resolve) => {
        window.setTimeout(() => {
          resolve({
            id: `a-${Date.now()}`,
            role: 'assistant',
            reasoning: `查看与「${text}」相关的集群指标和最近的变更记录。`,
            duration: 1.3,
            text: `已根据「${text}」整理出处理建议和风险清单。`,
          })
        }, 850)
      })
    }
  />
)

export default preview
