import * as React from 'react'
import { ChartBarIcon, ListBulletsIcon, SquaresFourIcon } from '@phosphor-icons/react'
import {
  SegmentedControl,
  SegmentedControlBadge,
  SegmentedControlItem,
} from '@/components/ui/segmented-control'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function SegmentedBasicDemo() {
  const [v, setV] = React.useState<'day' | 'week' | 'month'>('week')
  return (
    <SegmentedControl
      value={v}
      onValueChange={setV}
      aria-label="时间范围"
      options={[
        { value: 'day', label: '今日' },
        { value: 'week', label: '近 7 天' },
        { value: 'month', label: '本月' },
      ]}
    />
  )
}

function SegmentedIconsDemo() {
  const [view, setView] = React.useState<'bento' | 'list' | 'chart'>('bento')
  return (
    <div className="flex flex-col items-center gap-3">
      <SegmentedControl
        value={view}
        onValueChange={setView}
        aria-label="视图切换"
        options={[
          { value: 'bento', label: '网格', icon: <SquaresFourIcon size={15} weight="bold" /> },
          { value: 'list', label: '列表', icon: <ListBulletsIcon size={15} weight="bold" />, badge: 12 },
          { value: 'chart', label: '趋势', icon: <ChartBarIcon size={15} weight="bold" />, badge: '新' },
        ]}
      />
    </div>
  )
}

function SegmentedSizesDemo() {
  const [sm, setSm] = React.useState<'all' | 'online' | 'alert'>('all')
  const [md, setMd] = React.useState<'all' | 'online' | 'alert'>('online')
  const opts = [
    { value: 'all' as const, label: '全部节点' },
    { value: 'online' as const, label: '在线' },
    { value: 'alert' as const, label: '告警' },
  ]
  return (
    <div className="flex flex-col items-center gap-4">
      <SegmentedControl size="sm" value={sm} onValueChange={setSm} options={opts} />
      <SegmentedControl size="md" value={md} onValueChange={setMd} options={opts} />
    </div>
  )
}

function SegmentedCompositionDemo() {
  const [status, setStatus] = React.useState('open')
  return (
    <SegmentedControl
      value={status}
      onValueChange={setStatus}
      aria-label="工单状态"
      className="w-full max-w-96 [&_[data-slot=segmented-control-item]]:flex-1"
    >
      <SegmentedControlItem value="open">
        待处理
        <SegmentedControlBadge>8</SegmentedControlBadge>
      </SegmentedControlItem>
      <SegmentedControlItem value="pending">等待回复</SegmentedControlItem>
      <SegmentedControlItem value="closed">已关闭</SegmentedControlItem>
    </SegmentedControl>
  )
}

