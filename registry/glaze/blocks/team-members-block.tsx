import * as React from 'react'
import { MagnifyingGlassIcon, UserPlusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { MembersCard } from '@/components/cards/members-card'
import { ProgressCard } from '@/components/cards/progress-card'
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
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

export type TeamMembersBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface TeamMembersBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Member list title */
  title?: string
  /** Subtitle (member breakdown or permission summary) */
  subtitle?: string
  /** Team members; pass it together with onMembersChange to control the list */
  members?: TeamMember[]
  /** Members the block starts with when it manages the list itself */
  defaultMembers?: TeamMember[]
  /** Called with the next list when a member is invited or a role changes */
  onMembersChange?: (members: TeamMember[], eventDetails: TeamMembersBlockChangeEventDetails) => void
  /** Seat quota */
  seatLimit?: number
  /** Seat expiry text */
  seatExpiryLabel?: string
  /** Called with the new member when an invite is submitted */
  onInvite?: (member: TeamMember) => void
  /** Called with the member id and the new role when a role is picked */
  onRoleChange?: (memberId: string, role: TeamMember['role']) => void
}

export interface TeamMember {
  /** Unique member ID */
  id: string
  /** Member name */
  name: string
  /** Member email */
  email: string
  /** Avatar initials */
  initials: string
  /** Avatar hue */
  hue: Hue
  /** Member role */
  role: 'owner' | 'admin' | 'editor' | 'viewer'
  /** Online status */
  status: Status
  /** Status text */
  statusLabel: string
  /** Last active time */
  lastActive: string
}

const ROLE_OPTIONS: { value: Exclude<TeamMember['role'], 'owner'>; label: string }[] = [
  { value: 'admin', label: '管理员' },
  { value: 'editor', label: '编辑' },
  { value: 'viewer', label: '只读' },
]

const DEFAULT_MEMBERS: TeamMember[] = [
  { id: 'm1', name: '林知夏', email: 'lin@yunfan.io', initials: '林', hue: 'periwinkle', role: 'owner', status: 'normal', statusLabel: '在线', lastActive: '刚刚' },
  { id: 'm2', name: '陈思远', email: 'chen@yunfan.io', initials: '陈', hue: 'sky', role: 'admin', status: 'normal', statusLabel: '在线', lastActive: '5 分钟前' },
  { id: 'm3', name: '周明哲', email: 'zhou@yunfan.io', initials: '周', hue: 'mint', role: 'editor', status: 'info', statusLabel: '会议中', lastActive: '28 分钟前' },
  { id: 'm4', name: '许清禾', email: 'xu@yunfan.io', initials: '许', hue: 'rose', role: 'editor', status: 'normal', statusLabel: '在线', lastActive: '1 小时前' },
  { id: 'm5', name: '陆远', email: 'lu@yunfan.io', initials: '陆', hue: 'peach', role: 'viewer', status: 'disabled', statusLabel: '离线', lastActive: '昨天' },
]

