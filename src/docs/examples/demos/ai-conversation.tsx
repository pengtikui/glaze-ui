import * as React from 'react'
import { BookmarkSimpleIcon, DatabaseIcon } from '@phosphor-icons/react'
import SparklesIcon from 'kubai-icons-react/icons/sparkles'
import { AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'
import { Button } from '@/components/ui/button'
import {
  AiConversation,
  AiConversationContent,
  AiConversationDivider,
  AiConversationScrollButton,
  AiMessage,
  AiMessageAction,
  AiMessageAvatar,
  AiMessageBranch,
  AiMessageContent,
  AiMessageQuickToolbar,
  AiMessageQuote,
  AiQueuedMessage,
  AiQueuedMessages,
} from '@/components/ui/ai-conversation'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'
import { HueTag } from '@/components/ui/hue-tag'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function ConversationBranchDemo() {
  const [branch, setBranch] = React.useState(1)
  const variants = [
    '建议将高频读接口接入边缘缓存，并在网关层设置 60s SWR 策略，可将 P99 延迟稳定控制在 45ms 以内。',
    '也可以从数据库层入手：为 created_at 与 tenant_id 建立联合覆盖索引，减少回表扫描开销。',
  ]
  return (
    <div className="w-full max-w-2xl">
      <AiMessage from="assistant">
        <AiMessageAvatar />
        <AiMessageContent>
          <p className="m-0">{variants[branch - 1]}</p>
          <div className="flex items-center gap-2">
            <AiMessageBranch value={branch} count={variants.length} onValueChange={setBranch} />
            <AiMessageQuickToolbar
              textToCopy={variants[branch - 1]}
              onRegenerate={() => setBranch((b) => (b === 1 ? 2 : 1))}
            />
          </div>
        </AiMessageContent>
      </AiMessage>
    </div>
  )
}

function ConversationExtensionsDemo() {
  const [queued, setQueued] = React.useState([
    '把修复 SQL 同步到预发环境验证计划',
    '顺便检查一下华东集群昨天的连接池水位',
  ])
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <AiConversationDivider>已压缩前 18 轮对话 · 节省 42k tokens</AiConversationDivider>
      <AiMessage from="user">
        <AiMessageAvatar label="PT" />
        <AiMessageContent>
          <AiMessageQuote>
            orders 表新增的筛选条件没有命中索引，导致周三 14:00 后 P99 升至 480ms。
          </AiMessageQuote>
          <span>那把索引改成并发创建会影响现有订单写入吗？</span>
        </AiMessageContent>
      </AiMessage>
      <AiQueuedMessages>
        {queued.map((item) => (
          <AiQueuedMessage
            key={item}
            onRemove={() => setQueued((prev) => prev.filter((q) => q !== item))}
          >
            排队中：{item}
          </AiQueuedMessage>
        ))}
      </AiQueuedMessages>
      {queued.length === 0 && (
        <div className="flex justify-end">
          <Button
            size="sm"
            variant="ghost"
            onClick={() =>
              setQueued([
                '把修复 SQL 同步到预发环境验证计划',
                '顺便检查一下华东集群昨天的连接池水位',
              ])
            }
          >
            恢复队列
          </Button>
        </div>
      )}
    </div>
  )
}

