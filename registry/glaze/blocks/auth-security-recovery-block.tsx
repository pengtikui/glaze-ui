import * as React from 'react'
import {
  CopyIcon,
  DesktopIcon,
  DeviceMobileIcon,
  FingerprintIcon,
  KeyIcon,
  LaptopIcon,
  LockKeyIcon,
  PlusIcon,
  ShieldCheckIcon,
  SignOutIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { OtpVerifyCard } from '@/components/cards/otp-verify-card'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import { HueTag } from '@/components/ui/hue-tag'
import { Input, InputGroupAddon } from '@/components/ui/input'
import {
  PasswordField,
  PasswordFieldCapsLock,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'
import { RollingNumber } from '@/components/ui/rolling-number'
import { StatusPill } from '@/components/ui/status-pill'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'

export type AuthSecurityRecoveryBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'keyboard'>

export interface AuthSecurityRecoveryBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Optional subtitle (account or status info) */
  subtitle?: string
  /** Email of the protected account */
  accountEmail?: string
  /** Sample two-step verification code */
  expectedOtp?: string
  /** Security tab active by default */
  defaultTab?: 'password' | 'passkeys'
  /** Bound passkeys; pass it together with onPasskeysChange to control the list */
  passkeys?: SecurityPasskeyItem[]
  /** Passkeys the block starts with when it manages the list itself */
  defaultPasskeys?: SecurityPasskeyItem[]
  /** Called with the next list when a passkey is added or removed */
  onPasskeysChange?: (passkeys: SecurityPasskeyItem[], eventDetails: AuthSecurityRecoveryBlockChangeEventDetails) => void
  /** Signed-in devices; pass it together with onSessionsChange to control the list */
  sessions?: SecuritySessionItem[]
  /** Device sessions the block starts with when it manages the list itself */
  defaultSessions?: SecuritySessionItem[]
  /** Called with the next list when one session or all other sessions are signed out */
  onSessionsChange?: (sessions: SecuritySessionItem[], eventDetails: AuthSecurityRecoveryBlockChangeEventDetails) => void
  /** Recovery codes; pass it together with onRecoveryCodesChange to control them */
  recoveryCodes?: string[]
  /** Recovery codes the block starts with when it manages them itself */
  defaultRecoveryCodes?: string[]
  /** Called with the new codes when they are regenerated */
  onRecoveryCodesChange?: (recoveryCodes: string[], eventDetails: AuthSecurityRecoveryBlockChangeEventDetails) => void
  /** Called with the code and whether it matched when the verification check completes */
  onVerify?: (code: string, ok: boolean) => void
  /** Called with the new password when the reset form passes its checks */
  onResetPassword?: (password: string) => void
  /** Called with the account email when a reset link is requested */
  onSendResetLink?: (email: string) => void
  /** Called with the session id for each session that is signed out */
  onRevokeSession?: (sessionId: string) => void
}

export interface SecurityPasskeyItem {
  /** Unique credential ID */
  id: string
  /** Device or key name */
  name: string
  /** Platform and sync method */
  platform: string
  /** Last used time */
  lastUsed: string
  /** Date added */
  createdAt: string
}

export interface SecuritySessionItem {
  /** Unique session ID */
  id: string
  /** Device name */
  device: string
  /** Device type */
  deviceType: 'desktop' | 'laptop' | 'mobile'
  /** Browser or client */
  client: string
  /** Sign-in city and IP */
  location: string
  /** Last active time */
  lastActive: string
  /** Whether this is the current session */
  current?: boolean
}

const DEFAULT_PASSKEYS: SecurityPasskeyItem[] = [
  {
    id: 'pk-1',
    name: 'MacBook Pro · 触控 ID',
    platform: 'iCloud 钥匙串',
    lastUsed: '12 分钟前',
    createdAt: '2026-03-18',
  },
  {
    id: 'pk-2',
    name: 'iPhone 16 Pro · 面容 ID',
    platform: 'iCloud 钥匙串',
    lastUsed: '昨天 21:40',
    createdAt: '2026-04-02',
  },
  {
    id: 'pk-3',
    name: 'YubiKey 5C NFC',
    platform: '硬件安全密钥',
    lastUsed: '14 天前',
    createdAt: '2026-01-09',
  },
]

const DEFAULT_SESSIONS: SecuritySessionItem[] = [
  {
    id: 'sess-1',
    device: 'macOS · MacBook Pro 14"',
    deviceType: 'laptop',
    client: 'Chrome 134',
    location: '上海 · 101.88.24.19',
    lastActive: '当前在线',
    current: true,
  },
  {
    id: 'sess-2',
    device: 'iOS · iPhone 16 Pro',
    deviceType: 'mobile',
    client: '星澜 App 4.8',
    location: '上海 · 116.231.9.42',
    lastActive: '8 分钟前',
  },
  {
    id: 'sess-3',
    device: 'Windows 11 · 办公主机',
    deviceType: 'desktop',
    client: 'Edge 134',
    location: '杭州 · 115.192.48.77',
    lastActive: '3 小时前',
  },
  {
    id: 'sess-4',
    device: 'macOS · Mac Studio',
    deviceType: 'desktop',
    client: 'Safari 18.4',
    location: '深圳 · 183.14.92.105',
    lastActive: '2 天前',
  },
]

const DEFAULT_RECOVERY_CODES = ['XL8K-4P92', 'QM3D-7N15', 'RT6V-2H84', 'BW9J-5C31']

export function AuthSecurityRecoveryBlock({
  title = '账号安全与会话恢复',
  subtitle,
  accountEmail = 'lin.zhixia@xinglan.io',
  expectedOtp = '248910',
  defaultTab = 'password',
  passkeys: passkeysProp,
  defaultPasskeys = DEFAULT_PASSKEYS,
  onPasskeysChange,
  sessions: sessionsProp,
  defaultSessions = DEFAULT_SESSIONS,
  onSessionsChange,
  recoveryCodes: recoveryCodesProp,
  defaultRecoveryCodes = DEFAULT_RECOVERY_CODES,
  onRecoveryCodesChange,
  onVerify,
  onResetPassword,
  onSendResetLink,
  onRevokeSession,
  className,
  ...props
}: AuthSecurityRecoveryBlockProps) {
  const toast = useToast()
  const fieldId = React.useId()
  const [otpVerified, setOtpVerified] = React.useState(false)
  const [newPassword, setNewPassword] = React.useState('')
  const [confirmPassword, setConfirmPassword] = React.useState('')
  const [passkeys, setPasskeys] = useControllableState<SecurityPasskeyItem[], AuthSecurityRecoveryBlockChangeEventDetails>(
    passkeysProp,
    defaultPasskeys,
    onPasskeysChange,
  )
  const [newPasskeyName, setNewPasskeyName] = React.useState('')
  const [sessions, setSessions] = useControllableState<SecuritySessionItem[], AuthSecurityRecoveryBlockChangeEventDetails>(
    sessionsProp,
    defaultSessions,
    onSessionsChange,
  )
  const [recoveryCodes, setRecoveryCodes] = useControllableState<string[], AuthSecurityRecoveryBlockChangeEventDetails>(
    recoveryCodesProp,
    defaultRecoveryCodes,
    onRecoveryCodesChange,
  )

  const otherSessionsCount = sessions.filter((s) => !s.current).length
  const securityScore = Math.min(100, 62 + passkeys.length * 10 + (otpVerified ? 8 : 0))

  const handleResetPassword = (e: React.SubmitEvent) => {
    e.preventDefault()
    if (newPassword.length < 8) {
      toast({ title: '新密码至少 8 位', status: 'warning' })
      return
    }
    if (newPassword !== confirmPassword) {
      toast({ title: '两次输入的密码不一致', status: 'error' })
      return
    }
    onResetPassword?.(newPassword)
    setNewPassword('')
    setConfirmPassword('')
    toast({
      title: '密码已更新',
      description: `${accountEmail} 的登录凭证已生效`,
      status: 'normal',
    })
  }

  const handleVerify = (code: string, ok: boolean) => {
    if (ok) {
      setOtpVerified(true)
      toast({ title: '身份校验已通过', status: 'normal' })
    } else {
      toast({ title: '验证码不匹配', description: `示例校验码 ${expectedOtp}`, status: 'error' })
    }
    onVerify?.(code, ok)
  }

  const handleAddPasskey = (reason: 'item-press' | 'keyboard', event: React.SyntheticEvent) => {
    const label = newPasskeyName.trim() || `通行密钥 #${passkeys.length + 1}`
    const item: SecurityPasskeyItem = {
      id: `pk-${Date.now()}`,
      name: label,
      platform: '本机平台认证器',
      lastUsed: '刚刚',
      createdAt: '2026-12-20',
    }
    if (!setPasskeys([item, ...passkeys], createChangeEventDetails(reason, event))) return
    setNewPasskeyName('')
    toast({ title: '通行密钥已绑定', description: label, status: 'normal' })
  }

  const handleRemovePasskey = (id: string, name: string, event: React.SyntheticEvent) => {
    const next = passkeys.filter((item) => item.id !== id)
    if (!setPasskeys(next, createChangeEventDetails('item-press', event))) return
    toast({ title: '已移除通行密钥', description: name, status: 'warning' })
  }

  const handleRevokeSession = (session: SecuritySessionItem, event: React.SyntheticEvent) => {
    const next = sessions.filter((s) => s.id !== session.id)
    if (!setSessions(next, createChangeEventDetails('item-press', event))) return
    toast({ title: '会话已下线', description: session.device, status: 'warning' })
    onRevokeSession?.(session.id)
  }

  const handleRevokeAllOthers = (event: React.SyntheticEvent) => {
    const others = sessions.filter((s) => !s.current)
    if (others.length === 0) return
    const next = sessions.filter((s) => s.current)
    if (!setSessions(next, createChangeEventDetails('item-press', event))) return
    for (const s of others) {
      onRevokeSession?.(s.id)
    }
    toast({ title: `已下线 ${others.length} 台其他设备`, status: 'warning' })
  }

  const handleRegenerateCodes = (event: React.SyntheticEvent) => {
    const next = Array.from({ length: 4 }, (_, idx) => {
      const n = ((Date.now() + idx * 7919) % 8999) + 1000
      return `XL${idx + 2}R-${n}`
    })
    if (!setRecoveryCodes(next, createChangeEventDetails('item-press', event))) return
    toast({ title: '恢复码已重新生成', status: 'info' })
  }

  const renderDeviceIcon = (type: SecuritySessionItem['deviceType']) => {
    if (type === 'mobile') return <DeviceMobileIcon size={16} weight="duotone" />
    if (type === 'laptop') return <LaptopIcon size={16} weight="duotone" />
    return <DesktopIcon size={16} weight="duotone" />
  }

  return (
    <section
      data-slot="auth-security-recovery-block"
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
          <StatusPill status={otpVerified ? 'normal' : 'info'} size="sm">
            {otpVerified ? '本次会话已核验' : accountEmail}
          </StatusPill>
          <Button
            variant="danger"
            size="sm"
            disabled={otherSessionsCount === 0}
            onClick={handleRevokeAllOthers}
          >
            <SignOutIcon size={14} weight="bold" />
            <span>下线其他设备</span>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Tile size="s" tone="mint" className="min-h-34 justify-between">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span>安全评分</span>
            <ShieldCheckIcon size={18} weight="duotone" />
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <RollingNumber value={securityScore} className="font-glaze-display text-4xl font-bold" />
              <span className="text-sm font-semibold opacity-75">/ 100</span>
            </div>
            <div className="mt-1 text-xs opacity-75">
              {otpVerified ? '二次核验已通过' : '建议完成验证码核验'}
            </div>
          </div>
        </Tile>

        <Tile size="s" tone="periwinkle" className="min-h-34 justify-between">
          <div className="flex items-center justify-between text-sm font-semibold">
            <span>通行密钥</span>
            <FingerprintIcon size={18} weight="duotone" />
          </div>
          <div>
            <RollingNumber value={passkeys.length} className="font-glaze-display text-4xl font-bold" />
            <div className="mt-1 text-xs opacity-75">已绑定硬件与生物凭证</div>
          </div>
        </Tile>

        <Tile size="s" tone="sky-dark" className="min-h-34 justify-between">
          <div className="flex items-center justify-between text-sm font-semibold text-glaze-n0">
            <span>活跃设备</span>
            <DesktopIcon size={18} weight="duotone" />
          </div>
          <div>
            <RollingNumber
              value={sessions.length}
              className="font-glaze-display text-4xl font-bold text-glaze-n0"
            />
            <div className="mt-1 text-xs text-glaze-n0/75">
              {otherSessionsCount > 0 ? `${otherSessionsCount} 台其他终端在线` : '仅当前设备在线'}
            </div>
          </div>
        </Tile>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <Tile size="f" tone="white" className="min-h-0 justify-start gap-4 p-6 lg:col-span-7">
          <Tabs defaultValue={defaultTab}>
            <TabsList>
              <TabsTrigger value="password">密码重置</TabsTrigger>
              <TabsTrigger value="passkeys">通行密钥 ({passkeys.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="password" className="pt-4">
              <form onSubmit={handleResetPassword} className="flex flex-col gap-4">
                <label className="flex flex-col gap-1.5">
                  <span className="text-sm font-semibold text-glaze-n900">绑定邮箱</span>
                  <Input value={accountEmail} readOnly className="text-glaze-n600" />
                </label>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`${fieldId}-new-password`}
                      className="text-sm font-semibold text-glaze-n900"
                    >
                      新密码
                    </label>
                    <PasswordField id={`${fieldId}-new-password`}>
                      <PasswordFieldGroup>
                        <InputGroupAddon>
                          <LockKeyIcon size={16} />
                        </InputGroupAddon>
                        <PasswordFieldInput
                          autoComplete="new-password"
                          value={newPassword}
                          onValueChange={setNewPassword}
                          placeholder="至少 8 位字符"
                        />
                        <PasswordFieldToggle />
                      </PasswordFieldGroup>
                      <PasswordFieldCapsLock />
                    </PasswordField>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor={`${fieldId}-confirm-password`}
                      className="text-sm font-semibold text-glaze-n900"
                    >
                      确认新密码
                    </label>
                    <PasswordField id={`${fieldId}-confirm-password`}>
                      <PasswordFieldGroup>
                        <InputGroupAddon>
                          <LockKeyIcon size={16} />
                        </InputGroupAddon>
                        <PasswordFieldInput
                          autoComplete="new-password"
                          value={confirmPassword}
                          onValueChange={setConfirmPassword}
                          placeholder="再次输入新密码"
                        />
                        <PasswordFieldToggle />
                      </PasswordFieldGroup>
                      <PasswordFieldCapsLock />
                    </PasswordField>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      toast({ title: '重置邮件已发送', description: accountEmail, status: 'info' })
                      onSendResetLink?.(accountEmail)
                    }}
                  >
                    发送重置链接
                  </Button>
                  <Button type="submit" variant="primary" size="sm">
                    更新密码
                  </Button>
                </div>
              </form>
            </TabsContent>

            <TabsContent value="passkeys" className="flex flex-col gap-3.5 pt-4">
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  value={newPasskeyName}
                  onChange={(e) => setNewPasskeyName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault()
                      handleAddPasskey('keyboard', e)
                    }
                  }}
                  placeholder="新设备名称，如 iPad Pro · 面容 ID"
                  size="sm"
                  className="flex-1"
                />
                <Button variant="primary" size="sm" onClick={(e) => handleAddPasskey('item-press', e)}>
                  <PlusIcon size={14} weight="bold" />
                  <span>绑定密钥</span>
                </Button>
              </div>

              <div className="flex flex-col gap-2">
                {passkeys.map((pk) => (
                  <div
                    key={pk.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-control bg-glaze-n25 px-3.5 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-icon bg-glaze-periwinkle-100 text-glaze-periwinkle-700">
                        <KeyIcon size={15} weight="duotone" />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-glaze-n900">
                          {pk.name}
                        </div>
                        <div className="text-xs text-glaze-n600">
                          {pk.platform} · 最近使用 {pk.lastUsed}
                        </div>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-glaze-mono text-xs text-glaze-n600 tabular-nums">
                        {pk.createdAt}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`移除 ${pk.name}`}
                        className="h-8 w-8"
                        onClick={(e) => handleRemovePasskey(pk.id, pk.name, e)}
                      >
                        <TrashIcon size={14} />
                      </Button>
                    </div>
                  </div>
                ))}
                {passkeys.length === 0 && (
                  <div className="rounded-control bg-glaze-n25 px-4 py-6 text-center text-sm text-glaze-n600">
                    尚未绑定通行密钥
                  </div>
                )}
              </div>
            </TabsContent>
          </Tabs>
        </Tile>

        <div className="flex flex-col gap-4 lg:col-span-5">
          <OtpVerifyCard
            size="f"
            tone="sky"
            title="动态口令核验"
            subtitle="验证器 App 6 位一次性验证码"
            expectedCode={expectedOtp}
            onVerify={handleVerify}
            className="min-h-0"
          />

          <Tile size="f" tone="white" className="min-h-0 justify-between gap-3 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-glaze-display text-base font-semibold text-glaze-n900">
                应急恢复码
              </span>
              <div className="flex items-center gap-1.5">
                <CopyButton
                  value={recoveryCodes.join('\n')}
                  size="sm"
                  onCopied={() => toast({ title: '已复制 4 组恢复码', status: 'normal' })}
                >
                  <CopyIcon size={14} weight="bold" />
                  复制全部
                </CopyButton>
                <Button variant="ghost" size="sm" onClick={handleRegenerateCodes}>
                  刷新
                </Button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {recoveryCodes.map((code) => (
                <div
                  key={code}
                  className="rounded-control bg-glaze-n25 px-3 py-2 text-center font-glaze-mono text-sm font-semibold text-glaze-n800 tabular-nums"
                >
                  {code}
                </div>
              ))}
            </div>
          </Tile>
        </div>
      </div>

      <Tile size="f" tone="white" className="min-h-0 gap-3 p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-glaze-display text-base font-semibold text-glaze-n900">
              活跃设备会话
            </span>
            <HueTag hue="sky" size="xs">
              {sessions.length} 台设备
            </HueTag>
          </div>
          <span className="text-xs text-glaze-n600">
            异常终端可一键强制下线
          </span>
        </div>

        <Table density="comfortable">
          <TableHeader>
            <TableRow>
              <TableHead>终端设备</TableHead>
              <TableHead>客户端</TableHead>
              <TableHead>登录地点与 IP</TableHead>
              <TableHead>最近活跃</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sessions.map((session) => (
              <TableRow key={session.id}>
                <TableCell>
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-icon bg-glaze-n50 text-glaze-n700">
                      {renderDeviceIcon(session.deviceType)}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-glaze-n900">{session.device}</span>
                      {session.current && (
                        <HueTag hue="mint" size="xs">
                          当前设备
                        </HueTag>
                      )}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="text-glaze-n700">{session.client}</TableCell>
                <TableCell className="font-glaze-mono text-xs text-glaze-n600">
                  {session.location}
                </TableCell>
                <TableCell>
                  <StatusPill status={session.current ? 'normal' : 'info'} size="sm">
                    {session.lastActive}
                  </StatusPill>
                </TableCell>
                <TableCell className="text-right">
                  {session.current ? (
                    <span className="text-xs text-glaze-n600">本机</span>
                  ) : (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => handleRevokeSession(session, e)}
                    >
                      下线
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Tile>
    </section>
  )
}
