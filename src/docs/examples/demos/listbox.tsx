import * as React from 'react'
import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const ROOMS = [
  { value: '301', label: '301 会议室', description: '8 人 · 投屏' },
  { value: '302', label: '302 会议室', description: '4 人 · 白板' },
  { value: '501', label: '501 会议室', description: '20 人 · 视频会议' },
  { value: '502', label: '502 会议室', description: '维修中', disabled: true },
]

function ListboxHeroDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox defaultValue="301">
        <ListboxLabel>会议室</ListboxLabel>
        <ListboxList>
          {ROOMS.map((room) => (
            <ListboxItem
              key={room.value}
              value={room.value}
              description={room.description}
              disabled={room.disabled}
            >
              {room.label}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}

const ISSUE_LABELS = ['缺陷', '设计', '文档', '新功能', '性能', '安全', '测试']

function ListboxMultipleDemo() {
  const [labels, setLabels] = React.useState(['缺陷', '性能'])
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox multiple value={labels} onValueChange={setLabels}>
        <div className="flex items-center justify-between">
          <ListboxLabel>标签</ListboxLabel>
          <span className="text-xs text-glaze-n600">已选 {labels.length} 项</span>
        </div>
        <ListboxList className="max-h-56">
          {ISSUE_LABELS.map((label) => (
            <ListboxItem key={label} value={label}>
              {label}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}

const FILES = ['合同终稿.pdf', '报价单.xlsx', '产品照片.zip', '会议纪要.docx', '发票.pdf']

function ListboxOptInDemo() {
  const [files, setFiles] = React.useState(['合同终稿.pdf'])
  return (
    <div className="w-full max-w-xs">
      <Listbox multiple="opt-in" activateOnFocus value={files} onValueChange={setFiles}>
        <ListboxList aria-label="文件">
          {FILES.map((file) => (
            <ListboxItem key={file} value={file}>
              {file}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}

const ASSIGNEES = [
  {
    team: '工程',
    members: [
      { id: 'chen', name: '陈屿' },
      { id: 'zhou', name: '周宁' },
    ],
  },
  {
    team: '设计',
    members: [
      { id: 'lin', name: '林夏' },
      { id: 'xu', name: '许安' },
    ],
  },
]

function ListboxGroupedDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox defaultValue="zhou">
        <ListboxLabel>负责人</ListboxLabel>
        <ListboxList>
          {ASSIGNEES.map((group) => (
            <ListboxGroup key={group.team}>
              <ListboxGroupLabel>{group.team}</ListboxGroupLabel>
              {group.members.map((member) => (
                <ListboxItem key={member.id} value={member.id}>
                  {member.name}
                </ListboxItem>
              ))}
            </ListboxGroup>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}

const TIME_SLOTS = ['09:00', '10:30', '14:00', '15:30']

function ListboxHorizontalDemo() {
  return (
    <div className="flex flex-col gap-2">
      <Listbox orientation="horizontal" defaultValue="10:30">
        <ListboxLabel>预约时间</ListboxLabel>
        <ListboxList>
          {TIME_SLOTS.map((time) => (
            <ListboxItem key={time} value={time} disabled={time === '14:00'}>
              {time}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <ListboxHeroDemo />,
    code: `import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const ROOMS = [
  { value: '301', label: '301 会议室', description: '8 人 · 投屏' },
  { value: '302', label: '302 会议室', description: '4 人 · 白板' },
  { value: '501', label: '501 会议室', description: '20 人 · 视频会议' },
  { value: '502', label: '502 会议室', description: '维修中', disabled: true },
]

export function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox defaultValue="301">
        <ListboxLabel>会议室</ListboxLabel>
        <ListboxList>
          {ROOMS.map((room) => (
            <ListboxItem
              key={room.value}
              value={room.value}
              description={room.description}
              disabled={room.disabled}
            >
              {room.label}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'multiple',
      title: '多选',
      description: '按住 Shift 点击可以连选一段。',
      render: () => <ListboxMultipleDemo />,
      code: `import * as React from 'react'
import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const ISSUE_LABELS = ['缺陷', '设计', '文档', '新功能', '性能', '安全', '测试']

export function Example() {
  const [labels, setLabels] = React.useState(['缺陷', '性能'])
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox multiple value={labels} onValueChange={setLabels}>
        <div className="flex items-center justify-between">
          <ListboxLabel>标签</ListboxLabel>
          <span className="text-xs text-glaze-n600">已选 {labels.length} 项</span>
        </div>
        <ListboxList className="max-h-56">
          {ISSUE_LABELS.map((label) => (
            <ListboxItem key={label} value={label}>
              {label}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}`,
    },
    {
      id: 'opt-in',
      title: '像文件列表那样选择',
      description: 'multiple="opt-in" 时点击只选一项，按住 ⌘ 或 Ctrl 再点可以多选。',
      render: () => <ListboxOptInDemo />,
      code: `import * as React from 'react'
import { Listbox, ListboxItem, ListboxList } from '@/components/ui/listbox'

const FILES = ['合同终稿.pdf', '报价单.xlsx', '产品照片.zip', '会议纪要.docx', '发票.pdf']

export function Example() {
  const [files, setFiles] = React.useState(['合同终稿.pdf'])
  return (
    <div className="w-full max-w-xs">
      <Listbox multiple="opt-in" activateOnFocus value={files} onValueChange={setFiles}>
        <ListboxList aria-label="文件">
          {FILES.map((file) => (
            <ListboxItem key={file} value={file}>
              {file}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}`,
    },
    {
      id: 'grouped',
      title: '分组',
      render: () => <ListboxGroupedDemo />,
      code: `import {
  Listbox,
  ListboxGroup,
  ListboxGroupLabel,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const ASSIGNEES = [
  {
    team: '工程',
    members: [
      { id: 'chen', name: '陈屿' },
      { id: 'zhou', name: '周宁' },
    ],
  },
  {
    team: '设计',
    members: [
      { id: 'lin', name: '林夏' },
      { id: 'xu', name: '许安' },
    ],
  },
]

export function Example() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2">
      <Listbox defaultValue="zhou">
        <ListboxLabel>负责人</ListboxLabel>
        <ListboxList>
          {ASSIGNEES.map((group) => (
            <ListboxGroup key={group.team}>
              <ListboxGroupLabel>{group.team}</ListboxGroupLabel>
              {group.members.map((member) => (
                <ListboxItem key={member.id} value={member.id}>
                  {member.name}
                </ListboxItem>
              ))}
            </ListboxGroup>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}`,
    },
    {
      id: 'horizontal',
      title: '横排与禁用',
      render: () => <ListboxHorizontalDemo />,
      code: `import {
  Listbox,
  ListboxItem,
  ListboxLabel,
  ListboxList,
} from '@/components/ui/listbox'

const TIME_SLOTS = ['09:00', '10:30', '14:00', '15:30']

export function Example() {
  return (
    <div className="flex flex-col gap-2">
      <Listbox orientation="horizontal" defaultValue="10:30">
        <ListboxLabel>预约时间</ListboxLabel>
        <ListboxList>
          {TIME_SLOTS.map((time) => (
            <ListboxItem key={time} value={time} disabled={time === '14:00'}>
              {time}
            </ListboxItem>
          ))}
        </ListboxList>
      </Listbox>
    </div>
  )
}`,
    },
  ],
}

export default demo
