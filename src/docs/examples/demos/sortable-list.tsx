import * as React from 'react'
import { LockSimpleIcon } from '@phosphor-icons/react'
import { SortableList, SortableListHandle, SortableListItem } from '@/components/ui/sortable-list'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const STOPS = [
  { id: 'museum', name: '省博物馆', time: '2 小时' },
  { id: 'lunch', name: '老城区午饭', time: '1 小时' },
  { id: 'lake', name: '东湖骑行', time: '1.5 小时' },
  { id: 'tower', name: '黄鹤楼', time: '1 小时' },
]

const PHOTOS = [
  { id: 'sunrise', src: '/photos/sunrise.svg', alt: '群山日出' },
  { id: 'lake', src: '/photos/lake.svg', alt: '湖上帆船' },
  { id: 'forest', src: '/photos/forest.svg', alt: '松林' },
  { id: 'camp', src: '/photos/camp.svg', alt: '星空下的帐篷' },
  { id: 'coast', src: '/photos/coast.svg', alt: '海边灯塔' },
  { id: 'dunes', src: '/photos/dunes.svg', alt: '沙丘' },
]

const STEPS = [
  { id: 'submit', name: '提交申请', locked: true },
  { id: 'manager', name: '直属主管审批', locked: false },
  { id: 'finance', name: '财务复核', locked: false },
  { id: 'legal', name: '法务复核', locked: false },
]

function SortableListHeroDemo() {
  const [stops, setStops] = React.useState(STOPS)

  return (
    <SortableList
      items={stops}
      onItemsChange={setStops}
      itemToStringLabel={(stop) => stop.name}
      className="w-full max-w-sm"
    >
      {stops.map((stop) => (
        <SortableListItem key={stop.id} value={stop.id}>
          <SortableListHandle />
          <span className="flex-1 font-medium">{stop.name}</span>
          <span className="text-xs text-glaze-n600">{stop.time}</span>
        </SortableListItem>
      ))}
    </SortableList>
  )
}

function SortableListWholeRowDemo() {
  const [columns, setColumns] = React.useState(['姓名', '部门', '入职日期', '邮箱'])

  return (
    <SortableList items={columns} onItemsChange={setColumns} className="w-full max-w-xs gap-1.5">
      {columns.map((column) => (
        <SortableListItem key={column} value={column}>
          {column}
        </SortableListItem>
      ))}
    </SortableList>
  )
}

function SortableListHorizontalDemo() {
  const [photos, setPhotos] = React.useState(PHOTOS)

  return (
    <SortableList
      orientation="horizontal"
      items={photos}
      onItemsChange={setPhotos}
      itemToStringLabel={(photo) => photo.alt}
      className="grid w-full max-w-md grid-cols-3"
    >
      {photos.map((photo) => (
        <SortableListItem key={photo.id} value={photo.id} className="overflow-hidden p-0">
          <img src={photo.src} alt={photo.alt} draggable={false} className="aspect-4/3 w-full object-cover" />
        </SortableListItem>
      ))}
    </SortableList>
  )
}

