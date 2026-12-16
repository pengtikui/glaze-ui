import * as React from 'react'
import {
  CreditCard,
  Key,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Trash,
  UsersThree,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { PricingComparisonBlock } from '@/components/blocks/pricing-comparison-block'
import { SettingsAccountBlock } from '@/components/blocks/settings-account-block'
import { TeamMembersBlock } from '@/components/blocks/team-members-block'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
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

type SectionKey = 'account' | 'team' | 'billing' | 'keys'

interface ApiKeyRow {
  id: string
  name: string
  prefix: string
  scope: string
  lastUsed: string
}

const INITIAL_KEYS: ApiKeyRow[] = [
  { id: 'k1', name: 'Production CI', prefix: 'yf_live_98f1…a4c2', scope: '读写', lastUsed: '3 分钟前' },
  { id: 'k2', name: 'Data Sync Bot', prefix: 'yf_live_42d0…7e19', scope: '只读', lastUsed: '2 小时前' },
  { id: 'k3', name: 'Staging Preview Worker', prefix: 'yf_test_11b7…3f08', scope: '只读', lastUsed: '昨天' },
]

export function SettingsPortalPage() {
  const toast = useToast()
  const [section, setSection] = React.useState<SectionKey>('account')
  const [keys, setKeys] = React.useState<ApiKeyRow[]>(INITIAL_KEYS)
  const [newKeyOpen, setNewKeyOpen] = React.useState(false)
  const [newKeyName, setNewKeyName] = React.useState('')
  const [revokeTarget, setRevokeTarget] = React.useState<ApiKeyRow | null>(null)

  const navItems: { id: SectionKey; label: string; icon: React.ComponentType<{ size?: number; weight?: 'regular' | 'fill' }> }[] = [
    { id: 'account', label: '账户', icon: SlidersHorizontal },
    { id: 'team', label: '成员', icon: UsersThree },
    { id: 'billing', label: '账单', icon: CreditCard },
    { id: 'keys', label: 'API 密钥', icon: Key },
  ]

  const createKey = () => {
    if (!newKeyName.trim()) return
    const rand = Math.random().toString(16).slice(2, 6)
    const next: ApiKeyRow = {
      id: `k-${Date.now()}`,
      name: newKeyName.trim(),
      prefix: `yf_live_${rand}…9c0e`,
      scope: '读写',
      lastUsed: '未使用',
    }
    setKeys((prev) => [next, ...prev])
    setNewKeyName('')
    setNewKeyOpen(false)
    toast({ title: '密钥已创建', description: `${next.name} (${next.prefix})`, status: 'normal' })
  }

  return (
    <div className="min-h-screen bg-glaze-canvas text-glaze-n900">
      <div className="mx-auto flex max-w-312 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-10">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="m-0 font-glaze-display text-[32px] leading-[36px] font-extrabold tracking-[-0.02em] text-glaze-sky-900 sm:text-[38px] sm:leading-[46px]">
            设置
          </h1>
          <StatusPill status="normal">专业版 · 计费正常</StatusPill>
        </header>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <Tile tone="white" className="min-h-0 justify-start gap-2 p-3">
              {navItems.map((item) => {
                const Icon = item.icon
                const active = section === item.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSection(item.id)}
                    className={cn(
                      'flex w-full cursor-pointer items-center gap-3 rounded-inner border-0 px-4 py-3 text-left transition-colors',
                      active
                        ? 'bg-glaze-sky-900 text-glaze-on-inverse'
                        : 'bg-transparent text-glaze-n900 hover:bg-glaze-n25',
                    )}
                  >
                    <Icon size={18} weight={active ? 'fill' : 'regular'} />
                    <span className="min-w-0 truncate text-[14px] leading-[20px] font-semibold">{item.label}</span>
                  </button>
                )
              })}
            </Tile>
          </aside>

          <main className="lg:col-span-9">
            {section === 'account' && <SettingsAccountBlock />}
            {section === 'team' && <TeamMembersBlock />}
            {section === 'billing' && <PricingComparisonBlock />}
            {section === 'keys' && (
              <Tile tone="white" className="gap-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="m-0 font-glaze-display text-[22px] leading-[28px] font-extrabold text-glaze-sky-900">
                    API 密钥
                  </h2>
                  <Button variant="primary" size="sm" onClick={() => setNewKeyOpen(true)}>
                    <Plus size={14} weight="bold" />
                    <span>新建密钥</span>
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>名称</TableHead>
                        <TableHead>密钥</TableHead>
                        <TableHead>权限</TableHead>
                        <TableHead>最近使用</TableHead>
                        <TableHead className="text-right">操作</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {keys.map((k) => (
                        <TableRow key={k.id}>
                          <TableCell className="font-semibold text-glaze-n900">{k.name}</TableCell>
                          <TableCell>
                            <code className="rounded-full bg-glaze-n25 px-2.5 py-0.5 font-glaze-mono text-[12px] leading-[16px] text-glaze-sky-900">
                              {k.prefix}
                            </code>
                          </TableCell>
                          <TableCell>
                            <HueTag hue={k.scope === '读写' ? 'periwinkle' : 'mint'} size="xs">
                              {k.scope}
                            </HueTag>
                          </TableCell>
                          <TableCell className="text-[14px] leading-[20px] text-glaze-n600">{k.lastUsed}</TableCell>
                          <TableCell className="text-right">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setRevokeTarget(k)}
                            >
                              <Trash size={14} className="text-glaze-coral-700" />
                              <span>吊销</span>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="flex items-center gap-2.5 rounded-inner bg-glaze-mint-100 px-4 py-3 text-[14px] leading-[20px] text-glaze-mint-900">
                  <ShieldCheck size={18} weight="fill" />
                  <span>已启用 IP 白名单 · 每 90 天提醒轮换</span>
                </div>
              </Tile>
            )}
          </main>
        </div>
      </div>

      <Dialog open={newKeyOpen} onOpenChange={setNewKeyOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>新建密钥</DialogTitle>
          </DialogHeader>
          <DialogBody className="flex flex-col gap-4">
            <Input
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              placeholder="密钥名称，如 GitHub Actions"
            />
            <div className="flex justify-end gap-2">
              <Button variant="ghost" onClick={() => setNewKeyOpen(false)}>
                取消
              </Button>
              <Button variant="primary" disabled={!newKeyName.trim()} onClick={createKey}>
                创建
              </Button>
            </div>
          </DialogBody>
        </DialogContent>
      </Dialog>

      <AlertDialog
        open={Boolean(revokeTarget)}
        onOpenChange={(open) => !open && setRevokeTarget(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>吊销这个密钥？</AlertDialogTitle>
            <AlertDialogDescription>
              {revokeTarget
                ? `${revokeTarget.name}（${revokeTarget.prefix}）吊销后立即失效，无法恢复。`
                : ''}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>取消</AlertDialogCancel>
            <AlertDialogAction
              variant="danger"
              onClick={() => {
                if (!revokeTarget) return
                setKeys((prev) => prev.filter((k) => k.id !== revokeTarget.id))
                toast({ title: `已吊销 ${revokeTarget.name}`, status: 'warning' })
              }}
            >
              吊销
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
