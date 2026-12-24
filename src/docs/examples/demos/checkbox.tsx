import * as React from 'react'
import { LockIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Checkbox, CheckboxIndicator } from '@/components/ui/checkbox'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function CheckboxHeroDemo() {
  const [checked, setChecked] = React.useState(true)
  return (
    <div className="flex flex-col gap-3">
      <label className="flex cursor-pointer items-start gap-2.5 select-none">
        <Checkbox checked={checked} onCheckedChange={setChecked} />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-glaze-n900">开启自动快照备份</span>
          <span className="text-xs text-glaze-n600">每日凌晨 03:00 自动归档至 NAS</span>
        </span>
      </label>
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none">
        <Checkbox indeterminate />
        全部节点
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none">
        <Checkbox disabled />
        异地备份
      </label>
    </div>
  )
}

function CheckboxControlledDemo() {
  const [agreed, setAgreed] = React.useState(false)
  return (
    <div className="flex flex-col items-start gap-3">
      <label className="flex cursor-pointer items-start gap-2.5 select-none">
        <Checkbox checked={agreed} onCheckedChange={setAgreed} />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-glaze-n900">我已阅读并同意服务协议</span>
          <span className="text-xs text-glaze-n600">自动扩容按实际用量计费</span>
        </span>
      </label>
      <Button size="sm" variant="primary" disabled={!agreed}>
        部署
      </Button>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <CheckboxHeroDemo />,
    code: `import { Checkbox } from '@/components/ui/checkbox'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-start gap-2.5">
        <Checkbox defaultChecked />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">开启自动快照备份</span>
          <span className="text-xs text-glaze-n600">每日 03:00 执行</span>
        </span>
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox indeterminate />
        全部节点
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled />
        异地备份
      </label>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'controlled',
      title: '受控模式',
      render: () => <CheckboxControlledDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

export function Example() {
  const [agreed, setAgreed] = React.useState(false)
  return (
    <div className="flex flex-col items-start gap-3">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox checked={agreed} onCheckedChange={setAgreed} />
        我已阅读并同意服务协议
      </label>
      <Button size="sm" disabled={!agreed}>部署</Button>
    </div>
  )
}`,
    },
    {
      id: 'disabled-states',
      title: '禁用状态',
      minHeight: 160,
      render: () => (
        <div className="flex flex-col gap-2.5">
          {[
            { label: '短信通知' },
            { label: '邮件通知', defaultChecked: true },
            { label: '全部通知', indeterminate: true },
          ].map(({ label, ...state }) => (
            <label
              key={label}
              className="flex items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none"
            >
              <Checkbox disabled {...state} />
              {label}
            </label>
          ))}
        </div>
      ),
      code: `import { Checkbox } from '@/components/ui/checkbox'

export function Example() {
  return (
    <div className="flex flex-col gap-2.5">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled />
        短信通知
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled defaultChecked />
        邮件通知
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled indeterminate />
        全部通知
      </label>
    </div>
  )
}`,
    },
    {
      id: 'custom-indicator',
      title: '自定义勾选图标与只读',
      description: '传入 CheckboxIndicator 自定义勾选内容；readOnly 保持可读但不可修改。',
      minHeight: 140,
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900">
            <Checkbox defaultChecked className="data-checked:bg-glaze-accent-500">
              <CheckboxIndicator>
                <LockIcon size={12} weight="bold" />
              </CheckboxIndicator>
            </Checkbox>
            锁定配置
          </label>
          <label className="flex items-center gap-2.5 text-sm font-medium text-glaze-n900">
            <Checkbox defaultChecked readOnly />
            只读已选
          </label>
        </div>
      ),
      code: `import { LockIcon } from '@phosphor-icons/react'
import { Checkbox, CheckboxIndicator } from '@/components/ui/checkbox'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox defaultChecked className="data-checked:bg-glaze-accent-500">
          <CheckboxIndicator>
            <LockIcon size={12} weight="bold" />
          </CheckboxIndicator>
        </Checkbox>
        锁定配置
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox defaultChecked readOnly />
        只读已选
      </label>
    </div>
  )
}`,
    },
  ],
}

export default demo
