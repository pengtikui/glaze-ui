import { Button } from '@/components/ui/button'
import {
  Field,
  FieldContent,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function FieldValidationDemo() {
  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(e) => e.preventDefault()}
    >
      <Field name="slug" validationMode="onBlur">
        <FieldLabel>仓库名称</FieldLabel>
        <Input
          required
          pattern="^[a-z0-9-]+$"
          placeholder="例如 order-service"
        />
        <FieldDescription>仅小写字母、数字和连字符</FieldDescription>
        <FieldError match="valueMissing">仓库名称不能为空</FieldError>
        <FieldError match="patternMismatch">只能包含小写字母、数字和连字符 (-)</FieldError>
      </Field>
      <Button type="submit" size="sm" className="w-fit">
        提交
      </Button>
    </form>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="w-full max-w-sm">
        <Field name="domain">
          <FieldLabel>自定义域名</FieldLabel>
          <Input defaultValue="https://example.com" />
          <FieldDescription>生效约需 10 分钟</FieldDescription>
        </Field>
      </div>
    ),
    code: `import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <Field name="domain">
      <FieldLabel>自定义域名</FieldLabel>
      <Input placeholder="https://example.com" />
      <FieldDescription>生效约需 10 分钟</FieldDescription>
    </Field>
  )
}`,
  },
  examples: [
    {
      id: 'validation-errors',
      title: '校验提示',
      description: 'FieldError 的 match 对应原生 ValidityState 的键。',
      render: () => <FieldValidationDemo />,
      code: `import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <Field name="slug" validationMode="onBlur">
        <FieldLabel>仓库名称</FieldLabel>
        <Input required pattern="^[a-z0-9-]+$" placeholder="例如 order-service" />
        <FieldDescription>仅小写字母、数字和连字符</FieldDescription>
        <FieldError match="valueMissing">仓库名称不能为空</FieldError>
        <FieldError match="patternMismatch">只能包含小写字母、数字和连字符 (-)</FieldError>
      </Field>
      <Button type="submit" size="sm">提交</Button>
    </form>
  )
}`,
    },
    {
      id: 'disabled-and-invalid',
      title: '禁用与报错',
      description: 'disabled 会传给内部控件；invalid 直接显示 FieldError。',
      render: () => (
        <div className="flex w-full max-w-sm flex-col gap-4">
          <Field name="org" disabled>
            <FieldLabel>所属组织</FieldLabel>
            <Input defaultValue="acme-core" />
            <FieldDescription>迁移组织请联系管理员</FieldDescription>
          </Field>
          <Field name="token" invalid>
            <FieldLabel>访问令牌</FieldLabel>
            <Input defaultValue="tok_expired_920" />
            <FieldError match={true}>该令牌已过期，请重新生成</FieldError>
          </Field>
        </div>
      ),
      code: `import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Field name="org" disabled>
        <FieldLabel>所属组织</FieldLabel>
        <Input defaultValue="acme-core" />
      </Field>
      <Field name="token" invalid>
        <FieldLabel>访问令牌</FieldLabel>
        <Input defaultValue="tok_expired_920" />
        <FieldError match={true}>该令牌已过期</FieldError>
      </Field>
    </div>
  )
}`,
    },
    {
      id: 'horizontal-and-group',
      title: '横向排布、分组与原生控件',
      description: 'FieldGroup 组合多字段，FieldSeparator 分隔区块；orientation="horizontal" 搭配 FieldContent 放置开关，FieldControl 用于原生控件。',
      render: () => (
        <FieldGroup className="max-w-md">
          <Field name="alerts" orientation="horizontal" className="justify-between">
            <FieldContent>
              <FieldLabel>异常自动告警</FieldLabel>
              <FieldDescription>错误率超过 1% 时发送通知</FieldDescription>
            </FieldContent>
            <Switch defaultChecked hue="accent" />
          </Field>
          <FieldSeparator />
          <Field name="webhook-port">
            <FieldLabel>监听端口</FieldLabel>
            <FieldControl
              type="number"
              defaultValue={8080}
              className="h-10 rounded-full bg-glaze-n25 px-4 text-sm text-glaze-n900 outline-none focus:ring-2 focus:ring-glaze-accent-500"
            />
            <FieldDescription>无样式原生 input 接入 Field 上下文</FieldDescription>
          </Field>
        </FieldGroup>
      ),
      code: `import {
  Field,
  FieldContent,
  FieldControl,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from '@/components/ui/field'
import { Switch } from '@/components/ui/switch'

export function Example() {
  return (
    <FieldGroup className="max-w-md">
      <Field name="alerts" orientation="horizontal" className="justify-between">
        <FieldContent>
          <FieldLabel>异常自动告警</FieldLabel>
          <FieldDescription>错误率超过 1% 时发送通知</FieldDescription>
        </FieldContent>
        <Switch defaultChecked hue="accent" />
      </Field>
      <FieldSeparator />
      <Field name="webhook-port">
        <FieldLabel>监听端口</FieldLabel>
        <FieldControl
          type="number"
          defaultValue={8080}
          className="h-10 rounded-full bg-glaze-n25 px-4 text-sm outline-none"
        />
      </Field>
    </FieldGroup>
  )
}`,
    },
  ],
}

export default demo
