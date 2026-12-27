import * as React from 'react'
import { EnvelopeSimpleIcon, KeyIcon, LockKeyIcon, ShieldCheckIcon, SparkleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'
import {
  PasswordField,
  PasswordFieldCapsLock,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'

export interface AuthLoginBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Sign-in form title */
  title?: string
  /** Brand subtitle on the left */
  subtitle?: string
  /** Brand name on the left */
  brandName?: string
  /** Brand headline on the left */
  headline?: string
  /** Status label text on the left */
  statusLabel?: string
  /** Brand metrics on the left */
  highlights?: AuthLoginHighlight[]
  /** Default sign-in method */
  defaultMode?: 'password' | 'otp'
  /** Email address prefilled by default */
  defaultEmail?: string
  /** Called with what the user entered once the form passes validation */
  onSuccess?: (payload: AuthLoginPayload) => void
  /** Called when the get verification code button is clicked */
  onSendOtp?: (email: string) => void
  /** Called when forgot password is clicked */
  onForgotPassword?: (email: string) => void
  /** Called when Passkey sign-in is clicked */
  onPasskeyLogin?: () => void
}

export interface AuthLoginPayload {
  /** Sign-in method in use when the form was submitted */
  mode: 'password' | 'otp'
  email: string
  /** Password the user typed; empty when signing in with a code */
  password: string
  /** Six-digit verification code; empty when signing in with a password */
  code: string
  /** Whether staying signed in for 30 days is checked */
  remember: boolean
}

export interface AuthLoginHighlight {
  /** Metric name */
  label: string
  /** Metric value */
  value: string
}

const DEFAULT_HIGHLIGHTS: AuthLoginHighlight[] = [
  { label: '可用性', value: '99.99%' },
  { label: '端到端加密', value: 'AES-256' },
]

export function AuthLoginBlock({
  title = '登录',
  subtitle,
  brandName = '云帆科技',
  headline = '欢迎回来',
  statusLabel = 'SSO 就绪',
  highlights = DEFAULT_HIGHLIGHTS,
  defaultMode = 'password',
  defaultEmail = 'alex@yunfan.io',
  onSuccess,
  onSendOtp,
  onForgotPassword,
  onPasskeyLogin,
  className,
  ...props
}: AuthLoginBlockProps) {
  const toast = useToast()
  const passwordId = React.useId()
  const [mode, setMode] = React.useState<'password' | 'otp'>(defaultMode)
  const [otpValue, setOtpValue] = React.useState('')
  const [remember, setRemember] = React.useState(true)

  const form = useForm({
    defaultValues: {
      email: defaultEmail,
      password: '',
    },
    onSubmit: async ({ value }) => {
      if (mode === 'otp' && otpValue.length < 6) {
        toast({ title: '请输入 6 位验证码', status: 'warning' })
        return
      }
      toast({
        title: '登录成功',
        description: value.email,
        status: 'normal',
      })
      onSuccess?.({
        mode,
        email: value.email,
        password: mode === 'password' ? value.password : '',
        code: mode === 'otp' ? otpValue : '',
        remember,
      })
    },
  })

  return (
    <section
      data-slot="auth-login-block"
      className={cn('grid grid-cols-1 gap-4 lg:grid-cols-12', className)}
      {...props}
    >
      <Tile
        tone="sky-dark"
        className="min-w-0 justify-between gap-8 p-8 lg:col-span-5"
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-glaze-display text-base leading-6 font-semibold text-glaze-n0">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-icon bg-glaze-n0/15">
              <SparkleIcon size={16} weight="fill" />
            </span>
            {brandName}
          </span>
          <StatusPill status="normal" size="sm">{statusLabel}</StatusPill>
        </div>

        <div className="flex flex-col gap-3">
          <h2 className="m-0 font-glaze-display text-3xl leading-9 font-bold text-glaze-n0">
            {headline}
          </h2>
          {subtitle && (
            <p className="m-0 text-base leading-6 text-glaze-n0/75">
              {subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {highlights.map((item) => (
            <div key={item.label} className="rounded-inner bg-glaze-n0/10 p-3.5">
              <div className="text-xs leading-4 font-medium text-glaze-n0/65">{item.label}</div>
              <div className="mt-1 font-glaze-display text-xl leading-7 font-semibold text-glaze-n0 tabular-nums">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </Tile>

      <Tile
        tone="white"
        className="min-w-0 justify-between gap-6 p-8 lg:col-span-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="m-0 font-glaze-display text-xl font-semibold text-glaze-sky-900">
            {title}
          </h3>
          <SegmentedControl
            size="sm"
            value={mode}
            onValueChange={setMode}
            options={[
              { value: 'password', label: '密码' },
              { value: 'otp', label: '验证码' },
            ]}
          />
        </div>

        <Form form={form} className="flex flex-col gap-4">
          <form.Field
            name="email"
            validators={{
              onChange: ({ value }) =>
                !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '邮箱格式不正确' : undefined,
            }}
          >
            {(field) => (
              <FormItem field={field}>
                <FormLabel required>企业邮箱</FormLabel>
                <InputGroup>
                  <InputGroupAddon>
                    <EnvelopeSimpleIcon size={16} />
                  </InputGroupAddon>
                  <FormControl>
                    <InputGroupInput
                      type="email"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder="name@company.com"
                    />
                  </FormControl>
                </InputGroup>
                <FormMessage />
              </FormItem>
            )}
          </form.Field>

          {mode === 'password' ? (
            <form.Field
              name="password"
              validators={{
                onChange: ({ value }) =>
                  value.length < 6 ? '密码至少 6 位' : undefined,
              }}
            >
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required htmlFor={passwordId}>密码</FormLabel>
                  <PasswordField id={passwordId}>
                    <PasswordFieldGroup>
                      <InputGroupAddon>
                        <LockKeyIcon size={16} />
                      </InputGroupAddon>
                      <FormControl>
                        <PasswordFieldInput
                          id={passwordId}
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onValueChange={(value) => field.handleChange(value)}
                          placeholder="至少 6 位"
                        />
                      </FormControl>
                      <PasswordFieldToggle />
                    </PasswordFieldGroup>
                    <PasswordFieldCapsLock />
                  </PasswordField>
                  <FormMessage />
                </FormItem>
              )}
            </form.Field>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <span className="text-sm leading-5 font-medium text-glaze-n900">
                  验证码
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const email = form.getFieldValue('email')
                    if (onSendOtp) {
                      onSendOtp(email)
                    } else {
                      setOtpValue('248910')
                      toast({ title: '验证码已发送', status: 'info' })
                    }
                  }}
                  className="cursor-pointer border-0 bg-transparent p-0 text-xs font-medium text-glaze-accent-700 hover:underline"
                >
                  获取验证码
                </button>
              </div>
              <OTPField length={6} value={otpValue} onValueChange={setOtpValue}>
                <OTPFieldInput />
                <OTPFieldInput />
                <OTPFieldInput />
                <OTPFieldSeparator />
                <OTPFieldInput />
                <OTPFieldInput />
                <OTPFieldInput />
              </OTPField>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none">
              <Checkbox aria-label="30 天内免登录" checked={remember} onCheckedChange={setRemember} />
              30 天内免登录
            </label>
            <button
              type="button"
              onClick={() => {
                const email = form.getFieldValue('email')
                if (onForgotPassword) onForgotPassword(email)
                else toast({ title: '重置链接已发到邮箱', status: 'info' })
              }}
              className="cursor-pointer border-0 bg-transparent p-0 text-sm leading-5 font-medium text-glaze-accent-700 hover:underline"
            >
              忘记密码？
            </button>
          </div>

          <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
            <FormSubmit variant="primary" className="sm:flex-1">
              <ShieldCheckIcon size={16} weight="bold" />
              <span>登录</span>
            </FormSubmit>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                if (onPasskeyLogin) onPasskeyLogin()
                else toast({ title: '请在设备上确认 Passkey', status: 'info' })
              }}
            >
              <KeyIcon size={16} weight="bold" />
              <span>Passkey 登录</span>
            </Button>
          </div>
        </Form>
      </Tile>
    </section>
  )
}
