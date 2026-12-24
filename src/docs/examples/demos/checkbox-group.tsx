import * as React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function CheckboxGroupHeroDemo() {
  const [list, setList] = React.useState<string[]>(['auto', 'alerts'])
  return (
    <div className="flex flex-col gap-3">
      <CheckboxGroup value={list} onValueChange={setList}>
        {[
          { value: 'auto', label: '自动安全更新' },
          { value: 'alerts', label: '异常指标告警推送' },
          { value: 'digest', label: '每周运营摘要邮件' },
        ].map((item) => (
          <label
            key={item.value}
            className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none"
          >
            <Checkbox value={item.value} />
            {item.label}
          </label>
        ))}
      </CheckboxGroup>
    </div>
  )
}

function CheckboxGroupParentDemo() {
  const allPermissions = ['read', 'write', 'deploy', 'audit']
  const [selected, setSelected] = React.useState<string[]>(['read', 'write'])
  const labels: Record<string, string> = {
    read: '只读查看',
    write: '配置编辑',
    deploy: '生产发布',
    audit: '安全审计日志',
  }
  return (
    <div className="w-full max-w-xs rounded-inner bg-glaze-n25 p-4">
      <CheckboxGroup
        value={selected}
        onValueChange={setSelected}
        allValues={allPermissions}
      >
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none">
          <Checkbox parent />
          全部权限
        </label>
        <div className="ml-6 flex flex-col gap-2.5 border-l border-glaze-n100 pl-3.5">
          {allPermissions.map((value) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none"
            >
              <Checkbox value={value} />
              {labels[value]}
            </label>
          ))}
        </div>
      </CheckboxGroup>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <CheckboxGroupHeroDemo />,
    code: `import * as React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'

export function Example() {
  const [value, setValue] = React.useState(['auto', 'alerts'])
  return (
    <CheckboxGroup value={value} onValueChange={setValue}>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox value="auto" />
        自动安全更新
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox value="alerts" />
        异常指标告警推送
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox value="digest" />
        每周运营摘要邮件
      </label>
    </CheckboxGroup>
  )
}`,
  },
  examples: [
    {
      id: 'parent-select-all',
      title: '全选',
      description: 'CheckboxGroup 传 allValues，全选项加 parent。',
      render: () => <CheckboxGroupParentDemo />,
      code: `import * as React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'

const ALL = ['read', 'write', 'deploy', 'audit']

export function Example() {
  const [selected, setSelected] = React.useState(['read', 'write'])
  return (
    <CheckboxGroup value={selected} onValueChange={setSelected} allValues={ALL}>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox parent />
        全部权限
      </label>
      <div className="ml-6 flex flex-col gap-2">
        {[
          { value: 'read', label: '只读查看' },
          { value: 'write', label: '配置编辑' },
          { value: 'deploy', label: '生产发布' },
          { value: 'audit', label: '安全审计日志' },
        ].map((item) => (
          <label key={item.value} className="flex items-center gap-2.5 text-sm font-medium">
            <Checkbox value={item.value} />
            {item.label}
          </label>
        ))}
      </div>
    </CheckboxGroup>
  )
}`,
    },
    {
      id: 'disabled-group',
      title: '整组禁用',
      minHeight: 170,
      render: () => (
        <FieldSet className="w-full max-w-xs">
          <FieldLegend>合规策略</FieldLegend>
          <CheckboxGroup defaultValue={['tls', 'audit']} disabled>
            {[
              { value: 'tls', label: '强制 TLS 1.3 加密' },
              { value: 'audit', label: '保留 90 天审计日志' },
              { value: 'public', label: '允许匿名公网访问' },
            ].map((item) => (
              <label
                key={item.value}
                className="flex items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none"
              >
                <Checkbox value={item.value} />
                {item.label}
              </label>
            ))}
          </CheckboxGroup>
        </FieldSet>
      ),
      code: `import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>合规策略</FieldLegend>
      <CheckboxGroup defaultValue={['tls']} disabled>
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Checkbox value="tls" />
          强制 TLS 1.3
        </label>
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Checkbox value="public" />
          允许匿名访问
        </label>
      </CheckboxGroup>
    </FieldSet>
  )
}`,
    },
  ],
}

export default demo
