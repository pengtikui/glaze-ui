import * as React from 'react'
import { AtIcon, MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react'
import {
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function InputDecoratorsDemo() {
  const [keyword, setKeyword] = React.useState('季度报表')
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon size={16} />
        </InputGroupAddon>
        <InputGroupInput
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="搜索"
        />
        {keyword && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton onClick={() => setKeyword('')} aria-label="清空">
              <XIcon size={13} weight="bold" />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <AtIcon size={15} />
        </InputGroupAddon>
        <InputGroupInput aria-label="用户名" defaultValue="ops-team" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.example.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => (
      <div className="flex w-full max-w-sm flex-col gap-3">
        <InputGroup>
          <InputGroupAddon>
            <MagnifyingGlassIcon size={16} />
          </InputGroupAddon>
          <InputGroupInput placeholder="搜索节点" />
        </InputGroup>
        <Input aria-label="节点名称" defaultValue="web-prod-01" />
      </div>
    ),
    code: `import { MagnifyingGlassIcon } from '@phosphor-icons/react'
import { Input, InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon size={16} />
        </InputGroupAddon>
        <InputGroupInput placeholder="搜索节点" />
      </InputGroup>
      <Input aria-label="节点名称" defaultValue="web-prod-01" />
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'decorators',
      title: '图标与后缀',
      render: () => <InputDecoratorsDemo />,
      code: `import * as React from 'react'
import { AtIcon, MagnifyingGlassIcon, XIcon } from '@phosphor-icons/react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input'

export function Example() {
  const [value, setValue] = React.useState('季度报表')
  return (
    <div className="flex flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlassIcon size={16} />
        </InputGroupAddon>
        <InputGroupInput aria-label="搜索" value={value} onChange={(e) => setValue(e.target.value)} />
        {value && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton onClick={() => setValue('')} aria-label="清空">
              <XIcon size={13} weight="bold" />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <AtIcon size={15} />
        </InputGroupAddon>
        <InputGroupInput aria-label="用户名" defaultValue="ops-team" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.example.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}`,
    },
    {
      id: 'sizes-and-surface',
      title: '尺寸与背景',
      description: 'size 取 sm / md；放在页面背景上时用 surface="white"。',
      surface: 'canvas',
      minHeight: 160,
      render: () => (
        <div className="flex w-full max-w-sm flex-col gap-3">
          <Input size="sm" surface="white" placeholder="小号" />
          <Input size="md" surface="white" placeholder="默认" />
        </div>
      ),
      code: `import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Input size="sm" surface="white" placeholder="小号" />
      <Input size="md" surface="white" placeholder="默认" />
    </div>
  )
}`,
    },
    {
      id: 'disabled-readonly',
      title: '禁用与只读',
      minHeight: 150,
      render: () => (
        <div className="flex w-full max-w-sm flex-col gap-3">
          <Input disabled aria-label="节点名称" defaultValue="web-prod-01" />
          <Input aria-label="邀请链接" readOnly defaultValue="https://example.com/invite/8f3k2a" />
        </div>
      ),
      code: `import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Input disabled aria-label="节点名称" defaultValue="web-prod-01" />
      <Input aria-label="邀请链接" readOnly defaultValue="https://example.com/invite/8f3k2a" />
    </div>
  )
}`,
    },
  ],
}

export default demo
