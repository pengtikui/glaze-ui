import * as React from 'react'
import {
  ArrowClockwiseIcon,
  ArrowCounterClockwiseIcon,
  CircleIcon,
  CopySimpleIcon,
  DownloadSimpleIcon,
  EyeIcon,
  EyeSlashIcon,
  ImageSquareIcon,
  LockIcon,
  LockOpenIcon,
  MinusIcon,
  PlusIcon,
  SlidersHorizontalIcon,
  SquareIcon,
  StackIcon,
  TextTIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback, AvatarGroup } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { ColorPicker, ColorPickerContent, ColorPickerTrigger } from '@/components/ui/color-picker'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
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
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'
import { NumberField, NumberFieldGroup, NumberFieldInput, NumberFieldLabel, NumberFieldScrubArea } from '@/components/ui/number-field'
import { ScrubSlider, ScrubSliderGroup, ScrubSliderInput, ScrubSliderLabel } from '@/components/ui/scrub-slider'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/components/ui/toast'
import { Toolbar, ToolbarButton, ToolbarSeparator } from '@/components/ui/toolbar'
import { TreeView, TreeViewItem, TreeViewItemContent, TreeViewItemTrigger } from '@/components/ui/tree-view'
import { SCENES, sceneDataUrl } from '@/lib/scenes'
import { HUE_HEX } from '@/lib/tokens'

type ShapeKind = 'rect' | 'ellipse' | 'text' | 'picture'

interface Shape {
  id: string
  kind: ShapeKind
  name: string
  x: number
  y: number
  width: number
  height: number
  rotation: number
  radius: number
  /** 0 to 100 */
  opacity: number
  fill: string
  text?: string
  fontSize?: number
  src?: string
  hidden?: boolean
  locked?: boolean
}

interface History {
  past: Shape[][]
  shapes: Shape[]
  future: Shape[][]
}

const BOARD = { width: 480, height: 640 }

// Colors of the poster itself: a drawing keeps its colors when the interface turns dark
const INK = HUE_HEX.light

const shape = (value: Pick<Shape, 'id' | 'kind' | 'name' | 'x' | 'y' | 'width' | 'height' | 'fill'> & Partial<Shape>): Shape => ({
  rotation: 0,
  radius: 0,
  opacity: 100,
  ...value,
})

const POSTER: Shape[] = [
  shape({ id: 'photo', kind: 'picture', name: '花瓶', x: 32, y: 32, width: 416, height: 330, radius: 28, fill: INK.lilac[100], src: SCENES.flowers }),
  shape({ id: 'badge', kind: 'ellipse', name: '圆形', x: 326, y: 292, width: 128, height: 128, fill: INK.coral[500] }),
  shape({ id: 'badge-text', kind: 'text', name: '免费', x: 340, y: 332, width: 100, height: 48, rotation: -10, fill: INK.lemon[50], text: '免费', fontSize: 38 }),
  shape({ id: 'title', kind: 'text', name: '标题', x: 32, y: 388, width: 300, height: 92, fill: INK.lilac[900], text: '周末花市', fontSize: 70 }),
  shape({ id: 'date', kind: 'text', name: '日期', x: 34, y: 490, width: 400, height: 36, fill: INK.lilac[700], text: '10 月 17 日 9:00–14:00', fontSize: 26 }),
  shape({ id: 'pill', kind: 'rect', name: '地点底色', x: 32, y: 548, width: 416, height: 60, radius: 30, fill: INK.lilac[900] }),
  shape({ id: 'place', kind: 'text', name: '地点', x: 60, y: 563, width: 360, height: 32, fill: INK.lilac[100], text: '苏州河步道 · 昌化路桥下', fontSize: 22 }),
]

const KIND_ICONS = { rect: SquareIcon, ellipse: CircleIcon, text: TextTIcon, picture: ImageSquareIcon }

