import * as React from 'react'
import {
  ArchiveIcon,
  BellIcon,
  CaretLeftIcon,
  CheckSquareOffsetIcon,
  EnvelopeSimpleIcon,
  MagnifyingGlassIcon,
  PaperPlaneTiltIcon,
  PencilSimpleLineIcon,
  StarIcon,
  TagIcon,
  TrashIcon,
  TrayIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { NotificationsInboxBlock } from '@/components/blocks/notifications-inbox-block'
import { WorkspaceApprovalCenterBlock } from '@/components/blocks/workspace-approval-center-block'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { HueTag } from '@/components/ui/hue-tag'
import { Input, InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { ItemIcon } from '@/components/ui/item-icon'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

type DeskView = 'mail' | 'notifications' | 'approvals'
type MailboxFolder = 'inbox' | 'starred' | 'sent' | 'archive'

interface MailItem {
  id: string
  folder: MailboxFolder
  sender: string
  email: string
  initials: string
  hue: Hue
  subject: string
  preview: string
  body: string
  time: string
  label: string
  labelHue: Hue
  unread: boolean
  starred: boolean
}

const INITIAL_MAILS: MailItem[] = [
  {
    id: 'm1',
    folder: 'inbox',
    sender: '陈思远',
    email: 'chen@yunfan.io',
    initials: '陈',
    hue: 'accent',
    subject: '12 月版本评审纪要',
    preview: '订单导出、批量退款已通过测试，建议明天上午发布…',
    body: '团队好：\n\n12 月版本已完成：\n1. 订单导出，可选 CSV 和 Excel；\n2. 批量退款，单次最多 200 笔；\n3. 对账单按门店拆分。\n\n如无其他意见，明天上午 10:00 发布。',
    time: '10:42',
    label: '产品发布',
    labelHue: 'accent',
    unread: true,
    starred: true,
  },
  {
    id: 'm2',
    folder: 'inbox',
    sender: '林知夏',
    email: 'lin@yunfan.io',
    initials: '林',
    hue: 'accent',
    subject: '华东银行私有化部署答疑',
    preview: '客户询问内网能否离线安装，以及升级包怎么分发…',
    body: 'Hi 大家，\n\n华东某银行的研发平台团队在评估私有化部署，希望在内网离线安装。我已把部署文档和离线升级方案发给对方，本周五安排一次 30 分钟的演示。',
    time: '09:18',
    label: '客户支持',
    labelHue: 'lilac',
    unread: true,
    starred: false,
  },
  {
    id: 'm3',
    folder: 'inbox',
    sender: '周明哲',
    email: 'zhou@yunfan.io',
    initials: '周',
    hue: 'accent',
    subject: '亚太边缘集群 P99 延迟优化周报',
    preview: '切换 HTTP/3 QUIC 与连接池复用后，上海/新加坡链路 P99 由 26ms 降至 18ms…',
    body: '本周完成了三地多活边缘网关的协议栈升级：\n- P99 响应耗时：26ms → 18ms（下降 30.7%）\n- 峰值吞吐容量：提升至 62k req/s\n- 证书自动续签覆盖率：100%',
    time: '昨天',
    label: '基础设施',
    labelHue: 'lemon',
    unread: false,
    starred: true,
  },
  {
    id: 'm4',
    folder: 'sent',
    sender: '我 → 许清禾',
    email: 'xu@yunfan.io',
    initials: '我',
    hue: 'accent',
    subject: 'Re: Q4 订阅账单与席位扩容确认',
    preview: '已核对 12 家年度企业客户的 8 折账单，可以开票。',
    body: '清禾，\n\n账单核对无误，合同记录已更新，可以开票。',
    time: '周三',
    label: '财务账单',
    labelHue: 'lilac',
    unread: false,
    starred: false,
  },
  {
    id: 'm5',
    folder: 'archive',
    sender: 'GitHub Actions',
    email: 'bot@github.com',
    initials: 'CI',
    hue: 'accent',
    subject: '[web-console] Production Build #418 Passed',
    preview: 'Build succeeded in 18.4s · 0 errors · 212 tests passed.',
    body: 'Build succeeded in 18.4s. Deployment preview is live.',
    time: '11 月 24 日',
    label: '自动化',
    labelHue: 'lemon',
    unread: false,
    starred: false,
  },
]

const VIEW_TITLE: Record<DeskView, string> = {
  mail: '邮件',
  notifications: '通知中心',
  approvals: '审批待办',
}

export function MailDeskPage() {
  const toast = useToast()
  const [deskView, setDeskView] = React.useState<DeskView>('mail')
  const [mails, setMails] = React.useState<MailItem[]>(INITIAL_MAILS)
  const [folder, setFolder] = React.useState<MailboxFolder>('inbox')
  const [query, setQuery] = React.useState('')
  const [selectedId, setSelectedId] = React.useState(INITIAL_MAILS[0].id)
  // Phones show one pane at a time: the list, or the open mail.
  const [reading, setReading] = React.useState(false)
  const [replyText, setReplyText] = React.useState('')
  const [composeOpen, setComposeOpen] = React.useState(false)
  const [unreadNotices, setUnreadNotices] = React.useState(2)
  const [pendingApprovals, setPendingApprovals] = React.useState(3)

  const composeForm = useForm({
    defaultValues: { to: '', subject: '', body: '' },
    onSubmit: async ({ value }) => {
      const next: MailItem = {
        id: `m-${Date.now()}`,
        folder: 'sent',
        sender: `我 → ${value.to}`,
        email: value.to,
        initials: '我',
        hue: 'accent',
        subject: value.subject,
        preview: value.body.slice(0, 60),
        body: value.body,
        time: '刚刚',
        label: '已发送',
        labelHue: 'accent',
        unread: false,
        starred: false,
      }
      setMails((prev) => [next, ...prev])
      setComposeOpen(false)
      composeForm.reset()
      toast({ title: '邮件已发送', description: value.subject, status: 'normal' })
    },
  })

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    return mails.filter((m) => {
      if (folder === 'starred') {
        if (!m.starred) return false
      } else if (m.folder !== folder) {
        return false
      }
      if (q && !`${m.sender} ${m.subject} ${m.preview} ${m.label}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [mails, folder, query])

  const activeMail = mails.find((m) => m.id === selectedId) ?? filtered[0] ?? null

  const unreadInboxCount = mails.filter((m) => m.folder === 'inbox' && m.unread).length
  const starredCount = mails.filter((m) => m.starred).length

  return (
    <main className="glaze-accent-aqua h-screen overflow-hidden bg-glaze-canvas text-glaze-n900">
      <SidebarProvider defaultOpen variant="sidebar" className="h-full min-h-0">
        <Sidebar variant="sidebar" collapsible="icon">
          <SidebarHeader className="gap-3 p-3.5">
            <div className="flex items-center gap-2.5 px-1 group-data-[collapsible=icon]/sidebar:justify-center group-data-[collapsible=icon]/sidebar:px-0">
              <ItemIcon hue="accent" size="sm" className="rounded-icon">
                <EnvelopeSimpleIcon weight="duotone" />
              </ItemIcon>
              <div className="min-w-0 group-data-[collapsible=icon]/sidebar:hidden">
                <div className="truncate font-glaze-display text-base font-semibold text-glaze-n900">
                  团队邮箱
                </div>
                <div className="truncate text-xs text-glaze-n500">desk@yunfan.io</div>
              </div>
            </div>
            <Button
              variant="primary"
              size="sm"
              aria-label="写邮件"
              className="w-full group-data-[collapsible=icon]/sidebar:mx-auto group-data-[collapsible=icon]/sidebar:h-10 group-data-[collapsible=icon]/sidebar:w-10 group-data-[collapsible=icon]/sidebar:px-0"
              onClick={() => setComposeOpen(true)}
            >
              <PencilSimpleLineIcon size={16} weight="bold" />
              <span className="group-data-[collapsible=icon]/sidebar:hidden">写邮件</span>
            </Button>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>文件夹</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {(
                    [
                      { id: 'inbox', label: '收件箱', icon: TrayIcon, badge: unreadInboxCount },
                      { id: 'starred', label: '已标星', icon: StarIcon, badge: starredCount },
                      { id: 'sent', label: '已发送', icon: PaperPlaneTiltIcon, badge: 0 },
                      { id: 'archive', label: '已归档', icon: ArchiveIcon, badge: 0 },
                    ] as const
                  ).map((item) => {
                    const Icon = item.icon
                    const active = deskView === 'mail' && folder === item.id
                    return (
                      <SidebarMenuItem key={item.id}>
                        <SidebarMenuButton
                          active={active}
                          tooltip={item.label}
                          onClick={() => {
                            setDeskView('mail')
                            setFolder(item.id)
                            setReading(false)
                          }}
                        >
                          <Icon size={17} weight={active ? 'fill' : 'regular'} />
                          <span>{item.label}</span>
                          {item.badge > 0 && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>待办</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={deskView === 'notifications'}
                      tooltip="通知中心"
                      onClick={() => setDeskView('notifications')}
                    >
                      <BellIcon size={17} weight={deskView === 'notifications' ? 'fill' : 'regular'} />
                      <span>通知中心</span>
                      {unreadNotices > 0 && <SidebarMenuBadge>{unreadNotices}</SidebarMenuBadge>}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      active={deskView === 'approvals'}
                      tooltip="审批待办"
                      onClick={() => setDeskView('approvals')}
                    >
                      <CheckSquareOffsetIcon
                        size={17}
                        weight={deskView === 'approvals' ? 'fill' : 'regular'}
                      />
                      <span>审批待办</span>
                      {pendingApprovals > 0 && <SidebarMenuBadge>{pendingApprovals}</SidebarMenuBadge>}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup>
              <SidebarGroupLabel>标签</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {[
                    { name: '产品发布', color: 'var(--glaze-accent-500)' },
                    { name: '客户支持', color: 'var(--glaze-lilac-500)' },
                    { name: '基础设施', color: 'var(--glaze-lemon-500)' },
                  ].map((tag) => (
                    <SidebarMenuItem key={tag.name}>
                      <SidebarMenuButton
                        tooltip={tag.name}
                        onClick={() => {
                          setDeskView('mail')
                          setQuery(tag.name)
                          setReading(false)
                        }}
                      >
                        <TagIcon size={16} style={{ color: tag.color }} weight="fill" />
                        <span>{tag.name}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="p-3">
            <div className="flex items-center gap-2.5 rounded-inner bg-glaze-n25 p-2.5 group-data-[collapsible=icon]/sidebar:justify-center group-data-[collapsible=icon]/sidebar:bg-transparent group-data-[collapsible=icon]/sidebar:p-0">
              <Avatar size="sm"><AvatarFallback>林</AvatarFallback></Avatar>
              <div className="min-w-0 group-data-[collapsible=icon]/sidebar:hidden">
                <div className="truncate text-sm font-semibold text-glaze-n900">林知夏</div>
                <div className="truncate text-xs text-glaze-n500">在线 · 值班中</div>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <SidebarInset className="flex h-full min-h-0 flex-col overflow-hidden bg-glaze-canvas">
          <header className="flex h-15 shrink-0 items-center justify-between gap-3 border-b border-glaze-n100 bg-glaze-canvas px-4">
            <div className="flex shrink-0 items-center gap-2.5">
              <SidebarTrigger />
              <span className="text-base font-semibold text-glaze-n900">
                {VIEW_TITLE[deskView]}
              </span>
              <StatusPill status="normal" size="sm" className="max-sm:hidden">已同步</StatusPill>
            </div>

            {deskView === 'mail' && (
              <div className="min-w-0 flex-1 sm:max-w-80">
                <InputGroup surface="white" size="sm">
                  <InputGroupAddon>
                    <MagnifyingGlassIcon size={16} />
                  </InputGroupAddon>
                  <InputGroupInput
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="搜索发件人、主题或标签"
                  />
                </InputGroup>
              </div>
            )}
          </header>

          {deskView === 'mail' && (
            <div className="min-h-0 flex-1 p-4">
              <ResizablePanelGroup
                orientation="horizontal"
                className={
                  reading
                    ? 'max-md:[&>[data-slot=resizable-panel]:first-child]:hidden!'
                    : 'max-md:[&>[data-slot=resizable-panel]:last-child]:hidden!'
                }
              >
                <ResizablePanel defaultSize="38%" minSize="26%">
                  <div className="flex h-full flex-col rounded-tile border border-glaze-hairline bg-glaze-n0 p-3">
                    <div className="flex items-center justify-between px-2 pb-2.5">
                      <span className="text-xs font-medium text-glaze-n500">
                        {filtered.length} 封
                      </span>
                      {query && (
                        <button
                          type="button"
                          onClick={() => setQuery('')}
                          className="cursor-pointer border-0 bg-transparent p-0 text-xs font-medium text-glaze-accent-700"
                        >
                          清除筛选
                        </button>
                      )}
                    </div>
                    <ScrollArea className="min-h-0 flex-1 pe-1">
                      <div className="flex flex-col gap-1.5">
                        {filtered.map((m) => {
                          const isSelected = activeMail?.id === m.id
                          return (
                            <button
                              key={m.id}
                              type="button"
                              onClick={() => {
                                setSelectedId(m.id)
                                setReading(true)
                                setMails((prev) =>
                                  prev.map((item) =>
                                    item.id === m.id ? { ...item, unread: false } : item,
                                  ),
                                )
                              }}
                              className={cn(
                                'flex w-full cursor-pointer flex-col gap-1.5 rounded-control border-0 p-3.5 text-start transition-colors',
                                isSelected ? 'bg-glaze-accent-50' : 'bg-transparent hover:bg-glaze-n25',
                              )}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <Avatar hue={m.hue} size="xs"><AvatarFallback>{m.initials}</AvatarFallback></Avatar>
                                  <span className="text-sm font-semibold text-glaze-n900">
                                    {m.sender}
                                  </span>
                                  {m.unread && (
                                    <span className="h-2 w-2 rounded-full bg-glaze-accent-500" />
                                  )}
                                </div>
                                <span className="text-xs text-glaze-n600">{m.time}</span>
                              </div>
                              <div className="truncate text-sm font-medium text-glaze-n900">
                                {m.subject}
                              </div>
                              <div className="line-clamp-2 text-sm text-glaze-n600">
                                {m.preview}
                              </div>
                              <div className="pt-0.5">
                                <HueTag hue={m.labelHue} size="xs">
                                  {m.label}
                                </HueTag>
                              </div>
                            </button>
                          )
                        })}
                      </div>
                    </ScrollArea>
                  </div>
                </ResizablePanel>

                <ResizableHandle withHandle variant="gap" className="max-md:hidden" />

                <ResizablePanel defaultSize="62%" minSize="38%">
                  {activeMail ? (
                    <div className="flex h-full flex-col justify-between gap-4 rounded-tile border border-glaze-hairline bg-glaze-n0 p-4 md:p-6">
                      <div className="flex min-h-0 flex-1 flex-col gap-4">
                        <Button
                          size="sm"
                          variant="ghost"
                          className="self-start md:hidden"
                          onClick={() => setReading(false)}
                        >
                          <CaretLeftIcon className="rtl:-scale-x-100" size={14} weight="bold" />
                          <span>返回</span>
                        </Button>
                        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-glaze-n150 pb-4">
                          <div className="flex items-center gap-3">
                            <Avatar hue={activeMail.hue} size="md"><AvatarFallback>{activeMail.initials}</AvatarFallback></Avatar>
                            <div>
                              <h1 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
                                {activeMail.subject}
                              </h1>
                              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-glaze-n500">
                                <span className="font-medium text-glaze-n900">
                                  {activeMail.sender}
                                </span>
                                <span>&lt;{activeMail.email}&gt;</span>
                                <span>·</span>
                                <span>{activeMail.time}</span>
                                <HueTag hue={activeMail.labelHue} size="xs">
                                  {activeMail.label}
                                </HueTag>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Button
                              size="icon"
                              variant="secondary"
                              aria-label="星标"
                              onClick={() =>
                                setMails((prev) =>
                                  prev.map((item) =>
                                    item.id === activeMail.id
                                      ? { ...item, starred: !item.starred }
                                      : item,
                                  ),
                                )
                              }
                            >
                              <StarIcon
                                size={16}
                                weight={activeMail.starred ? 'fill' : 'regular'}
                                className={activeMail.starred ? 'text-glaze-accent-500' : ''}
                              />
                            </Button>
                            <Button
                              size="icon"
                              variant="secondary"
                              aria-label="归档"
                              onClick={() => {
                                setMails((prev) =>
                                  prev.map((item) =>
                                    item.id === activeMail.id ? { ...item, folder: 'archive' } : item,
                                  ),
                                )
                                setReading(false)
                                toast({ title: '已归档', status: 'info' })
                              }}
                            >
                              <ArchiveIcon size={16} />
                            </Button>
                            <Button
                              size="icon"
                              variant="secondary"
                              aria-label="删除"
                              onClick={() => {
                                setMails((prev) => prev.filter((item) => item.id !== activeMail.id))
                                setReading(false)
                                toast({ title: '已删除', status: 'warning' })
                              }}
                            >
                              <TrashIcon size={16} />
                            </Button>
                          </div>
                        </div>

                        <ScrollArea className="min-h-0 flex-1 pe-2">
                          <div className="rounded-inner bg-glaze-n25 p-5 text-sm whitespace-pre-line text-glaze-n900">
                            {activeMail.body}
                          </div>
                        </ScrollArea>
                      </div>

                      <div className="flex flex-col gap-3 border-t border-glaze-n150 pt-4">
                        <Textarea
                          rows={3}
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder={`回复 ${activeMail.sender}…`}
                        />
                        <div className="flex justify-end">
                          <Button
                            variant="primary"
                            size="sm"
                            disabled={!replyText.trim()}
                            onClick={() => {
                              toast({
                                title: `已回复 ${activeMail.sender}`,
                                description: replyText.trim(),
                                status: 'normal',
                              })
                              setReplyText('')
                            }}
                          >
                            <PaperPlaneTiltIcon size={14} weight="fill" />
                            <span>发送</span>
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex h-full items-center justify-center rounded-tile border border-glaze-hairline bg-glaze-n0 text-sm text-glaze-n600">
                      没有邮件
                    </div>
                  )}
                </ResizablePanel>
              </ResizablePanelGroup>
            </div>
          )}

          {deskView === 'notifications' && (
            <ScrollArea className="min-h-0 flex-1">
              <div className="mx-auto max-w-260 p-4 sm:p-6">
                <NotificationsInboxBlock
                  onApprove={() => setUnreadNotices((n) => Math.max(0, n - 1))}
                  onReadAll={() => setUnreadNotices(0)}
                />
              </div>
            </ScrollArea>
          )}

          {deskView === 'approvals' && (
            <ScrollArea className="min-h-0 flex-1">
              <div className="mx-auto max-w-312 p-4 sm:p-6">
                <WorkspaceApprovalCenterBlock
                  onDecision={() => setPendingApprovals((n) => Math.max(0, n - 1))}
                />
              </div>
            </ScrollArea>
          )}
        </SidebarInset>
      </SidebarProvider>

      <Dialog open={composeOpen} onOpenChange={setComposeOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>写邮件</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <Form form={composeForm} className="flex flex-col gap-4">
              <composeForm.Field
                name="to"
                validators={{
                  onChange: ({ value }) => (!value.trim() ? '请填写收件人' : undefined),
                }}
              >
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel required>收件人</FormLabel>
                    <FormControl>
                      <Input
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="teammate@yunfan.io"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              </composeForm.Field>

              <composeForm.Field
                name="subject"
                validators={{
                  onChange: ({ value }) => (!value.trim() ? '请填写主题' : undefined),
                }}
              >
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel required>主题</FormLabel>
                    <FormControl>
                      <Input
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              </composeForm.Field>

              <composeForm.Field name="body">
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel>正文</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={4}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                      />
                    </FormControl>
                  </FormItem>
                )}
              </composeForm.Field>

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" onClick={() => setComposeOpen(false)}>
                  取消
                </Button>
                <FormSubmit variant="primary">发送</FormSubmit>
              </div>
            </Form>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </main>
  )
}
