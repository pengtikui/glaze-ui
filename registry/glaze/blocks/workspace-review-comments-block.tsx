import * as React from 'react'
import {
  ArrowCounterClockwiseIcon,
  ChatCircleTextIcon,
  CheckCircleIcon,
  PaperPlaneRightIcon,
  PlusIcon,
  ThumbsUpIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback, AvatarGroup } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'

export type WorkspaceReviewCommentsBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface WorkspaceReviewCommentsBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Optional subtitle (data or status) */
  subtitle?: string
  /** Review discussion threads; pass it together with onThreadsChange to control the list */
  threads?: ReviewCommentThread[]
  /** Threads the block starts with when it manages the list itself */
  defaultThreads?: ReviewCommentThread[]
  /** Called with the next list when a thread is added, replied to, liked, resolved or reopened */
  onThreadsChange?: (
    threads: ReviewCommentThread[],
    eventDetails: WorkspaceReviewCommentsBlockChangeEventDetails,
  ) => void
  /** Initial filter status */
  defaultFilter?: 'open' | 'resolved'
  /** Current replier info */
  currentUser?: ReviewCommentAuthor
  /** Called when a thread reply is submitted */
  onReply?: (threadId: string, content: string) => void
  /** Called when a thread is resolved or reopened */
  onResolveChange?: (threadId: string, resolved: boolean) => void
  /** Called with the new thread when one is published */
  onCreateThread?: (thread: ReviewCommentThread) => void
}

export interface ReviewCommentAuthor {
  /** Member name */
  name: string
  /** Avatar initials */
  initials: string
  /** Role or department tag */
  role?: string
  /** Avatar hue */
  hue: Hue
}

export interface ReviewMention {
  /** Mentioned person's name */
  name: string
  /** Tag hue */
  hue: Hue
}

export interface ReviewCommentReply {
  /** Unique reply ID */
  id: string
  /** Replier info */
  author: ReviewCommentAuthor
  /** Reply time */
  createdAt: string
  /** Mentioned members */
  mentions?: ReviewMention[]
  /** Reply body */
  content: string
  /** Like count */
  likes: number
  /** Whether the current user has liked it */
  liked?: boolean
}

export interface ReviewCommentThread {
  /** Unique thread ID */
  id: string
  /** Related document section or location */
  section: string
  /** Section tag hue */
  sectionHue?: Hue
  /** Author info */
  author: ReviewCommentAuthor
  /** Created at */
  createdAt: string
  /** Mentioned members */
  mentions?: ReviewMention[]
  /** Comment body */
  content: string
  /** Like count */
  likes: number
  /** Whether the current user has liked it */
  liked?: boolean
  /** Whether resolved */
  resolved: boolean
  /** Nested replies */
  replies: ReviewCommentReply[]
}

const DEFAULT_CURRENT_USER: ReviewCommentAuthor = {
  name: '林知夏',
  initials: '林',
  role: '前端负责人',
  hue: 'periwinkle',
}

const DEFAULT_THREADS: ReviewCommentThread[] = [
  {
    id: 'th-1',
    section: '3.2 跨境结算时序',
    sectionHue: 'sky',
    author: { name: '陈思远', initials: '陈', role: '架构师', hue: 'sky' },
    createdAt: '24 分钟前',
    mentions: [{ name: '周明哲', hue: 'mint' }],
    content: '锁汇窗口超过 15 分钟后如果回调仍未到达，建议直接进入补偿队列而不是让前端继续轮询，避免高峰期网关超时。',
    likes: 4,
    liked: true,
    resolved: false,
    replies: [
      {
        id: 'rep-101',
        author: { name: '周明哲', initials: '周', role: '结算后端', hue: 'mint' },
        createdAt: '12 分钟前',
        mentions: [{ name: '陈思远', hue: 'sky' }],
        content: '同意，我把超时阈值改成 10 分钟并在第 4 节补上补偿重试状态机。',
        likes: 2,
        liked: false,
      },
      {
        id: 'rep-102',
        author: { name: '许清禾', initials: '许', role: '产品经理', hue: 'rose' },
        createdAt: '6 分钟前',
        content: '前端订单详情页同时补一个「银行清算确认中」的状态文案，避免用户重复提交。',
        likes: 3,
        liked: false,
      },
    ],
  },
  {
    id: 'th-2',
    section: '5.1 权限审批边界',
    sectionHue: 'peach',
    author: { name: '许清禾', initials: '许', role: '产品经理', hue: 'rose' },
    createdAt: '2 小时前',
    mentions: [{ name: '林知夏', hue: 'periwinkle' }],
    content: '只读成员导出脱敏报表时是否需要二次审批？法务侧希望把导出上限设在单次 5,000 行。',
    likes: 2,
    liked: false,
    resolved: false,
    replies: [
      {
        id: 'rep-201',
        author: { name: '林知夏', initials: '林', role: '前端负责人', hue: 'periwinkle' },
        createdAt: '1 小时前',
        content: '可以在导出弹窗里展示当前筛选行数，超过 5,000 行自动转异步审批工单。',
        likes: 1,
        liked: false,
      },
    ],
  },
  {
    id: 'th-3',
    section: '2.4 指标口径定义',
    sectionHue: 'mint',
    author: { name: '周明哲', initials: '周', role: '结算后端', hue: 'mint' },
    createdAt: '昨天 17:40',
    content: '日活团队统计口径已与数仓对齐，剔除内部压测账号后的差异控制在 0.2% 以内。',
    likes: 5,
    liked: true,
    resolved: true,
    replies: [
      {
        id: 'rep-301',
        author: { name: '陈思远', initials: '陈', role: '架构师', hue: 'sky' },
        createdAt: '昨天 18:10',
        content: '确认无误，已同步更新到文档附录 A。',
        likes: 2,
        liked: false,
      },
    ],
  },
]

