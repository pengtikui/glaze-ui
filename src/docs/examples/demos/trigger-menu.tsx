import * as React from 'react'
import { ListBulletsIcon, TranslateIcon, TrashIcon } from '@phosphor-icons/react'
import {
  AiPromptInput,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
} from '@/components/ui/ai-prompt-input'
import { HueTag } from '@/components/ui/hue-tag'
import {
  TriggerMenu,
  TriggerMenuCollection,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuLabel,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/ui/trigger-menu'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const MEMBERS = [
  { value: 'lin', label: '林悦', role: '产品' },
  { value: 'chen', label: '陈舟', role: '设计' },
  { value: 'zhou', label: '周宁', role: '后端' },
  { value: 'xu', label: '许然', role: '测试' },
]

const ISSUES = [
  { value: '1042', label: '1042', role: '导出报表超时' },
  { value: '1038', label: '1038', role: '退款金额显示错误' },
  { value: '1025', label: '1025', role: '搜索结果重复' },
]

const COMMANDS = [
  { value: 'summary', label: '总结', icon: <ListBulletsIcon size={16} /> },
  { value: 'translate', label: '翻译', icon: <TranslateIcon size={16} /> },
  { value: 'clear', label: '清空对话', icon: <TrashIcon size={16} /> },
]

function TriggerMenuCommandDemo() {
  const [text, setText] = React.useState('')
  const [command, setCommand] = React.useState<string | null>(null)

  return (
    <AiPromptInput
      surface="soft"
      className="max-w-md"
      onSubmit={() => {
        setText('')
        setCommand(null)
      }}
    >
      <TriggerMenu
        triggers={[{ char: '/', items: COMMANDS, position: 'line' }]}
        value={text}
        onValueChange={setText}
        itemToInsertText={() => ''}
        onItemSelect={(item) => setCommand(item.label)}
      >
        <TriggerMenuInput
          aria-label="消息"
          placeholder="输入 / 选择命令"
          render={<AiPromptInputTextarea />}
        />
        <TriggerMenuContent>
          <TriggerMenuEmpty>没有这个命令</TriggerMenuEmpty>
          <TriggerMenuList>
            {(item: (typeof COMMANDS)[number]) => (
              <TriggerMenuItem key={item.value} value={item}>
                {item.icon}
                {item.label}
              </TriggerMenuItem>
            )}
          </TriggerMenuList>
        </TriggerMenuContent>
      </TriggerMenu>
      <AiPromptInputToolbar>
        <AiPromptInputTools>
          {command && <HueTag size="sm">{command}</HueTag>}
        </AiPromptInputTools>
        <AiPromptInputSubmit disabled={!text.trim() && !command} />
      </AiPromptInputToolbar>
    </AiPromptInput>
  )
}

const CUSTOMERS = ['青禾超市', '青山书店', '南风咖啡', '南巷面馆', '北岸花店']

/** Stands in for a request to the server. */
function searchCustomers(query: string): Promise<string[]> {
  return new Promise((resolve) => {
    const matches = CUSTOMERS.filter((name) => name.toLowerCase().includes(query.toLowerCase()))
    setTimeout(() => resolve(matches), 500)
  })
}