function SegmentedDarkDemo() {
  const [tab, setTab] = React.useState<'realtime' | 'history' | 'forecast'>('realtime')
  return (
    <SegmentedControl
      dark
      value={tab}
      onValueChange={setTab}
      options={[
        { value: 'realtime', label: '实时流量' },
        { value: 'history', label: '历史回放' },
        { value: 'forecast', label: '容量预测', badge: 'AI' },
      ]}
    />
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <SegmentedBasicDemo />,
    code: `import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [range, setRange] = React.useState<'day' | 'week' | 'month'>('week')
  return (
    <SegmentedControl
      value={range}
      onValueChange={setRange}
      options={[
        { value: 'day', label: '今日' },
        { value: 'week', label: '近 7 天' },
        { value: 'month', label: '本月' },
      ]}
    />
  )
}`,
  },
  examples: [
    {
      id: 'icons-and-badges',
      title: '图标与角标',
      minHeight: 160,
      render: () => <SegmentedIconsDemo />,
      code: `import * as React from 'react'
import { ChartBarIcon, ListBulletsIcon, SquaresFourIcon } from '@phosphor-icons/react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [view, setView] = React.useState<'bento' | 'list' | 'chart'>('bento')
  return (
    <SegmentedControl
      value={view}
      onValueChange={setView}
      options={[
        { value: 'bento', label: '网格', icon: <SquaresFourIcon size={15} weight="bold" /> },
        { value: 'list', label: '列表', icon: <ListBulletsIcon size={15} weight="bold" />, badge: 12 },
        { value: 'chart', label: '趋势', icon: <ChartBarIcon size={15} weight="bold" />, badge: '新' },
      ]}
    />
  )
}`,
    },
    {
      id: 'sizes',
      title: '尺寸',
      minHeight: 170,
      render: () => <SegmentedSizesDemo />,
      code: `import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [v, setV] = React.useState('all')
  const options = [
    { value: 'all', label: '全部节点' },
    { value: 'online', label: '在线' },
    { value: 'alert', label: '告警' },
  ]
  return (
    <div className="flex flex-col gap-3">
      <SegmentedControl size="sm" value={v} onValueChange={setV} options={options} />
      <SegmentedControl size="md" value={v} onValueChange={setV} options={options} />
    </div>
  )
}`,
    },
    {
      id: 'dark-mode',
      title: '深色背景',
      surface: 'dark',
      minHeight: 150,
      render: () => <SegmentedDarkDemo />,
      code: `import * as React from 'react'
import { SegmentedControl } from '@/components/ui/segmented-control'

export function Example() {
  const [tab, setTab] = React.useState<'realtime' | 'history' | 'forecast'>('realtime')
  return (
    <SegmentedControl
      dark
      value={tab}
      onValueChange={setTab}
      options={[
        { value: 'realtime', label: '实时流量' },
        { value: 'history', label: '历史回放' },
        { value: 'forecast', label: '容量预测', badge: 'AI' },
      ]}
    />
  )
}`,
    },
    {
      id: 'composition',
      title: '组合写法',
      description: '把 SegmentedControlItem 写成 children；className 加在胶囊轨道上，子项用 data-slot 定位。',
      minHeight: 150,
      render: () => <SegmentedCompositionDemo />,
      code: `import * as React from 'react'
import {
  SegmentedControl,
  SegmentedControlBadge,
  SegmentedControlItem,
} from '@/components/ui/segmented-control'

export function Example() {
  const [status, setStatus] = React.useState('open')
  return (
    <SegmentedControl
      value={status}
      onValueChange={setStatus}
      aria-label="工单状态"
      className="w-full max-w-96 [&_[data-slot=segmented-control-item]]:flex-1"
    >
      <SegmentedControlItem value="open">
        待处理
        <SegmentedControlBadge>8</SegmentedControlBadge>
      </SegmentedControlItem>
      <SegmentedControlItem value="pending">等待回复</SegmentedControlItem>
      <SegmentedControlItem value="closed">已关闭</SegmentedControlItem>
    </SegmentedControl>
  )
}`,
    },
    {
      id: 'uncontrolled-disabled',
      title: '非受控与禁用项',
      description: '用 defaultValue 非受控使用，组合写法里给 SegmentedControlItem 设 disabled 禁用单项。',
      minHeight: 150,
      render: () => (
        <SegmentedControl defaultValue="standard" aria-label="计费方案">
          <SegmentedControlItem value="standard">标准版</SegmentedControlItem>
          <SegmentedControlItem value="pro">专业版</SegmentedControlItem>
          <SegmentedControlItem value="dedicated" disabled>独享版</SegmentedControlItem>
        </SegmentedControl>
      ),
      code: `import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control'

export function Example() {
  return (
    <SegmentedControl defaultValue="standard" aria-label="计费方案">
      <SegmentedControlItem value="standard">标准版</SegmentedControlItem>
      <SegmentedControlItem value="pro">专业版</SegmentedControlItem>
      <SegmentedControlItem value="dedicated" disabled>独享版</SegmentedControlItem>
    </SegmentedControl>
  )
}`,
    },
  ],
}

export default demo
