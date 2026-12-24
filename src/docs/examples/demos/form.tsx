import * as React from 'react'
import { ArrowDownIcon, ArrowUpIcon, PlusIcon, TrashIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import {
  Form,
  FormControl,
  FormDescription,
  FormErrors,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  FormSubscribe,
  formOptions,
  revalidateLogic,
  useForm,
  useFormContext,
  useFormField,
} from '@/components/ui/form'
import { HueTag } from '@/components/ui/hue-tag'
import {
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
  NumberFieldScrubArea,
  NumberFieldUnit,
} from '@/components/ui/number-field'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Textarea } from '@/components/ui/textarea'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const DEPLOY_REGIONS = [
  { value: 'cn-sh', label: '华东 · 上海' },
  { value: 'ap-sg', label: '亚太 · 新加坡' },
  { value: 'us-w', label: '美西 · 硅谷' },
]

const COMPUTE_PRESET_ITEMS = [
  { value: 'starter', label: '入门版 · 1 副本 / 关闭伸缩' },
  { value: 'pro', label: '专业版 · 3 副本 / 开启伸缩' },
  { value: 'enterprise', label: '企业版 · 8 副本 / 开启伸缩' },
]

function FormHeroDemo() {
  const [msg, setMsg] = React.useState('')
  const form = useForm({
    defaultValues: {
      project: '',
    },
    onSubmit: ({ value }) => {
      setMsg(`已创建项目「${value.project}」`)
    },
  })

  return (
    <Form form={form} className="w-full max-w-sm">
      <form.Field
        name="project"
        validators={{
          onBlur: ({ value }) => {
            if (!value.trim()) return '请输入项目标识'
            if (!/^[a-z0-9-]+$/.test(value)) return '只能用小写字母、数字和连字符'
            return undefined
          },
          onSubmit: ({ value }) => {
            if (!value.trim()) return '请输入项目标识'
            if (!/^[a-z0-9-]+$/.test(value)) return '只能用小写字母、数字和连字符'
            return undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>项目标识</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => {
                  setMsg('')
                  field.handleChange(e.target.value)
                }}
                placeholder="例如 order-console"
              />
            </FormControl>
            <FormDescription>小写字母、数字和连字符</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-3">
        <FormSubmit>创建</FormSubmit>
        {msg && <span className="text-xs font-medium text-glaze-mint-700">{msg}</span>}
      </div>
    </Form>
  )
}

function FormServerErrorsDemo() {
  const [ok, setOk] = React.useState(false)

  const form = useForm({
    defaultValues: {
      username: 'admin',
    },
    validators: {
      onSubmitAsync: async ({ value }) => {
        await new Promise((resolve) => window.setTimeout(resolve, 450))
        if (!value.username.trim()) {
          return {
            fields: {
              username: '请输入管理员账号',
            },
          }
        }
        if (value.username.trim().toLowerCase() === 'admin') {
          return {
            form: '提交失败，请修改用户名后重试',
            fields: {
              username: '「admin」已被占用，请换一个',
            },
          }
        }
        return undefined
      },
    },
    onSubmit: () => {
      setOk(true)
    },
  })

  return (
    <Form form={form} className="w-full max-w-sm">
      <FormErrors />
      <form.Field name="username">
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>管理员账号</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => {
                  setOk(false)
                  field.handleChange(e.target.value)
                }}
                placeholder="用户名"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-3">
        <FormSubmit>提交</FormSubmit>
        {ok && <HueTag hue="mint" size="sm">提交成功</HueTag>}
      </div>
    </Form>
  )
}

function FormCompleteDemo() {
  const [submitted, setSubmitted] = React.useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      service: 'edge-gateway',
      region: 'cn-sh',
      notes: '',
      tls: true,
    },
    onSubmit: ({ value }) => {
      setSubmitted(JSON.stringify(value, null, 0))
    },
  })

  return (
    <Form form={form} className="w-full max-w-md">
      <form.Field
        name="service"
        validators={{
          onChange: ({ value }) => (!value.trim() ? '请填写服务名称' : undefined),
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>服务名称</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="服务名"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <form.Field name="region">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>部署区域</FormLabel>
            <Select
              items={DEPLOY_REGIONS}
              value={field.state.value}
              onValueChange={(val) => val && field.handleChange(val)}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {DEPLOY_REGIONS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormItem>
        )}
      </form.Field>

      <form.Field name="notes">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>备注</FormLabel>
            <FormControl>
              <Textarea
                name={field.name}
                rows={2}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="选填"
              />
            </FormControl>
          </FormItem>
        )}
      </form.Field>

      <form.Field name="tls">
        {(field) => (
          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none">
            <Checkbox
              name={field.name}
              checked={field.state.value}
              onCheckedChange={(checked) => field.handleChange(Boolean(checked))}
            />
            强制使用 HTTPS
          </label>
        )}
      </form.Field>

      <div className="flex items-center gap-2">
        <FormSubmit>创建服务</FormSubmit>
        <FormReset onClick={() => setSubmitted(null)}>重置</FormReset>
        <FormSubscribe selector={(state) => state.isDirty}>
          {(isDirty) =>
            isDirty ? <HueTag hue="sky" size="xs">有未保存更改</HueTag> : null
          }
        </FormSubscribe>
      </div>

      {submitted && (
        <code className="rounded-control bg-glaze-n25 px-3 py-2 font-glaze-mono text-2xs text-glaze-n900">
          {submitted}
        </code>
      )}
    </Form>
  )
}

