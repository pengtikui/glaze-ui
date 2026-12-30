import * as React from 'react'
import {
  ArrowUUpLeftIcon,
  ArrowUUpRightIcon,
  ChatCircleDotsIcon,
  CheckIcon,
  ListBulletsIcon,
  QuotesIcon,
  TextAlignCenterIcon,
  TextAlignLeftIcon,
  TextBIcon,
  TextHTwoIcon,
  TextItalicIcon,
  TextTIcon,
  TextUnderlineIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback, AvatarGroup } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  FloatingPanel,
  FloatingPanelActions,
  FloatingPanelBody,
  FloatingPanelClose,
  FloatingPanelCollapse,
  FloatingPanelContent,
  FloatingPanelHandle,
  FloatingPanelHeader,
  FloatingPanelTitle,
} from '@/components/ui/floating-panel'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarRadioGroup,
  MenubarRadioItem,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'
import { Toolbar, ToolbarButton, ToolbarGroup, ToolbarSeparator } from '@/components/ui/toolbar'
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuList,
} from '@/components/ui/trigger-menu'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'

export type WorkspaceDocEditorBlockChangeEventDetails = ChangeEventDetails<
  'item-press' | 'input-change' | 'keyboard' | 'none'
>

export interface WorkspaceDocEditorBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onChange' | 'content'> {
  /** File name in the top bar */
  title?: string
  /** Paragraphs of the document; pass it together with onContentChange to control the text */
  content?: DocParagraph[]
  /** Paragraphs the editor starts with when it manages the document itself */
  defaultContent?: DocParagraph[]
  /** Comments in the panel; pass it together with onCommentsChange to control the list */
  comments?: DocComment[]
  /** Comments the panel starts with when it manages the list itself */
  defaultComments?: DocComment[]
  /** People who have the file open; also the suggestions after `@` */
  members?: DocMember[]
  /** Called with the whole document after every edit, undo and redo */
  onContentChange?: (content: DocParagraph[], eventDetails: WorkspaceDocEditorBlockChangeEventDetails) => void
  /** Called with the remaining comments when one is marked as resolved */
  onCommentsChange?: (comments: DocComment[], eventDetails: WorkspaceDocEditorBlockChangeEventDetails) => void
}

export type DocParagraphKind = 'title' | 'heading' | 'text' | 'quote' | 'bullet'

export interface DocParagraph {
  id: string
  /** Decides the tag and the style of the paragraph */
  kind: DocParagraphKind
  text: string
  bold?: boolean
  italic?: boolean
  underline?: boolean
  align?: 'left' | 'center'
}

export interface DocComment {
  id: string
  /** Paragraph the comment is about */
  paragraphId: string
  author: string
  /** Avatar color */
  hue: Hue
  text: string
  /** Formatted time */
  time: string
}

export interface DocMember {
  name: string
  /** Shown next to the name in the `@` suggestions */
  role: string
  /** Avatar color */
  hue: Hue
}

const DEFAULT_CONTENT: DocParagraph[] = [
  { id: 'p1', kind: 'title', text: '老厂房改造方案' },
  { id: 'p2', kind: 'text', text: '三号车间建于 1978 年，层高 9 米，屋顶的锯齿形天窗保存完好。这次改造保留天窗和行车梁，把一层做成展厅，二层加建工作室。' },
  { id: 'p3', kind: 'heading', text: '保留什么' },
  { id: 'p4', kind: 'bullet', text: '北向天窗和木制窗框' },
  { id: 'p5', kind: 'bullet', text: '五吨行车和两侧轨道梁' },
  { id: 'p6', kind: 'bullet', text: '东墙的手绘安全标语' },
  { id: 'p7', kind: 'quote', text: '来过的人最先说起的，都是下午三点照进来的那道光。' },
  { id: 'p8', kind: 'heading', text: '工期' },
  { id: 'p9', kind: 'text', text: '结构加固从三月开始，雨季前完成屋面防水。展厅九月试运行，工作室十月交付。' },
]