const NEW_SHAPES: Record<ShapeKind, { name: string; width: number; height: number; fill: string } & Partial<Shape>> = {
  rect: { name: '矩形', width: 160, height: 120, radius: 16, fill: INK.mint[300] },
  ellipse: { name: '圆形', width: 140, height: 140, fill: INK.lemon[300] },
  text: { name: '文字', width: 220, height: 56, fill: INK.lilac[900], text: '新文字', fontSize: 32 },
  picture: { name: '图片', width: 200, height: 150, radius: 16, fill: INK.sky[100], src: SCENES.field },
}

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
const escapeXml = (text: string) => text.replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`)

/** The poster as a standalone SVG file */
async function toSvg(shapes: Shape[], background: string) {
  const visible = shapes.filter((item) => !item.hidden)
  const photos = new Set(visible.flatMap((item) => (item.kind === 'picture' && item.src ? [item.src] : [])))
  const embedded = new Map(await Promise.all([...photos].map(async (src) => [src, await sceneDataUrl(src)] as const)))
  const body = visible
    .map((item) => {
      const { x, y, width, height, fill } = item
      const common = `opacity="${item.opacity / 100}" transform="rotate(${item.rotation} ${x + width / 2} ${y + height / 2})"`
      if (item.kind === 'ellipse')
        return `<ellipse cx="${x + width / 2}" cy="${y + height / 2}" rx="${width / 2}" ry="${height / 2}" fill="${fill}" ${common}/>`
      if (item.kind === 'text')
        return `<text x="${x}" y="${y + (item.fontSize ?? 24)}" font-size="${item.fontSize}" font-weight="700" font-family="sans-serif" fill="${fill}" ${common}>${escapeXml(item.text ?? '')}</text>`
      if (item.kind === 'picture')
        return `<clipPath id="clip-${item.id}"><rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${item.radius}"/></clipPath><g ${common}><image href="${escapeXml(embedded.get(item.src!) ?? '')}" x="${x}" y="${y}" width="${width}" height="${height}" preserveAspectRatio="xMidYMid slice" clip-path="url(#clip-${item.id})"/></g>`
      return `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${item.radius}" fill="${fill}" ${common}/>`
    })
    .join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BOARD.width} ${BOARD.height}"><rect width="100%" height="100%" fill="${background}"/>${body}</svg>`
}

function Coordinate({
  label,
  value,
  min,
  onPreview,
  onSettle,
}: {
  label: string
  value: number
  min?: number
  onPreview: (value: number) => void
  onSettle: () => void
}) {
  return (
    <NumberField value={value} min={min} onValueChange={(next) => next !== null && onPreview(next)} onValueCommitted={onSettle} className="flex-row items-center gap-2">
      <NumberFieldScrubArea>
        <NumberFieldLabel className="w-3 cursor-ew-resize">{label}</NumberFieldLabel>
      </NumberFieldScrubArea>
      <NumberFieldGroup className="h-8 min-w-0 flex-1">
        <NumberFieldInput className="w-full min-w-0" />
      </NumberFieldGroup>
    </NumberField>
  )
}

