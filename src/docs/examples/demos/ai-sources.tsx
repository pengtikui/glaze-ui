import {
  AiSourceItem,
  AiSources,
  AiSourcesContent,
  AiSourcesTrigger,
  AiInlineCitation,
} from '@/components/ui/ai-sources'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex w-full max-w-xl flex-col gap-4">
        <p className="m-0 text-sm leading-relaxed text-glaze-n900">
          用 <code className="rounded-thumb bg-glaze-n50 px-1 py-0.5 text-xs">CONCURRENTLY</code> 创建索引不会阻塞表的写入
          <AiInlineCitation
            index={1}
            title="PostgreSQL 文档：CREATE INDEX"
            href="https://www.postgresql.org/docs/current/sql-createindex.html"
            domain="postgresql.org"
            snippet="并发创建索引时不会阻塞对表的插入、更新和删除。"
          />
          ，但耗时更长，失败后会留下无效索引，需要删除后重建
          <AiInlineCitation
            index={2}
            title="PostgreSQL 文档：REINDEX"
            href="https://www.postgresql.org/docs/current/sql-reindex.html"
            domain="postgresql.org"
            snippet="并发创建失败留下的无效索引可以删除后重建。"
          />
          。
        </p>
        <AiSources defaultOpen>
          <AiSourcesTrigger count={2} />
          <AiSourcesContent>
            <AiSourceItem
              title="PostgreSQL 文档：CREATE INDEX"
              href="https://www.postgresql.org/docs/current/sql-createindex.html"
              domain="postgresql.org"
              snippet="并发创建索引时不会阻塞对表的插入、更新和删除。"
              score={0.97}
            />
            <AiSourceItem
              title="PostgreSQL 文档：REINDEX"
              href="https://www.postgresql.org/docs/current/sql-reindex.html"
              domain="postgresql.org"
              snippet="并发创建失败留下的无效索引可以删除后重建。"
              score={0.93}
            />
          </AiSourcesContent>
        </AiSources>
      </div>
    ),
    code: `import {
  AiInlineCitation,
  AiSourceItem,
  AiSources,
  AiSourcesContent,
  AiSourcesTrigger,
} from '@/components/ui/ai-sources'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <p className="m-0 text-sm">
        用 CONCURRENTLY 创建索引不会阻塞表的写入
        <AiInlineCitation
          index={1}
          title="PostgreSQL 文档：CREATE INDEX"
          href="https://www.postgresql.org/docs/current/sql-createindex.html"
          domain="postgresql.org"
          snippet="并发创建索引时不会阻塞对表的插入、更新和删除。"
        />。
      </p>
      <AiSources defaultOpen>
        <AiSourcesTrigger count={1} />
        <AiSourcesContent>
          <AiSourceItem
            title="PostgreSQL 文档：CREATE INDEX"
            href="https://www.postgresql.org/docs/current/sql-createindex.html"
            domain="postgresql.org"
            score={0.97}
          />
        </AiSourcesContent>
      </AiSources>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'collapsed-and-string-index',
      title: '默认折叠、自动解析域名与字符角标',
      description: 'AiInlineCitation 的 index 可传字符串；AiSourceItem 省略 domain 时自动从 href 提取域名。',
      render: () => (
        <div className="flex w-full max-w-xl flex-col gap-3">
          <p className="m-0 text-sm text-glaze-n900">
            HTTP/3 基于 QUIC 协议实现零往返握手
            <AiInlineCitation
              index="RFC"
              title="RFC 9114: HTTP/3"
              href="https://datatracker.ietf.org/doc/html/rfc9114"
            />
            ，减少弱网环境下的队头阻塞。
          </p>
          <AiSources defaultOpen={false}>
            <AiSourcesTrigger>展开参考规范（2 篇）</AiSourcesTrigger>
            <AiSourcesContent>
              <AiSourceItem
                title="RFC 9114: HTTP/3"
                href="https://datatracker.ietf.org/doc/html/rfc9114"
              />
              <AiSourceItem
                title="RFC 9000: QUIC Transport"
                href="https://datatracker.ietf.org/doc/html/rfc9000"
              />
            </AiSourcesContent>
          </AiSources>
        </div>
      ),
      code: `import {
  AiInlineCitation,
  AiSourceItem,
  AiSources,
  AiSourcesContent,
  AiSourcesTrigger,
} from '@/components/ui/ai-sources'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <p>
        HTTP/3 基于 QUIC 实现零往返握手
        <AiInlineCitation index="RFC" title="RFC 9114: HTTP/3" href="https://datatracker.ietf.org/doc/html/rfc9114" />。
      </p>
      <AiSources defaultOpen={false}>
        <AiSourcesTrigger>展开参考规范（2 篇）</AiSourcesTrigger>
        <AiSourcesContent>
          <AiSourceItem title="RFC 9114: HTTP/3" href="https://datatracker.ietf.org/doc/html/rfc9114" />
        </AiSourcesContent>
      </AiSources>
    </div>
  )
}`,
    },
  ],
}

export default demo
