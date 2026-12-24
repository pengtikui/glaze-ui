import * as React from 'react'
import { ShieldCheckIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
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
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'

export type RolesPermissionsBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface RoleDefinition {
  /** Unique role ID */
  id: string
  /** Role name */
  name: string
  /** Number of members in the role */
  members: number
  /** Tag hue */
  hue: Hue
}

export interface PermissionItem {
  /** Permission key */
  key: string
  /** Permission display name */
  label: string
  /** Permission scope ID */
  scope: string
}

export interface PermissionGroup {
  /** Group name */
  group: string
  /** Permissions in the group */
  items: PermissionItem[]
}

/** Permission toggle matrix keyed by role ID */
export type PermissionMatrix = Record<string, Record<string, boolean>>

export interface RolesPermissionsBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle; defaults to a role and member summary */
  subtitle?: string
  /** Roles */
  roles?: RoleDefinition[]
  /** Permission groups */
  permissionGroups?: PermissionGroup[]
  /** Saved permission matrix; pass it together with onMatrixChange to control it */
  matrix?: PermissionMatrix
  /** Initial permission matrix, keyed by role ID */
  defaultMatrix?: PermissionMatrix
  /** Called with the next matrix when permission changes are saved */
  onMatrixChange?: (matrix: PermissionMatrix, eventDetails: RolesPermissionsBlockChangeEventDetails) => void
  /** Initially selected role ID */
  defaultRoleId?: string
  /** Called when the current role changes */
  onRoleChange?: (roleId: string) => void
  /** Called when permission changes are saved */
  onSave?: (matrix: PermissionMatrix, changedCount: number) => void
}

const DEFAULT_ROLES: RoleDefinition[] = [
  { id: 'admin', name: '管理员', members: 3, hue: 'periwinkle' },
  { id: 'engineer', name: '研发', members: 14, hue: 'sky' },
  { id: 'ops', name: '运维', members: 6, hue: 'mint' },
  { id: 'viewer', name: '只读访客', members: 9, hue: 'lilac' },
]

const DEFAULT_PERMISSION_GROUPS: PermissionGroup[] = [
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

const DEFAULT_MATRIX: PermissionMatrix = {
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

export function RolesPermissionsBlock({
  title = '角色权限矩阵',
  subtitle,
  roles = DEFAULT_ROLES,
  permissionGroups = DEFAULT_PERMISSION_GROUPS,
  matrix: matrixProp,
  defaultMatrix = DEFAULT_MATRIX,
  onMatrixChange,
  defaultRoleId,
  onRoleChange,
  onSave,
  className,
  ...props
}: RolesPermissionsBlockProps) {
  const toast = useToast()
  const [activeRole, setActiveRole] = React.useState(
    () =>
      defaultRoleId ??
      (roles.some((r) => r.id === 'engineer') ? 'engineer' : (roles[0]?.id ?? '')),
  )
  const [saved, setSaved] = useControllableState<PermissionMatrix, RolesPermissionsBlockChangeEventDetails>(
    matrixProp,
    defaultMatrix,
    onMatrixChange,
  )
  // Switches flipped since the last save, laid over the saved matrix
  const [edits, setEdits] = React.useState<PermissionMatrix>({})
  const draft = React.useMemo(() => {
    const next: PermissionMatrix = { ...saved }
    for (const [roleId, perms] of Object.entries(edits)) next[roleId] = { ...saved[roleId], ...perms }
    return next
  }, [saved, edits])

  const changedCount = React.useMemo(() => {
    let count = 0
    for (const role of roles) {
      const s = saved[role.id] ?? {}
      const d = draft[role.id] ?? {}
      const keys = new Set([...Object.keys(s), ...Object.keys(d)])
      for (const key of keys) {
        if (Boolean(s[key]) !== Boolean(d[key])) count++
      }
    }
    return count
  }, [roles, saved, draft])

  const totalMembers = React.useMemo(
    () => roles.reduce((sum, r) => sum + r.members, 0),
    [roles],
  )
  const roleMeta = roles.find((r) => r.id === activeRole) ?? roles[0]
  const currentRoleId = roleMeta?.id ?? activeRole
  const currentPerms = draft[currentRoleId] ?? {}

  const togglePerm = (key: string, checked: boolean) => {
    if (!currentRoleId) return
    setEdits((prev) => ({
      ...prev,
      [currentRoleId]: { ...(prev[currentRoleId] ?? {}), [key]: checked },
    }))
  }

  return (
    <section
      data-slot="roles-permissions-block"
      className={cn('w-full', className)}
      {...props}
    >
      <Tile size="f" tone="white" className="relative justify-start gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-icon bg-glaze-sky-100 text-glaze-sky-700">
              <ShieldCheckIcon size={18} weight="duotone" />
            </span>
            <div>
              <h3 className="m-0 font-glaze-display text-xl font-semibold">{title}</h3>
              <p className="m-0 text-xs text-glaze-n600">
                {subtitle ?? `${roles.length} 个角色 · ${totalMembers} 名成员`}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {roles.map((role) => (
              <Button
                key={role.id}
                size="sm"
                variant={currentRoleId === role.id ? 'primary' : 'secondary'}
                onClick={() => {
                  setActiveRole(role.id)
                  onRoleChange?.(role.id)
                }}
              >
                <span>{role.name}</span>
                <span className="font-glaze-mono text-2xs opacity-75">{role.members}</span>
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {permissionGroups.map((group) => (
            <div key={group.group} className="flex flex-col gap-2.5 rounded-inner bg-glaze-n25 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-glaze-n900">{group.group}</span>
                <HueTag hue={roleMeta?.hue ?? 'sky'} size="xs">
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
                      <div className="truncate text-sm font-semibold text-glaze-n900">
                        {perm.label}
                      </div>
                      <div className="truncate font-glaze-mono text-2xs text-glaze-n600">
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
              onClick={(event) => {
                if (!setSaved(draft, createChangeEventDetails('item-press', event))) return
                setEdits({})
                onSave?.(draft, changedCount)
                toast({ title: `已保存 ${changedCount} 项权限变更`, status: 'normal' })
              }}
            >
              保存变更
            </Button>
            <ActionBarDismiss onClick={() => setEdits({})}>撤销</ActionBarDismiss>
          </ActionBarActions>
        </ActionBar>
      </Tile>
    </section>
  )
}