function SortableListLockedDemo() {
  const [steps, setSteps] = React.useState(STEPS)

  return (
    <SortableList
      items={steps}
      onItemsChange={(next, eventDetails) => (next[0].locked ? setSteps(next) : eventDetails.cancel())}
      itemToStringLabel={(step) => step.name}
      className="w-full max-w-sm"
    >
      {steps.map((step) => (
        <SortableListItem key={step.id} value={step.id} disabled={step.locked}>
          {step.locked ? (
            <LockSimpleIcon size={16} className="mx-1 text-glaze-n500" />
          ) : (
            <SortableListHandle />
          )}
          {step.name}
        </SortableListItem>
      ))}
    </SortableList>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 320,
    render: () => <SortableListHeroDemo />,
    code: `import * as React from 'react'
import { SortableList, SortableListHandle, SortableListItem } from '@/components/ui/sortable-list'

const STOPS = [
  { id: 'museum', name: '省博物馆', time: '2 小时' },
  { id: 'lunch', name: '老城区午饭', time: '1 小时' },
  { id: 'lake', name: '东湖骑行', time: '1.5 小时' },
  { id: 'tower', name: '黄鹤楼', time: '1 小时' },
]

export function Example() {
  const [stops, setStops] = React.useState(STOPS)

  return (
    <SortableList
      items={stops}
      onItemsChange={setStops}
      itemToStringLabel={(stop) => stop.name}
      className="w-full max-w-sm"
    >
      {stops.map((stop) => (
        <SortableListItem key={stop.id} value={stop.id}>
          <SortableListHandle />
          <span className="flex-1 font-medium">{stop.name}</span>
          <span className="text-xs text-glaze-n600">{stop.time}</span>
        </SortableListItem>
      ))}
    </SortableList>
  )
}`,
  },
  examples: [
    {
      id: 'whole-row',
      title: '拖动整行',
      description: '不放 SortableListHandle 时，整行都能拖。',
      minHeight: 260,
      render: () => <SortableListWholeRowDemo />,
      code: `import * as React from 'react'
import { SortableList, SortableListItem } from '@/components/ui/sortable-list'

export function Example() {
  const [columns, setColumns] = React.useState(['姓名', '部门', '入职日期', '邮箱'])

  return (
    <SortableList items={columns} onItemsChange={setColumns} className="w-full max-w-xs gap-1.5">
      {columns.map((column) => (
        <SortableListItem key={column} value={column}>
          {column}
        </SortableListItem>
      ))}
    </SortableList>
  )
}`,
    },
    {
      id: 'horizontal',
      title: '横排和网格',
      description: 'orientation 横排，自动换行；固定列数用 grid 类名。',
      minHeight: 340,
      render: () => <SortableListHorizontalDemo />,
      code: `import * as React from 'react'
import { SortableList, SortableListItem } from '@/components/ui/sortable-list'

const PHOTOS = [
  { id: 'sunrise', src: '/photos/sunrise.svg', alt: '群山日出' },
  { id: 'lake', src: '/photos/lake.svg', alt: '湖上帆船' },
  { id: 'forest', src: '/photos/forest.svg', alt: '松林' },
  { id: 'camp', src: '/photos/camp.svg', alt: '星空下的帐篷' },
  { id: 'coast', src: '/photos/coast.svg', alt: '海边灯塔' },
  { id: 'dunes', src: '/photos/dunes.svg', alt: '沙丘' },
]

export function Example() {
  const [photos, setPhotos] = React.useState(PHOTOS)

  return (
    <SortableList
      orientation="horizontal"
      items={photos}
      onItemsChange={setPhotos}
      itemToStringLabel={(photo) => photo.alt}
      className="grid w-full max-w-md grid-cols-3"
    >
      {photos.map((photo) => (
        <SortableListItem key={photo.id} value={photo.id} className="overflow-hidden p-0">
          <img src={photo.src} alt={photo.alt} draggable={false} className="aspect-4/3 w-full object-cover" />
        </SortableListItem>
      ))}
    </SortableList>
  )
}`,
    },
    {
      id: 'locked',
      title: '固定某一项',
      minHeight: 280,
      render: () => <SortableListLockedDemo />,
      code: `import * as React from 'react'
import { LockSimpleIcon } from '@phosphor-icons/react'
import { SortableList, SortableListHandle, SortableListItem } from '@/components/ui/sortable-list'

const STEPS = [
  { id: 'submit', name: '提交申请', locked: true },
  { id: 'manager', name: '直属主管审批', locked: false },
  { id: 'finance', name: '财务复核', locked: false },
  { id: 'legal', name: '法务复核', locked: false },
]

export function Example() {
  const [steps, setSteps] = React.useState(STEPS)

  return (
    <SortableList
      items={steps}
      onItemsChange={(next, eventDetails) => (next[0].locked ? setSteps(next) : eventDetails.cancel())}
      itemToStringLabel={(step) => step.name}
      className="w-full max-w-sm"
    >
      {steps.map((step) => (
        <SortableListItem key={step.id} value={step.id} disabled={step.locked}>
          {step.locked ? (
            <LockSimpleIcon size={16} className="mx-1 text-glaze-n500" />
          ) : (
            <SortableListHandle />
          )}
          {step.name}
        </SortableListItem>
      ))}
    </SortableList>
  )
}`,
    },
  ],
}

export default demo