function ConversationRolesActionsDemo() {
  const [pinned, setPinned] = React.useState(false)
  const [feedback, setFeedback] = React.useState<'up' | 'down' | null>(null)
  return (
    <div className="flex w-full max-w-2xl flex-col gap-3">
      <AiMessage from="system">
        <AiMessageContent>会话已切换为只读审计模式，所有工具调用需人工确认。</AiMessageContent>
      </AiMessage>
      <AiMessage from="assistant">
        <AiMessageAvatar icon={<DatabaseIcon size={16} weight="duotone" />} />
        <AiMessageContent variant="tinted">
          <AiMessageQuote>SELECT * FROM orders WHERE tenant_id = $1 ORDER BY created_at DESC</AiMessageQuote>
          <p className="m-0">建议建立 (tenant_id, created_at DESC) 联合索引，预计扫描行数从 120 万降至 20。</p>
          <div className="flex items-center gap-2">
            <AiMessageQuickToolbar
              textToCopy="CREATE INDEX CONCURRENTLY idx_orders_tenant_created ON orders (tenant_id, created_at DESC);"
              onFeedback={setFeedback}
            >
              <AiMessageAction
                label={pinned ? '取消收藏' : '收藏回复'}
                active={pinned}
                onClick={() => setPinned((p) => !p)}
              >
                <BookmarkSimpleIcon size={14} weight={pinned ? 'fill' : 'bold'} />
              </AiMessageAction>
            </AiMessageQuickToolbar>
            {feedback && (
              <HueTag hue={feedback === 'up' ? 'mint' : 'coral'} size="xs">
                {feedback === 'up' ? '已点赞' : '已反馈'}
              </HueTag>
            )}
          </div>
        </AiMessageContent>
      </AiMessage>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    align: 'start',
    surface: 'canvas',
    render: () => (
      <AiConversation className="h-[320px] w-full rounded-tile bg-glaze-n0">
        <AiConversationContent>
          <AiMessage from="user">
            <AiMessageAvatar label="PT" />
            <AiMessageContent>
              帮我总结一下上周订单服务的告警。
            </AiMessageContent>
          </AiMessage>
          <AiMessage from="assistant">
            <AiMessageAvatar />
            <AiMessageContent>
              <p className="m-0">
                上周共 12 条告警：9 条是周三发布后的延迟偏高，回滚后已恢复；另外 3 条是磁盘用量提醒，暂时不用处理。
              </p>
              <AiMessageQuickToolbar textToCopy="上周共 12 条告警：9 条是周三发布后的延迟偏高，回滚后已恢复；另外 3 条是磁盘用量提醒，暂时不用处理。" />
            </AiMessageContent>
          </AiMessage>
        </AiConversationContent>
        <AiConversationScrollButton forceVisible />
      </AiConversation>
    ),
    code: `import {
  AiConversation,
  AiConversationContent,
  AiMessage,
  AiMessageAvatar,
  AiMessageContent,
  AiMessageQuickToolbar,
} from '@/components/ui/ai-conversation'

export function Example() {
  return (
    <AiConversation className="h-[320px] rounded-tile bg-glaze-n0">
      <AiConversationContent>
        <AiMessage from="user">
          <AiMessageAvatar label="PT" />
          <AiMessageContent>帮我总结一下上周订单服务的告警。</AiMessageContent>
        </AiMessage>
        <AiMessage from="assistant">
          <AiMessageAvatar />
          <AiMessageContent>
            <p className="m-0">上周共 12 条告警：9 条是周三发布后的延迟偏高，回滚后已恢复。</p>
            <AiMessageQuickToolbar textToCopy="上周共 12 条告警：9 条是周三发布后的延迟偏高，回滚后已恢复。" />
          </AiMessageContent>
        </AiMessage>
      </AiConversationContent>
    </AiConversation>
  )
}`,
  },
  examples: [
    {
      id: 'branch-and-actions',
      title: '多版本回复',
      description: 'AiMessageBranch 切换回复版本，AiMessageQuickToolbar 放复制和重新生成。',
      render: () => <ConversationBranchDemo />,
      code: `import * as React from 'react'
import {
  AiMessage,
  AiMessageAvatar,
  AiMessageBranch,
  AiMessageContent,
  AiMessageQuickToolbar,
} from '@/components/ui/ai-conversation'

const VARIANTS = [
  '建议将高频读接口接入边缘缓存，并在网关层设置 60s SWR 策略。',
  '也可以从数据库层入手：为 created_at 与 tenant_id 建立联合覆盖索引。',
]

export function Example() {
  const [branch, setBranch] = React.useState(1)
  return (
    <AiMessage from="assistant">
      <AiMessageAvatar />
      <AiMessageContent>
        <p className="m-0">{VARIANTS[branch - 1]}</p>
        <div className="flex items-center gap-2">
          <AiMessageBranch value={branch} count={VARIANTS.length} onValueChange={setBranch} />
          <AiMessageQuickToolbar
            textToCopy={VARIANTS[branch - 1]}
            onRegenerate={() => setBranch((b) => (b === 1 ? 2 : 1))}
          />
        </div>
      </AiMessageContent>
    </AiMessage>
  )
}`,
    },
    {
      id: 'empty-state',
      title: '空状态',
      render: () => (
        <EmptyState size="lg">
          <EmptyStateIcon><SparklesIcon /></EmptyStateIcon>
          <EmptyStateTitle>今天想聊点什么？</EmptyStateTitle>
          <EmptyStateActions>
            <AiSuggestions>
              <AiSuggestion suggestion="总结今天的告警" variant="tinted" />
              <AiSuggestion suggestion="排查订单接口变慢" variant="tinted" />
            </AiSuggestions>
          </EmptyStateActions>
        </EmptyState>
      ),
      code: `import SparklesIcon from 'kubai-icons-react/icons/sparkles'
import { AiSuggestion, AiSuggestions } from '@/components/ui/ai-suggestions'
import {
  EmptyState,
  EmptyStateActions,
  EmptyStateIcon,
  EmptyStateTitle,
} from '@/components/ui/empty-state'

export function Example() {
  return (
    <EmptyState size="lg">
      <EmptyStateIcon><SparklesIcon /></EmptyStateIcon>
      <EmptyStateTitle>今天想聊点什么？</EmptyStateTitle>
      <EmptyStateActions>
        <AiSuggestions>
          <AiSuggestion suggestion="总结今天的告警" variant="tinted" />
          <AiSuggestion suggestion="排查订单接口变慢" variant="tinted" />
        </AiSuggestions>
      </EmptyStateActions>
    </EmptyState>
  )
}`,
    },
    {
      id: 'quote-divider-queue',
      title: '上下文压缩、引用与排队消息',
      description: 'AiConversationDivider 标记上下文压缩，AiMessageQuote 附带引用原文，AiQueuedMessages 放待发送队列。',
      render: () => <ConversationExtensionsDemo />,
      code: `import {
  AiConversationDivider,
  AiMessage,
  AiMessageAvatar,
  AiMessageContent,
  AiMessageQuote,
  AiQueuedMessage,
  AiQueuedMessages,
} from '@/components/ui/ai-conversation'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <AiConversationDivider>已压缩前 18 轮对话 · 节省 42k tokens</AiConversationDivider>
      <AiMessage from="user">
        <AiMessageAvatar label="PT" />
        <AiMessageContent>
          <AiMessageQuote>orders 表新增的筛选条件没有命中索引。</AiMessageQuote>
          <span>改成并发创建会影响写入吗？</span>
        </AiMessageContent>
      </AiMessage>
      <AiQueuedMessages>
        <AiQueuedMessage onRemove={() => {}}>排队中：把修复 SQL 同步到预发环境</AiQueuedMessage>
      </AiQueuedMessages>
    </div>
  )
}`,
    },
    {
      id: 'roles-and-custom-actions',
      title: '系统消息、柔彩气泡与自定义操作栏',
      description: 'from="system" 渲染系统提示；AiMessageContent 支持 variant="tinted" 与 hue，AiMessageAction 扩展自定义按钮并配合 onFeedback。',
      render: () => <ConversationRolesActionsDemo />,
      code: `import * as React from 'react'
import { BookmarkSimpleIcon, DatabaseIcon } from '@phosphor-icons/react'
import {
  AiMessage,
  AiMessageAction,
  AiMessageAvatar,
  AiMessageContent,
  AiMessageQuickToolbar,
  AiMessageQuote,
} from '@/components/ui/ai-conversation'

export function Example() {
  const [pinned, setPinned] = React.useState(false)
  return (
    <div className="flex flex-col gap-3">
      <AiMessage from="system">
        <AiMessageContent>会话已切换为只读审计模式，所有工具调用需人工确认。</AiMessageContent>
      </AiMessage>
      <AiMessage from="assistant">
        <AiMessageAvatar icon={<DatabaseIcon size={16} weight="duotone" />} />
        <AiMessageContent variant="tinted">
          <AiMessageQuote>SELECT * FROM orders WHERE tenant_id = $1</AiMessageQuote>
          <p className="m-0">建议建立 (tenant_id, created_at DESC) 联合索引。</p>
          <AiMessageQuickToolbar textToCopy="CREATE INDEX ..." onFeedback={(v) => console.log(v)}>
            <AiMessageAction label="收藏回复" active={pinned} onClick={() => setPinned((p) => !p)}>
              <BookmarkSimpleIcon size={14} weight={pinned ? 'fill' : 'bold'} />
            </AiMessageAction>
          </AiMessageQuickToolbar>
        </AiMessageContent>
      </AiMessage>
    </div>
  )
}`,
    },
  ],
}

export default demo
