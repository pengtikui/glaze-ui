import { Field, FieldLabel } from '@/components/ui/field'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <FieldSet className="w-full max-w-md">
        <FieldLegend>通知设置</FieldLegend>
        <label className="flex cursor-pointer items-center justify-between text-sm">
          <span>Webhook 告警</span>
          <Switch defaultChecked hue="accent" />
        </label>
        <label className="flex cursor-pointer items-center justify-between text-sm">
          <span>邮件日报</span>
          <Switch hue="accent" />
        </label>
      </FieldSet>
    ),
    code: `import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Switch } from '@/components/ui/switch'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>通知设置</FieldLegend>
      <label className="flex items-center justify-between">
        <span>Webhook 告警</span>
        <Switch defaultChecked hue="accent" />
      </label>
      <label className="flex items-center justify-between">
        <span>邮件日报</span>
        <Switch hue="accent" />
      </label>
    </FieldSet>
  )
}`,
  },
  examples: [
    {
      id: 'multi-field-group',
      title: '字段分组',
      render: () => (
        <FieldSet className="w-full max-w-md">
          <FieldLegend>TLS 证书</FieldLegend>
          <Field name="cn">
            <FieldLabel>主域名</FieldLabel>
            <Input surface="white" defaultValue="shop.example.com" />
          </Field>
          <Field name="email">
            <FieldLabel>续期提醒邮箱</FieldLabel>
            <Input surface="white" type="email" defaultValue="ops@example.com" />
          </Field>
        </FieldSet>
      ),
      code: `import { Field, FieldLabel } from '@/components/ui/field'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>TLS 证书</FieldLegend>
      <Field name="cn">
        <FieldLabel>主域名</FieldLabel>
        <Input surface="white" defaultValue="shop.example.com" />
      </Field>
      <Field name="email">
        <FieldLabel>续期提醒邮箱</FieldLabel>
        <Input surface="white" type="email" defaultValue="ops@example.com" />
      </Field>
    </FieldSet>
  )
}`,
    },
    {
      id: 'disabled-fieldset',
      title: '整组禁用',
      render: () => (
        <FieldSet disabled className="w-full max-w-md opacity-70">
          <FieldLegend>企业版功能（未开通）</FieldLegend>
          <Field name="ip">
            <FieldLabel>固定出口 IP</FieldLabel>
            <Input surface="white" defaultValue="103.24.18.9" />
          </Field>
          <label className="flex items-center justify-between text-sm">
            <span>独享网关</span>
            <Switch defaultChecked hue="accent" />
          </label>
        </FieldSet>
      ),
      code: `import { Field, FieldLabel } from '@/components/ui/field'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <FieldSet disabled>
      <FieldLegend>企业版功能（未开通）</FieldLegend>
      <Field name="ip">
        <FieldLabel>固定出口 IP</FieldLabel>
        <Input surface="white" defaultValue="103.24.18.9" />
      </Field>
    </FieldSet>
  )
}`,
    },
  ],
}

export default demo
