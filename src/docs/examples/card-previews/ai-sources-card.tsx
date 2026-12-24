import { AiSourcesCard } from '@/components/cards/ai-sources-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = () => (
  <AiSourcesCard
    sources={[
      {
        id: 's1',
        title: 'PostgreSQL 连接与认证配置',
        url: 'https://www.postgresql.org/docs/current/runtime-config-connection.html',
        domain: 'postgresql.org',
        snippet: 'max_connections 默认 100，调大前先确认内存够用。',
        score: 0.98,
        hue: 'periwinkle',
      },
      {
        id: 's2',
        title: 'PgBouncer 配置说明',
        url: 'https://www.pgbouncer.org/config.html',
        domain: 'pgbouncer.org',
        snippet: 'transaction 模式下，事务结束后连接立即归还，适合短事务的 Web 服务。',
        score: 0.94,
        hue: 'sky',
      },
      {
        id: 's3',
        title: 'HikariCP：连接池该设多大',
        url: 'https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing',
        domain: 'github.com',
        snippet: '连接数 ≈ CPU 核数 × 2 + 磁盘数，连接池不是越大越好。',
        score: 0.91,
        hue: 'mint',
      },
    ]}
  />
)

export default preview
