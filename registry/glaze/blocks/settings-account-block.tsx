import * as React from 'react'
import { cn } from 'cn'
import { QuickSettingsCard, type QuickSettingItem } from '@/components/cards/quick-settings-card'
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
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'
import {
  isValidPhoneNumber,
  PhoneField,
  PhoneFieldCountry,
  PhoneFieldInput,
} from '@/components/ui/phone-field'
import { QrCode } from '@/components/ui/qr-code'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import {
  createChangeEventDetails,
  useControllableState,
  type ChangeEventDetails,
} from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'

export interface SettingsAccountBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Subtitle (account email or role summary) */
  subtitle?: string
  /** Initially active settings tab */
  defaultTab?: 'profile' | 'security' | 'notifications'
  /** Initial profile data */
  defaultProfile?: AccountProfile
  /** Time zones offered in the profile form */
  timezones?: AccountTimezone[]
  /** Whether two-factor authentication is on; pass it with onMfaEnabledChange to control it */
  mfaEnabled?: boolean
  /** Whether two-factor authentication is initially on */
  defaultMfaEnabled?: boolean
  /** Called with the next state when two-factor authentication is turned on */
  onMfaEnabledChange?: (enabled: boolean, eventDetails: SettingsAccountBlockChangeEventDetails) => void
  /** Secret for the authenticator app, also shown as a QR code */
  mfaSecret?: string
  /** Service name the authenticator app shows next to the account */
  mfaIssuer?: string
  /** Number of other signed-in devices */
  activeDevicesCount?: number
  /** Notification channel toggles */
  notifications?: QuickSettingItem[]
  /** Called when the profile is saved */
  onSave?: (profile: AccountProfile) => void
  /** Called when two-factor authentication is turned on */
  onEnableMfa?: (code: string) => void
  /** Called when signing out of all other devices is confirmed */
  onSignOutDevices?: () => void
  /** Called when a notification toggle changes */
  onNotificationChange?: (id: string, checked: boolean) => void
}

export type SettingsAccountBlockChangeEventDetails = ChangeEventDetails<'item-press'>

export interface AccountTimezone {
  /** Time zone ID stored on the profile */
  value: string
  /** Name shown in the select */
  label: string
}

export interface AccountProfile {
  /** Full name */
  displayName: string
  /** Email address */
  email: string
  /** Phone number in international form, such as `+8613800138000` */
  phone: string
  /** Time zone ID */
  timezone: string
  /** Bio */
  bio: string
  /** Avatar hue */
  avatarHue?: Hue
}

const DEFAULT_TIMEZONES: AccountTimezone[] = [
  { value: 'Asia/Shanghai', label: 'UTC+8 · 上海 / 北京' },
  { value: 'Asia/Tokyo', label: 'UTC+9 · 东京' },
  { value: 'America/Los_Angeles', label: 'UTC-8 · 旧金山' },
]

const DEFAULT_PROFILE: AccountProfile = {
  displayName: '林知夏',
  email: 'lin@yunfan.io',
  phone: '+8613822186042',
  timezone: 'Asia/Shanghai',
  bio: '前端工程师，负责订单与结算。',
  avatarHue: 'periwinkle',
}

const DEFAULT_NOTIFICATIONS: QuickSettingItem[] = [
  { id: 'n1', label: '告警短信', desc: 'P0 / P1 告警', defaultChecked: true, hue: 'coral' },
  { id: 'n2', label: '经营周报邮件', desc: '每周一 09:00', defaultChecked: true, hue: 'periwinkle' },
  { id: 'n3', label: '新设备登录提醒', desc: '邮件', defaultChecked: true, hue: 'mint' },
  { id: 'n4', label: '产品更新', desc: '新版本发布时', defaultChecked: false, hue: 'sky' },
]