const DEFAULT_COMMENTS: DocComment[] = [
  { id: 'c1', paragraphId: 'p5', author: '顾北辰', hue: 'peach', text: '行车要先做一次探伤，下周能安排吗？', time: '10:24' },
  { id: 'c2', paragraphId: 'p9', author: '苏蔓', hue: 'mint', text: '九月有两场展览在谈，最好提前到八月底。', time: '昨天' },
]

const DEFAULT_MEMBERS: DocMember[] = [
  { name: '顾北辰', role: '结构', hue: 'peach' },
  { name: '苏蔓', role: '运营', hue: 'mint' },
  { name: '叶知秋', role: '建筑', hue: 'sky' },
]

const KINDS: { value: Exclude<DocParagraphKind, 'title'>; label: string; icon: React.ReactNode }[] = [
  { value: 'text', label: '正文', icon: <TextTIcon size={16} /> },
  { value: 'heading', label: '标题', icon: <TextHTwoIcon size={16} /> },
  { value: 'bullet', label: '列表', icon: <ListBulletsIcon size={16} /> },
  { value: 'quote', label: '引用', icon: <QuotesIcon size={16} /> },
]

const TAGS = { title: 'h1', heading: 'h2', text: 'p', quote: 'p', bullet: 'p' } as const

type InsertItem = { value: string; label: string; hint?: string; icon?: React.ReactNode }