const RESERVED_SUBDOMAINS = new Set(['api', 'app', 'admin', 'www', 'docs', 'status'])

function FormAsyncDebounceDemo() {
  const [claimed, setClaimed] = React.useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      subdomain: '',
    },
    onSubmit: ({ value }) => {
      setClaimed(`${value.subdomain}.example.com`)
    },
  })

  return (
    <Form form={form} className="w-full max-w-sm">
      <form.Field
        name="subdomain"
        validators={{
          onChange: ({ value }) => {
            if (!value.trim()) return '请输入子域名'
            if (value.length < 3) return '至少需要 3 个字符'
            if (!/^[a-z0-9-]+$/.test(value)) return '只能用小写字母、数字和连字符'
            return undefined
          },
          onChangeAsyncDebounceMs: 400,
          onChangeAsync: async ({ value, signal }) => {
            if (!value || value.length < 3 || !/^[a-z0-9-]+$/.test(value)) return undefined
            await new Promise<void>((resolve, reject) => {
              const timer = window.setTimeout(resolve, 450)
              signal.addEventListener(
                'abort',
                () => {
                  window.clearTimeout(timer)
                  reject(new DOMException('Aborted', 'AbortError'))
                },
                { once: true },
              )
            })
            if (RESERVED_SUBDOMAINS.has(value.toLowerCase())) {
              return `「${value}」已被占用`
            }
            return undefined
          },
        }}
      >
        {(field) => {
          const isAvailable =
            field.state.value.length >= 3 &&
            field.state.meta.isTouched &&
            !field.state.meta.isValidating &&
            field.state.meta.errors.length === 0

          return (
            <FormItem field={field}>
              <FormLabel required>子域名</FormLabel>
              <InputGroup>
                <FormControl>
                  <InputGroupInput
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => {
                      setClaimed(null)
                      field.handleChange(e.target.value)
                    }}
                    placeholder="例如 acme"
                  />
                </FormControl>
                <InputGroupAddon align="inline-end">
                  <InputGroupText className="font-glaze-mono font-normal text-glaze-n500">
                    .example.com
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              <FormMessage validatingText="检查中..." />
              {isAvailable && (
                <span className="text-xs font-medium text-glaze-mint-700">
                  {field.state.value}.example.com 可用
                </span>
              )}
            </FormItem>
          )
        }}
      </form.Field>
      <div className="flex items-center gap-3">
        <FormSubmit disableWhenInvalid>绑定</FormSubmit>
        {claimed && <HueTag hue="mint" size="sm">已绑定 {claimed}</HueTag>}
      </div>
    </Form>
  )
}