const QUICK_MENTIONS: ReviewMention[] = [
  { name: '陈思远', hue: 'sky' },
  { name: '周明哲', hue: 'mint' },
  { name: '许清禾', hue: 'rose' },
]

export function WorkspaceReviewCommentsBlock({
  title = '文档评审讨论',
  subtitle,
  threads: threadsProp,
  defaultThreads = DEFAULT_THREADS,
  onThreadsChange,
  defaultFilter = 'open',
  currentUser = DEFAULT_CURRENT_USER,
  onReply,
  onResolveChange,
  onCreateThread,
  className,
  ...props
}: WorkspaceReviewCommentsBlockProps) {
  const toast = useToast()
  const [threads, setThreads] = useControllableState<
    ReviewCommentThread[],
    WorkspaceReviewCommentsBlockChangeEventDetails
  >(threadsProp, defaultThreads, onThreadsChange)
  const [filter, setFilter] = React.useState<'open' | 'resolved'>(defaultFilter)
  const [replyDrafts, setReplyDrafts] = React.useState<Record<string, string>>({})
  const [openComposerId, setOpenComposerId] = React.useState<string | null>(
    threads.find((t) => !t.resolved)?.id ?? null,
  )
  const [newSection, setNewSection] = React.useState('')
  const [newContent, setNewContent] = React.useState('')

  const openCount = threads.filter((t) => !t.resolved).length
  const resolvedCount = threads.filter((t) => t.resolved).length
  const resolvedPct = threads.length > 0 ? Math.round((resolvedCount / threads.length) * 100) : 0

  const visibleThreads = React.useMemo(
    () => threads.filter((t) => (filter === 'resolved' ? t.resolved : !t.resolved)),
    [threads, filter],
  )

  const reviewers = React.useMemo(() => {
    const map = new Map<string, ReviewCommentAuthor>()
    for (const t of threads) {
      map.set(t.author.name, t.author)
      for (const r of t.replies) map.set(r.author.name, r.author)
    }
    return Array.from(map.values())
  }, [threads])

  const handleToggleThreadLike = (event: React.MouseEvent, threadId: string) => {
    setThreads(
      threads.map((t) =>
        t.id === threadId
          ? { ...t, liked: !t.liked, likes: t.likes + (t.liked ? -1 : 1) }
          : t,
      ),
      createChangeEventDetails('item-press', event),
    )
  }

  const handleToggleReplyLike = (event: React.MouseEvent, threadId: string, replyId: string) => {
    setThreads(
      threads.map((t) =>
        t.id === threadId
          ? {
              ...t,
              replies: t.replies.map((r) =>
                r.id === replyId
                  ? { ...r, liked: !r.liked, likes: r.likes + (r.liked ? -1 : 1) }
                  : r,
              ),
            }
          : t,
      ),
      createChangeEventDetails('item-press', event),
    )
  }

  const handleResolveToggle = (event: React.MouseEvent, thread: ReviewCommentThread) => {
    const nextResolved = !thread.resolved
    const next = threads.map((t) => (t.id === thread.id ? { ...t, resolved: nextResolved } : t))
    if (!setThreads(next, createChangeEventDetails('item-press', event))) return
    onResolveChange?.(thread.id, nextResolved)
    toast({
      title: nextResolved ? '讨论已标记为解决' : '讨论已重新打开',
      description: thread.section,
      status: nextResolved ? 'normal' : 'info',
    })
  }

  const handleSendReply = (event: React.MouseEvent, threadId: string) => {
    const text = (replyDrafts[threadId] ?? '').trim()
    if (!text) return

    const mentioned = QUICK_MENTIONS.filter((m) => text.includes(`@${m.name}`))
    const cleanText = mentioned.reduce(
      (acc, m) => acc.replaceAll(`@${m.name}`, '').trim(),
      text,
    )

    const nextReply: ReviewCommentReply = {
      id: `rep-${Date.now()}`,
      author: currentUser,
      createdAt: '刚刚',
      mentions: mentioned.length > 0 ? mentioned : undefined,
      content: cleanText || text,
      likes: 0,
      liked: false,
    }

    const next = threads.map((t) => (t.id === threadId ? { ...t, replies: [...t.replies, nextReply] } : t))
    if (!setThreads(next, createChangeEventDetails('item-press', event))) return
    setReplyDrafts((prev) => ({ ...prev, [threadId]: '' }))
    onReply?.(threadId, text)
    toast({ title: '回复已发送', status: 'normal' })
  }

  const handleCreateThread = (e: React.SubmitEvent) => {
    e.preventDefault()
    const content = newContent.trim()
    if (!content) return
    const section = newSection.trim() || '文档总览'
    const created: ReviewCommentThread = {
      id: `th-${Date.now()}`,
      section,
      sectionHue: 'periwinkle',
      author: currentUser,
      createdAt: '刚刚',
      content,
      likes: 0,
      liked: false,
      resolved: false,
      replies: [],
    }
    if (!setThreads([created, ...threads], createChangeEventDetails('item-press', e))) return
    setNewSection('')
    setNewContent('')
    setFilter('open')
    setOpenComposerId(created.id)
    onCreateThread?.(created)
    toast({ title: '已发起新评审意见', description: section, status: 'normal' })
  }

  return (
    <section
      data-slot="workspace-review-comments-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
              {title}
            </h2>
            <StatusPill status={openCount === 0 ? 'normal' : 'warning'} size="sm">
              {openCount === 0 ? '全部已解决' : `${openCount} 条待处理`}
            </StatusPill>
          </div>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
          )}
        </div>

        <SegmentedControl
          size="sm"
          value={filter}
          onValueChange={setFilter}
          options={[
            { value: 'open', label: '待处理', badge: openCount },
            { value: 'resolved', label: '已解决', badge: resolvedCount },
          ]}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-8">
          {visibleThreads.length === 0 ? (
            <Tile size="f" tone="white" className="items-center justify-center gap-3 py-12 text-center">
              <CheckCircleIcon size={32} weight="duotone" className="text-glaze-mint-500" />
              <div className="text-base font-semibold text-glaze-n900">
                {filter === 'open' ? '当前没有待处理的评审意见' : '暂无已解决的讨论记录'}
              </div>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => setFilter(filter === 'open' ? 'resolved' : 'open')}
              >
                {filter === 'open' ? '查看已解决' : '查看待处理'}
              </Button>
            </Tile>
          ) : (
            visibleThreads.map((thread) => {
              const isComposerOpen = openComposerId === thread.id
              const draft = replyDrafts[thread.id] ?? ''
              return (
                <Tile
                  key={thread.id}
                  size="f"
                  tone="white"
                  className="justify-start gap-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar hue={thread.author.hue} size="sm">
                        <AvatarFallback>{thread.author.initials}</AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-glaze-n900">
                            {thread.author.name}
                          </span>
                          {thread.author.role && (
                            <span className="text-xs text-glaze-n600">
                              {thread.author.role}
                            </span>
                          )}
                          <span className="text-xs text-glaze-n600">
                            {thread.createdAt}
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-1.5">
                          <HueTag hue={thread.sectionHue ?? 'sky'} size="xs">
                            {thread.section}
                          </HueTag>
                          {thread.resolved && (
                            <StatusPill status="normal" size="sm">
                              已解决
                            </StatusPill>
                          )}
                        </div>
                      </div>
                    </div>

                    <Button
                      size="sm"
                      variant={thread.resolved ? 'secondary' : 'soft'}
                      hue="mint"
                      onClick={(event) => handleResolveToggle(event, thread)}
                    >
                      {thread.resolved ? (
                        <>
                          <ArrowCounterClockwiseIcon size={14} weight="bold" />
                          <span>重新打开</span>
                        </>
                      ) : (
                        <>
                          <CheckCircleIcon size={14} weight="bold" />
                          <span>标记解决</span>
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-sm leading-6 text-glaze-n900">
                    {thread.mentions?.map((m) => (
                      <HueTag key={m.name} hue={m.hue} size="xs">
                        @{m.name}
                      </HueTag>
                    ))}
                    <span>{thread.content}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <Button
                      size="sm"
                      variant={thread.liked ? 'soft' : 'ghost'}
                      hue="periwinkle"
                      onClick={(event) => handleToggleThreadLike(event, thread.id)}
                    >
                      <ThumbsUpIcon size={14} weight={thread.liked ? 'fill' : 'bold'} />
                      <span className="tabular-nums">{thread.likes}</span>
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        setOpenComposerId(isComposerOpen ? null : thread.id)
                      }
                    >
                      <ChatCircleTextIcon size={14} weight="bold" />
                      <span>{thread.replies.length} 条回复</span>
                    </Button>
                  </div>

                  {thread.replies.length > 0 && (
                    <div className="flex flex-col gap-3 border-s-2 border-glaze-n100 ps-4">
                      {thread.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className="flex flex-col gap-1.5 rounded-inner bg-glaze-n25 px-3.5 py-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2">
                              <Avatar hue={reply.author.hue} size="sm">
                                <AvatarFallback>{reply.author.initials}</AvatarFallback>
                              </Avatar>
                              <span className="truncate text-sm font-semibold text-glaze-n900">
                                {reply.author.name}
                              </span>
                              <span className="shrink-0 text-xs text-glaze-n600">
                                {reply.createdAt}
                              </span>
                            </div>
                            <Button
                              size="sm"
                              variant={reply.liked ? 'soft' : 'ghost'}
                              hue="periwinkle"
                              className="h-7 px-2.5"
                              onClick={(event) => handleToggleReplyLike(event, thread.id, reply.id)}
                            >
                              <ThumbsUpIcon size={13} weight={reply.liked ? 'fill' : 'bold'} />
                              <span className="tabular-nums">{reply.likes}</span>
                            </Button>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5 text-sm leading-5 text-glaze-n700">
                            {reply.mentions?.map((m) => (
                              <HueTag key={m.name} hue={m.hue} size="xs">
                                @{m.name}
                              </HueTag>
                            ))}
                            <span>{reply.content}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {isComposerOpen && (
                    <div className="flex flex-col gap-2.5 border-t border-glaze-n150 pt-3">
                      <Textarea
                        rows={2}
                        surface="soft"
                        placeholder="输入回复内容，可点下方成员快捷 @"
                        value={draft}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({
                            ...prev,
                            [thread.id]: e.target.value,
                          }))
                        }
                        className="min-h-18"
                      />
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {QUICK_MENTIONS.map((m) => (
                            <Button
                              key={m.name}
                              type="button"
                              size="sm"
                              variant="ghost"
                              className="h-7 px-2.5 text-xs"
                              onClick={() =>
                                setReplyDrafts((prev) => ({
                                  ...prev,
                                  [thread.id]: `${prev[thread.id] ?? ''}${prev[thread.id] ? ' ' : ''}@${m.name} `,
                                }))
                              }
                            >
                              @{m.name}
                            </Button>
                          ))}
                        </div>
                        <Button
                          type="button"
                          size="sm"
                          variant="primary"
                          disabled={!draft.trim()}
                          onClick={(event) => handleSendReply(event, thread.id)}
                        >
                          <PaperPlaneRightIcon size={14} weight="bold" />
                          <span>发送回复</span>
                        </Button>
                      </div>
                    </div>
                  )}
                </Tile>
              )
            })
          )}
        </div>

        <div className="flex flex-col gap-4 lg:col-span-4">
          <Tile size="f" tone="periwinkle" className="min-h-0 justify-between gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-sm font-medium text-(--tile-soft)">评审收敛率</div>
                <div className="mt-1 font-glaze-display text-4xl leading-none font-bold tabular-nums">
                  {resolvedPct}%
                </div>
              </div>
              <AvatarGroup>
                {reviewers.slice(0, 4).map((r) => (
                  <Avatar key={r.name} hue={r.hue} size="sm">
                    <AvatarFallback>{r.initials}</AvatarFallback>
                  </Avatar>
                ))}
              </AvatarGroup>
            </div>
            <div className="flex flex-col gap-1.5">
              <Progress aria-label="评论解决进度" value={resolvedPct} max={100} size="sm" />
              <div className="flex items-center justify-between text-xs text-(--tile-soft)">
                <span>已解决 {resolvedCount} 条</span>
                <span>待处理 {openCount} 条</span>
              </div>
            </div>
          </Tile>

          <Tile size="f" tone="white" className="min-h-0 justify-start gap-3">
            <div className="font-glaze-display text-base font-semibold text-glaze-n900">
              新建评审意见
            </div>
            <form onSubmit={handleCreateThread} className="flex flex-col gap-3">
              <Input
                size="sm"
                surface="soft"
                placeholder="章节位置，如 4.1 异常回滚"
                value={newSection}
                onChange={(e) => setNewSection(e.target.value)}
              />
              <Textarea
                rows={3}
                surface="soft"
                placeholder="写下你的评审建议或待确认问题…"
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
              />
              <div className="flex justify-end">
                <Button type="submit" size="sm" variant="primary" disabled={!newContent.trim()}>
                  <PlusIcon size={14} weight="bold" />
                  <span>发布讨论</span>
                </Button>
              </div>
            </form>
          </Tile>
        </div>
      </div>
    </section>
  )
}
