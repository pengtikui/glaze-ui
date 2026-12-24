import * as React from 'react'
import { BrainIcon, DatabaseIcon, GlobeIcon, PaperclipIcon, PlugsConnectedIcon } from '@phosphor-icons/react'
import { HueTag } from '@/components/ui/hue-tag'
import {
  AiPromptInput,
  AiPromptInputAction,
  AiPromptInputAttachment,
  AiPromptInputAttachments,
  AiPromptInputFooter,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
  type AiPromptAttachmentItem,
  type AiPromptInputStatus,
} from '@/components/ui/ai-prompt-input'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function PromptInputInteractiveDemo() {
  const [value, setValue] = React.useState('')
  const [status, setStatus] = React.useState<AiPromptInputStatus>('ready')
  const [deepThink, setDeepThink] = React.useState(true)
  const [webSearch, setWebSearch] = React.useState(false)
  const [attachments, setAttachments] = React.useState<AiPromptAttachmentItem[]>([
    { id: 'a1', name: 'orders.ts', size: '14 KB', kind: 'code' },
    { id: 'a2', name: '延迟曲线.png', size: '420 KB', kind: 'image' },
  ])

  const handleSubmit = () => {
    if (!value.trim()) return
    setStatus('streaming')
    setValue('')
    window.setTimeout(() => setStatus('ready'), 1200)
  }

  return (
    <div className="w-full max-w-2xl">
      <AiPromptInput surface="white" onSubmit={handleSubmit}>
        <AiPromptInputAttachments>
          {attachments.map((a) => (
            <AiPromptInputAttachment
              key={a.id}
              name={a.name}
              size={a.size}
              kind={a.kind}
              hue={a.hue}
              onRemove={() => setAttachments((prev) => prev.filter((x) => x.id !== a.id))}
            />
          ))}
        </AiPromptInputAttachments>
        <AiPromptInputTextarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="给助手发消息…"
        />
        <AiPromptInputToolbar>
          <AiPromptInputTools>
            <AiPromptInputAction
              icon={<PaperclipIcon size={14} weight="bold" />}
              onClick={() =>
                setAttachments((prev) => [
                  ...prev,
                  { id: `f-${Date.now()}`, name: `report-${prev.length + 1}.md`, size: '6 KB' },
                ])
              }
            >
              附件
            </AiPromptInputAction>
            <AiPromptInputAction
              active={deepThink}
              icon={<BrainIcon size={14} weight="duotone" />}
              onClick={() => setDeepThink((v) => !v)}
            >
              深度思考
            </AiPromptInputAction>
            <AiPromptInputAction
              active={webSearch}
              icon={<GlobeIcon size={14} weight="bold" />}
              onClick={() => setWebSearch((v) => !v)}
            >
              联网搜索
            </AiPromptInputAction>
          </AiPromptInputTools>
          <AiPromptInputSubmit
            status={status}
            disabled={!value.trim()}
            onStop={() => setStatus('ready')}
          />
        </AiPromptInputToolbar>
      </AiPromptInput>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    surface: 'canvas',
    render: () => <PromptInputInteractiveDemo />,
    code: `import {
  AiPromptInput,
  AiPromptInputAttachments,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
  AiPromptInputAction,
  AiPromptInputSubmit,
} from '@/components/ui/ai-prompt-input'

export function Example() {
  return (
    <AiPromptInput onSubmit={() => {}}>
      <AiPromptInputTextarea placeholder="给助手发消息…" />
      <AiPromptInputToolbar>
        <AiPromptInputTools>
          <AiPromptInputAction active>深度思考</AiPromptInputAction>
        </AiPromptInputTools>
        <AiPromptInputSubmit status="ready" />
      </AiPromptInputToolbar>
    </AiPromptInput>
  )
}`,
  },
  examples: [
    {
      id: 'submit-states',
      title: '发送状态',
      minHeight: 140,
      render: () => (
        <div className="flex flex-wrap items-center gap-6">
          {(['ready', 'submitted', 'streaming', 'error'] as const).map((st) => (
            <div key={st} className="flex flex-col items-center gap-1.5">
              <AiPromptInputSubmit status={st} />
              <span className="font-glaze-mono text-2xs text-glaze-n600">{st}</span>
            </div>
          ))}
        </div>
      ),
      code: `import { AiPromptInputSubmit } from '@/components/ui/ai-prompt-input'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <AiPromptInputSubmit status="ready" />
      <AiPromptInputSubmit status="submitted" />
      <AiPromptInputSubmit status="streaming" onStop={() => {}} />
      <AiPromptInputSubmit status="error" />
    </div>
  )
}`,
    },
    {
      id: 'footer-connectors',
      title: '底部工具状态栏',
      description: 'AiPromptInputFooter 放在工具栏下方，展示已接入的 MCP 或数据源。',
      surface: 'canvas',
      render: () => (
        <div className="w-full max-w-2xl">
          <AiPromptInput onSubmit={() => {}}>
            <AiPromptInputTextarea placeholder="输入要排查的服务或慢查询 SQL…" />
            <AiPromptInputToolbar>
              <AiPromptInputTools>
                <AiPromptInputAction active>
                  <BrainIcon size={14} weight="duotone" />
                  <span>深度思考</span>
                </AiPromptInputAction>
              </AiPromptInputTools>
              <AiPromptInputSubmit status="ready" />
            </AiPromptInputToolbar>
            <AiPromptInputFooter>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 text-glaze-n600">
                  <PlugsConnectedIcon size={13} weight="bold" />
                  <span>已连接</span>
                </span>
                <HueTag size="xs">
                  <DatabaseIcon size={11} weight="bold" />
                  <span>Postgres 只读</span>
                </HueTag>
                <HueTag size="xs">
                  <GlobeIcon size={11} weight="bold" />
                  <span>运维知识库</span>
                </HueTag>
              </div>
              <span className="font-glaze-mono text-2xs text-glaze-n600">Enter 提交</span>
            </AiPromptInputFooter>
          </AiPromptInput>
        </div>
      ),
      code: `import {
  AiPromptInput,
  AiPromptInputFooter,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
} from '@/components/ui/ai-prompt-input'
import { HueTag } from '@/components/ui/hue-tag'

export function Example() {
  return (
    <AiPromptInput onSubmit={() => {}}>
      <AiPromptInputTextarea placeholder="输入要排查的服务或慢查询 SQL…" />
      <AiPromptInputToolbar>
        <AiPromptInputTools />
        <AiPromptInputSubmit status="ready" />
      </AiPromptInputToolbar>
      <AiPromptInputFooter>
        <div className="flex items-center gap-1.5">
          <span>已连接</span>
          <HueTag size="xs">Postgres 只读</HueTag>
          <HueTag size="xs">运维知识库</HueTag>
        </div>
        <span>Enter 提交</span>
      </AiPromptInputFooter>
    </AiPromptInput>
  )
}`,
    },
    {
      id: 'soft-surface-and-attachments',
      title: '柔灰底面、只读附件与 Enter 换行',
      description: 'surface="soft" 适合嵌在白卡内；submitOnEnter={false} 改为仅按钮提交，不传 onRemove 的附件为只读。',
      render: () => (
        <div className="w-full max-w-2xl">
          <AiPromptInput surface="soft" onSubmit={() => {}}>
            <AiPromptInputAttachments>
              <AiPromptInputAttachment name="schema.sql" size="8 KB" kind="code" />
              <AiPromptInputAttachment name="架构草图.png" size="310 KB" kind="image" />
            </AiPromptInputAttachments>
            <AiPromptInputTextarea
              submitOnEnter={false}
              maxRows={4}
              placeholder="支持按 Enter 自由换行，点击右侧按钮提交…"
            />
            <AiPromptInputToolbar>
              <AiPromptInputTools>
                <AiPromptInputAction aria-label="添加附件" />
              </AiPromptInputTools>
              <AiPromptInputSubmit status="ready" />
            </AiPromptInputToolbar>
          </AiPromptInput>
        </div>
      ),
      code: `import {
  AiPromptInput,
  AiPromptInputAction,
  AiPromptInputAttachment,
  AiPromptInputAttachments,
  AiPromptInputSubmit,
  AiPromptInputTextarea,
  AiPromptInputToolbar,
  AiPromptInputTools,
} from '@/components/ui/ai-prompt-input'

export function Example() {
  return (
    <AiPromptInput surface="soft" onSubmit={() => {}}>
      <AiPromptInputAttachments>
        <AiPromptInputAttachment name="schema.sql" size="8 KB" kind="code" />
      </AiPromptInputAttachments>
      <AiPromptInputTextarea submitOnEnter={false} maxRows={4} placeholder="按 Enter 换行，点按钮提交…" />
      <AiPromptInputToolbar>
        <AiPromptInputTools>
          <AiPromptInputAction aria-label="添加附件" />
        </AiPromptInputTools>
        <AiPromptInputSubmit status="ready" />
      </AiPromptInputToolbar>
    </AiPromptInput>
  )
}`,
    },
  ],
}

export default demo