function FormLinkedFieldsDemo() {
  const [saved, setSaved] = React.useState(false)

  const form = useForm({
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
    onSubmit: () => {
      setSaved(true)
    },
  })

  return (
    <Form form={form} className="w-full max-w-sm">
      <form.Field
        name="password"
        validators={{
          onChange: ({ value }) => {
            if (!value) return '请输入新密码'
            if (value.length < 8) return '密码长度至少 8 位'
            return undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>新密码</FormLabel>
            <PasswordField>
              <PasswordFieldGroup>
                <FormControl>
                  <PasswordFieldInput
                    autoComplete="new-password"
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => {
                      setSaved(false)
                      field.handleChange(e.target.value)
                    }}
                    placeholder="至少 8 位"
                  />
                </FormControl>
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <form.Field
        name="confirmPassword"
        validators={{
          onChangeListenTo: ['password'],
          onChange: ({ value, fieldApi }) => {
            if (!value) return '请再次输入密码'
            if (value !== fieldApi.form.getFieldValue('password')) {
              return '两次输入的密码不一致'
            }
            return undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>确认密码</FormLabel>
            <PasswordField>
              <PasswordFieldGroup>
                <FormControl>
                  <PasswordFieldInput
                    autoComplete="new-password"
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => {
                      setSaved(false)
                      field.handleChange(e.target.value)
                    }}
                    placeholder="再次输入新密码"
                  />
                </FormControl>
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <div className="flex items-center gap-3">
        <FormSubmit disableWhenInvalid>更新密码</FormSubmit>
        {saved && <HueTag hue="mint" size="sm">密码已更新</HueTag>}
      </div>
    </Form>
  )
}

function FormDynamicArrayDemo() {
  const [output, setOutput] = React.useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      env: [
        { key: 'NODE_ENV', value: 'production' },
        { key: 'LOG_LEVEL', value: 'info' },
      ],
    },
    onSubmit: ({ value }) => {
      setOutput(JSON.stringify(value.env, null, 0))
    },
  })

  return (
    <Form form={form} className="w-full max-w-lg">
      <form.Field name="env" mode="array">
        {(arrayField) => (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-glaze-n900">环境变量</span>
                <HueTag size="xs">
                  {arrayField.state.value.length} 项
                </HueTag>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => arrayField.pushValue({ key: '', value: '' })}
              >
                <PlusIcon size={14} weight="bold" />
                新增变量
              </Button>
            </div>

            {arrayField.state.value.length === 0 ? (
              <div className="rounded-inner bg-glaze-n25 px-4 py-5 text-center text-sm text-glaze-n600">
                暂无环境变量
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {arrayField.state.value.map((_, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-1 items-start gap-2 rounded-inner bg-glaze-n25 p-3 sm:grid-cols-[1fr_1fr_auto]"
                  >
                    <form.Field
                      name={`env[${index}].key`}
                      validators={{
                        onBlur: ({ value }) =>
                          !value.trim()
                            ? '变量名不能为空'
                            : !/^[A-Z_][A-Z0-9_]*$/.test(value)
                              ? '只能用大写字母、数字和下划线'
                              : undefined,
                        onSubmit: ({ value }) =>
                          !value.trim()
                            ? '变量名不能为空'
                            : !/^[A-Z_][A-Z0-9_]*$/.test(value)
                              ? '只能用大写字母、数字和下划线'
                              : undefined,
                      }}
                    >
                      {(subField) => (
                        <FormItem field={subField}>
                          <FormControl>
                            <Input
                              surface="white"
                              size="sm"
                              name={subField.name}
                              value={subField.state.value}
                              onBlur={subField.handleBlur}
                              onChange={(e) => subField.handleChange(e.target.value)}
                              placeholder="KEY_NAME"
                              className="font-glaze-mono"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    </form.Field>

                    <form.Field
                      name={`env[${index}].value`}
                      validators={{
                        onSubmit: ({ value }) => (!value.trim() ? '变量值不能为空' : undefined),
                      }}
                    >
                      {(subField) => (
                        <FormItem field={subField}>
                          <FormControl>
                            <Input
                              surface="white"
                              size="sm"
                              name={subField.name}
                              value={subField.state.value}
                              onBlur={subField.handleBlur}
                              onChange={(e) => subField.handleChange(e.target.value)}
                              placeholder="value"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    </form.Field>

                    <div className="flex items-center gap-1 pt-0.5">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        disabled={index === 0}
                        aria-label="上移"
                        onClick={() => arrayField.swapValues(index, index - 1)}
                      >
                        <ArrowUpIcon size={14} weight="bold" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        disabled={index === arrayField.state.value.length - 1}
                        aria-label="下移"
                        onClick={() => arrayField.swapValues(index, index + 1)}
                      >
                        <ArrowDownIcon size={14} weight="bold" />
                      </Button>
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        className="h-8 w-8 p-0"
                        aria-label="删除"
                        onClick={() => arrayField.removeValue(index)}
                      >
                        <TrashIcon size={14} weight="bold" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </form.Field>

      <div className="flex items-center gap-2">
        <FormSubmit>保存</FormSubmit>
        <FormReset onClick={() => setOutput(null)}>重置</FormReset>
      </div>

      {output && (
        <code className="rounded-control bg-glaze-n25 px-3 py-2 font-glaze-mono text-2xs text-glaze-n900 break-all">
          {output}
        </code>
      )}
    </Form>
  )
}

const COMPUTE_PRESETS: Record<string, { replicas: number; autoScale: boolean }> = {
  starter: { replicas: 1, autoScale: false },
  pro: { replicas: 3, autoScale: true },
  enterprise: { replicas: 8, autoScale: true },
}

function FormNestedListenersDemo() {
  const [result, setResult] = React.useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      compute: {
        preset: 'starter',
        replicas: 1,
        autoScale: false,
      },
      network: {
        host: 'api.example.com',
        port: 8443,
      },
    },
    onSubmit: ({ value }) => {
      setResult(JSON.stringify(value, null, 0))
    },
  })

  return (
    <Form form={form} className="w-full max-w-md">
      <FieldSet>
        <FieldLegend>计算规格</FieldLegend>
        <form.Field
          name="compute.preset"
          listeners={{
            onChange: ({ value, fieldApi }) => {
              const preset = COMPUTE_PRESETS[value]
              if (!preset) return
              fieldApi.form.setFieldValue('compute.replicas', preset.replicas)
              fieldApi.form.setFieldValue('compute.autoScale', preset.autoScale)
            },
          }}
        >
          {(field) => (
            <FormItem field={field}>
              <FormLabel>规格模板</FormLabel>
              <Select
                items={COMPUTE_PRESET_ITEMS}
                value={field.state.value}
                onValueChange={(val) => val && field.handleChange(val)}
              >
                <FormControl>
                  <SelectTrigger surface="white">
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {COMPUTE_PRESET_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )}
        </form.Field>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <form.Field name="compute.replicas">
            {(field) => (
              <NumberField
                min={1}
                max={32}
                value={field.state.value}
                onValueChange={(val) => {
                  if (val !== null) field.handleChange(val)
                }}
              >
                <NumberFieldScrubArea>
                  <NumberFieldLabel>副本数</NumberFieldLabel>
                </NumberFieldScrubArea>
                <NumberFieldGroup surface="white">
                  <NumberFieldDecrement />
                  <NumberFieldInput />
                  <NumberFieldUnit>个</NumberFieldUnit>
                  <NumberFieldIncrement />
                </NumberFieldGroup>
              </NumberField>
            )}
          </form.Field>

          <form.Field name="compute.autoScale">
            {(field) => (
              <label className="glaze-hit-area flex h-10 cursor-pointer items-center gap-3 text-sm font-medium text-glaze-n900">
                <span>弹性伸缩</span>
                <Switch
                  hue="mint"
                  checked={field.state.value}
                  onCheckedChange={(checked) => field.handleChange(checked)}
                />
              </label>
            )}
          </form.Field>
        </div>
      </FieldSet>

      <FieldSet>
        <FieldLegend>网络</FieldLegend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_120px]">
          <form.Field
            name="network.host"
            validators={{
              onBlur: ({ value }) => (!value.trim() ? '请输入绑定域名' : undefined),
            }}
          >
            {(field) => (
              <FormItem field={field}>
                <FormLabel required>绑定域名</FormLabel>
                <FormControl>
                  <Input
                    surface="white"
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          </form.Field>

          <form.Field
            name="network.port"
            validators={{
              onChange: ({ value }) =>
                value < 1 || value > 65535 ? '端口需在 1-65535' : undefined,
            }}
          >
            {(field) => (
              <FormItem field={field}>
                <FormLabel required>端口</FormLabel>
                <FormControl>
                  <Input
                    surface="white"
                    type="number"
                    name={field.name}
                    value={String(field.state.value)}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          </form.Field>
        </div>
      </FieldSet>

      <div className="flex items-center gap-2">
        <FormSubmit>应用配置</FormSubmit>
        <FormReset onClick={() => setResult(null)}>恢复默认</FormReset>
      </div>

      {result && (
        <code className="rounded-control bg-glaze-n25 px-3 py-2 font-glaze-mono text-2xs text-glaze-n900 break-all">
          {result}
        </code>
      )}
    </Form>
  )
}

function FormRevalidateLogicDemo() {
  const [saved, setSaved] = React.useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      channel: 'webhook' as 'webhook' | 'email',
      webhookUrl: '',
      email: '',
    },
    validationLogic: revalidateLogic({
      mode: 'submit',
      modeAfterSubmission: 'change',
    }),
    validators: {
      onDynamic: ({ value }) => {
        if (value.channel === 'webhook' && !/^https:\/\/.+/.test(value.webhookUrl.trim())) {
          return {
            fields: {
              webhookUrl: '地址需以 https:// 开头',
            },
          }
        }
        if (value.channel === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email.trim())) {
          return {
            fields: {
              email: '邮箱格式不正确',
            },
          }
        }
        return undefined
      },
    },
    onSubmit: ({ value }) => {
      const target = value.channel === 'webhook' ? value.webhookUrl : value.email
      setSaved(`告警将发送到 ${target}`)
    },
  })

  return (
    <Form form={form} className="w-full max-w-md">
      <form.Field name="channel">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>告警通道</FormLabel>
            <RadioGroup
              value={field.state.value}
              onValueChange={(val) => {
                setSaved(null)
                field.handleChange(val as 'webhook' | 'email')
              }}
              className="grid grid-cols-1 gap-2 sm:grid-cols-2"
            >
              {[
                { value: 'webhook', label: 'Webhook', description: '推送至飞书 / Slack' },
                { value: 'email', label: '电子邮件', description: '发送至值班邮箱' },
              ].map((item) => (
                <label
                  key={item.value}
                  className="flex cursor-pointer items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 select-none transition-colors hover:bg-glaze-n150 has-data-checked:bg-glaze-accent-100/65 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500 has-data-checked:ring-inset"
                >
                  <Radio value={item.value} />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-glaze-n900">{item.label}</span>
                    <span className="text-xs text-glaze-n600">{item.description}</span>
                  </span>
                </label>
              ))}
            </RadioGroup>
          </FormItem>
        )}
      </form.Field>

      <FormSubscribe selector={(state) => state.values.channel as 'webhook' | 'email'}>
        {(channel) =>
          channel === 'webhook' ? (
            <form.Field name="webhookUrl">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required>Webhook 地址</FormLabel>
                  <FormControl>
                    <Input
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => {
                        setSaved(null)
                        field.handleChange(e.target.value)
                      }}
                      placeholder="https://hooks.example.com/alerts"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            </form.Field>
          ) : (
            <form.Field name="email">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required>值班邮箱</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => {
                        setSaved(null)
                        field.handleChange(e.target.value)
                      }}
                      placeholder="oncall@example.com"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            </form.Field>
          )
        }
      </FormSubscribe>

      <div className="flex flex-wrap items-center gap-3">
        <FormSubmit>保存</FormSubmit>
        <FormSubscribe selector={(state) => state.submissionAttempts}>
          {(attempts) => (
            <HueTag hue={attempts > 0 ? 'peach' : 'sky'} size="xs">
              {attempts > 0 ? '输入时校验' : '提交时校验'}
            </HueTag>
          )}
        </FormSubscribe>
      </div>

      {saved && <span className="text-xs font-medium text-glaze-mint-700">{saved}</span>}
    </Form>
  )
}

type ReleaseSubmitMeta = {
  action: 'draft' | 'publish'
}

const releaseFormOpts = formOptions({
  defaultValues: {
    version: 'v2.4.0',
    changelog: '',
  },
  onSubmitMeta: {
    action: 'publish',
  } as ReleaseSubmitMeta,
})

function FormSubmitMetaDemo() {
  const [notice, setNotice] = React.useState<{ hue: 'sky' | 'mint'; text: string } | null>(null)

  const form = useForm({
    ...releaseFormOpts,
    onSubmit: ({ value, meta }) => {
      if (meta.action === 'draft') {
        setNotice({
          hue: 'sky',
          text: `已保存草稿 ${value.version}`,
        })
        return
      }
      setNotice({
        hue: 'mint',
        text: `已发布 ${value.version}`,
      })
    },
  })

  return (
    <Form form={form} className="w-full max-w-md">
      <form.Field
        name="version"
        validators={{
          onSubmit: ({ value }) =>
            !/^v\d+\.\d+\.\d+$/.test(value.trim()) ? '格式应为 v2.4.0' : undefined,
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>版本号</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => {
                  setNotice(null)
                  field.handleChange(e.target.value)
                }}
                placeholder="v2.4.0"
                className="font-glaze-mono"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <form.Field name="changelog">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>变更说明</FormLabel>
            <FormControl>
              <Textarea
                rows={2}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => {
                  setNotice(null)
                  field.handleChange(e.target.value)
                }}
                placeholder="本次更新了什么"
              />
            </FormControl>
          </FormItem>
        )}
      </form.Field>

      <div className="flex flex-wrap items-center gap-2">
        <FormSubmit>发布</FormSubmit>
        <Button
          type="button"
          variant="secondary"
          onClick={() => void form.handleSubmit({ action: 'draft' })}
        >
          保存草稿
        </Button>
        {notice && (
          <HueTag hue={notice.hue} size="sm">
            {notice.text}
          </HueTag>
        )}
      </div>
    </Form>
  )
}

function FormFieldStatusBadge() {
  const { invalid } = useFormField()
  const form = useFormContext()
  return (
    <FormSubscribe selector={(s) => s.isDirty}>
      {(isDirty) => (
        <HueTag hue={invalid ? 'coral' : isDirty ? 'sky' : 'mint'} size="xs">
          {invalid ? '校验未通过' : isDirty ? `已修改（${form ? '已连接' : ''}）` : '未修改'}
        </HueTag>
      )}
    </FormSubscribe>
  )
}

function FormReusableHooksDemo() {
  const form = useForm({
    defaultValues: { apiKey: '' },
    onSubmit: ({ value }) => {
      void value
    },
  })

  return (
    <Form form={form} className="w-full max-w-md">
      <form.Field
        name="apiKey"
        validators={{
          onChange: ({ value }) => {
            const errs: string[] = []
            if (value.length < 8) errs.push('长度至少 8 位')
            if (!value.startsWith('sk_')) errs.push('必须以 sk_ 开头')
            return errs.length > 0 ? errs.join('；') : undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field} errorVisibility="always">
            <div className="flex items-center justify-between gap-2">
              <FormLabel required>API 密钥</FormLabel>
              <FormFieldStatusBadge />
            </div>
            <FormControl>
              <Input
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="sk_live_..."
              />
            </FormControl>
            <FormMessage showAll />
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-2">
        <FormSubmit disableWhenInvalid>保存密钥</FormSubmit>
        <FormReset disableWhenPristine>重置</FormReset>
      </div>
    </Form>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <FormHeroDemo />,
    code: `import {
  Form,
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export function Example() {
  const form = useForm({
    defaultValues: { project: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="project"
        validators={{
          onBlur: ({ value }) =>
            !value.trim()
              ? '请输入项目标识'
              : !/^[a-z0-9-]+$/.test(value)
                ? '只能用小写字母、数字和连字符'
                : undefined,
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>项目标识</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="例如 order-console"
              />
            </FormControl>
            <FormDescription>小写字母、数字和连字符</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <FormSubmit>创建</FormSubmit>
    </Form>
  )
}`,
  },
  examples: [
    {
      id: 'async-field-debounce',
      title: '异步校验',
      description: 'onChangeAsync 做远程校验，onChangeAsyncDebounceMs 设置防抖，signal 用来丢弃过期请求。',
      render: () => <FormAsyncDebounceDemo />,
      code: `import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input'

const RESERVED = new Set(['api', 'app', 'admin', 'www'])

export function Example() {
  const form = useForm({
    defaultValues: { subdomain: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="subdomain"
        validators={{
          onChange: ({ value }) =>
            value.length < 3 ? '至少需要 3 个字符' : undefined,
          onChangeAsyncDebounceMs: 400,
          onChangeAsync: async ({ value, signal }) => {
            await new Promise((r) => setTimeout(r, 450))
            if (signal.aborted) return undefined
            return RESERVED.has(value) ? \`「\${value}」已被占用\` : undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>子域名</FormLabel>
            <InputGroup>
              <FormControl>
                <InputGroupInput
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </FormControl>
              <InputGroupAddon align="inline-end">
                <InputGroupText>.example.com</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            <FormMessage validatingText="检查中..." />
          </FormItem>
        )}
      </form.Field>
      <FormSubmit disableWhenInvalid>绑定</FormSubmit>
    </Form>
  )
}`,
    },
    {
      id: 'linked-fields',
      title: '联动校验',
      description: 'onChangeListenTo 指定要监听的字段，对方变化时重新校验。',
      render: () => <FormLinkedFieldsDemo />,
      code: `import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  const form = useForm({
    defaultValues: { password: '', confirmPassword: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="password"
        validators={{
          onChange: ({ value }) => (value.length < 8 ? '密码长度至少 8 位' : undefined),
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>新密码</FormLabel>
            <PasswordField>
              <PasswordFieldGroup>
                <FormControl>
                  <PasswordFieldInput
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </FormControl>
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <form.Field
        name="confirmPassword"
        validators={{
          onChangeListenTo: ['password'],
          onChange: ({ value, fieldApi }) =>
            value !== fieldApi.form.getFieldValue('password')
              ? '两次输入的密码不一致'
              : undefined,
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>确认密码</FormLabel>
            <PasswordField>
              <PasswordFieldGroup>
                <FormControl>
                  <PasswordFieldInput
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </FormControl>
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <FormSubmit disableWhenInvalid>更新密码</FormSubmit>
    </Form>
  )
}`,
    },
    {
      id: 'dynamic-array',
      title: '数组字段',
      render: () => <FormDynamicArrayDemo />,
      code: `import { PlusIcon, TrashIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormItem,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export function Example() {
  const form = useForm({
    defaultValues: {
      env: [{ key: 'NODE_ENV', value: 'production' }],
    },
    onSubmit: ({ value }) => console.log(value.env),
  })

  return (
    <Form form={form}>
      <form.Field name="env" mode="array">
        {(arrayField) => (
          <div className="flex flex-col gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => arrayField.pushValue({ key: '', value: '' })}
            >
              <PlusIcon size={14} weight="bold" /> 新增变量
            </Button>
            {arrayField.state.value.map((_, i) => (
              <div key={i} className="flex items-start gap-2">
                <form.Field
                  name={\`env[\${i}].key\`}
                  validators={{ onBlur: ({ value }) => (!value ? '必填' : undefined) }}
                >
                  {(subField) => (
                    <FormItem field={subField}>
                      <FormControl>
                        <Input
                          value={subField.state.value}
                          onBlur={subField.handleBlur}
                          onChange={(e) => subField.handleChange(e.target.value)}
                          placeholder="KEY"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                </form.Field>
                <form.Field name={\`env[\${i}].value\`}>
                  {(subField) => (
                    <Input
                      value={subField.state.value}
                      onChange={(e) => subField.handleChange(e.target.value)}
                      placeholder="VALUE"
                    />
                  )}
                </form.Field>
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={() => arrayField.removeValue(i)}
                >
                  <TrashIcon size={14} weight="bold" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </form.Field>
      <FormSubmit>保存</FormSubmit>
    </Form>
  )
}`,
    },
    {
      id: 'nested-and-listeners',
      title: '嵌套与联动',
      description: 'name 可以写嵌套路径（如 compute.preset）；listeners.onChange 用来同步其他字段。',
      render: () => <FormNestedListenersDemo />,
      code: `import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Form, FormControl, FormItem, FormLabel, FormSubmit, useForm } from '@/components/ui/form'
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldLabel,
  NumberFieldScrubArea,
} from '@/components/ui/number-field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'

const PRESETS = {
  starter: { replicas: 1, autoScale: false },
  pro: { replicas: 3, autoScale: true },
  enterprise: { replicas: 8, autoScale: true },
}

const TEMPLATES = [
  { value: 'starter', label: '入门版 · 1 副本' },
  { value: 'pro', label: '专业版 · 3 副本' },
  { value: 'enterprise', label: '企业版 · 8 副本' },
]

export function Example() {
  const form = useForm({
    defaultValues: {
      compute: { preset: 'starter', replicas: 1, autoScale: false },
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <FieldSet>
        <FieldLegend>计算规格</FieldLegend>
        <form.Field
          name="compute.preset"
          listeners={{
            onChange: ({ value, fieldApi }) => {
              const p = PRESETS[value as keyof typeof PRESETS]
              if (!p) return
              fieldApi.form.setFieldValue('compute.replicas', p.replicas)
              fieldApi.form.setFieldValue('compute.autoScale', p.autoScale)
            },
          }}
        >
          {(field) => (
            <FormItem field={field}>
              <FormLabel>规格模板</FormLabel>
              <Select
                items={TEMPLATES}
                value={field.state.value}
                onValueChange={(val) => val && field.handleChange(val)}
              >
                <FormControl>
                  <SelectTrigger surface="white">
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {TEMPLATES.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )}
        </form.Field>
        <form.Field name="compute.replicas">
          {(field) => (
            <NumberField
              min={1}
              max={32}
              value={field.state.value}
              onValueChange={(v) => v !== null && field.handleChange(v)}
            >
              <NumberFieldScrubArea>
                <NumberFieldLabel>副本数</NumberFieldLabel>
              </NumberFieldScrubArea>
              <NumberFieldGroup surface="white" />
            </NumberField>
          )}
        </form.Field>
        <form.Field name="compute.autoScale">
          {(field) => (
            <Switch checked={field.state.value} onCheckedChange={field.handleChange} />
          )}
        </form.Field>
      </FieldSet>
      <FormSubmit>应用配置</FormSubmit>
    </Form>
  )
}`,
    },
    {
      id: 'revalidate-logic',
      title: '校验时机',
      description: 'revalidateLogic 让校验在第一次提交后改为输入时触发。',
      render: () => <FormRevalidateLogicDemo />,
      code: `import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  FormSubscribe,
  revalidateLogic,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  const form = useForm({
    defaultValues: { channel: 'webhook' as 'webhook' | 'email', webhookUrl: '', email: '' },
    validationLogic: revalidateLogic({ mode: 'submit', modeAfterSubmission: 'change' }),
    validators: {
      onDynamic: ({ value }) => {
        if (value.channel === 'webhook' && !value.webhookUrl.startsWith('https://')) {
          return { fields: { webhookUrl: '地址需以 https:// 开头' } }
        }
        if (value.channel === 'email' && !value.email.includes('@')) {
          return { fields: { email: '邮箱格式不正确' } }
        }
        return undefined
      },
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field name="channel">
        {(field) => (
          <RadioGroup
            value={field.state.value}
            onValueChange={(v) => field.handleChange(v as 'webhook' | 'email')}
          >
            <label className="flex items-center gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 text-sm font-medium has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500">
              <Radio value="webhook" />
              Webhook
            </label>
            <label className="flex items-center gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 text-sm font-medium has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500">
              <Radio value="email" />
              电子邮件
            </label>
          </RadioGroup>
        )}
      </form.Field>
      <FormSubscribe selector={(s) => s.values.channel}>
        {(channel) =>
          channel === 'webhook' ? (
            <form.Field name="webhookUrl">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required>Webhook 地址</FormLabel>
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
            </form.Field>
          ) : (
            <form.Field name="email">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required>值班邮箱</FormLabel>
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
            </form.Field>
          )
        }
      </FormSubscribe>
      <FormSubmit>保存</FormSubmit>
    </Form>
  )
}`,
    },
    {
      id: 'server-errors',
      title: '服务端错误',
      description: 'onSubmitAsync 返回 { form, fields }，分别显示在 FormErrors 和各字段的 FormMessage。',
      render: () => <FormServerErrorsDemo />,
      code: `import {
  Form,
  FormControl,
  FormErrors,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export function Example() {
  const form = useForm({
    defaultValues: { username: 'admin' },
    validators: {
      onSubmitAsync: async ({ value }) => {
        if (value.username.toLowerCase() === 'admin') {
          return {
            form: '提交失败，请修改用户名后重试',
            fields: { username: '「admin」已被占用，请换一个' },
          }
        }
        return undefined
      },
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <FormErrors />
      <form.Field name="username">
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>管理员账号</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <FormSubmit>提交</FormSubmit>
    </Form>
  )
}`,
    },
    {
      id: 'submit-meta',
      title: '多个提交按钮',
      description: 'onSubmitMeta 区分是哪个按钮触发的提交。',
      render: () => <FormSubmitMetaDemo />,
      code: `import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  formOptions,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const releaseFormOpts = formOptions({
  defaultValues: { version: 'v2.4.0', changelog: '' },
  onSubmitMeta: { action: 'publish' as 'draft' | 'publish' },
})

export function Example() {
  const form = useForm({
    ...releaseFormOpts,
    onSubmit: ({ value, meta }) => {
      console.log(meta.action, value)
    },
  })

  return (
    <Form form={form}>
      <form.Field name="version">
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>版本号</FormLabel>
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
      </form.Field>
      <form.Field name="changelog">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>变更说明</FormLabel>
            <FormControl>
              <Textarea
                rows={2}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </FormControl>
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-2">
        <FormSubmit>发布</FormSubmit>
        <Button
          type="button"
          variant="secondary"
          onClick={() => void form.handleSubmit({ action: 'draft' })}
        >
          保存草稿
        </Button>
      </div>
    </Form>
  )
}`,
    },
    {
      id: 'complete-form',
      title: '完整示例',
      render: () => <FormCompleteDemo />,
      code: `import { Checkbox } from '@/components/ui/checkbox'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  FormSubscribe,
  useForm,
} from '@/components/ui/form'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

const REGIONS = [{ value: 'cn-sh', label: '华东 · 上海' }]

export function Example() {
  const form = useForm({
    defaultValues: {
      service: 'edge-gateway',
      region: 'cn-sh',
      notes: '',
      tls: true,
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="service"
        validators={{ onChange: ({ value }) => (!value.trim() ? '请填写服务名称' : undefined) }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>服务名称</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <form.Field name="region">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>部署区域</FormLabel>
            <Select
              items={REGIONS}
              value={field.state.value}
              onValueChange={(val) => val && field.handleChange(val)}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {REGIONS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormItem>
        )}
      </form.Field>
      <form.Field name="notes">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>备注</FormLabel>
            <FormControl>
              <Textarea
                rows={2}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="选填"
              />
            </FormControl>
          </FormItem>
        )}
      </form.Field>
      <form.Field name="tls">
        {(field) => (
          <label className="flex items-center gap-2.5 text-sm font-medium">
            <Checkbox
              checked={field.state.value}
              onCheckedChange={(checked) => field.handleChange(Boolean(checked))}
            />
            强制使用 HTTPS
          </label>
        )}
      </form.Field>
      <div className="flex items-center gap-2">
        <FormSubmit>创建服务</FormSubmit>
        <FormReset>重置</FormReset>
        <FormSubscribe selector={(state) => state.isDirty}>
          {(isDirty) => (isDirty ? <HueTag hue="sky" size="xs">有未保存更改</HueTag> : null)}
        </FormSubscribe>
      </div>
    </Form>
  )
}`,
    },
    {
      id: 'hooks-and-visibility',
      title: '上下文 Hook 与校验展示策略',
      description: 'useFormField / useFormContext 读取字段与表单状态；errorVisibility 控制报错时机，FormReset 的 disableWhenPristine 在未修改时禁用重置。',
      render: () => <FormReusableHooksDemo />,
      code: `import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  FormSubscribe,
  useForm,
  useFormContext,
  useFormField,
} from '@/components/ui/form'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'

function FieldStatusBadge() {
  const { invalid } = useFormField()
  const form = useFormContext()
  return (
    <FormSubscribe selector={(s) => s.isDirty}>
      {(isDirty) => (
        <HueTag hue={invalid ? 'coral' : isDirty ? 'sky' : 'mint'} size="xs">
          {invalid ? '校验未通过' : isDirty && form ? '已修改' : '未修改'}
        </HueTag>
      )}
    </FormSubscribe>
  )
}

export function Example() {
  const form = useForm({
    defaultValues: { apiKey: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="apiKey"
        validators={{
          onChange: ({ value }) =>
            value.length < 8 || !value.startsWith('sk_') ? '需以 sk_ 开头且至少 8 位' : undefined,
        }}
      >
        {(field) => (
          <FormItem field={field} errorVisibility="always">
            <div className="flex items-center justify-between">
              <FormLabel required>API 密钥</FormLabel>
              <FieldStatusBadge />
            </div>
            <FormControl>
              <Input
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="sk_live_..."
              />
            </FormControl>
            <FormMessage showAll />
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-2">
        <FormSubmit disableWhenInvalid>保存密钥</FormSubmit>
        <FormReset disableWhenPristine>重置</FormReset>
      </div>
    </Form>
  )
}`,
    },
  ],
}

export default demo
