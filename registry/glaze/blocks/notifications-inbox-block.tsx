import * as React from 'react'
import { BellSlash, Check } from '@phosphor-icons/react'
import { BellIcon } from '@/components/icons/bell'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

interface NoticeItem {
  id: string
  actor: string
  initials: string
  hue: Hue
  title: string
  time: string
  unread: boolean
  mention?: boolean
  approval?: 'pending' | 'approved' | 'rejected'
}

const INITIAL_NOTICES: NoticeItem[] = [
  {
    id: 'n1',
    actor: '陈序',
    initials: '陈',
    hue: 'periwinkle',
    title: '申请将 gateway-edge v4.12 推进至 100% 流量',
    time: '3 分钟前',
    unread: true,
    mention: true,
    approval: 'pending',
  },
  {
    id: 'n2',
    actor: '林知微',
    initials: '林',
    hue: 'mint',
    title: '在「慢查询索引迁移」中 @了你：已补充回滚 SQL',
    time: '18 分钟前',
    unread: true,
    mention: true,
  },
  {
    id: 'n3',
    actor: '计费系统',
    initials: '计',
    hue: 'peach',
    title: '本月 API 调用量已达配额 78%，预计 5 天后触达上限',
    time: '1 小时前',
    unread: false,
  },
]

export function NotificationsInboxBlock() {
  const toast = useToast()
  const [tab, setTab] = React.useState<'all' | 'mention' | 'unread'>('all')
  const [muted, setMuted] = React.useState(false)
  const [items, setItems] = React.useState(INITIAL_NOTICES)

  const unreadCount = items.filter((i) => i.unread).length
  const visible = items.filter((i) => {
    if (tab === 'mention') return Boolean(i.mention)
    if (tab === 'unread') return i.unread
    return true
  })

  const resolveApproval = (id: string, next: 'approved' | 'rejected') => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, approval: next, unread: false } : item)),
    )
    toast({
      title: next === 'approved' ? '已批准发布申请' : '已拒绝发布申请',
      status: next === 'approved' ? 'normal' : 'warning',
    })
  }

  return (
    <Tile size="f" tone="white" className="justify-start gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <h3 className="m-0 font-glaze-display text-[19px] font-semibold">通知中心</h3>
          {unreadCount > 0 && <StatusPill status="info" size="sm">{unreadCount} 未读</StatusPill>}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex cursor-pointer items-center gap-2 text-[12px] font-medium text-glaze-n600">
            <BellSlash size={14} weight="bold" />
            <span>免打扰</span>
            <Switch checked={muted} onCheckedChange={setMuted} aria-label="开启免打扰" />
          </label>
          <Button
            size="sm"
            variant="secondary"
            disabled={unreadCount === 0}
            onClick={() => setItems((prev) => prev.map((i) => ({ ...i, unread: false })))}
          >
            <Check size={14} weight="bold" />
            <span>全部已读</span>
          </Button>
        </div>
      </div>

      <SegmentedControl
        size="sm"
        value={tab}
        onValueChange={(v) => setTab(v as 'all' | 'mention' | 'unread')}
        options={[
          { value: 'all', label: '全部' },
          { value: 'mention', label: '提及我' },
          { value: 'unread', label: `未读 (${unreadCount})` },
        ]}
      />

      {visible.length === 0 ? (
        <EmptyState size="sm" surface="soft">
          <EmptyStateIcon icon={BellIcon} hue="lilac" />
          <EmptyStateTitle>暂无未读通知</EmptyStateTitle>
          <EmptyStateDescription>所有消息均已处理完毕</EmptyStateDescription>
        </EmptyState>
      ) : (
        <div className="flex flex-col gap-2">
          {visible.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-inner bg-glaze-n25 px-4 py-3"
            >
              <div className="flex min-w-0 items-center gap-3">
                <Avatar hue={item.hue} size="sm">
                  <AvatarFallback>{item.initials}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-[13px] font-bold text-glaze-n900">{item.actor}</span>
                    {item.unread && <span className="h-2 w-2 rounded-full bg-glaze-periwinkle-500" />}
                    <span className="text-[12px] text-glaze-n500">{item.time}</span>
                  </div>
                  <p className="m-0 mt-0.5 truncate text-[13px] text-glaze-n700">{item.title}</p>
                </div>
              </div>

              {item.approval === 'pending' && (
                <div className="flex shrink-0 items-center gap-1.5">
                  <Button size="sm" variant="secondary" onClick={() => resolveApproval(item.id, 'rejected')}>
                    拒绝
                  </Button>
                  <Button size="sm" variant="primary" onClick={() => resolveApproval(item.id, 'approved')}>
                    批准
                  </Button>
                </div>
              )}
              {item.approval === 'approved' && <StatusPill status="normal" size="sm">已批准</StatusPill>}
              {item.approval === 'rejected' && <StatusPill status="error" size="sm">已拒绝</StatusPill>}
            </div>
          ))}
        </div>
      )}
    </Tile>
  )
}