export function WorkspaceDocEditorBlock({
  title = '老厂房改造方案',
  content: contentProp,
  defaultContent = DEFAULT_CONTENT,
  comments: commentsProp,
  defaultComments = DEFAULT_COMMENTS,
  members = DEFAULT_MEMBERS,
  onContentChange,
  onCommentsChange,
  className,
  ...props
}: WorkspaceDocEditorBlockProps) {
  const deskRef = React.useRef<HTMLDivElement>(null)
  const nextId = React.useRef(0)
  const [content, setContent] = useControllableState<DocParagraph[], WorkspaceDocEditorBlockChangeEventDetails>(
    contentProp,
    defaultContent,
    onContentChange,
  )
  // Undo steps of the edits made here; the first one is the document as it was opened
  const [history, setHistory] = React.useState({ steps: [content], index: 0 })
  const [activeId, setActiveId] = React.useState(content[0]?.id ?? '')
  const [comments, setComments] = useControllableState<DocComment[], WorkspaceDocEditorBlockChangeEventDetails>(
    commentsProp,
    defaultComments,
    onCommentsChange,
  )
  const [commentsOpen, setCommentsOpen] = React.useState(true)
  const [zoom, setZoom] = React.useState('100')
  const [draft, setDraft] = React.useState('')
  const [draftKind, setDraftKind] = React.useState<DocParagraphKind>('text')
  const menuOpen = React.useRef(false)
  const active = content.find((item) => item.id === activeId)

  // On phones the panel would cover the page, so it starts closed there
  React.useEffect(() => {
    if (window.matchMedia('(max-width: 767px)').matches) setCommentsOpen(false)
  }, [])

  const press = (event: React.MouseEvent) =>
    createChangeEventDetails<WorkspaceDocEditorBlockChangeEventDetails['reason']>('item-press', event)
  const commit = (next: DocParagraph[], eventDetails: WorkspaceDocEditorBlockChangeEventDetails) => {
    if (!setContent(next, eventDetails)) return false
    setHistory({ steps: [...history.steps.slice(0, history.index + 1), next], index: history.index + 1 })
    return true
  }
  const step = (by: number, event: React.MouseEvent) => {
    const index = Math.min(history.steps.length - 1, Math.max(0, history.index + by))
    if (index !== history.index && setContent(history.steps[index]!, press(event))) setHistory({ ...history, index })
  }
  const patch = (id: string, change: Partial<DocParagraph>, eventDetails: WorkspaceDocEditorBlockChangeEventDetails) =>
    commit(
      content.map((item) => (item.id === id ? { ...item, ...change } : item)),
      eventDetails,
    )

  const addParagraph = (event: React.KeyboardEvent) => {
    const text = draft.trim()
    if (!text) return
    const id = `new-${nextId.current++}`
    if (!commit([...content, { id, kind: draftKind, text }], createChangeEventDetails('keyboard', event))) return
    setActiveId(id)
    setDraft('')
    setDraftKind('text')
  }

  const words = content.reduce((sum, item) => sum + item.text.replace(/\s/g, '').length, 0)

  return (
    <section
      data-slot="workspace-doc-editor-block"
      className={cn('glaze-accent-lilac overflow-hidden rounded-tile border border-glaze-hairline bg-glaze-n0', className)}
      {...props}
    >
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 pt-4 sm:px-6">
        <h3 className="m-0 me-auto min-w-0 truncate text-base font-semibold">{title}</h3>
        <AvatarGroup>
          {members.map((member) => (
            <Avatar key={member.name} hue={member.hue} size="sm">
              <AvatarFallback>{member.name.slice(0, 1)}</AvatarFallback>
            </Avatar>
          ))}
        </AvatarGroup>
        <Button
          size="sm"
          variant={commentsOpen ? 'soft' : 'secondary'}
          aria-pressed={commentsOpen}
          onClick={() => setCommentsOpen((open) => !open)}
        >
          <ChatCircleDotsIcon size={16} />
          {comments.length}
        </Button>
      </header>

      <div className="flex flex-wrap items-center gap-2 px-3 py-3 sm:px-5">
        <Menubar className="bg-transparent p-0">
          <MenubarMenu>
            <MenubarTrigger>文件</MenubarTrigger>
            <MenubarContent>
              <MenubarItem onClick={(event) => commit(history.steps[0]!, press(event))}>恢复原稿</MenubarItem>
              <MenubarItem onClick={() => window.print()}>
                打印
                <MenubarShortcut>⌘P</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>编辑</MenubarTrigger>
            <MenubarContent>
              <MenubarItem disabled={history.index === 0} onClick={(event) => step(-1, event)}>
                撤销
              </MenubarItem>
              <MenubarItem disabled={history.index === history.steps.length - 1} onClick={(event) => step(1, event)}>
                重做
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem
                variant="danger"
                disabled={!active || content.length === 1}
                onClick={(event) =>
                  commit(
                    content.filter((item) => item.id !== activeId),
                    press(event),
                  )
                }
              >
                删除段落
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>视图</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem checked={commentsOpen} onCheckedChange={setCommentsOpen}>
                批注
              </MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarRadioGroup value={zoom} onValueChange={setZoom}>
                {['75', '100', '125'].map((value) => (
                  <MenubarRadioItem key={value} value={value}>
                    {value}%
                  </MenubarRadioItem>
                ))}
              </MenubarRadioGroup>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>

        <Toolbar aria-label="格式" className="rounded-overlay sm:rounded-full">
          <ToolbarGroup>
            <ToolbarButton aria-label="撤销" disabled={history.index === 0} onClick={(event) => step(-1, event)}>
              <ArrowUUpLeftIcon size={16} />
            </ToolbarButton>
            <ToolbarButton aria-label="重做" disabled={history.index === history.steps.length - 1} onClick={(event) => step(1, event)}>
              <ArrowUUpRightIcon size={16} />
            </ToolbarButton>
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarGroup>
            {KINDS.map((kind) => (
              <ToolbarButton
                key={kind.value}
                aria-label={kind.label}
                aria-pressed={active?.kind === kind.value}
                disabled={!active || active.kind === 'title'}
                onClick={(event) => patch(activeId, { kind: kind.value }, press(event))}
              >
                {kind.icon}
              </ToolbarButton>
            ))}
          </ToolbarGroup>
          <ToolbarSeparator />
          <ToolbarGroup>
            {(
              [
                ['bold', '加粗', <TextBIcon size={16} weight="bold" />],
                ['italic', '斜体', <TextItalicIcon size={16} />],
                ['underline', '下划线', <TextUnderlineIcon size={16} />],
              ] as const
            ).map(([key, label, icon]) => (
              <ToolbarButton
                key={key}
                aria-label={label}
                aria-pressed={Boolean(active?.[key])}
                disabled={!active}
                onClick={(event) => patch(activeId, { [key]: !active?.[key] }, press(event))}
              >
                {icon}
              </ToolbarButton>
            ))}
            <ToolbarButton
              aria-label="居中"
              aria-pressed={active?.align === 'center'}
              disabled={!active}
              onClick={(event) =>
                patch(activeId, { align: active?.align === 'center' ? 'left' : 'center' }, press(event))
              }
            >
              {active?.align === 'center' ? <TextAlignCenterIcon size={16} /> : <TextAlignLeftIcon size={16} />}
            </ToolbarButton>
          </ToolbarGroup>
        </Toolbar>
      </div>

      <div ref={deskRef} className="relative overflow-hidden bg-glaze-lilac-100">
        <div className="max-h-180 min-h-140 overflow-y-auto px-3 py-6 sm:px-8 sm:py-10">
          <div
            className="mx-auto w-full max-w-170 rounded-thumb bg-glaze-n0 px-6 py-10 shadow-glaze-subtle sm:px-16 sm:py-16"
            style={{ zoom: Number(zoom) / 100 }}
          >
            <article className="typeset typeset-reading" aria-label={title}>
              {content.map((item) => (
                <EditableParagraph
                  key={item.id}
                  item={item}
                  active={item.id === activeId}
                  commented={comments.some((comment) => comment.paragraphId === item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onCommit={(text, event) =>
                    text !== item.text && patch(item.id, { text }, createChangeEventDetails('input-change', event))
                  }
                />
              ))}
            </article>

            <div className="mt-8 flex items-start gap-3">
              <span className="mt-2.5 text-glaze-n500" title={KINDS.find((kind) => kind.value === draftKind)?.label}>
                {KINDS.find((kind) => kind.value === draftKind)?.icon}
              </span>
              <TriggerMenu<InsertItem>
                value={draft}
                onValueChange={setDraft}
                onOpenChange={(open) => {
                  menuOpen.current = open
                }}
                triggers={[
                  { char: '/', items: KINDS, position: 'line' },
                  { char: '@', items: members.map((m) => ({ value: m.name, label: m.name, hint: m.role })) },
                ]}
                itemToInsertText={(item, trigger) => (trigger === '/' ? '' : `@${item.label} `)}
                onItemSelect={(item, trigger) => {
                  if (trigger === '/') setDraftKind(item.value as DocParagraphKind)
                }}
              >
                <TriggerMenuInput
                  aria-label="新段落"
                  placeholder="输入文字，/ 选样式，@ 提到同事"
                  className="min-h-10 flex-1"
                  onKeyDown={(event) => {
                    if (event.key !== 'Enter' || event.shiftKey || menuOpen.current || event.nativeEvent.isComposing) return
                    event.preventDefault()
                    addParagraph(event)
                  }}
                />
                <TriggerMenuContent>
                  <TriggerMenuEmpty>没有匹配的结果</TriggerMenuEmpty>
                  <TriggerMenuList>
                    {(item: InsertItem) => (
                      <TriggerMenuItem key={item.value} value={item}>
                        {item.icon}
                        <span className="font-medium">{item.label}</span>
                        {item.hint && <span className="ms-auto text-glaze-n600">{item.hint}</span>}
                      </TriggerMenuItem>
                    )}
                  </TriggerMenuList>
                </TriggerMenuContent>
              </TriggerMenu>
            </div>
          </div>
        </div>

        <FloatingPanel open={commentsOpen} onOpenChange={setCommentsOpen} defaultSize={{ width: 272, height: 320 }}>
          <FloatingPanelContent container={deskRef} placement="top-right" minSize={{ width: 220, height: 180 }}>
            <FloatingPanelHeader>
              <FloatingPanelHandle />
              <FloatingPanelTitle>批注</FloatingPanelTitle>
              <FloatingPanelActions>
                <FloatingPanelCollapse />
                <FloatingPanelClose />
              </FloatingPanelActions>
            </FloatingPanelHeader>
            <FloatingPanelBody className="flex flex-col gap-2">
              {comments.length === 0 && <span className="py-8 text-center text-sm text-glaze-n600">批注都处理完了</span>}
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className={cn(
                    'flex flex-col gap-2 rounded-inner p-3',
                    comment.paragraphId === activeId ? 'bg-glaze-accent-100' : 'bg-glaze-n25',
                  )}
                >
                  <div className="flex items-center gap-2">
                    <Avatar hue={comment.hue} size="sm">
                      <AvatarFallback>{comment.author.slice(0, 1)}</AvatarFallback>
                    </Avatar>
                    <button
                      type="button"
                      className="min-w-0 flex-1 cursor-pointer truncate rounded-thumb text-start text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                      onClick={() => {
                        setActiveId(comment.paragraphId)
                        deskRef.current
                          ?.querySelector(`[data-paragraph="${comment.paragraphId}"]`)
                          ?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
                      }}
                    >
                      {comment.author}
                    </button>
                    <span className="text-xs text-glaze-n500">{comment.time}</span>
                    <Button
                      size="icon"
                      variant="ghost"
                      aria-label="标为已处理"
                      className="size-7"
                      onClick={(event) =>
                        setComments(
                          comments.filter((item) => item.id !== comment.id),
                          press(event),
                        )
                      }
                    >
                      <CheckIcon size={16} />
                    </Button>
                  </div>
                  <p className="m-0 text-sm text-glaze-n800">{comment.text}</p>
                </div>
              ))}
            </FloatingPanelBody>
          </FloatingPanelContent>
        </FloatingPanel>
      </div>

      <footer className="flex items-center justify-between px-4 py-2.5 text-xs text-glaze-n500 tabular-nums sm:px-6">
        <span>{words} 字</span>
        <span>{zoom}%</span>
      </footer>
    </section>
  )
}

