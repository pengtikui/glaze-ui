import * as React from 'react'
import { ArrowLeftIcon, CheckCircleIcon, NotePencilIcon, PaperPlaneTiltIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { EmptyState, EmptyStateTitle } from '@/components/ui/empty-state'
import { HueTag } from '@/components/ui/hue-tag'
import { KeyValueItem, KeyValueLabel, KeyValueList, KeyValueValue } from '@/components/ui/key-value-list'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue, Status } from '@/lib/tokens'

type Queue = 'waiting' | 'mine' | 'closed'

interface Message {
  id: string
  /** `note` is only visible to colleagues */
  from: 'customer' | 'agent' | 'note'
  text: string
  time: string
}

interface Conversation {
  id: string
  name: string
  initials: string
  hue: Hue
  channel: string
  queue: Queue
  /** Minutes the customer has been waiting for an answer */
  waiting: number
  messages: Message[]
  customer: { label: string; value: string }[]
  orders: { no: string; title: string; amount: string; status: Status; statusLabel: string }[]
}

const CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    name: '顾明远',
    initials: '顾',
    hue: 'sky',
    channel: '小程序',
    queue: 'mine',
    waiting: 2,
    messages: [
      { id: '1', from: 'customer', text: '你好，手冲壶收到了，壶盖有一道裂纹', time: '14:02' },
      { id: '2', from: 'agent', text: '抱歉给你添麻烦了。能拍一张壶盖的照片吗？', time: '14:03' },
      { id: '3', from: 'customer', text: '拍了，在盖子边缘，大概一厘米', time: '14:06' },
      { id: '4', from: 'note', text: '同批次本周第三例，已反馈给仓库', time: '14:07' },
      { id: '5', from: 'customer', text: '能只换盖子吗？壶身是好的，不想来回寄', time: '14:09' },
    ],
    customer: [
      { label: '手机', value: '139 0571 8826' },
      { label: '城市', value: '杭州' },
      { label: '等级', value: '银卡' },
      { label: '累计消费', value: '¥2,846' },
      { label: '首次下单', value: '2025-03-18' },
    ],
    orders: [
      { no: 'BS1201-0846', title: '细口手冲壶 600ml', amount: '¥268', status: 'normal', statusLabel: '已签收' },
      { no: 'BS1108-0312', title: '耶加雪菲 250g × 2', amount: '¥176', status: 'normal', statusLabel: '已签收' },
    ],
  },
  {
    id: 'c2',
    name: 'Olivia Chen',
    initials: 'OC',
    hue: 'rose',
    channel: '网站',
    queue: 'mine',
    waiting: 0,
    messages: [
      { id: '1', from: 'customer', text: '订单能改到明天送吗？今天不在家', time: '13:40' },
      { id: '2', from: 'agent', text: '可以，已经改到明天 10:00 到 12:00。', time: '13:42' },
    ],
    customer: [
      { label: '手机', value: '186 2150 4477' },
      { label: '城市', value: '上海' },
      { label: '等级', value: '金卡' },
      { label: '累计消费', value: '¥9,120' },
      { label: '首次下单', value: '2024-08-02' },
    ],
    orders: [
      { no: 'BS1202-0117', title: '双层玻璃杯 350ml', amount: '¥96', status: 'info', statusLabel: '配送中' },
    ],
  },
  {
    id: 'c3',
    name: '蒋一帆',
    initials: '蒋',
    hue: 'mint',
    channel: '微信',
    queue: 'waiting',
    waiting: 6,
    messages: [{ id: '1', from: 'customer', text: '发票抬头开错了，能重开吗？订单号 BS1127-0590', time: '14:05' }],
    customer: [
      { label: '手机', value: '157 5880 3021' },
      { label: '城市', value: '宁波' },
      { label: '等级', value: '普通' },
      { label: '累计消费', value: '¥412' },
      { label: '首次下单', value: '2026-11-27' },
    ],
    orders: [
      { no: 'BS1127-0590', title: '手摇磨豆机', amount: '¥412', status: 'normal', statusLabel: '已签收' },
    ],
  },
  {
    id: 'c4',
    name: '苏棠',
    initials: '苏',
    hue: 'peach',
    channel: '小程序',
    queue: 'waiting',
    waiting: 3,
    messages: [{ id: '1', from: 'customer', text: '请问磨豆机的刀盘怎么拆下来洗？', time: '14:08' }],
    customer: [
      { label: '手机', value: '133 9654 7010' },
      { label: '城市', value: '苏州' },
      { label: '等级', value: '普通' },
      { label: '累计消费', value: '¥598' },
      { label: '首次下单', value: '2026-06-30' },
    ],
    orders: [
      { no: 'BS1115-0233', title: '手摇磨豆机', amount: '¥412', status: 'normal', statusLabel: '已签收' },
    ],
  },
  {
    id: 'c5',
    name: '韩既白',
    initials: '韩',
    hue: 'lilac',
    channel: '网站',
    queue: 'closed',
    waiting: 0,
    messages: [
      { id: '1', from: 'customer', text: '优惠券为什么用不了？', time: '11:20' },
      { id: '2', from: 'agent', text: '这张券满 200 可用，你的订单是 178。加一包滤纸就够了。', time: '11:22' },
      { id: '3', from: 'customer', text: '明白了，谢谢', time: '11:23' },
    ],
    customer: [
      { label: '手机', value: '188 6710 9254' },
      { label: '城市', value: '南京' },
      { label: '等级', value: '银卡' },
      { label: '累计消费', value: '¥1,730' },
      { label: '首次下单', value: '2025-11-11' },
    ],
    orders: [],
  },
]

