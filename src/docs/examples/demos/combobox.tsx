import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxTagInput,
  ComboboxValue,
  useComboboxAnchor,
} from '@/components/ui/combobox'
import type { ComponentDemoGroup } from '@/docs/examples/types'

interface Team {
  value: string
  label: string
  meta: string
}

const TEAM_ITEMS: Team[] = [
  { value: 'frontend', label: '前端', meta: '12 人' },
  { value: 'backend', label: '后端', meta: '18 人' },
  { value: 'design', label: '设计', meta: '5 人' },
  { value: 'qa', label: '测试', meta: '7 人' },
  { value: 'ops', label: '运维', meta: '4 人' },
  { value: 'data', label: '数据', meta: '6 人' },
]

function ComboboxTagInputDemo() {
  const [emails, setEmails] = React.useState(['lin@acme.dev', 'ops@acme.dev'])
  const [error, setError] = React.useState('')
  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      <ComboboxTagInput
        value={emails}
        onValueChange={setEmails}
        validate={(tag) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(tag)}
        onInput={() => setError('')}
        onReject={(rejections) => {
          const invalid = rejections.filter((r) => r.reason === 'invalid')
          setError(invalid.length > 0 ? `${invalid.length} 个邮箱格式不正确` : '')
        }}
        placeholder="输入邮箱回车，或粘贴逗号分隔列表…"
      />
      <p role="alert" className="m-0 text-sm text-glaze-coral-700 empty:hidden">
        {error}
      </p>
      <p className="m-0 text-sm text-glaze-n600">
        当前 {emails.length} 个收件人；空输入时连按两次 Backspace 可删掉最后一个。
      </p>
    </div>
  )
}

