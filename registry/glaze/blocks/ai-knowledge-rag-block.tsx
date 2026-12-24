import * as React from 'react'
import {
  ArrowsClockwiseIcon,
  DatabaseIcon,
  MagnifyingGlassIcon,
  PaperPlaneRightIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { AiSourcesCard } from '@/components/cards/ai-sources-card'
import {
  AiTraceWaterfallCard,
  type AiTraceSpanItem,
} from '@/components/cards/ai-trace-waterfall-card'
import { FileDropzoneCard } from '@/components/cards/file-dropzone-card'
import type { AiSourceEntry } from '@/components/ui/ai-sources'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue, Status } from '@/lib/tokens'

export interface AiKnowledgeRagBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Optional subtitle (knowledge base stats) */
  subtitle?: string
  /** Indexed documents; pass it together with onDocumentsChange to control the list */
  documents?: RagDocumentItem[]
  /** Indexed documents the block starts with when it manages the list itself */
  defaultDocuments?: RagDocumentItem[]
  /** Called with the next list when a document is switched on or off, uploaded or synced */
  onDocumentsChange?: (documents: RagDocumentItem[], eventDetails: AiKnowledgeRagBlockChangeEventDetails) => void
  /** Query the search field starts with and the first results are shown for */
  defaultQuery?: string
  /** Questions offered as one-click queries under the search field */
  sampleQueries?: string[]
  /** Chunks the retrieval matched; pass it together with onSourcesChange to control the list */
  sources?: RagSourceChunk[]
  /** Matched chunks the block starts with when it manages the list itself */
  defaultSources?: RagSourceChunk[]
  /** Called with the next list when an uploaded document adds its chunks */
  onSourcesChange?: (sources: RagSourceChunk[], eventDetails: AiKnowledgeRagBlockChangeEventDetails) => void
  /** Spans of the retrieval pipeline shown in the trace waterfall */
  traceSpans?: AiTraceSpanItem[]
  /** Duration in ms that the trace waterfall is scaled to */
  traceTotalMs?: number
  /** Called with the dropped files when documents are uploaded */
  onUpload?: (files: File[]) => void
  /** Called with the query and the ids of the enabled documents when a search runs */
  onQuery?: (payload: { query: string; activeDocIds: string[] }) => void
  /** Called with the current documents when the sync index button is pressed */
  onSync?: (documents: RagDocumentItem[]) => void
}

export type AiKnowledgeRagBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface RagDocumentItem {
  /** Unique document ID */
  id: string
  /** Document file name */
  name: string
  /** Document format label */
  format: 'PDF' | 'MD' | 'DOCX' | 'TXT'
  /** Format badge color */
  hue: Hue
  /** Number of chunks */
  chunks: number
  /** Index status */
  status: Status
  /** Status text */
  statusLabel: string
  /** Whether the document is included in retrieval */
  enabled: boolean
  /** Last updated time */
  updatedAt: string
}

export interface RagSourceChunk extends AiSourceEntry {
  /** ID of the source document */
  docId: string
  /** Retrieval keyword labels */
  keywords: string[]
}

const DEFAULT_DOCUMENTS: RagDocumentItem[] = [
  {
    id: 'doc-sso',
    name: '企业单点登录与 OIDC 接入指南.pdf',
    format: 'PDF',
    hue: 'periwinkle',
    chunks: 148,
    status: 'normal',
    statusLabel: '已索引',
    enabled: true,
    updatedAt: '今天 10:12',
  },
  {
    id: 'doc-billing',
    name: '计费梯度与超额熔断说明.md',
    format: 'MD',
    hue: 'mint',
    chunks: 64,
    status: 'normal',
    statusLabel: '已索引',
    enabled: true,
    updatedAt: '昨天 18:40',
  },
  {
    id: 'doc-deploy',
    name: '私有化集群端口与网关配置.docx',
    format: 'DOCX',
    hue: 'sky',
    chunks: 96,
    status: 'normal',
    statusLabel: '已索引',
    enabled: true,
    updatedAt: '3 天前',
  },
  {
    id: 'doc-audit',
    name: '合规审计日志字段字典.txt',
    format: 'TXT',
    hue: 'peach',
    chunks: 52,
    status: 'warning',
    statusLabel: '待增量更新',
    enabled: false,
    updatedAt: '6 天前',
  },
]

