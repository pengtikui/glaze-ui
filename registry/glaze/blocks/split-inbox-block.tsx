import * as React from 'react'
import { Archive, MagnifyingGlass, PaperPlaneTilt, Star } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

export interface SplitInboxBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Inbox title */
  title?: string
  /** Subtitle (unread count or mailbox account) */
  subtitle?: string
  /** Initial conversations */
  defaultThreads?: InboxThread[]
  /** Initially selected conversation ID */
  defaultActiveId?: string
  /** Called when a conversation is selected */
  onSelectThread?: (thread: InboxThread) => void
  /** Called when a conversation's star is toggled */
  onToggleStar?: (threadId: string, starred: boolean) => void
  /** Called when Archive is clicked */
  onArchive?: (thread: InboxThread) => void
  /** Called when a reply is sent */
  onReply?: (payload: { thread: InboxThread; content: string }) => void
}

export interface InboxThread {
  /** Unique conversation ID */
  id: string
  /** Sender name */
  sender: string
  /** Sender avatar initials */
  initials: string
  /** Avatar hue */
  hue: Hue
  /** Email subject */
  subject: string
  /** Preview snippet in the list */
  preview: string
  /** Full body text */
  body: string
  /** Received time */
  time: string
  /** Category tag text */
  tag: string
  /** Category tag hue */
  tagHue: Hue
  /** Whether unread */
  unread: boolean
  /** Whether starred */
  starred: boolean
}

const DEFAULT_THREADS: InboxThread[] = [
  {
    id: 't1',
    sender: '周明哲',
    initials: '周',
    hue: 'sky',
    subject: '华东边缘节点证书自动续签确认',
    preview: '18 个接入点的 TLS 证书都已预检通过，计划今晚 23:00 切换…',
    body: '大家好，\n\n华东 18 个边缘接入点的 TLS 证书都已预检通过，灰度节点验证正常，计划今晚 23:00 滚动切换，不会中断服务。时间上有冲突的话直接回复我。',
    time: '10:24',
    tag: '运维告警',
    tagHue: 'sky',
    unread: true,
    starred: true,
  },
  {
    id: 't2',
    sender: '林知夏',
    initials: '林',
    hue: 'periwinkle',
    subject: '结算页改版走查反馈',
    preview: '刚看完结算页和订单详情的新稿，整体没问题，有一处小建议…',
    body: '刚看完结算页和订单详情的新稿，整体没问题。建议在预约时间旁边补上时区，其余可以直接提测。',
    time: '09:15',
    tag: '设计评审',
    tagHue: 'periwinkle',
    unread: true,
    starred: false,
  },
  {
    id: 't3',
    sender: '许清禾',
    initials: '许',
    hue: 'mint',
    subject: 'Q4 企业版客户续约账单核对',
    preview: '本月 12 家年付客户的扩容明细整理好了，请财务复核…',
    body: '本月有 12 家企业客户扩容了席位，按年付 8 折算出的应收账单已同步到 CRM，确认无误后开票。',
    time: '昨天',
    tag: '客户支持',
    tagHue: 'mint',
    unread: false,
    starred: false,
  },
]