export function TeamMembersBlock({
  title = '成员',
  subtitle,
  members: membersProp,
  defaultMembers = DEFAULT_MEMBERS,
  onMembersChange,
  seatLimit = 20,
  seatExpiryLabel = '2026-12-31 到期',
  onInvite,
  onRoleChange,
  className,
  ...props
}: TeamMembersBlockProps) {
  const toast = useToast()
  const [members, setMembers] = useControllableState<TeamMember[], TeamMembersBlockChangeEventDetails>(
    membersProp,
    defaultMembers,
    onMembersChange,
  )
  const [query, setQuery] = React.useState('')
  const [inviteOpen, setInviteOpen] = React.useState(false)

  const inviteForm = useForm({
    defaultValues: { name: '', email: '', role: 'editor' as TeamMember['role'] },
    onSubmit: async ({ value }) => {
      const next: TeamMember = {
        id: `m-${Date.now()}`,
        name: value.name,
        email: value.email,
        initials: value.name.slice(0, 1),
        hue: 'aqua',
        role: value.role,
        status: 'info',
        statusLabel: '已邀请',
        lastActive: '待接受',
      }
      if (!setMembers([next, ...members], createChangeEventDetails('none'))) return
      setInviteOpen(false)
      inviteForm.reset()
      if (onInvite) onInvite(next)
      else toast({ title: '邀请已发送', description: `${value.name} (${value.email})`, status: 'normal' })
    },
  })

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return members
    return members.filter(
      (m) => m.name.toLowerCase().includes(q) || m.email.toLowerCase().includes(q),
    )
  }, [members, query])

  const adminCount = members.filter((m) => m.role === 'owner' || m.role === 'admin').length
  const editorCount = members.filter((m) => m.role === 'editor').length

  return (
    <section
      data-slot="team-members-block"
      className={cn('flex flex-col gap-4', className)}
      {...props}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <MembersCard
          tone="white"
          label="成员"
          countLabel={`${members.length} 人`}
          description={`${adminCount} 位管理员 · ${editorCount} 位编辑`}
          members={members.slice(0, 5).map((m) => ({ label: m.initials, hue: m.hue }))}
        />
        <ProgressCard
          tone="periwinkle"
          label="席位"
          used={members.length}
          total={seatLimit}
          unit="席位"
          description={seatExpiryLabel}
        />
      </div>

      <Tile tone="white" className="gap-4 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-sky-900">
              {title}
            </h2>
            {subtitle && (
              <p className="m-0 mt-0.5 text-sm leading-5 text-glaze-n600">{subtitle}</p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <div className="w-56">
              <InputGroup size="sm">
                <InputGroupAddon>
                  <MagnifyingGlassIcon size={14} />
                </InputGroupAddon>
                <InputGroupInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="搜索姓名或邮箱…"
                />
              </InputGroup>
            </div>
            <Button variant="primary" size="sm" onClick={() => setInviteOpen(true)}>
              <UserPlusIcon size={14} weight="bold" />
              <span>邀请成员</span>
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <Table density="comfortable">
            <TableHeader>
              <TableRow>
                <TableHead>成员</TableHead>
                <TableHead>角色</TableHead>
                <TableHead>状态</TableHead>
                <TableHead className="text-end">最近活跃</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((m) => (
                <TableRow key={m.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar hue={m.hue} size="sm"><AvatarFallback>{m.initials}</AvatarFallback></Avatar>
                      <div className="flex flex-col">
                        <span className="font-semibold text-glaze-n900">{m.name}</span>
                        <span className="text-xs text-glaze-n600">{m.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {m.role === 'owner' ? (
                      <HueTag hue="periwinkle">所有者</HueTag>
                    ) : (
                      <div className="w-36">
                        <Select
                          items={ROLE_OPTIONS}
                          value={m.role}
                          onValueChange={(nextRole, eventDetails) => {
                            if (!nextRole) return
                            const typedRole = nextRole as TeamMember['role']
                            const next = members.map((item) =>
                              item.id === m.id ? { ...item, role: typedRole } : item,
                            )
                            if (!setMembers(next, createChangeEventDetails('item-press', eventDetails.event))) return
                            if (onRoleChange) {
                              onRoleChange(m.id, typedRole)
                            } else {
                              const roleLabel =
                                ROLE_OPTIONS.find((o) => o.value === nextRole)?.label ?? nextRole
                              toast({ title: `已将 ${m.name} 设为${roleLabel}`, status: 'info' })
                            }
                          }}
                        >
                          <SelectTrigger aria-label={`${m.name} 的角色`} size="sm">
                            <SelectValue placeholder="请选择" />
                          </SelectTrigger>
                          <SelectContent>
                            {ROLE_OPTIONS.map((o) => (
                              <SelectItem key={o.value} value={o.value}>
                                {o.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <StatusPill status={m.status} size="sm">{m.statusLabel}</StatusPill>
                  </TableCell>
                  <TableCell className="text-end text-sm leading-5 text-glaze-n600">
                    {m.lastActive}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Tile>

      <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>邀请成员</DialogTitle>
          </DialogHeader>
          <DialogBody>
            <Form form={inviteForm} className="flex flex-col gap-4">
              <inviteForm.Field
                name="name"
                validators={{
                  onChange: ({ value }) => (!value.trim() ? '请填写姓名' : undefined),
                }}
              >
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel required>姓名</FormLabel>
                    <FormControl>
                      <Input
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="如：高翔"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              </inviteForm.Field>

              <inviteForm.Field
                name="email"
                validators={{
                  onChange: ({ value }) =>
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '邮箱格式不正确' : undefined,
                }}
              >
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel required>邮箱</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        placeholder="member@company.com"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              </inviteForm.Field>

              <inviteForm.Field name="role">
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel>角色</FormLabel>
                    <Select
                      items={ROLE_OPTIONS}
                      value={field.state.value}
                      onValueChange={(v) =>
                        field.handleChange((v ?? 'editor') as TeamMember['role'])
                      }
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="请选择" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {ROLE_OPTIONS.map((o) => (
                          <SelectItem key={o.value} value={o.value}>
                            {o.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              </inviteForm.Field>

              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="ghost" onClick={() => setInviteOpen(false)}>
                  取消
                </Button>
                <FormSubmit variant="primary">发送邀请</FormSubmit>
              </div>
            </Form>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </section>
  )
}