export function SettingsAccountBlock({
  title = '账户设置',
  subtitle,
  defaultTab = 'profile',
  defaultProfile = DEFAULT_PROFILE,
  timezones = DEFAULT_TIMEZONES,
  mfaEnabled: mfaEnabledProp,
  defaultMfaEnabled = false,
  onMfaEnabledChange,
  mfaSecret = 'JBSWY3DPEHPK3PXP',
  mfaIssuer = 'Yunfan',
  activeDevicesCount = 4,
  notifications = DEFAULT_NOTIFICATIONS,
  onSave,
  onEnableMfa,
  onSignOutDevices,
  onNotificationChange,
  className,
  ...props
}: SettingsAccountBlockProps) {
  const toast = useToast()
  const [mfaCode, setMfaCode] = React.useState('')
  const [mfaEnabled, setMfaEnabled] = useControllableState<
    boolean,
    SettingsAccountBlockChangeEventDetails
  >(mfaEnabledProp, defaultMfaEnabled, onMfaEnabledChange)
  const [dangerOpen, setDangerOpen] = React.useState(false)
  const [displayInitial, setDisplayInitial] = React.useState(
    defaultProfile.displayName.slice(0, 1) || '林',
  )

  const profileForm = useForm({
    defaultValues: {
      displayName: defaultProfile.displayName,
      email: defaultProfile.email,
      phone: defaultProfile.phone,
      timezone: defaultProfile.timezone,
      bio: defaultProfile.bio,
    },
    onSubmit: async ({ value }) => {
      const saved: AccountProfile = {
        ...value,
        avatarHue: defaultProfile.avatarHue,
      }
      setDisplayInitial(value.displayName.slice(0, 1) || displayInitial)
      if (onSave) {
        onSave(saved)
      } else {
        toast({
          title: '资料已保存',
          description: `${value.displayName} · ${value.timezone}`,
          status: 'normal',
        })
      }
    },
  })

  return (
    <section
      data-slot="settings-account-block"
      className={cn('w-full', className)}
      {...props}
    >
      <Tile tone="white" className="gap-6 p-7">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Avatar hue={defaultProfile.avatarHue ?? 'periwinkle'} size="lg">
              <AvatarFallback>{displayInitial}</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="m-0 font-glaze-display text-xl font-semibold text-glaze-sky-900">
                {title}
              </h2>
              {subtitle && (
                <p className="m-0 mt-0.5 text-sm leading-5 text-glaze-n600">{subtitle}</p>
              )}
            </div>
          </div>
          <StatusPill status={mfaEnabled ? 'normal' : 'warning'}>
            {mfaEnabled ? '两步验证已开启' : '未开启两步验证'}
          </StatusPill>
        </div>

        <Tabs defaultValue={defaultTab}>
          <TabsList>
            <TabsTrigger value="profile">个人资料</TabsTrigger>
            <TabsTrigger value="security">安全</TabsTrigger>
            <TabsTrigger value="notifications">通知</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="pt-4">
            <Form form={profileForm} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <profileForm.Field
                  name="displayName"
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
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                </profileForm.Field>

                <profileForm.Field
                  name="email"
                  validators={{
                    onBlur: ({ value }) => (!/^\S+@\S+\.\S+$/.test(value) ? '请填写有效的邮箱' : undefined),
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
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                </profileForm.Field>

                <profileForm.Field
                  name="phone"
                  validators={{
                    onBlur: ({ value }) => (value && !isValidPhoneNumber(value) ? '请填写完整的手机号' : undefined),
                  }}
                >
                  {(field) => (
                    <FormItem field={field}>
                      <FormLabel>手机号</FormLabel>
                      <PhoneField
                        value={field.state.value}
                        onValueChange={(phone) => field.handleChange(phone)}
                      >
                        <PhoneFieldCountry />
                        <FormControl>
                          <PhoneFieldInput onBlur={field.handleBlur} />
                        </FormControl>
                      </PhoneField>
                      <FormMessage />
                    </FormItem>
                  )}
                </profileForm.Field>

                <profileForm.Field name="timezone">
                  {(field) => (
                    <FormItem field={field}>
                      <FormLabel>时区</FormLabel>
                      <Select
                        items={timezones}
                        value={field.state.value}
                        onValueChange={(v) => field.handleChange(v ?? field.state.value)}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="请选择" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {timezones.map((o) => (
                            <SelectItem key={o.value} value={o.value}>
                              {o.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </FormItem>
                  )}
                </profileForm.Field>
              </div>

              <profileForm.Field name="bio">
                {(field) => (
                  <FormItem field={field}>
                    <FormLabel>简介</FormLabel>
                    <FormControl>
                      <Textarea
                        rows={3}
                        value={field.state.value}
                        onChange={(e) => field.handleChange(e.target.value)}
                      />
                    </FormControl>
                  </FormItem>
                )}
              </profileForm.Field>

              <div className="flex justify-end">
                <FormSubmit variant="primary">保存</FormSubmit>
              </div>
            </Form>
          </TabsContent>

          <TabsContent value="security" className="flex flex-col gap-5 pt-4">
            <div className="flex flex-col gap-3 rounded-inner bg-glaze-n25 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-base leading-6 font-semibold text-glaze-n900">
                  两步验证
                </span>
                <StatusPill status={mfaEnabled ? 'normal' : 'info'} size="sm">
                  {mfaEnabled ? '已开启' : '未开启'}
                </StatusPill>
              </div>
              {!mfaEnabled && (
                <div className="flex flex-wrap items-center gap-5">
                  <QrCode
                    value={`otpauth://totp/${encodeURIComponent(defaultProfile.email)}?secret=${mfaSecret}&issuer=${encodeURIComponent(mfaIssuer)}`}
                    aria-label="验证器 App 绑定码"
                  />
                  <div className="flex min-w-0 flex-col gap-3">
                    <div className="flex flex-col gap-1">
                      <p className="m-0 text-sm text-glaze-n700">用验证器 App 扫码，再填写 6 位验证码</p>
                      <div className="flex items-center gap-1">
                        <code className="font-glaze-mono text-xs text-glaze-n600">
                          {mfaSecret.replace(/(.{4})(?=.)/g, '$1 ')}
                        </code>
                        <CopyButton value={mfaSecret} size="icon" variant="ghost" aria-label="复制密钥" className="size-7" />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <OTPField length={6} surface="white" value={mfaCode} onValueChange={setMfaCode}>
                        <OTPFieldInput />
                        <OTPFieldInput />
                        <OTPFieldInput />
                        <OTPFieldSeparator />
                        <OTPFieldInput />
                        <OTPFieldInput />
                        <OTPFieldInput />
                      </OTPField>
                      <Button
                        variant="primary"
                        size="sm"
                        disabled={mfaCode.length < 6}
                        onClick={(event) => {
                          const code = mfaCode
                          if (!setMfaEnabled(true, createChangeEventDetails('item-press', event))) return
                          setMfaCode('')
                          if (onEnableMfa) onEnableMfa(code)
                          else toast({ title: '两步验证已开启', status: 'normal' })
                        }}
                      >
                        开启
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-inner bg-glaze-coral-50 p-5">
              <div>
                <div className="font-glaze-display text-base leading-6 font-semibold text-glaze-coral-700">
                  其他设备
                </div>
                <div className="mt-0.5 text-sm leading-5 text-glaze-coral-700/80">
                  {activeDevicesCount} 台设备已登录
                </div>
              </div>
              <Button variant="danger" size="sm" onClick={() => setDangerOpen(true)}>
                全部下线
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="notifications" className="pt-4">
            <QuickSettingsCard
              tone="sky"
              title="通知方式"
              className="min-h-0"
              settings={notifications}
              onCheckedChange={onNotificationChange}
            />
          </TabsContent>
        </Tabs>

        <AlertDialog open={dangerOpen} onOpenChange={setDangerOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>让其他设备全部下线？</AlertDialogTitle>
              <AlertDialogDescription>这些设备需要重新登录。</AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>取消</AlertDialogCancel>
              <AlertDialogAction
                variant="danger"
                onClick={() => {
                  if (onSignOutDevices) onSignOutDevices()
                  else toast({ title: `${activeDevicesCount} 台设备已下线`, status: 'warning' })
                }}
              >
                全部下线
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </Tile>
    </section>
  )
}
