import * as React from 'react'
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
} from '@/components/ui/autocomplete'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const CLI_COMMANDS = [
  'deploy --env=production',
  'backup --target=nas-raid',
  'restart --service=gateway',
  'inspect --cluster=k3s-edge',
  'prune --images --force',
]

function AutocompleteHeroDemo() {
  const [val, setVal] = React.useState('')
  return (
    <div className="w-full max-w-sm">
      <Autocomplete items={CLI_COMMANDS} value={val} onValueChange={setVal}>
        <AutocompleteInput placeholder="输入命令" />
        <AutocompleteContent>
          <AutocompleteEmpty>没有匹配的命令</AutocompleteEmpty>
          <AutocompleteList>
            {(item: string) => (
              <AutocompleteItem key={item} value={item}>
                {item}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </div>
  )
}

function AutocompleteEmailDemo() {
  const [val, setVal] = React.useState('ops@')
  const suggestions = [
    'ops@example.com',
    'security@example.com',
    'release@example.com',
    'billing@example.com',
    'support@example.com',
  ]
  return (
    <div className="flex w-full max-w-sm flex-col gap-2.5">
      <Autocomplete items={suggestions} value={val} onValueChange={setVal}>
        <AutocompleteInput placeholder="收件人邮箱" showClear />
        <AutocompleteContent>
          <AutocompleteEmpty>没有匹配的邮箱</AutocompleteEmpty>
          <AutocompleteList>
            {(item: string) => (
              <AutocompleteItem key={item} value={item}>
                {item}
              </AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <div className="text-xs text-glaze-n500">当前输入：{val || '空'}</div>
    </div>
  )
}

const COMMAND_GROUPS = [
  {
    value: '发布与重启',
    items: ['deploy --env=production', 'restart --service=gateway'],
  },
  {
    value: '巡检与维护',
    items: ['backup --target=nas-raid', 'inspect --cluster=k3s-edge', 'prune --images --force'],
  },
]

function AutocompleteGroupedDemo() {
  const [val, setVal] = React.useState('')
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Autocomplete items={COMMAND_GROUPS} value={val} onValueChange={setVal}>
        <AutocompleteInput size="sm" showIcon={false} showClear placeholder="输入运维命令…" />
        <AutocompleteContent>
          <AutocompleteEmpty>没有匹配的命令</AutocompleteEmpty>
          <AutocompleteList>
            {(group: (typeof COMMAND_GROUPS)[number], index: number) => (
              <React.Fragment key={group.value}>
                {index > 0 && <AutocompleteSeparator />}
                <AutocompleteGroup items={group.items}>
                  <AutocompleteLabel>{group.value}</AutocompleteLabel>
                  <AutocompleteCollection>
                    {(item: string) => (
                      <AutocompleteItem key={item} value={item}>
                        {item}
                      </AutocompleteItem>
                    )}
                  </AutocompleteCollection>
                </AutocompleteGroup>
              </React.Fragment>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <Autocomplete items={CLI_COMMANDS} disabled defaultValue="inspect --cluster=k3s-edge">
        <AutocompleteInput aria-label="输入命令" size="sm" disabled />
        <AutocompleteContent>
          <AutocompleteList>
            {(item: string) => (
              <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>
            )}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <AutocompleteHeroDemo />,
    code: `import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'

const COMMANDS = ['deploy --env=production', 'backup --target=nas-raid', 'restart --service=gateway']

export function Example() {
  return (
    <Autocomplete items={COMMANDS}>
      <AutocompleteInput placeholder="输入命令" />
      <AutocompleteContent>
        <AutocompleteEmpty>没有匹配的命令</AutocompleteEmpty>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}`,
  },
  examples: [
    {
      id: 'controlled-email',
      title: '邮箱补全',
      render: () => <AutocompleteEmailDemo />,
      code: `import * as React from 'react'
import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'

const EMAILS = ['ops@example.com', 'security@example.com', 'release@example.com']

export function Example() {
  const [val, setVal] = React.useState('ops@')
  return (
    <Autocomplete items={EMAILS} value={val} onValueChange={setVal}>
      <AutocompleteInput placeholder="收件人邮箱" showClear />
      <AutocompleteContent>
        <AutocompleteEmpty>没有匹配的邮箱</AutocompleteEmpty>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}`,
    },
    {
      id: 'white-surface',
      title: '白底样式',
      surface: 'canvas',
      minHeight: 150,
      render: () => (
        <div className="w-full max-w-sm">
          <Autocomplete
            items={['cn-shanghai-edge', 'cn-beijing-core', 'ap-singapore-01', 'us-silicon-valley']}
          >
            <AutocompleteInput surface="white" placeholder="搜索节点" />
            <AutocompleteContent>
              <AutocompleteList>
                {(item: string) => (
                  <AutocompleteItem key={item} value={item}>
                    {item}
                  </AutocompleteItem>
                )}
              </AutocompleteList>
            </AutocompleteContent>
          </Autocomplete>
        </div>
      ),
      code: `import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from '@/components/ui/autocomplete'

export function Example() {
  return (
    <Autocomplete items={['cn-shanghai-edge', 'ap-singapore-01']}>
      <AutocompleteInput surface="white" placeholder="搜索节点" />
      <AutocompleteContent>
        <AutocompleteList>
          {(item: string) => (
            <AutocompleteItem key={item} value={item}>
              {item}
            </AutocompleteItem>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}`,
    },
    {
      id: 'grouped-and-disabled',
      title: '分组建议、紧凑尺寸与禁用',
      description: 'AutocompleteGroup、AutocompleteLabel、AutocompleteSeparator 与 AutocompleteCollection 组合分组；支持 size="sm"、showIcon={false} 与 disabled。',
      render: () => <AutocompleteGroupedDemo />,
      code: `import * as React from 'react'
import {
  Autocomplete,
  AutocompleteCollection,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  AutocompleteSeparator,
} from '@/components/ui/autocomplete'

const GROUPS = [
  { value: '发布与重启', items: ['deploy --env=production', 'restart --service=gateway'] },
  { value: '巡检与维护', items: ['backup --target=nas-raid', 'inspect --cluster=k3s-edge'] },
]

export function Example() {
  return (
    <Autocomplete items={GROUPS}>
      <AutocompleteInput size="sm" showIcon={false} showClear placeholder="输入运维命令…" />
      <AutocompleteContent>
        <AutocompleteEmpty>没有匹配的命令</AutocompleteEmpty>
        <AutocompleteList>
          {(group: (typeof GROUPS)[number], index: number) => (
            <React.Fragment key={group.value}>
              {index > 0 && <AutocompleteSeparator />}
              <AutocompleteGroup items={group.items}>
                <AutocompleteLabel>{group.value}</AutocompleteLabel>
                <AutocompleteCollection>
                  {(item: string) => (
                    <AutocompleteItem key={item} value={item}>{item}</AutocompleteItem>
                  )}
                </AutocompleteCollection>
              </AutocompleteGroup>
            </React.Fragment>
          )}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  )
}`,
    },
  ],
}

export default demo