function ComboboxHeroDemo() {
  const [team, setTeam] = React.useState<Team | null>(TEAM_ITEMS[0])
  return (
    <div className="w-full max-w-sm">
      <Combobox items={TEAM_ITEMS} value={team} onValueChange={setTeam}>
        <ComboboxInput placeholder="选择团队" />
        <ComboboxContent>
          <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
          <ComboboxList>
            {(item: Team) => (
              <ComboboxItem key={item.value} value={item}>
                <span className="truncate">{item.label}</span>
                <span className="text-xs font-normal text-glaze-n600">{item.meta}</span>
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

function ComboboxMultipleDemo() {
  const anchor = useComboboxAnchor()
  const [teams, setTeams] = React.useState<Team[]>([TEAM_ITEMS[0], TEAM_ITEMS[3]])
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Combobox multiple items={TEAM_ITEMS} value={teams} onValueChange={setTeams}>
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(selected: Team[]) => (
              <>
                {selected.map((item) => (
                  <ComboboxChip key={item.value}>{item.label}</ComboboxChip>
                ))}
                <ComboboxChipsInput aria-label="添加团队" placeholder={selected.length === 0 ? '添加团队' : ''} />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
          <ComboboxList>
            {(item: Team) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          size="sm"
          variant="soft"
          onClick={() => setTeams([TEAM_ITEMS[0], TEAM_ITEMS[1], TEAM_ITEMS[3]])}
        >
          常用组合
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setTeams([])}>
          清空 ({teams.length})
        </Button>
      </div>
    </div>
  )
}

function ComboboxWhiteSurfaceDemo() {
  const [team, setTeam] = React.useState<Team | null>(null)
  return (
    <div className="w-full max-w-sm">
      <Combobox items={TEAM_ITEMS} value={team} onValueChange={setTeam}>
        <ComboboxInput surface="white" placeholder="搜索团队" />
        <ComboboxContent>
          <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
          <ComboboxList>
            {(item: Team) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

interface TeamGroup {
  value: string
  items: Team[]
}

const TEAM_GROUPS: TeamGroup[] = [
  {
    value: '研发与架构',
    items: [
      { value: 'frontend', label: '前端', meta: '12 人' },
      { value: 'backend', label: '后端', meta: '18 人' },
      { value: 'data', label: '数据', meta: '6 人' },
    ],
  },
  {
    value: '设计与保障',
    items: [
      { value: 'design', label: '设计', meta: '5 人' },
      { value: 'qa', label: '测试', meta: '7 人' },
      { value: 'ops', label: '运维', meta: '4 人' },
    ],
  },
]

function ComboboxGroupedDemo() {
  const [team, setTeam] = React.useState<Team | null>(TEAM_GROUPS[0].items[0])
  return (
    <div className="w-full max-w-sm">
      <Combobox items={TEAM_GROUPS} value={team} onValueChange={setTeam}>
        <ComboboxInput placeholder="按分组搜索团队" />
        <ComboboxContent>
          <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
          <ComboboxList>
            {(group: TeamGroup, index: number) => (
              <React.Fragment key={group.value}>
                {index > 0 && <ComboboxSeparator />}
                <ComboboxGroup items={group.items}>
                  <ComboboxLabel>{group.value}</ComboboxLabel>
                  <ComboboxCollection>
                    {(item: Team) => (
                      <ComboboxItem key={item.value} value={item}>
                        <span>{item.label}</span>
                        <span className="text-xs font-normal text-glaze-n600">{item.meta}</span>
                      </ComboboxItem>
                    )}
                  </ComboboxCollection>
                </ComboboxGroup>
              </React.Fragment>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <ComboboxHeroDemo />,
    code: `import * as React from 'react'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'

interface Team {
  value: string
  label: string
  meta: string
}

const TEAMS: Team[] = [
  { value: 'frontend', label: '前端', meta: '12 人' },
  { value: 'backend', label: '后端', meta: '18 人' },
  { value: 'design', label: '设计', meta: '5 人' },
]

export function Example() {
  const [team, setTeam] = React.useState<Team | null>(TEAMS[0])
  return (
    <Combobox items={TEAMS} value={team} onValueChange={setTeam}>
      <ComboboxInput placeholder="选择团队" />
      <ComboboxContent>
        <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
        <ComboboxList>
          {(item: Team) => (
            <ComboboxItem key={item.value} value={item}>
              <span className="truncate">{item.label}</span>
              <span className="text-xs font-normal text-glaze-n600">{item.meta}</span>
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}`,
  },
  examples: [
    {
      id: 'multi-presets',
      title: '多选',
      description: '传 multiple，输入框换成 ComboboxChips；useComboboxAnchor 让下拉面板对齐整个标签框。',
      render: () => <ComboboxMultipleDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from '@/components/ui/combobox'

interface Team {
  value: string
  label: string
}

const TEAMS: Team[] = [
  { value: 'frontend', label: '前端' },
  { value: 'backend', label: '后端' },
  { value: 'qa', label: '测试' },
]

export function Example() {
  const anchor = useComboboxAnchor()
  const [teams, setTeams] = React.useState<Team[]>([TEAMS[0]])
  return (
    <div className="flex flex-col gap-3">
      <Combobox multiple items={TEAMS} value={teams} onValueChange={setTeams}>
        <ComboboxChips ref={anchor}>
          <ComboboxValue>
            {(selected: Team[]) => (
              <>
                {selected.map((item) => (
                  <ComboboxChip key={item.value}>{item.label}</ComboboxChip>
                ))}
                <ComboboxChipsInput aria-label="添加团队" placeholder={selected.length === 0 ? '添加团队' : ''} />
              </>
            )}
          </ComboboxValue>
        </ComboboxChips>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
          <ComboboxList>
            {(item: Team) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <Button size="sm" variant="ghost" onClick={() => setTeams([])}>
        清空
      </Button>
    </div>
  )
}`,
    },
    {
      id: 'empty-and-surface',
      title: '无结果提示',
      surface: 'canvas',
      minHeight: 160,
      render: () => <ComboboxWhiteSurfaceDemo />,
      code: `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'

const TEAMS = [{ value: 'frontend', label: '前端' }]

export function Example() {
  return (
    <Combobox items={TEAMS}>
      <ComboboxInput surface="white" placeholder="搜索团队" />
      <ComboboxContent>
        <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
        <ComboboxList>
          {(item: (typeof TEAMS)[number]) => (
            <ComboboxItem key={item.value} value={item}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}`,
    },
    {
      id: 'tag-input',
      title: '自由标签输入',
      description: 'ComboboxTagInput 不需要预设选项；没通过 validate 的内容留在输入框里，用 onReject 显示原因。',
      minHeight: 160,
      render: () => <ComboboxTagInputDemo />,
      code: `import * as React from 'react'
import { ComboboxTagInput } from '@/components/ui/combobox'

export function Example() {
  const [emails, setEmails] = React.useState(['lin@acme.dev', 'ops@acme.dev'])
  const [error, setError] = React.useState('')
  return (
    <div className="flex flex-col gap-2">
      <ComboboxTagInput
        value={emails}
        onValueChange={setEmails}
        validate={(tag) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(tag)}
        onInput={() => setError('')}
        onReject={(rejections) => {
          const invalid = rejections.filter((r) => r.reason === 'invalid')
          setError(invalid.length > 0 ? \`\${invalid.length} 个邮箱格式不正确\` : '')
        }}
        placeholder="输入邮箱回车，或粘贴逗号分隔列表…"
      />
      <p role="alert" className="m-0 text-sm text-glaze-coral-700 empty:hidden">
        {error}
      </p>
    </div>
  )
}`,
    },
    {
      id: 'grouped-items',
      title: '分组选项',
      description: '使用 ComboboxGroup、ComboboxLabel、ComboboxSeparator 和 ComboboxCollection 渲染分组列表。',
      render: () => <ComboboxGroupedDemo />,
      code: `import * as React from 'react'
import {
  Combobox,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
} from '@/components/ui/combobox'

const GROUPS = [
  { value: '研发与架构', items: [{ value: 'frontend', label: '前端' }, { value: 'backend', label: '后端' }] },
  { value: '设计与保障', items: [{ value: 'design', label: '设计' }, { value: 'ops', label: '运维' }] },
]

export function Example() {
  return (
    <Combobox items={GROUPS}>
      <ComboboxInput placeholder="按分组搜索团队" />
      <ComboboxContent>
        <ComboboxEmpty>没有匹配的团队</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof GROUPS)[number], index: number) => (
            <React.Fragment key={group.value}>
              {index > 0 && <ComboboxSeparator />}
              <ComboboxGroup items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item: (typeof GROUPS)[number]['items'][number]) => (
                    <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            </React.Fragment>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}`,
    },
    {
      id: 'input-options',
      title: '尺寸、图标开关与上限控制',
      description: 'ComboboxInput 支持 size="sm"、showIcon、showClear、disabled；ComboboxTagInput 支持 maxTags 与 surface="white"。',
      surface: 'canvas',
      render: () => (
        <div className="flex w-full max-w-sm flex-col gap-3">
          <Combobox items={TEAM_ITEMS} defaultValue={TEAM_ITEMS[0]}>
            <ComboboxInput aria-label="选择团队" size="sm" surface="white" showIcon={false} showClear={false} />
            <ComboboxContent>
              <ComboboxList>
                {(item: Team) => (
                  <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
          <ComboboxTagInput
            surface="white"
            defaultValue={['prod', 'edge']}
            maxTags={4}
            placeholder="最多添加 4 个标签…"
          />
        </div>
      ),
      code: `import {
  Combobox,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxTagInput,
} from '@/components/ui/combobox'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Combobox items={[{ value: 'frontend', label: '前端' }]}>
        <ComboboxInput aria-label="选择团队" size="sm" surface="white" showIcon={false} showClear={false} />
        <ComboboxContent>
          <ComboboxList>
            {(item: { value: string; label: string }) => (
              <ComboboxItem key={item.value} value={item}>{item.label}</ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
      <ComboboxTagInput surface="white" defaultValue={['prod', 'edge']} maxTags={4} />
    </div>
  )
}`,
    },
  ],
}

export default demo
