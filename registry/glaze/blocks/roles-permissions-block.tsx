import * as React from 'react'
import { ShieldCheck } from '@phosphor-icons/react'
import {
  ActionBar,
  ActionBarActions,
  ActionBarCount,
  ActionBarDismiss,
} from '@/components/ui/action-bar'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

interface RoleDef {
  id: string
  name: string
  members: number
  hue: Hue
}

const ROLES: RoleDef[] = [
  { id: 'admin', name: '管理员', members: 3, hue: 'periwinkle' },
  { id: 'engineer', name: '研发', members: 14, hue: 'sky' },
  { id: 'ops', name: '运维', members: 6, hue: 'mint' },
  { id: 'viewer', name: '只读访客', members: 9, hue: 'lilac' },
]

interface PermissionGroup {
  group: string
  items: { key: string; label: string; scope: string }[]
}

const PERMISSION_GROUPS: PermissionGroup[] = [
  {
    group: '项目与发布',
    items: [
      { key: 'deploy:staging', label: '预发部署', scope: 'staging.*' },
      { key: 'deploy:prod', label: '生产发布与回滚', scope: 'prod.release' },
      { key: 'flags:edit', label: '修改灰度开关', scope: 'flags.write' },
    ],
  },
  {
    group: '数据与账单',
    items: [
      { key: 'data:export', label: '导出报表与日志', scope: 'data.export' },
      { key: 'billing:manage', label: '管理订阅与发票', scope: 'billing.*' },
    ],
  },
  {
    group: '安全与审计',
    items: [
      { key: 'keys:rotate', label: '签发与吊销密钥', scope: 'apikey.write' },
      { key: 'audit:read', label: '查看审计日志', scope: 'audit.read' },
    ],
  },
]

const INITIAL_MATRIX: Record<string, Record<string, boolean>> = {
  admin: {
    'deploy:staging': true,
    'deploy:prod': true,
    'flags:edit': true,
    'data:export': true,
    'billing:manage': true,
    'keys:rotate': true,
    'audit:read': true,
  },
  engineer: {
    'deploy:staging': true,
    'deploy:prod': false,
    'flags:edit': true,
    'data:export': true,
    'billing:manage': false,
    'keys:rotate': false,
    'audit:read': true,
  },
  ops: {
    'deploy:staging': true,
    'deploy:prod': true,
    'flags:edit': true,
    'data:export': false,
    'billing:manage': false,
    'keys:rotate': true,
    'audit:read': true,
  },
  viewer: {
    'deploy:staging': false,
    'deploy:prod': false,
    'flags:edit': false,
    'data:export': false,
    'billing:manage': false,
    'keys:rotate': false,
    'audit:read': true,
  },
}

export function RolesPermissionsBlock() {
  const toast = useToast()
  const [activeRole, setActiveRole] = React.useState('engineer')
  const [saved, setSaved] = React.useState(INITIAL_MATRIX)
  const [draft, setDraft] = React.useState(INITIAL_MATRIX)

  const changedCount = React.useMemo(() => {
    let count = 0
    for (const role of ROLES) {
      const s = saved[role.id] ?? {}
      const d = draft[role.id] ?? {}
      for (const key of Object.keys(d)) {
        if (s[key] !== d[key]) count++
      }
    }
    return count
  }, [saved, draft])

  const roleMeta = ROLES.find((r) => r.id === activeRole) ?? ROLES[0]!
  const currentPerms = draft[activeRole] ?? {}

  const togglePerm = (key: string, checked: boolean) => {
    setDraft((prev) => ({
      ...prev,
      [activeRole]: { ...(prev[activeRole] ?? {}), [key]: checked },
    }))
  }

  return (
    <Tile size="f" tone="white" className="relative justify-start gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-icon bg-glaze-sky-100 text-glaze-sky-700">
            <ShieldCheck size={18} weight="duotone" />
          </span>
          <div>
            <h3 className="m-0 font-glaze-display text-[19px] font-semibold">角色权限矩阵</h3>
            <p className="m-0 text-[12px] text-glaze-n600">
              {ROLES.length} 个角色 · 32 名成员
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {ROLES.map((role) => (
            <Button
              key={role.id}
              size="sm"
              variant={activeRole === role.id ? 'primary' : 'secondary'}
              onClick={() => setActiveRole(role.id)}
            >
              <span>{role.name}</span>
              <span className="font-glaze-mono text-[11px] opacity-75">{role.members}</span>
            </Button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PERMISSION_GROUPS.map((group) => (
          <div key={group.group} className="flex flex-col gap-2.5 rounded-inner bg-glaze-n25 p-4">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-glaze-n900">{group.group}</span>
              <HueTag hue={roleMeta.hue} size="xs">
                {group.items.filter((i) => currentPerms[i.key]).length} / {group.items.length}
              </HueTag>
            </div>
            <div className="flex flex-col gap-2">
              {group.items.map((perm) => (
                <label
                  key={perm.key}
                  className="flex cursor-pointer items-center justify-between gap-2 rounded-control bg-glaze-n0 px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-semibold text-glaze-n900">
                      {perm.label}
                    </div>
                    <div className="truncate font-glaze-mono text-[11px] text-glaze-n500">
                      {perm.scope}
                    </div>
                  </div>
                  <Switch
                    checked={Boolean(currentPerms[perm.key])}
                    onCheckedChange={(checked) => togglePerm(perm.key, checked)}
                    aria-label={perm.label}
                  />
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>

      <ActionBar position="floating" scope="container" open={changedCount > 0}>
        <ActionBarCount count={changedCount}>已修改 {changedCount} 项权限</ActionBarCount>
        <ActionBarActions>
          <Button
            size="sm"
            variant="dark-surface"
            onClick={() => {
              setSaved(draft)
              toast({ title: `已保存 ${changedCount} 项权限变更`, status: 'normal' })
            }}
          >
            保存变更
          </Button>
          <ActionBarDismiss onClick={() => setDraft(saved)}>撤销</ActionBarDismiss>
        </ActionBarActions>
      </ActionBar>
    </Tile>
  )
}