function TriggerMenuRemoteDemo() {
  const [query, setQuery] = React.useState<string | null>(null)
  const [items, setItems] = React.useState<string[]>([])
  const [isLoading, setIsLoading] = React.useState(false)

  React.useEffect(() => {
    if (query === null) return
    let isCurrent = true
    setIsLoading(true)
    searchCustomers(query).then((result) => {
      if (!isCurrent) return
      setItems(result)
      setIsLoading(false)
    })
    return () => {
      isCurrent = false
    }
  }, [query])

  return (
    <TriggerMenu
      triggers={[{ char: '@', items: isLoading ? [] : items }]}
      filter={null}
      onQueryChange={(next) => setQuery(next && next.query)}
    >
      <TriggerMenuInput aria-label="跟进记录" placeholder="输入 @ 查找客户" />
      <TriggerMenuContent>
        <TriggerMenuStatus>{isLoading && '正在查找…'}</TriggerMenuStatus>
        <TriggerMenuEmpty>{!isLoading && '没有这个客户'}</TriggerMenuEmpty>
        <TriggerMenuList>
          {(name: string) => (
            <TriggerMenuItem key={name} value={name}>
              {name}
            </TriggerMenuItem>
          )}
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}

const TEAMS = [
  { value: '设计组', items: ['陈舟', '苏晴'] },
  { value: '研发组', items: ['周宁', '许然', '何川'] },
]

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 260,
    render: () => (
      <div className="w-full max-w-md">
        <TriggerMenu
          triggers={[
            { char: '@', items: MEMBERS },
            { char: '#', items: ISSUES },
          ]}
        >
          <TriggerMenuInput aria-label="评论" placeholder="输入 @ 提到同事，# 引用工单" />
          <TriggerMenuContent>
            <TriggerMenuEmpty>没有匹配的结果</TriggerMenuEmpty>
            <TriggerMenuList>
              {(item: (typeof MEMBERS)[number]) => (
                <TriggerMenuItem key={item.value} value={item}>
                  <span className="font-medium">{item.label}</span>
                  <span className="ml-auto truncate text-glaze-n600">{item.role}</span>
                </TriggerMenuItem>
              )}
            </TriggerMenuList>
          </TriggerMenuContent>
        </TriggerMenu>
      </div>
    ),
    code: `import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
} from '@/components/ui/trigger-menu'

const MEMBERS = [
  { value: 'lin', label: '林悦', role: '产品' },
  { value: 'chen', label: '陈舟', role: '设计' },
  { value: 'zhou', label: '周宁', role: '后端' },
  { value: 'xu', label: '许然', role: '测试' },
]

const ISSUES = [
  { value: '1042', label: '1042', role: '导出报表超时' },
  { value: '1038', label: '1038', role: '退款金额显示错误' },
  { value: '1025', label: '1025', role: '搜索结果重复' },
]

export function Example() {
  return (
    <TriggerMenu
      triggers={[
        { char: '@', items: MEMBERS },
        { char: '#', items: ISSUES },
      ]}
    >
      <TriggerMenuInput aria-label="评论" placeholder="输入 @ 提到同事，# 引用工单" />
      <TriggerMenuContent>
        <TriggerMenuEmpty>没有匹配的结果</TriggerMenuEmpty>
        <TriggerMenuList>
          {(item: (typeof MEMBERS)[number]) => (
            <TriggerMenuItem key={item.value} value={item}>
              <span className="font-medium">{item.label}</span>
              <span className="ml-auto truncate text-glaze-n600">{item.role}</span>
            </TriggerMenuItem>
          )}
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}`,
  },
  examples: [
    {
      id: 'commands',
      title: '选择命令',
      description: 'position: "line" 只在行首触发，itemToInsertText 返回空字符串时不留下文字。',
      minHeight: 230,
      render: () => <TriggerMenuCommandDemo />,
      code: `import * as React from 'react'
import { ListBulletsIcon, TranslateIcon, TrashIcon } from '@phosphor-icons/react'
import {
  AiPromptInput,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
} from '@/components/ui/ai-prompt-input'
import { HueTag } from '@/components/ui/hue-tag'
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
} from '@/components/ui/trigger-menu'

const COMMANDS = [
  { value: 'summary', label: '总结', icon: <ListBulletsIcon size={16} /> },
  { value: 'translate', label: '翻译', icon: <TranslateIcon size={16} /> },
  { value: 'clear', label: '清空对话', icon: <TrashIcon size={16} /> },
]

export function Example() {
  const [text, setText] = React.useState('')
  const [command, setCommand] = React.useState<string | null>(null)

  return (
    <AiPromptInput
      surface="soft"
      className="max-w-md"
      onSubmit={() => {
        setText('')
        setCommand(null)
      }}
    >
      <TriggerMenu
        triggers={[{ char: '/', items: COMMANDS, position: 'line' }]}
        value={text}
        onValueChange={setText}
        itemToInsertText={() => ''}
        onItemSelect={(item) => setCommand(item.label)}
      >
        <TriggerMenuInput
          aria-label="消息"
          placeholder="输入 / 选择命令"
          render={<AiPromptInputTextarea />}
        />
        <TriggerMenuContent>
          <TriggerMenuEmpty>没有这个命令</TriggerMenuEmpty>
          <TriggerMenuList>
            {(item: (typeof COMMANDS)[number]) => (
              <TriggerMenuItem key={item.value} value={item}>
                {item.icon}
                {item.label}
              </TriggerMenuItem>
            )}
          </TriggerMenuList>
        </TriggerMenuContent>
      </TriggerMenu>
      <AiPromptInputToolbar>
        <AiPromptInputTools>
          {command && <HueTag size="sm">{command}</HueTag>}
        </AiPromptInputTools>
        <AiPromptInputSubmit disabled={!text.trim() && !command} />
      </AiPromptInputToolbar>
    </AiPromptInput>
  )
}`,
    },
    {
      id: 'groups',
      title: '分组',
      minHeight: 230,
      render: () => (
        <div className="w-full max-w-md">
          <TriggerMenu triggers={[{ char: '@', items: TEAMS }]}>
            <TriggerMenuInput aria-label="备注" placeholder="输入 @ 选择成员" />
            <TriggerMenuContent>
              <TriggerMenuEmpty>没有匹配的成员</TriggerMenuEmpty>
              <TriggerMenuList>
                {(team: (typeof TEAMS)[number]) => (
                  <TriggerMenuGroup key={team.value} items={team.items}>
                    <TriggerMenuLabel>{team.value}</TriggerMenuLabel>
                    <TriggerMenuCollection>
                      {(name: string) => (
                        <TriggerMenuItem key={name} value={name}>
                          {name}
                        </TriggerMenuItem>
                      )}
                    </TriggerMenuCollection>
                  </TriggerMenuGroup>
                )}
              </TriggerMenuList>
            </TriggerMenuContent>
          </TriggerMenu>
        </div>
      ),
      code: `import {
  TriggerMenu,
  TriggerMenuCollection,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuGroup,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuLabel,
  TriggerMenuList,
} from '@/components/ui/trigger-menu'

const TEAMS = [
  { value: '设计组', items: ['陈舟', '苏晴'] },
  { value: '研发组', items: ['周宁', '许然', '何川'] },
]

export function Example() {
  return (
    <TriggerMenu triggers={[{ char: '@', items: TEAMS }]}>
      <TriggerMenuInput aria-label="备注" placeholder="输入 @ 选择成员" />
      <TriggerMenuContent>
        <TriggerMenuEmpty>没有匹配的成员</TriggerMenuEmpty>
        <TriggerMenuList>
          {(team: (typeof TEAMS)[number]) => (
            <TriggerMenuGroup key={team.value} items={team.items}>
              <TriggerMenuLabel>{team.value}</TriggerMenuLabel>
              <TriggerMenuCollection>
                {(name: string) => (
                  <TriggerMenuItem key={name} value={name}>
                    {name}
                  </TriggerMenuItem>
                )}
              </TriggerMenuCollection>
            </TriggerMenuGroup>
          )}
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}`,
    },
    {
      id: 'remote',
      title: '从服务器查找',
      description: 'onQueryChange 给出触发字符后面的文字，filter={null} 关闭本地筛选。',
      minHeight: 230,
      render: () => (
        <div className="w-full max-w-md">
          <TriggerMenuRemoteDemo />
        </div>
      ),
      code: `import * as React from 'react'
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
  TriggerMenuStatus,
} from '@/components/ui/trigger-menu'

const CUSTOMERS = ['青禾超市', '青山书店', '南风咖啡', '南巷面馆', '北岸花店']

/** Stands in for a request to the server. */
function searchCustomers(query: string): Promise<string[]> {
  return new Promise((resolve) => {
    const matches = CUSTOMERS.filter((name) => name.toLowerCase().includes(query.toLowerCase()))
    setTimeout(() => resolve(matches), 500)
  })
}

export function Example() {
  const [query, setQuery] = React.useState<string | null>(null)
  const [items, setItems] = React.useState<string[]>([])
  const [isLoading, setIsLoading] = React.useState(false)

  React.useEffect(() => {
    if (query === null) return
    let isCurrent = true
    setIsLoading(true)
    searchCustomers(query).then((result) => {
      if (!isCurrent) return
      setItems(result)
      setIsLoading(false)
    })
    return () => {
      isCurrent = false
    }
  }, [query])

  return (
    <TriggerMenu
      triggers={[{ char: '@', items: isLoading ? [] : items }]}
      filter={null}
      onQueryChange={(next) => setQuery(next && next.query)}
    >
      <TriggerMenuInput aria-label="跟进记录" placeholder="输入 @ 查找客户" />
      <TriggerMenuContent>
        <TriggerMenuStatus>{isLoading && '正在查找…'}</TriggerMenuStatus>
        <TriggerMenuEmpty>{!isLoading && '没有这个客户'}</TriggerMenuEmpty>
        <TriggerMenuList>
          {(name: string) => (
            <TriggerMenuItem key={name} value={name}>
              {name}
            </TriggerMenuItem>
          )}
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  )
}`,
    },
  ],
}

export default demo