/** Poster editor: an open workspace with an artboard, and every tool floating above it */
export function DesignEditorPage() {
  const toast = useToast()
  const [history, setHistory] = React.useState<History>({ past: [], shapes: POSTER, future: [] })
  const [background, setBackground] = React.useState<string>(INK.lemon[100])
  const [selectedId, setSelectedId] = React.useState<string | null>('title')
  const [zoom, setZoom] = React.useState(1)
  const [showGrid, setShowGrid] = React.useState(false)
  const [layersOpen, setLayersOpen] = React.useState(false)
  const [inspectorOpen, setInspectorOpen] = React.useState(false)
  const workspaceRef = React.useRef<HTMLDivElement>(null)
  // Shapes before the current drag or slide, so the whole gesture is one undo step
  const beforeRef = React.useRef<Shape[] | null>(null)
  const nextId = React.useRef(1)

  const { shapes } = history
  const selected = shapes.find((item) => item.id === selectedId)

  const fit = React.useCallback(() => {
    const box = workspaceRef.current
    if (!box) return
    const sidePanels = box.clientWidth >= 1024 ? 580 : 0
    setZoom(clamp(Math.min((box.clientWidth - sidePanels - 48) / BOARD.width, (box.clientHeight - 136) / BOARD.height), 0.35, 1.5))
  }, [])

  React.useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)').matches
    setLayersOpen(wide)
    setInspectorOpen(wide)
    fit()
  }, [fit])

  const preview = (update: (shapes: Shape[]) => Shape[]) => {
    beforeRef.current ??= shapes
    setHistory((current) => ({ ...current, shapes: update(current.shapes) }))
  }

  const settle = () => {
    const before = beforeRef.current
    beforeRef.current = null
    if (!before) return
    setHistory((current) =>
      before === current.shapes ? current : { past: [...current.past, before].slice(-50), shapes: current.shapes, future: [] },
    )
  }

  const commit = (update: (shapes: Shape[]) => Shape[]) => {
    preview(update)
    settle()
  }

  const patch = (id: string, change: Partial<Shape>) => (items: Shape[]) =>
    items.map((item) => (item.id === id ? { ...item, ...change } : item))

  const undo = () =>
    setHistory((current) => {
      const previous = current.past.at(-1)
      return previous
        ? { past: current.past.slice(0, -1), shapes: previous, future: [current.shapes, ...current.future] }
        : current
    })

  const redo = () =>
    setHistory((current) => {
      const [next, ...future] = current.future
      return next ? { past: [...current.past, current.shapes], shapes: next, future } : current
    })

  const add = (kind: ShapeKind, base?: Shape) => {
    const id = `new-${nextId.current++}`
    const template = NEW_SHAPES[kind]
    const created = base
      ? { ...base, id, x: base.x + 16, y: base.y + 16, locked: false }
      : shape({
          ...template,
          id,
          kind,
          x: Math.round((BOARD.width - template.width) / 2),
          y: Math.round((BOARD.height - template.height) / 2),
        })
    commit((items) => [...items, created])
    setSelectedId(id)
  }

  const remove = () => {
    if (!selected || selected.locked) return
    commit((items) => items.filter((item) => item.id !== selected.id))
    setSelectedId(null)
  }

  const reorder = (to: 'front' | 'back') => {
    if (!selected) return
    commit((items) => {
      const rest = items.filter((item) => item.id !== selected.id)
      return to === 'front' ? [...rest, selected] : [selected, ...rest]
    })
  }

  const download = async () => {
    const svg = await toSvg(shapes, background).catch(() => null)
    if (!svg) {
      toast({ title: '照片加载失败，无法导出海报', status: 'error' })
      return
    }
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'poster.svg'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  const startGesture = (event: React.PointerEvent<HTMLElement>, item: Shape, mode: 'move' | 'resize') => {
    event.stopPropagation()
    setSelectedId(item.id)
    if (event.button !== 0 || item.locked) return
    const target = event.currentTarget
    const from = { x: event.clientX, y: event.clientY }
    target.setPointerCapture(event.pointerId)

    const move = (next: PointerEvent) => {
      const dx = Math.round((next.clientX - from.x) / zoom)
      const dy = Math.round((next.clientY - from.y) / zoom)
      if (dx === 0 && dy === 0 && !beforeRef.current) return
      preview(
        patch(
          item.id,
          mode === 'move'
            ? { x: item.x + dx, y: item.y + dy }
            : { width: Math.max(16, item.width + dx), height: Math.max(16, item.height + dy) },
        ),
      )
    }
    const end = () => {
      target.removeEventListener('pointermove', move)
      target.removeEventListener('pointerup', end)
      target.removeEventListener('pointercancel', end)
      settle()
    }
    target.addEventListener('pointermove', move)
    target.addEventListener('pointerup', end)
    target.addEventListener('pointercancel', end)
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if ((event.target as Element).closest('input, textarea, [data-slot=floating-panel-content]')) return
    const command = event.metaKey || event.ctrlKey
    const step = event.shiftKey ? 10 : 1
    const nudges: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, -step],
      ArrowDown: [0, step],
    }
    const nudge = nudges[event.key]
    if (command && event.key.toLowerCase() === 'z') (event.shiftKey ? redo : undo)()
    else if (command && event.key.toLowerCase() === 'd' && selected) add(selected.kind, selected)
    else if (event.key === 'Delete' || event.key === 'Backspace') remove()
    else if (event.key === 'Escape') setSelectedId(null)
    else if (nudge && selected && !selected.locked) commit(patch(selected.id, { x: selected.x + nudge[0], y: selected.y + nudge[1] }))
    else return
    event.preventDefault()
  }

  const setNumber = (key: 'x' | 'y' | 'width' | 'height' | 'rotation' | 'radius' | 'opacity' | 'fontSize') => (value: number) => {
    if (selected) preview(patch(selected.id, { [key]: value }))
  }

  return (
    <main className="glaze-accent-lilac flex h-svh flex-col overflow-hidden bg-glaze-lilac-dark [--glaze-rail:var(--glaze-n50)] [--glaze-rail-hover:var(--glaze-n100)] text-glaze-n900" onKeyDown={handleKeyDown}>
      <header className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 px-3 py-2.5">
        <Menubar>
          <MenubarMenu>
            <MenubarTrigger>文件</MenubarTrigger>
            <MenubarContent>
              <MenubarItem onClick={download}>导出 SVG</MenubarItem>
              <MenubarSeparator />
              <MenubarItem onClick={() => commit(() => POSTER)}>恢复初稿</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>编辑</MenubarTrigger>
            <MenubarContent>
              <MenubarItem disabled={history.past.length === 0} onClick={undo}>
                撤销<MenubarShortcut>⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarItem disabled={history.future.length === 0} onClick={redo}>
                重做<MenubarShortcut>⇧⌘Z</MenubarShortcut>
              </MenubarItem>
              <MenubarSeparator />
              <MenubarItem disabled={!selected} onClick={() => selected && add(selected.kind, selected)}>
                复制一份<MenubarShortcut>⌘D</MenubarShortcut>
              </MenubarItem>
              <MenubarItem disabled={!selected || selected.locked} onClick={remove}>
                删除<MenubarShortcut>⌫</MenubarShortcut>
              </MenubarItem>
            </MenubarContent>
          </MenubarMenu>
          <MenubarMenu>
            <MenubarTrigger>视图</MenubarTrigger>
            <MenubarContent>
              <MenubarCheckboxItem checked={layersOpen} onCheckedChange={setLayersOpen}>图层</MenubarCheckboxItem>
              <MenubarCheckboxItem checked={inspectorOpen} onCheckedChange={setInspectorOpen}>属性</MenubarCheckboxItem>
              <MenubarCheckboxItem checked={showGrid} onCheckedChange={setShowGrid}>网格</MenubarCheckboxItem>
              <MenubarSeparator />
              <MenubarItem onClick={fit}>适应窗口</MenubarItem>
            </MenubarContent>
          </MenubarMenu>
        </Menubar>
        <h1 className="glaze-on-dark m-0 truncate text-base font-medium text-glaze-n0 max-md:sr-only">花市海报</h1>
        <div className="ms-auto flex items-center gap-3">
          <AvatarGroup className="max-sm:hidden">
            <Avatar hue="peach" size="sm"><AvatarFallback>祁</AvatarFallback></Avatar>
            <Avatar hue="sky" size="sm"><AvatarFallback>蔺</AvatarFallback></Avatar>
          </AvatarGroup>
          <Button variant="soft" aria-label="导出" onClick={download}>
            <DownloadSimpleIcon size={16} weight="bold" />
            <span className="max-sm:hidden">导出</span>
          </Button>
        </div>
      </header>

      <div ref={workspaceRef} className="relative mx-2 mb-2 min-h-0 flex-1 overflow-hidden rounded-tile bg-glaze-lilac-100">
        <ContextMenu>
          <ContextMenuTrigger
            className="flex size-full touch-none items-center justify-center pb-16"
            onPointerDown={() => setSelectedId(null)}
          >
            <div className="relative shrink-0" style={{ width: BOARD.width * zoom, height: BOARD.height * zoom }}>
              <div
                role="group"
                aria-label="海报"
                className="absolute top-0 left-0 origin-top-left"
                style={{ width: BOARD.width, height: BOARD.height, transform: `scale(${zoom})`, backgroundColor: background }}
              >
                {shapes.map((item) => {
                  if (item.hidden) return null
                  const active = item.id === selectedId
                  return (
                    <div
                      key={item.id}
                      role="button"
                      tabIndex={0}
                      aria-label={item.text ? `${item.text} ${item.name}` : item.name}
                      aria-pressed={active}
                      onFocus={() => setSelectedId(item.id)}
                      onPointerDown={(event) => startGesture(event, item, 'move')}
                      className={cn('absolute outline-none select-none', item.locked ? 'cursor-default' : 'cursor-move')}
                      style={{
                        left: item.x,
                        top: item.y,
                        width: item.width,
                        height: item.height,
                        transform: `rotate(${item.rotation}deg)`,
                      }}
                    >
                      <div
                        className={cn('size-full leading-tight font-bold whitespace-pre', item.kind !== 'text' && 'overflow-hidden')}
                        style={{
                          opacity: item.opacity / 100,
                          borderRadius: item.kind === 'ellipse' ? '50%' : item.radius,
                          backgroundColor: item.kind === 'text' ? undefined : item.fill,
                          color: item.fill,
                          fontSize: item.fontSize,
                        }}
                      >
                        {item.text}
                        {item.src && <img src={item.src} alt="" draggable={false} className="size-full object-cover" />}
                      </div>
                      {active && (
                        <span aria-hidden className="pointer-events-none absolute inset-0 border-2 border-glaze-accent-500">
                          {!item.locked && (
                            <span
                              onPointerDown={(event) => startGesture(event, item, 'resize')}
                              className="pointer-events-auto absolute -right-2 -bottom-2 size-4 cursor-nwse-resize rounded-full border-2 border-glaze-accent-500 bg-glaze-on-accent"
                            />
                          )}
                        </span>
                      )}
                    </div>
                  )
                })}
                {showGrid && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--glaze-accent-500)_1px,transparent_1px),linear-gradient(to_bottom,var(--glaze-accent-500)_1px,transparent_1px)] bg-size-[40px_40px] opacity-30"
                  />
                )}
              </div>
            </div>
          </ContextMenuTrigger>
          <ContextMenuContent>
            <ContextMenuItem disabled={!selected} onClick={() => selected && add(selected.kind, selected)}>
              <CopySimpleIcon size={15} />
              复制一份
              <ContextMenuShortcut>⌘D</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem disabled={!selected} onClick={() => reorder('front')}>置于顶层</ContextMenuItem>
            <ContextMenuItem disabled={!selected} onClick={() => reorder('back')}>置于底层</ContextMenuItem>
            <ContextMenuItem disabled={!selected} onClick={() => selected && commit(patch(selected.id, { locked: !selected.locked }))}>
              {selected?.locked ? <LockOpenIcon size={15} /> : <LockIcon size={15} />}
              {selected?.locked ? '解锁' : '锁定'}
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="danger" disabled={!selected || selected.locked} onClick={remove}>
              <TrashIcon size={15} />
              删除
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>

        <div className="pointer-events-none absolute inset-x-2 bottom-3 z-20 flex justify-center">
          <Toolbar aria-label="工具" className="pointer-events-auto justify-center rounded-overlay border border-glaze-n100 bg-glaze-n0 shadow-glaze-overlay">
            {(['rect', 'ellipse', 'text', 'picture'] as const).map((kind) => {
              const Icon = KIND_ICONS[kind]
              return (
                <ToolbarButton key={kind} aria-label={`添加${NEW_SHAPES[kind].name}`} className="size-10 p-0" onClick={() => add(kind)}>
                  <Icon size={20} />
                </ToolbarButton>
              )
            })}
            <ToolbarSeparator />
            <ToolbarButton aria-label="撤销" className="size-10 p-0" disabled={history.past.length === 0} onClick={undo}>
              <ArrowCounterClockwiseIcon size={18} />
            </ToolbarButton>
            <ToolbarButton aria-label="重做" className="size-10 p-0" disabled={history.future.length === 0} onClick={redo}>
              <ArrowClockwiseIcon size={18} />
            </ToolbarButton>
            <ToolbarSeparator className="hidden sm:block" />
            <ToolbarButton aria-label="缩小" className="size-10 p-0" onClick={() => setZoom(clamp(zoom - 0.1, 0.35, 2))}>
              <MinusIcon size={16} />
            </ToolbarButton>
            <ToolbarButton aria-label={`${Math.round(zoom * 100)}% · 适应窗口`} className="h-10 w-14 px-0" onClick={fit}>{Math.round(zoom * 100)}%</ToolbarButton>
            <ToolbarButton aria-label="放大" className="size-10 p-0" onClick={() => setZoom(clamp(zoom + 0.1, 0.35, 2))}>
              <PlusIcon size={16} />
            </ToolbarButton>
            <ToolbarSeparator />
            <ToolbarButton aria-label="图层" aria-pressed={layersOpen} className="size-10 p-0" onClick={() => setLayersOpen(!layersOpen)}>
              <StackIcon size={18} />
            </ToolbarButton>
            <ToolbarButton aria-label="属性" aria-pressed={inspectorOpen} className="size-10 p-0" onClick={() => setInspectorOpen(!inspectorOpen)}>
              <SlidersHorizontalIcon size={18} />
            </ToolbarButton>
          </Toolbar>
        </div>

        <FloatingPanel open={layersOpen} onOpenChange={setLayersOpen} defaultSize={{ width: 240, height: 380 }}>
          <FloatingPanelContent container={workspaceRef} placement="top-left" minSize={{ width: 200, height: 160 }}>
            <FloatingPanelHeader>
              <FloatingPanelHandle />
              <FloatingPanelTitle>图层</FloatingPanelTitle>
              <FloatingPanelActions>
                <FloatingPanelCollapse />
                <FloatingPanelClose />
              </FloatingPanelActions>
            </FloatingPanelHeader>
            <FloatingPanelBody>
              <TreeView value={selectedId ?? 'board'} onValueChange={(value) => setSelectedId(value === 'board' ? null : value)} defaultExpanded={['board']}>
                <TreeViewItem value="board" branch>
                  <TreeViewItemTrigger>海报</TreeViewItemTrigger>
                  <TreeViewItemContent>
                    {[...shapes].reverse().map((item) => {
                      const Icon = KIND_ICONS[item.kind]
                      return (
                        <TreeViewItem key={item.id} value={item.id} className="relative">
                          <TreeViewItemTrigger icon={<Icon size={15} />} className={cn('pe-10', item.hidden && 'opacity-50')}>
                            {item.name}
                          </TreeViewItemTrigger>
                          <Button
                            size="icon"
                            variant="ghost"
                            className="absolute top-0.5 right-1 size-7 [--glaze-hit-size:28px]"
                            aria-label={item.hidden ? `显示${item.name}` : `隐藏${item.name}`}
                            onClick={() => commit(patch(item.id, { hidden: !item.hidden }))}
                          >
                            {item.hidden ? <EyeSlashIcon size={15} /> : <EyeIcon size={15} />}
                          </Button>
                        </TreeViewItem>
                      )
                    })}
                  </TreeViewItemContent>
                </TreeViewItem>
              </TreeView>
            </FloatingPanelBody>
          </FloatingPanelContent>
        </FloatingPanel>

        <FloatingPanel open={inspectorOpen} onOpenChange={setInspectorOpen} defaultSize={{ width: 280, height: 430 }}>
          <FloatingPanelContent container={workspaceRef} placement="top-right" minSize={{ width: 260, height: 200 }}>
            <FloatingPanelHeader>
              <FloatingPanelHandle />
              <FloatingPanelTitle>{selected?.name ?? '海报'}</FloatingPanelTitle>
              <FloatingPanelActions>
                <FloatingPanelCollapse />
                <FloatingPanelClose />
              </FloatingPanelActions>
            </FloatingPanelHeader>
            <FloatingPanelBody className="flex flex-col gap-4">
              {selected ? (
                <>
                  {selected.kind === 'text' && (
                    <Textarea
                      aria-label="文字内容"
                      rows={2}
                      value={selected.text}
                      onChange={(event) => preview(patch(selected.id, { text: event.target.value }))}
                      onBlur={settle}
                    />
                  )}
                  <div className="grid grid-cols-2 gap-2">
                    <Coordinate label="X" value={selected.x} onPreview={setNumber('x')} onSettle={settle} />
                    <Coordinate label="Y" value={selected.y} onPreview={setNumber('y')} onSettle={settle} />
                    <Coordinate label="W" value={selected.width} min={16} onPreview={setNumber('width')} onSettle={settle} />
                    <Coordinate label="H" value={selected.height} min={16} onPreview={setNumber('height')} onSettle={settle} />
                  </div>
                  {selected.kind !== 'picture' && (
                    <ColorPicker
                      value={selected.fill}
                      onValueChange={(fill) => preview(patch(selected.id, { fill }))}
                      onValueCommitted={settle}
                    >
                      <ColorPickerTrigger aria-label="颜色" className="w-full" />
                      <ColorPickerContent />
                    </ColorPicker>
                  )}
                  <ScrubSliderGroup>
                    {selected.kind === 'text' && (
                      <ScrubSlider min={10} max={120} value={selected.fontSize ?? 24} onValueChange={setNumber('fontSize')} onValueCommitted={settle}>
                        <ScrubSliderLabel>字号</ScrubSliderLabel>
                        <ScrubSliderInput />
                      </ScrubSlider>
                    )}
                    {(selected.kind === 'rect' || selected.kind === 'picture') && (
                      <ScrubSlider min={0} max={120} value={selected.radius} onValueChange={setNumber('radius')} onValueCommitted={settle}>
                        <ScrubSliderLabel>圆角</ScrubSliderLabel>
                        <ScrubSliderInput />
                      </ScrubSlider>
                    )}
                    <ScrubSlider min={-180} max={180} value={selected.rotation} onValueChange={setNumber('rotation')} onValueCommitted={settle}>
                      <ScrubSliderLabel>旋转</ScrubSliderLabel>
                      <ScrubSliderInput />
                    </ScrubSlider>
                    <ScrubSlider min={0} max={100} value={selected.opacity} onValueChange={setNumber('opacity')} onValueCommitted={settle}>
                      <ScrubSliderLabel>不透明度</ScrubSliderLabel>
                      <ScrubSliderInput />
                    </ScrubSlider>
                  </ScrubSliderGroup>
                </>
              ) : (
                <>
                  <span className="text-sm text-glaze-n600">{BOARD.width} × {BOARD.height}</span>
                  <ColorPicker value={background} onValueChange={setBackground}>
                    <ColorPickerTrigger aria-label="底色" className="w-full" />
                    <ColorPickerContent />
                  </ColorPicker>
                </>
              )}
            </FloatingPanelBody>
          </FloatingPanelContent>
        </FloatingPanel>
      </div>
    </main>
  )
}