const DEFAULT_SOURCES: RagSourceChunk[] = [
  {
    id: 'chunk-1',
    docId: 'doc-sso',
    title: 'OIDC 回调超时排查 · §4.2 网关放行清单',
    url: '#doc-sso-4-2',
    domain: '企业单点登录与 OIDC 接入指南.pdf',
    snippet: '若 IdP 回调超过 5 秒未返回，请核查出口代理是否放行 /.well-known/jwks.json 并检查时钟偏移小于 30 秒。',
    score: 0.94,
    hue: 'periwinkle',
    keywords: ['SSO', 'OIDC', '回调', '超时', '排查'],
  },
  {
    id: 'chunk-2',
    docId: 'doc-sso',
    title: '会话令牌刷新与重试策略 · §5.1',
    url: '#doc-sso-5-1',
    domain: '企业单点登录与 OIDC 接入指南.pdf',
    snippet: '回调接口默认重试 2 次（间隔 800ms），连续失败将降级至本地兜底登录并写入审计事件 sso.callback.timeout。',
    score: 0.89,
    hue: 'sky',
    keywords: ['SSO', '回调', '超时', '重试', '令牌'],
  },
  {
    id: 'chunk-3',
    docId: 'doc-deploy',
    title: '入站与出站端口矩阵 · §2.4',
    url: '#doc-deploy-2-4',
    domain: '私有化集群端口与网关配置.docx',
    snippet: '私有化部署需开放 TCP 443（HTTPS 入口）及 8443（内部认证回调），默认拒绝明文 80 端口回流。',
    score: 0.85,
    hue: 'aqua',
    keywords: ['私有化', '部署', '端口', '网关', '443', '回调'],
  },
  {
    id: 'chunk-4',
    docId: 'doc-billing',
    title: '席位与 Token 超额阶梯规则 · §3.1',
    url: '#doc-billing-3-1',
    domain: '计费梯度与超额熔断说明.md',
    snippet: '当月度 Token 用量达到配额 85% 触发提醒，100% 后按阶梯单价计费或按工作区策略自动限流。',
    score: 0.82,
    hue: 'mint',
    keywords: ['计费', '梯度', '规则', '熔断', 'Token'],
  },
  {
    id: 'chunk-5',
    docId: 'doc-audit',
    title: '认证失败审计字段定义 · §1.3',
    url: '#doc-audit-1-3',
    domain: '合规审计日志字段字典.txt',
    snippet: '记录 trace_id、idp_issuer、latency_ms 与 error_code，默认留存 180 天并支持导出 Parquet。',
    score: 0.78,
    hue: 'peach',
    keywords: ['审计', '日志', '超时', 'SSO'],
  },
]

const DEFAULT_TRACE_SPANS: AiTraceSpanItem[] = [
  {
    id: 'rag-root',
    label: 'rag_pipeline',
    kind: 'agent',
    depth: 0,
    startMs: 0,
    durationMs: 1180,
    meta: '总耗时 1.18s',
    detail: '混合检索 + 重排 + 引用生成',
  },
  {
    id: 'rag-rewrite',
    label: 'query_rewrite',
    kind: 'llm',
    depth: 1,
    startMs: 20,
    durationMs: 140,
    meta: '128 tok',
    detail: '同义词扩展与实体归一化',
  },
  {
    id: 'rag-embed',
    label: 'embed_query',
    kind: 'tool',
    depth: 1,
    startMs: 170,
    durationMs: 85,
    meta: '1536 dim',
    detail: '生成稠密向量与稀疏权重',
  },
  {
    id: 'rag-vector',
    label: 'hybrid_retrieve',
    kind: 'retrieval',
    depth: 1,
    startMs: 265,
    durationMs: 165,
    meta: 'Top-20',
    detail: '向量 + BM25 倒排联合召回',
  },
  {
    id: 'rag-rerank',
    label: 'cross_encoder_rerank',
    kind: 'retrieval',
    depth: 1,
    startMs: 440,
    durationMs: 210,
    meta: 'Top-4 命中',
    detail: '语义相关性重排序并过滤低分切片',
  },
  {
    id: 'rag-gen',
    label: 'synthesize_answer',
    kind: 'llm',
    depth: 1,
    startMs: 665,
    durationMs: 505,
    meta: '684 tok',
    detail: '基于命中片段生成带引用答复',
  },
]