interface EditableParagraphProps {
  item: DocParagraph
  active: boolean
  commented: boolean
  onFocus: () => void
  onCommit: (text: string, event: React.FocusEvent) => void
}

/** The browser owns the text while typing; React writes it back only when it changed elsewhere, such as by undo. */
function EditableParagraph({ item, active, commented, onFocus, onCommit }: EditableParagraphProps) {
  const ref = React.useRef<HTMLElement>(null)
  const Tag = TAGS[item.kind] as React.ElementType

  React.useLayoutEffect(() => {
    if (ref.current && ref.current.textContent !== item.text) ref.current.textContent = item.text
  }, [item.text, item.kind])

  return (
    <Tag
      ref={ref}
      data-paragraph={item.id}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onFocus={onFocus}
      onBlur={(event: React.FocusEvent<HTMLElement>) => onCommit(event.currentTarget.textContent ?? '', event)}
      onKeyDown={(event: React.KeyboardEvent<HTMLElement>) => {
        if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
          event.preventDefault()
          event.currentTarget.blur()
        }
      }}
      className={cn(
        'rounded-thumb outline-none',
        active && 'ring-2 ring-glaze-accent-300 ring-offset-4 ring-offset-glaze-n0',
        commented && 'underline decoration-glaze-lemon-500 decoration-2 underline-offset-4',
        item.underline && 'underline underline-offset-4',
        item.bold && 'font-semibold',
        item.italic && 'italic',
        item.align === 'center' && 'text-center',
        item.kind === 'quote' && 'border-0 border-s-4 border-solid border-glaze-accent-500 ps-4 text-glaze-n700',
        item.kind === 'bullet' && 'ms-1 list-item list-inside list-disc',
      )}
    />
  )
}
