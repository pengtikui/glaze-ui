import * as React from 'react'
import {
  TextAlignCenter,
  TextAlignLeft,
  TextAlignRight,
  TextB,
  TextItalic,
  TextUnderline,
} from '@phosphor-icons/react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ToggleGroupHeroDemo() {
  const [align, setAlign] = React.useState<string[]>(['left'])
  return (
    <ToggleGroup value={align} onValueChange={setAlign}>
      <ToggleGroupItem value="left" aria-label="左对齐"><TextAlignLeft size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="居中"><TextAlignCenter size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="右对齐"><TextAlignRight size={16} /></ToggleGroupItem>
    </ToggleGroup>
  )
}

function ToggleGroupMultipleDemo() {
  const [styles, setStyles] = React.useState<string[]>(['bold', 'underline'])
  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup multiple value={styles} onValueChange={setStyles}>
        <ToggleGroupItem value="bold" aria-label="加粗">
          <TextB size={16} weight="bold" />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="斜体">
          <TextItalic size={16} weight="bold" />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="下划线">
          <TextUnderline size={16} weight="bold" />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <ToggleGroupHeroDemo />,
    code: `import { TextAlignCenter, TextAlignLeft, TextAlignRight } from '@phosphor-icons/react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  return (
    <ToggleGroup defaultValue={['left']}>
      <ToggleGroupItem value="left" aria-label="左对齐"><TextAlignLeft size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="居中"><TextAlignCenter size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="右对齐"><TextAlignRight size={16} /></ToggleGroupItem>
    </ToggleGroup>
  )
}`,
  },
  examples: [
    {
      id: 'multiple',
      title: '多选',
      minHeight: 160,
      render: () => <ToggleGroupMultipleDemo />,
      code: `import * as React from 'react'
import { TextB, TextItalic, TextUnderline } from '@phosphor-icons/react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  const [styles, setStyles] = React.useState(['bold', 'underline'])
  return (
    <ToggleGroup multiple value={styles} onValueChange={setStyles}>
      <ToggleGroupItem value="bold" aria-label="加粗"><TextB size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="斜体"><TextItalic size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="下划线"><TextUnderline size={16} /></ToggleGroupItem>
    </ToggleGroup>
  )
}`,
    },
    {
      id: 'text-and-disabled',
      title: '文本与禁用',
      minHeight: 150,
      render: () => (
        <div className="flex flex-wrap items-center gap-4">
          <ToggleGroup size="sm" defaultValue={['7d']}>
            <ToggleGroupItem value="24h">24 小时</ToggleGroupItem>
            <ToggleGroupItem value="7d">7 天</ToggleGroupItem>
            <ToggleGroupItem value="30d">30 天</ToggleGroupItem>
            <ToggleGroupItem value="all" disabled>全部</ToggleGroupItem>
          </ToggleGroup>
        </div>
      ),
      code: `import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  return (
    <ToggleGroup size="sm" defaultValue={['7d']}>
      <ToggleGroupItem value="24h">24 小时</ToggleGroupItem>
      <ToggleGroupItem value="7d">7 天</ToggleGroupItem>
      <ToggleGroupItem value="30d">30 天</ToggleGroupItem>
      <ToggleGroupItem value="all" disabled>全部</ToggleGroupItem>
    </ToggleGroup>
  )
}`,
    },
    {
      id: 'disabled-and-vertical',
      title: '整组禁用与纵向排布',
      minHeight: 160,
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          <ToggleGroup disabled defaultValue={['7d']}>
            <ToggleGroupItem value="24h">24 小时</ToggleGroupItem>
            <ToggleGroupItem value="7d">7 天</ToggleGroupItem>
            <ToggleGroupItem value="30d">30 天</ToggleGroupItem>
          </ToggleGroup>
          <ToggleGroup orientation="vertical" size="sm" defaultValue={['left']} className="flex-col rounded-inner">
            <ToggleGroupItem value="left" aria-label="左对齐"><TextAlignLeft size={15} /></ToggleGroupItem>
            <ToggleGroupItem value="center" aria-label="居中"><TextAlignCenter size={15} /></ToggleGroupItem>
            <ToggleGroupItem value="right" aria-label="右对齐"><TextAlignRight size={15} /></ToggleGroupItem>
          </ToggleGroup>
        </div>
      ),
      code: `import { TextAlignCenter, TextAlignLeft, TextAlignRight } from '@phosphor-icons/react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <ToggleGroup disabled defaultValue={['7d']}>
        <ToggleGroupItem value="24h">24 小时</ToggleGroupItem>
        <ToggleGroupItem value="7d">7 天</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup orientation="vertical" size="sm" defaultValue={['left']} className="flex-col rounded-inner">
        <ToggleGroupItem value="left" aria-label="左对齐"><TextAlignLeft size={15} /></ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="居中"><TextAlignCenter size={15} /></ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="右对齐"><TextAlignRight size={15} /></ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}`,
    },
  ],
}

export default demo