const SAMPLE_QUERIES = [
  '企业版 SSO 回调超时如何排查？',
  '计费梯度与超额熔断规则是什么？',
  '私有化部署需要放行哪些端口？',
]

function detectFormat(name: string): { format: RagDocumentItem['format']; hue: Hue } {
  const lower = name.toLowerCase()
  if (lower.endsWith('.pdf')) return { format: 'PDF', hue: 'periwinkle' }
  if (lower.endsWith('.md')) return { format: 'MD', hue: 'mint' }
  if (lower.endsWith('.docx') || lower.endsWith('.doc')) return { format: 'DOCX', hue: 'sky' }
  return { format: 'TXT', hue: 'peach' }
}

export function AiKnowledgeRagBlock({
  title = '知识库与检索调试',
  subtitle,
  documents: documentsProp,
  defaultDocuments = DEFAULT_DOCUMENTS,
  onDocumentsChange,
  defaultQuery = SAMPLE_QUERIES[0],
  sampleQueries = SAMPLE_QUERIES,
  sources: sourcesProp,
  defaultSources = DEFAULT_SOURCES,
  onSourcesChange,
  traceSpans = DEFAULT_TRACE_SPANS,
  traceTotalMs = 1240,
  onUpload,
  onQuery,
  onSync,
  className,
  ...props
}: AiKnowledgeRagBlockProps) {
  const toast = useToast()
  const [documents, setDocuments] = useControllableState<RagDocumentItem[], AiKnowledgeRagBlockChangeEventDetails>(
    documentsProp,
    defaultDocuments,
    onDocumentsChange,
  )
  const [uploadedFiles, setUploadedFiles] = React.useState<File[]>([])
  const [queryInput, setQueryInput] = React.useState(defaultQuery)
  const [activeQuery, setActiveQuery] = React.useState(defaultQuery)
  const [queryCount, setQueryCount] = React.useState(1)
  const [customSources, setCustomSources] = useControllableState<RagSourceChunk[], AiKnowledgeRagBlockChangeEventDetails>(
    sourcesProp,
    defaultSources,
    onSourcesChange,
  )

  const enabledDocIds = React.useMemo(
    () => new Set(documents.filter((d) => d.enabled).map((d) => d.id)),
    [documents],
  )

  const totalChunks = React.useMemo(
    () => documents.filter((d) => d.enabled).reduce((acc, d) => acc + d.chunks, 0),
    [documents],
  )

  const matchedSources = React.useMemo(() => {
    const q = activeQuery.trim().toLowerCase()
    return customSources
      .filter((src) => enabledDocIds.has(src.docId))
      .map((src) => {
        const hitBoost = src.keywords.some((kw) => q.includes(kw.toLowerCase())) ? 0.05 : 0
        const titleBoost = q && src.title.toLowerCase().includes(q.slice(0, 4)) ? 0.03 : 0
        const nextScore = Math.min(0.99, Number(((src.score ?? 0.78) + hitBoost + titleBoost).toFixed(2)))
        return { ...src, score: nextScore }
      })
      .sort((a, b) => (b.score ?? 0) - (a.score ?? 0))
  }, [activeQuery, customSources, enabledDocIds])

  const shownSpans = React.useMemo<AiTraceSpanItem[]>(() => {
    const offset = ((queryCount - 1) % 3) * 18
    return traceSpans.map((span) => {
      if (span.id === 'rag-rerank') {
        return {
          ...span,
          durationMs: span.durationMs + offset,
          meta: `Top-${matchedSources.length} 命中`,
        }
      }
      if (span.id === 'rag-vector') {
        return {
          ...span,
          meta: `${totalChunks} 切片`,
        }
      }
      return span
    })
  }, [traceSpans, matchedSources.length, queryCount, totalChunks])

  const handleToggleDoc = (id: string, checked: boolean, event?: Event) => {
    setDocuments(
      documents.map((doc) => (doc.id === id ? { ...doc, enabled: checked } : doc)),
      createChangeEventDetails('item-press', event),
    )
  }

  const handleFilesChange = (files: File[]) => {
    setUploadedFiles(files)
    if (files.length === 0) return

    const existingNames = new Set(documents.map((d) => d.name))
    const incoming = files.filter((f) => !existingNames.has(f.name))
    if (incoming.length > 0) {
      const addedDocs: RagDocumentItem[] = incoming.map((file, idx) => {
        const fmt = detectFormat(file.name)
        const estChunks = Math.max(12, Math.round(file.size / 1400) || 24)
        return {
          id: `doc-up-${Date.now()}-${idx}`,
          name: file.name,
          format: fmt.format,
          hue: fmt.hue,
          chunks: estChunks,
          status: 'normal',
          statusLabel: '已索引',
          enabled: true,
          updatedAt: '刚刚',
        }
      })
      const addedChunks: RagSourceChunk[] = addedDocs.map((doc) => ({
        id: `chunk-${doc.id}`,
        docId: doc.id,
        title: `${doc.name} · 摘要切片 #1`,
        url: `#${doc.id}`,
        domain: doc.name,
        snippet: `已完成向量化切片（共 ${doc.chunks} 段），已纳入当前工作区混合检索范围。`,
        score: 0.91,
        hue: doc.hue,
        keywords: [doc.name, '新上传'],
      }))
      if (setDocuments([...addedDocs, ...documents], createChangeEventDetails('none'))) {
        setCustomSources([...addedChunks, ...customSources], createChangeEventDetails('none'))
        toast({
          title: `已索引 ${addedDocs.length} 份文档`,
          description: addedDocs.map((d) => d.name).join('、'),
          status: 'normal',
        })
      }
    }
    onUpload?.(files)
  }

  const runQuery = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed) {
      toast({ title: '请输入检索问题', status: 'warning' })
      return
    }
    setQueryInput(trimmed)
    setActiveQuery(trimmed)
    setQueryCount((c) => c + 1)
    const activeIds = documents.filter((d) => d.enabled).map((d) => d.id)
    toast({
      title: '检索完成',
      description: `在 ${activeIds.length} 份文档中命中相关切片`,
      status: 'normal',
    })
    onQuery?.({ query: trimmed, activeDocIds: activeIds })
  }

  return (
    <section
      data-slot="ai-knowledge-rag-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">
            {title}
          </h2>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n700">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <StatusPill status="normal" size="sm">
            {`已启用 ${enabledDocIds.size}/${documents.length} 篇 · ${totalChunks} 切片`}
          </StatusPill>
          <Button
            variant="secondary"
            size="sm"
            onClick={(event) => {
              const synced: RagDocumentItem[] = documents.map((d) => ({
                ...d,
                status: 'normal',
                statusLabel: '已索引',
                updatedAt: '刚刚',
              }))
              if (!setDocuments(synced, createChangeEventDetails('item-press', event))) return
              toast({ title: '向量索引已同步', status: 'normal' })
              onSync?.(synced)
            }}
          >
            <ArrowsClockwiseIcon size={14} weight="bold" />
            <span>同步索引</span>
          </Button>
        </div>
      </div>

      <Tile size="f" tone="periwinkle" className="min-h-0 gap-3 p-5">
        <form
          onSubmit={(e) => {
            e.preventDefault()
            runQuery(queryInput)
          }}
          className="flex flex-col gap-2.5 sm:flex-row sm:items-center"
        >
          <InputGroup surface="white" className="sm:flex-1">
            <InputGroupAddon>
              <MagnifyingGlassIcon size={16} />
            </InputGroupAddon>
            <InputGroupInput
              value={queryInput}
              onChange={(e) => setQueryInput(e.target.value)}
              placeholder="输入测试问题验证召回切片与链路耗时…"
            />
          </InputGroup>
          <Button type="submit" variant="primary" size="md">
            <PaperPlaneRightIcon size={15} weight="bold" />
            <span>执行检索</span>
          </Button>
        </form>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-(--tile-soft)">快捷调试</span>
          {sampleQueries.map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => runQuery(sample)}
              className="cursor-pointer rounded-full border-0 bg-glaze-n0/70 px-3 py-1 text-xs font-medium text-glaze-periwinkle-900 transition-colors hover:bg-glaze-n0"
            >
              {sample}
            </button>
          ))}
        </div>
      </Tile>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <FileDropzoneCard
            size="f"
            tone="white"
            title="上传知识文档"
            subtitle={`当前库共 ${documents.length} 份`}
            accept=".pdf,.md,.txt,.docx"
            maxFiles={5}
            hint="PDF / Markdown / DOCX / TXT，自动切片入库"
            value={uploadedFiles}
            onValueChange={handleFilesChange}
            className="min-h-0"
          />

          <AiSourcesCard
            size="f"
            tone="sky"
            title="命中切片"
            queryLabel={
              matchedSources.length > 0
                ? `查询「${activeQuery}」· 最高分 ${(matchedSources[0]?.score ?? 0).toFixed(2)}`
                : '当前启用文档无匹配切片'
            }
            sources={matchedSources}
            className="min-h-72 flex-1"
          />
        </div>

        <div className="flex flex-col gap-4 lg:col-span-7">
          <Tile size="f" tone="white" className="min-h-0 justify-start gap-3 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <DatabaseIcon size={17} weight="duotone" className="text-glaze-periwinkle-700" />
                <span className="font-glaze-display text-base font-semibold text-glaze-n900">
                  文档切片与索引源
                </span>
              </div>
              <HueTag hue="mint" size="xs">
                {`${totalChunks} 有效切片`}
              </HueTag>
            </div>

            <Table density="compact">
              <TableHeader>
                <TableRow>
                  <TableHead>启用</TableHead>
                  <TableHead>文档</TableHead>
                  <TableHead className="text-right">切片</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead className="text-right">更新</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell>
                      <Switch
                        size="sm"
                        hue="periwinkle"
                        checked={doc.enabled}
                        onCheckedChange={(checked, eventDetails) => handleToggleDoc(doc.id, checked, eventDetails.event)}
                        aria-label={`启用 ${doc.name}`}
                      />
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <HueTag hue={doc.hue} size="xs">
                          {doc.format}
                        </HueTag>
                        <span
                          className={cn(
                            'max-w-52 truncate font-medium',
                            doc.enabled ? 'text-glaze-n900' : 'text-glaze-n500',
                          )}
                        >
                          {doc.name}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-glaze-mono text-xs text-glaze-n700">
                      {doc.chunks}
                    </TableCell>
                    <TableCell>
                      <StatusPill status={doc.enabled ? doc.status : 'disabled'} size="sm">
                        {doc.enabled ? doc.statusLabel : '已停用'}
                      </StatusPill>
                    </TableCell>
                    <TableCell className="text-right text-xs whitespace-nowrap text-glaze-n600">
                      {doc.updatedAt}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Tile>

          <AiTraceWaterfallCard
            size="f"
            tone="white"
            title="检索与重排链路"
            totalMs={traceTotalMs}
            spans={shownSpans}
            defaultSelectedId="rag-rerank"
            className="min-h-0 flex-1"
          />
        </div>
      </div>
    </section>
  )
}