const QUICK_REPLIES = ['可以只补寄壶盖，今天发出，不用寄回。', '麻烦提供一下订单号。', '已经登记，处理好后短信通知你。']

const now = () => new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit', hour12: false })

export function SupportInboxPage() {
  const toast = useToast()
  const [conversations, setConversations] = React.useState(CONVERSATIONS)
  const [queue, setQueue] = React.useState<Queue>('mine')
  const [activeId, setActiveId] = React.useState('c1')
  /** On phones the thread covers the list */
  const [threadOpen, setThreadOpen] = React.useState(false)
  const [draft, setDraft] = React.useState('')
  const [isNote, setIsNote] = React.useState(false)
  const threadRef = React.useRef<HTMLDivElement>(null)

  const active = conversations.find((item) => item.id === activeId)!
  const visible = conversations.filter((item) => item.queue === queue)
  const countOf = (value: Queue) => conversations.filter((item) => item.queue === value).length

  React.useEffect(() => {
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight })
  }, [activeId, active.messages.length, threadOpen])

  const update = (patch: Partial<Conversation>) =>
    setConversations((prev) => prev.map((item) => (item.id === activeId ? { ...item, ...patch } : item)))

  const open = (id: string) => {
    setActiveId(id)
    setDraft('')
    setIsNote(false)
    setThreadOpen(true)
  }

  const send = () => {
    const text = draft.trim()
    if (!text) return
    const from = isNote ? 'note' : 'agent'
    update({
      messages: [...active.messages, { id: String(active.messages.length + 1), from, text, time: now() }],
      ...(isNote ? {} : { waiting: 0 }),
    })
    setDraft('')
    setIsNote(false)
  }

  const accept = () => {
    update({ queue: 'mine' })
    setQueue('mine')
  }

  const close = () => {
    update({ queue: 'closed', waiting: 0 })
    setThreadOpen(false)
    const next = conversations.find((item) => item.queue === 'mine' && item.id !== activeId)
    if (next) setActiveId(next.id)
    toast({ title: '会话已结束', description: active.name, status: 'normal' })
  }

  return (
    <main className="glaze-accent-sky flex h-dvh gap-4 bg-glaze-canvas p-3 text-glaze-n900 sm:p-4">
      <aside className={cn('flex w-full flex-col gap-4 md:w-80 md:shrink-0', threadOpen && 'hidden md:flex')}>
        <h1 className="m-0 px-2 pt-2 font-glaze-display text-2xl font-semibold tracking-tight">客服会话</h1>
        <SegmentedControl<Queue>
          size="sm"
          className="self-start"
          value={queue}
          onValueChange={setQueue}
          options={[
            { value: 'mine', label: '进行中', badge: countOf('mine') },
            { value: 'waiting', label: '待接入', badge: countOf('waiting') },
            { value: 'closed', label: '已结束' },
          ]}
        />
        <ul className="m-0 flex min-h-0 flex-1 list-none flex-col gap-1 overflow-y-auto p-0">
          {visible.map((item) => {
            const last = item.messages.findLast((message) => message.from !== 'note')!
            return (
              <li key={item.id}>
                <button
                  type="button"
                  aria-current={item.id === activeId || undefined}
                  onClick={() => open(item.id)}
                  className={cn(
                    'flex w-full cursor-pointer items-start gap-3 rounded-inner border-0 bg-transparent p-3 text-start text-glaze-n900 outline-none hover:bg-glaze-n50 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                    item.id === activeId && 'md:bg-glaze-n0 md:hover:bg-glaze-n0',
                  )}
                >
                  <Avatar hue={item.hue}>
                    <AvatarFallback>{item.initials}</AvatarFallback>
                  </Avatar>
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="flex items-center justify-between gap-2">
                      <span className="truncate text-sm font-semibold">{item.name}</span>
                      <span className="shrink-0 text-xs text-glaze-n600">{last.time}</span>
                    </span>
                    <span className="truncate text-sm text-glaze-n600">{last.text}</span>
                    {item.waiting > 0 && (
                      <span className={cn('text-xs', item.waiting > 5 ? 'text-glaze-coral-700' : 'text-glaze-n600')}>
                        已等 {item.waiting} 分钟
                      </span>
                    )}
                  </span>
                </button>
              </li>
            )
          })}
          {visible.length === 0 && (
            <EmptyState size="sm">
              <EmptyStateTitle>没有会话</EmptyStateTitle>
            </EmptyState>
          )}
        </ul>
      </aside>

      <Tile className={cn('min-h-0 min-w-0 flex-1 gap-0 p-0', !threadOpen && 'hidden md:flex')}>
        <header className="flex items-center gap-3 border-b border-glaze-n100 px-4 py-3 sm:px-5">
          <Button
            size="icon"
            variant="ghost"
            className="-ms-2 md:hidden"
            aria-label="返回列表"
            onClick={() => setThreadOpen(false)}
          >
            <ArrowLeftIcon className="rtl:-scale-x-100" size={20} />
          </Button>
          <span className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-base font-semibold">{active.name}</span>
            <span className="text-xs text-glaze-n500">{active.channel}</span>
          </span>
          {active.queue === 'mine' && (
            <Button size="sm" variant="secondary" onClick={close}>
              <CheckCircleIcon size={16} />
              结束
            </Button>
          )}
        </header>

        <div ref={threadRef} className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 sm:p-6">
          {active.messages.map((message) => (
            <div
              key={message.id}
              className={cn('flex max-w-[80%] flex-col gap-1', message.from === 'customer' ? 'self-start' : 'items-end self-end')}
            >
              <span
                className={cn(
                  'rounded-inner px-4 py-2.5 text-sm leading-6',
                  message.from === 'customer' && 'rounded-es-item bg-glaze-n50',
                  message.from === 'agent' && 'rounded-ee-item bg-glaze-accent-100',
                  message.from === 'note' && 'rounded-ee-item bg-glaze-lemon-100',
                )}
              >
                {message.text}
              </span>
              <span className="px-1 text-xs text-glaze-n500">
                {message.from === 'note' && '内部备注 · '}
                {message.time}
              </span>
            </div>
          ))}
        </div>

        {active.queue === 'waiting' && (
          <div className="border-t border-glaze-n100 p-4">
            <Button size="lg" className="w-full" onClick={accept}>
              接入
            </Button>
          </div>
        )}
        {active.queue === 'mine' && (
          <div className="flex flex-col gap-3 border-t border-glaze-n100 p-3 sm:p-4">
            {!isNote && (
              <div className="flex gap-2 overflow-x-auto pb-0.5">
                {QUICK_REPLIES.map((reply) => (
                  <Button key={reply} size="sm" variant="secondary" className="shrink-0" onClick={() => setDraft(reply)}>
                    <span className="max-w-48 truncate">{reply}</span>
                  </Button>
                ))}
              </div>
            )}
            <Textarea
              rows={1}
              className={cn('min-h-16 resize-none', isNote && 'bg-glaze-lemon-50')}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault()
                  send()
                }
              }}
              placeholder={isNote ? '内部备注' : `回复${active.name}`}
              aria-label={isNote ? '内部备注' : '回复'}
            />
            <div className="flex items-center justify-between">
              <Button size="sm" variant={isNote ? 'soft' : 'ghost'} hue="lemon" aria-pressed={isNote} onClick={() => setIsNote(!isNote)}>
                <NotePencilIcon size={16} />
                备注
              </Button>
              <Button size="sm" disabled={!draft.trim()} onClick={send}>
                <PaperPlaneTiltIcon size={16} weight="fill" />
                {isNote ? '保存' : '发送'}
              </Button>
            </div>
          </div>
        )}
      </Tile>

      <Tile className="hidden min-h-0 w-80 shrink-0 justify-start gap-6 overflow-y-auto xl:flex">
        <div className="flex items-center gap-3">
          <Avatar size="lg" hue={active.hue}>
            <AvatarFallback>{active.initials}</AvatarFallback>
          </Avatar>
          <span className="truncate text-lg font-semibold">{active.name}</span>
        </div>
        <KeyValueList>
          {active.customer.map((item) => (
            <KeyValueItem key={item.label}>
              <KeyValueLabel>{item.label}</KeyValueLabel>
              <KeyValueValue>{item.value}</KeyValueValue>
            </KeyValueItem>
          ))}
        </KeyValueList>
        <section className="flex flex-col gap-3">
          <h2 className="m-0 flex items-center gap-2 text-base font-semibold">
            订单
            <HueTag tone="neutral" size="xs">
              {active.orders.length}
            </HueTag>
          </h2>
          {active.orders.map((order) => (
            <div key={order.no} className="flex flex-col gap-2 rounded-inner bg-glaze-n25 p-4">
              <span className="flex items-center justify-between gap-2">
                <span className="font-glaze-mono text-xs text-glaze-n500">{order.no}</span>
                <StatusPill status={order.status} size="sm">
                  {order.statusLabel}
                </StatusPill>
              </span>
              <span className="flex justify-between gap-3 text-sm">
                <span className="truncate font-medium">{order.title}</span>
                <span className="tabular-nums">{order.amount}</span>
              </span>
            </div>
          ))}
        </section>
      </Tile>
    </main>
  )
}