export function SplitInboxBlock({
  title = '收件箱',
  subtitle,
  defaultThreads = DEFAULT_THREADS,
  defaultActiveId,
  onSelectThread,
  onToggleStar,
  onArchive,
  onReply,
  className,
  ...props
}: SplitInboxBlockProps) {
  const toast = useToast()
  const [threads, setThreads] = React.useState<InboxThread[]>(defaultThreads)
  const [filter, setFilter] = React.useState<'all' | 'unread' | 'starred'>('all')
  const [query, setQuery] = React.useState('')
  const [activeId, setActiveId] = React.useState(
    defaultActiveId ?? defaultThreads[0]?.id ?? '',
  )
  const [reply, setReply] = React.useState('')

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return threads.filter((t) => {
      if (filter === 'unread' && !t.unread) return false
      if (filter === 'starred' && !t.starred) return false
      if (q && !`${t.sender} ${t.subject} ${t.preview}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [threads, filter, query])

  const active = threads.find((t) => t.id === activeId) ?? visible[0] ?? null

  const toggleStar = (id: string) => {
    const target = threads.find((t) => t.id === id)
    if (!target) return
    const nextStarred = !target.starred
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, starred: nextStarred } : t)))
    onToggleStar?.(id, nextStarred)
  }

  const archiveThread = (thread: InboxThread) => {
    setThreads((prev) => prev.filter((t) => t.id !== thread.id))
    if (onArchive) onArchive(thread)
    else toast({ title: '已归档', description: thread.subject, status: 'info' })
  }

  const sendReply = () => {
    const content = reply.trim()
    if (!content || !active) return
    if (onReply) onReply({ thread: active, content })
    else toast({ title: `已回复 ${active.sender}`, description: content, status: 'normal' })
    setReply('')
  }

  return (
    <section
      data-slot="split-inbox-block"
      className={cn('w-full', className)}
      {...props}
    >
      <Tile tone="white" className="h-[520px] p-4">
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize="40%" minSize="28%">
            <div className="flex h-full flex-col gap-3 rounded-inner bg-glaze-n25 p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-baseline gap-2">
                  <span className="truncate text-[17px] leading-[24px] font-bold text-glaze-sky-900">
                    {title}
                  </span>
                  {subtitle && (
                    <span className="truncate text-[12px] leading-[16px] text-glaze-n600">
                      {subtitle}
                    </span>
                  )}
                </div>
                <SegmentedControl
                  size="sm"
                  value={filter}
                  onValueChange={setFilter}
                  options={[
                    { value: 'all', label: '全部' },
                    { value: 'unread', label: '未读' },
                    { value: 'starred', label: '星标' },
                  ]}
                />
              </div>

              <InputGroup surface="white" size="sm">
                <InputGroupAddon>
                  <MagnifyingGlass size={14} />
                </InputGroupAddon>
                <InputGroupInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜索发件人或主题…"
                />
              </InputGroup>

              <ScrollArea className="min-h-0 flex-1 pr-1">
                <div className="flex flex-col gap-2">
                  {visible.map((t) => {
                    const isActive = active?.id === t.id
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setActiveId(t.id)
                          setThreads((prev) =>
                            prev.map((item) => (item.id === t.id ? { ...item, unread: false } : item)),
                          )
                          onSelectThread?.({ ...t, unread: false })
                        }}
                        className={cn(
                          'flex w-full cursor-pointer flex-col gap-1.5 rounded-inner border-0 p-3.5 text-left transition-colors',
                          isActive ? 'bg-glaze-n0' : 'bg-transparent hover:bg-glaze-n0/60',
                        )}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Avatar hue={t.hue} size="xs"><AvatarFallback>{t.initials}</AvatarFallback></Avatar>
                            <span className="text-[14px] leading-[20px] font-bold text-glaze-n900">{t.sender}</span>
                            {t.unread && <span className="h-2 w-2 rounded-full bg-glaze-sky-500" />}
                          </div>
                          <span className="text-[12px] leading-[16px] text-glaze-n600">{t.time}</span>
                        </div>
                        <div className="truncate text-[14px] leading-[20px] font-semibold text-glaze-sky-900">
                          {t.subject}
                        </div>
                        <div className="line-clamp-2 text-[12px] leading-[16px] text-glaze-n600">{t.preview}</div>
                      </button>
                    )
                  })}
                </div>
              </ScrollArea>
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle variant="gap" hue="periwinkle" />

          <ResizablePanel defaultSize="60%" minSize="38%">
            {active ? (
              <div className="flex h-full flex-col justify-between gap-4 rounded-inner bg-glaze-n25 p-5">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Avatar hue={active.hue} size="md"><AvatarFallback>{active.initials}</AvatarFallback></Avatar>
                      <div>
                        <h3 className="m-0 font-glaze-display text-[17px] font-semibold text-glaze-sky-900">
                          {active.subject}
                        </h3>
                        <div className="mt-1 flex items-center gap-2 text-[12px] text-glaze-n600">
                          <span>{active.sender}</span>
                          <span>·</span>
                          <span>{active.time}</span>
                          <HueTag hue={active.tagHue} size="xs">
                            {active.tag}
                          </HueTag>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button
                        size="icon"
                        variant="secondary"
                        aria-label="标星"
                        onClick={() => toggleStar(active.id)}
                      >
                        <Star
                          size={15}
                          weight={active.starred ? 'fill' : 'regular'}
                          className={active.starred ? 'text-glaze-peach-500' : ''}
                        />
                      </Button>
                      <Button
                        size="icon"
                        variant="secondary"
                        aria-label="归档"
                        onClick={() => archiveThread(active)}
                      >
                        <Archive size={15} />
                      </Button>
                    </div>
                  </div>

                  <div className="rounded-inner bg-glaze-n0 p-4 text-[15px] leading-[24px] whitespace-pre-line text-glaze-n900">
                    {active.body}
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <Textarea
                    rows={2}
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    placeholder={`回复 ${active.sender}…`}
                    className="bg-glaze-n0"
                  />
                  <div className="flex items-center justify-between">
                    <StatusPill status="normal" size="sm">草稿已保存</StatusPill>
                    <Button
                      variant="primary"
                      size="sm"
                      disabled={!reply.trim()}
                      onClick={sendReply}
                    >
                      <PaperPlaneTilt size={14} weight="fill" />
                      <span>发送</span>
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-full items-center justify-center rounded-inner bg-glaze-n25 text-[14px] leading-[20px] text-glaze-n500">
                没有消息
              </div>
            )}
          </ResizablePanel>
        </ResizablePanelGroup>
      </Tile>
    </section>
  )
}
