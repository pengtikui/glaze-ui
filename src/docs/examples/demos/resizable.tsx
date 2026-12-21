import * as React from 'react'
import {
  ArrowsClockwise,
  Code,
  Database,
  Desktop,
  DeviceMobile,
  DeviceTablet,
  EnvelopeSimple,
  FileCode,
  FileTs,
  FolderOpen,
  Laptop,
  PaperPlaneTilt,
  SidebarSimple,
  Star,
  TerminalWindow,
  Tray,
} from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResizableSeparatorOverlay,
  useDefaultLayout,
  useGroupRef,
  usePanelRef,
  type Layout,
  type ResizableHandleVariant,
} from '@/components/ui/resizable'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import type { ComponentDemoGroup } from '@/docs/examples/types'
import type { Hue } from '@/lib/tokens'

/* ============================================================================
 * 1. Hero — 三栏嵌套工作台（水平 + 垂直）
 * ========================================================================== */
function ResizableHeroDemo() {
  const [activeFile, setActiveFile] = React.useState('order-list.tsx')
  const [sidebarPct, setSidebarPct] = React.useState(26)
  const [terminalPct, setTerminalPct] = React.useState(34)

  const files = [
    { name: 'order-list.tsx', badge: 'UI', hue: 'periwinkle' as const, lines: 186 },
    { name: 'order-detail.tsx', badge: 'UI', hue: 'sky' as const, lines: 242 },
    { name: 'pricing.ts', badge: 'Lib', hue: 'mint' as const, lines: 557 },
    { name: 'orders.css', badge: 'CSS', hue: 'lilac' as const, lines: 587 },
  ]

  return (
    <div className="w-full overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
      <div className="flex items-center justify-between border-b border-glaze-n150 px-5 py-3">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-[10px] bg-glaze-periwinkle-100 text-glaze-periwinkle-700">
            <Code size={15} weight="bold" />
          </span>
          <span className="font-glaze-display text-sm font-semibold text-glaze-sky-900">
            订单服务
          </span>
        </div>
        <div className="flex items-center gap-2 font-glaze-mono text-2xs text-glaze-n600">
          <span>侧栏 {Math.round(sidebarPct)}%</span>
          <span>·</span>
          <span>终端 {Math.round(terminalPct)}%</span>
        </div>
      </div>

      <div className="h-[340px] w-full">
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel
            id="hero-sidebar"
            defaultSize="26%"
            minSize="18%"
            maxSize="42%"
            onResize={(size) => setSidebarPct(size.asPercentage)}
            className="flex flex-col bg-glaze-n25 p-3.5"
          >
            <div className="mb-2.5 flex items-center gap-1.5 px-1.5 text-2xs font-medium tracking-wide text-glaze-n600 uppercase">
              <FolderOpen size={14} weight="bold" />
              <span>src/orders</span>
            </div>
            <div className="flex flex-col gap-1">
              {files.map((f) => {
                const active = f.name === activeFile
                return (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setActiveFile(f.name)}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-[12px] border-0 px-2.5 py-2 text-left text-sm transition-colors ${
                      active
                        ? 'bg-glaze-n0 font-bold text-glaze-sky-900'
                        : 'bg-transparent font-medium text-glaze-n700 hover:bg-glaze-n0/70 hover:text-glaze-n900'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-2 truncate">
                      <FileTs
                        size={14}
                        weight={active ? 'fill' : 'regular'}
                        className={active ? 'text-glaze-periwinkle-700' : 'text-glaze-n500'}
                      />
                      <span className="truncate">{f.name}</span>
                    </span>
                    <HueTag hue={f.hue} size="xs">
                      {f.badge}
                    </HueTag>
                  </button>
                )
              })}
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          <ResizablePanel id="hero-main" defaultSize="74%" minSize="40%">
            <ResizablePanelGroup orientation="vertical">
              <ResizablePanel
                id="hero-editor"
                defaultSize="66%"
                minSize="35%"
                className="flex flex-col bg-glaze-n0 p-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileCode size={15} weight="bold" className="text-glaze-periwinkle-700" />
                    <span className="font-glaze-mono text-sm font-semibold text-glaze-n900">
                      {activeFile}
                    </span>
                  </div>
                  <StatusPill status="normal">
                    TypeScript 5.8
                  </StatusPill>
                </div>
                <pre className="mt-3 flex-1 overflow-auto rounded-[14px] bg-glaze-n25 p-3.5 font-glaze-mono text-xs leading-relaxed text-glaze-n900">
{`// ${activeFile}
export function OrderList({ orders }: Props) {
  return (
    <ul>
      {orders.map((order) => (
        <OrderRow key={order.id} order={order} />
      ))}
    </ul>
  )
}`}
                </pre>
              </ResizablePanel>

              <ResizableHandle withHandle />

              <ResizablePanel
                id="hero-terminal"
                defaultSize="34%"
                minSize="22%"
                onResize={(size) => setTerminalPct(size.asPercentage)}
                className="flex flex-col glaze-on-dark bg-glaze-ink p-3.5 text-glaze-n100"
              >
                <div className="flex items-center justify-between text-2xs font-medium text-glaze-n600">
                  <span className="flex items-center gap-1.5">
                    <TerminalWindow size={14} weight="bold" className="text-glaze-periwinkle-300" />
                    <span className="text-glaze-n0">终端</span>
                  </span>
                  <span className="font-glaze-mono text-glaze-aqua-300">0 个错误 · 1.8s</span>
                </div>
                <div className="mt-2.5 flex flex-col gap-1 font-glaze-mono text-xs leading-relaxed">
                  <div>
                    <span className="text-glaze-aqua-300">$</span> pnpm run typecheck
                  </div>
                  <div className="text-glaze-n300">
                    已检查 128 个文件
                  </div>
                  <div className="text-glaze-mint-300">
                    ✓ {activeFile} 没有类型错误
                  </div>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}

/* ============================================================================
 * 2. 分隔把手变体与色相（line / pill / gap + hue）
 * ========================================================================== */
function ResizableVariantsDemo() {
  const [variant, setVariant] = React.useState<ResizableHandleVariant>('gap')
  const [withHandle, setWithHandle] = React.useState(false)
  const [hue, setHue] = React.useState<Hue>('periwinkle')

  const isGap = variant === 'gap'

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] bg-glaze-n0 px-4 py-3">
        <div className="flex flex-wrap items-center gap-3">
          <SegmentedControl
            size="sm"
            value={variant}
            onValueChange={(v) => setVariant(v as ResizableHandleVariant)}
            options={[
              { value: 'line', label: '细线' },
              { value: 'pill', label: '胶囊' },
              { value: 'gap', label: '间隙' },
            ]}
          />
          <SegmentedControl
            size="sm"
            value={hue}
            onValueChange={(v) => setHue(v as Hue)}
            options={[
              { value: 'periwinkle', label: '长春花' },
              { value: 'sky', label: '天蓝' },
              { value: 'mint', label: '薄荷' },
              { value: 'coral', label: '珊瑚' },
            ]}
          />
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-glaze-n700">
          <span>显示手柄</span>
          <Switch checked={withHandle} onCheckedChange={setWithHandle} hue={hue} />
        </div>
      </div>

      <div
        className={
          isGap
            ? 'h-[210px] w-full'
            : 'h-[210px] w-full overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0'
        }
      >
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize="38%" minSize="22%">
            {isGap ? (
              <Tile
                tone="sky"
                className="h-full min-h-0 justify-between p-5"
              >
                <HueTag hue="sky" size="xs">
                  订单
                </HueTag>
                <div>
                  <div className="font-glaze-display text-lg font-semibold text-glaze-sky-900">
                    1,284
                  </div>
                  <p className="m-0 mt-1 text-sm text-glaze-sky-700">
                    本周新增 · 较上周 +12%
                  </p>
                </div>
              </Tile>
            ) : (
              <div className="flex h-full flex-col justify-between bg-glaze-n25 p-5">
                <HueTag hue={hue} size="xs">
                  订单
                </HueTag>
                <div>
                  <div className="font-glaze-display text-base font-semibold text-glaze-n900">
                    1,284
                  </div>
                  <p className="m-0 mt-1 text-sm text-glaze-n600">
                    本周新增 · 较上周 +12%
                  </p>
                </div>
              </div>
            )}
          </ResizablePanel>

          <ResizableHandle variant={variant} withHandle={withHandle} hue={hue} />

          <ResizablePanel defaultSize="62%" minSize="30%">
            {isGap ? (
              <Tile
                tone="white"
                className="h-full min-h-0 justify-between p-5"
              >
                <div className="flex items-center justify-between">
                  <HueTag hue={hue} size="xs">
                    营收
                  </HueTag>
                  <StatusPill status="normal">正常</StatusPill>
                </div>
                <div>
                  <div className="font-glaze-display text-lg font-semibold text-glaze-n900">
                    ¥86.4 万
                  </div>
                  <p className="m-0 mt-1 text-sm text-glaze-n700">
                    本月累计 · 完成目标 72%
                  </p>
                </div>
              </Tile>
            ) : (
              <div className="flex h-full flex-col justify-between bg-glaze-n0 p-5">
                <HueTag hue="mint" size="xs">
                  营收
                </HueTag>
                <div>
                  <div className="font-glaze-display text-base font-semibold text-glaze-n900">
                    ¥86.4 万
                  </div>
                  <p className="m-0 mt-1 text-sm text-glaze-n600">
                    本月累计 · 完成目标 72%
                  </p>
                </div>
              </div>
            )}
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}

/* ============================================================================
 * 3. 垂直上下分栏（SQL 查询台）
 * ========================================================================== */
function ResizableVerticalDemo() {
  return (
    <div className="h-[310px] w-full overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel
          defaultSize="48%"
          minSize="26%"
          className="flex flex-col bg-glaze-n25 p-4"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-sm font-semibold text-glaze-sky-900">
              <Database size={15} weight="bold" className="text-glaze-sky-500" />
              <span>SQL 编辑器</span>
            </span>
            <HueTag hue="sky" size="xs">
              PostgreSQL 17
            </HueTag>
          </div>
          <pre className="mt-2.5 flex-1 overflow-auto rounded-[14px] bg-glaze-n0 p-3 font-glaze-mono text-xs leading-relaxed text-glaze-n900">
{`SELECT region, count(*) AS active_nodes, round(avg(latency_ms), 1) AS avg_p99
FROM cluster_telemetry
WHERE observed_at >= now() - interval '24 hours'
GROUP BY region
ORDER BY active_nodes DESC;`}
          </pre>
        </ResizablePanel>

        <ResizableHandle withHandle hue="sky" />

        <ResizablePanel
          defaultSize="52%"
          minSize="26%"
          className="flex flex-col bg-glaze-n0 p-4"
        >
          <div className="mb-2.5 flex items-center justify-between">
            <span className="text-sm font-semibold text-glaze-n900">查询结果 · 3 行</span>
            <span className="font-glaze-mono text-xs text-glaze-mint-700">耗时 14.2 ms</span>
          </div>
          <div className="flex-1 overflow-auto rounded-[14px] bg-glaze-n25 p-2">
            <div className="grid grid-cols-3 border-b border-glaze-n100 px-3 py-1.5 text-xs font-medium text-glaze-n600">
              <span>区域</span>
              <span className="text-right">活跃节点</span>
              <span className="text-right">平均 P99</span>
            </div>
            {[
              { region: '华东 · 上海', nodes: 48, p99: '16.4 ms' },
              { region: '华北 · 北京', nodes: 32, p99: '21.8 ms' },
              { region: '新加坡', nodes: 24, p99: '29.1 ms' },
            ].map((row) => (
              <div
                key={row.region}
                className="grid grid-cols-3 rounded-[10px] px-3 py-2 text-sm text-glaze-n900 hover:bg-glaze-n0"
              >
                <span className="font-semibold">{row.region}</span>
                <span className="text-right font-glaze-mono">{row.nodes}</span>
                <span className="text-right font-glaze-mono text-glaze-sky-700">{row.p99}</span>
              </div>
            ))}
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

/* ============================================================================
 * 4. 可折叠侧栏与命令式控制（collapsible + usePanelRef + useGroupRef）
 * ========================================================================== */
function ResizableCollapsibleDemo() {
  const groupRef = useGroupRef()
  const sidebarRef = usePanelRef()
  const [collapsed, setCollapsed] = React.useState(false)
  const [pixelWidth, setPixelWidth] = React.useState(0)
  const [pctWidth, setPctWidth] = React.useState(28)

  const toggleSidebar = () => {
    const panel = sidebarRef.current
    if (!panel) return
    if (panel.isCollapsed()) {
      panel.expand()
    } else {
      panel.collapse()
    }
  }

  const resetLayout = () => {
    groupRef.current?.setLayout({ nav: 28, content: 72 })
  }

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[18px] bg-glaze-n0 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="secondary" onClick={toggleSidebar}>
            <SidebarSimple size={15} weight="bold" />
            <span>{collapsed ? '展开侧栏' : '折叠侧栏'}</span>
          </Button>
          <Button size="sm" variant="ghost" onClick={resetLayout}>
            <ArrowsClockwise size={14} weight="bold" />
            <span>重置</span>
          </Button>
        </div>
        <div className="flex items-center gap-2 font-glaze-mono text-xs text-glaze-n700">
          <StatusDot status={collapsed ? 'warning' : 'normal'} />
          <span>
            {collapsed ? '已折叠' : '已展开'} · {Math.round(pctWidth)}% ({Math.round(pixelWidth)}px)
          </span>
        </div>
      </div>

      <div className="h-[240px] w-full overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
        <ResizablePanelGroup groupRef={groupRef} orientation="horizontal">
          <ResizablePanel
            id="nav"
            panelRef={sidebarRef}
            defaultSize="28%"
            minSize="18%"
            maxSize="45%"
            collapsible
            collapsedSize="7%"
            onResize={(size) => {
              setPixelWidth(size.inPixels)
              setPctWidth(size.asPercentage)
              setCollapsed(size.asPercentage <= 8)
            }}
            className="flex flex-col bg-glaze-n25 p-3"
          >
            <div className="flex flex-col gap-1.5">
              {[
                { icon: Tray, label: '收件箱', count: 12 },
                { icon: Star, label: '星标', count: 4 },
                { icon: PaperPlaneTilt, label: '已发送', count: 29 },
              ].map((item) => (
                <div
                  key={item.label}
                  title={item.label}
                  className={`flex items-center rounded-[12px] bg-glaze-n0 px-2.5 py-2 text-sm font-medium text-glaze-n900 ${
                    collapsed ? 'justify-center px-0' : 'justify-between'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <item.icon size={16} weight="duotone" className="shrink-0 text-glaze-periwinkle-700" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </span>
                  {!collapsed && (
                    <span className="font-glaze-mono text-2xs text-glaze-n600">{item.count}</span>
                  )}
                </div>
              ))}
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle hue="periwinkle" />

          <ResizablePanel id="content" defaultSize="72%" minSize="40%" className="p-5">
            <h4 className="m-0 font-glaze-display text-base font-semibold text-glaze-sky-900">
              收件箱
            </h4>
            <p className="m-0 mt-1 text-sm leading-relaxed text-glaze-n700">12 封邮件 · 3 封未读</p>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}

/* ============================================================================
 * 5. 多档位吸附刻度（snapSizes + snapBehavior）
 * ========================================================================== */
function ResizableSnapDemo() {
  const [snapBehavior, setSnapBehavior] = React.useState<'on-drag' | 'on-release'>('on-drag')
  const [viewportPct, setViewportPct] = React.useState(55)

  const breakpoints = [
    { label: '手机', pct: 35, icon: DeviceMobile },
    { label: '平板', pct: 55, icon: DeviceTablet },
    { label: '笔记本', pct: 75, icon: Laptop },
    { label: '宽屏', pct: 90, icon: Desktop },
  ]

  const currentBp =
    breakpoints.reduce((prev, curr) =>
      Math.abs(curr.pct - viewportPct) < Math.abs(prev.pct - viewportPct) ? curr : prev,
    )

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[18px] bg-glaze-n0 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          {breakpoints.map((bp) => {
            const active = bp.label === currentBp.label
            return (
              <span
                key={bp.label}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-glaze-aqua-100 text-glaze-aqua-900'
                    : 'bg-glaze-n25 text-glaze-n600'
                }`}
              >
                <bp.icon size={13} weight={active ? 'fill' : 'regular'} />
                <span>
                  {bp.label} {bp.pct}%
                </span>
              </span>
            )
          })}
        </div>
        <SegmentedControl
          size="sm"
          value={snapBehavior}
          onValueChange={(v) => setSnapBehavior(v as 'on-drag' | 'on-release')}
          options={[
            { value: 'on-drag', label: '拖动时吸附' },
            { value: 'on-release', label: '松手后吸附' },
          ]}
        />
      </div>

      <div className="h-[210px] w-full overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
        <ResizablePanelGroup orientation="horizontal" snapBehavior={snapBehavior}>
          <ResizablePanel
            id="snap-stage"
            defaultSize="55%"
            minSize="35%"
            maxSize="90%"
            snapSizes={['35%', '55%', '75%', '90%']}
            onResize={(size) => setViewportPct(size.asPercentage)}
            className="flex flex-col items-center justify-center bg-glaze-aqua-50 p-5 text-center"
          >
            <currentBp.icon size={28} weight="duotone" className="text-glaze-aqua-700" />
            <div className="mt-2 font-glaze-display text-xl font-semibold text-glaze-aqua-900">
              {currentBp.label} · {Math.round(viewportPct)}%
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle hue="aqua" />

          <ResizablePanel id="snap-backdrop" defaultSize="45%" minSize="10%" className="bg-glaze-n25" />
        </ResizablePanelGroup>
      </div>
    </div>
  )
}

/* ============================================================================
 * 6. 延迟拖拽预览线（resizePreviewMode="separator"）
 * ========================================================================== */
function ResizableDeferredPreviewDemo() {
  const [commitCount, setCommitCount] = React.useState(0)
  const [lastLayout, setLastLayout] = React.useState<Layout>({ left: 45, right: 55 })

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex justify-end">
        <HueTag hue="coral" size="xs">
          已更新布局 {commitCount} 次
        </HueTag>
      </div>

      <div className="h-[200px] w-full overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
        <ResizablePanelGroup
          orientation="horizontal"
          resizePreviewMode="separator"
          onLayoutChanged={(layout, meta) => {
            setLastLayout(layout)
            if (meta.isUserInteraction) {
              setCommitCount((c) => c + 1)
            }
          }}
        >
          <ResizableSeparatorOverlay hue="coral" className="w-1" />
          <ResizablePanel
            id="left"
            defaultSize="45%"
            minSize="25%"
            className="flex flex-col justify-between bg-glaze-coral-50 p-5"
          >
            <HueTag hue="coral" size="xs">
              图表
            </HueTag>
            <div className="font-glaze-display text-2xl font-semibold text-glaze-coral-900 tabular-nums">
              {Math.round(lastLayout.left ?? 45)}%
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle hue="coral" />

          <ResizablePanel
            id="right"
            defaultSize="55%"
            minSize="25%"
            className="flex flex-col justify-between bg-glaze-n0 p-5"
          >
            <HueTag hue="peach" size="xs">
              表格
            </HueTag>
            <div className="font-glaze-display text-2xl font-semibold text-glaze-peach-900 tabular-nums">
              {Math.round(lastLayout.right ?? 55)}%
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}

/* ============================================================================
 * 7. 布局持久化（useDefaultLayout）
 * ========================================================================== */
function ResizablePersistenceDemo() {
  const groupRef = useGroupRef()
  const storage = React.useMemo(
    () => (typeof window !== 'undefined' ? window.localStorage : undefined),
    [],
  )
  const { defaultLayout, onLayoutChanged } = useDefaultLayout({
    id: 'glaze-docs-resizable-persist-v1',
    storage,
  })
  const [snapshot, setSnapshot] = React.useState<Layout>(
    defaultLayout ?? { colA: 25, colB: 50, colC: 25 },
  )

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-[18px] bg-glaze-n0 px-4 py-2.5">
        <span className="font-glaze-mono text-xs text-glaze-n700">
          localStorage: {JSON.stringify(
            Object.fromEntries(
              Object.entries(snapshot).map(([k, v]) => [k, Math.round(v)]),
            ),
          )}
        </span>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            const next = { colA: 25, colB: 50, colC: 25 }
            groupRef.current?.setLayout(next)
            setSnapshot(next)
            onLayoutChanged(next, { isUserInteraction: false })
          }}
        >
          <ArrowsClockwise size={14} weight="bold" />
          <span>恢复默认</span>
        </Button>
      </div>

      <div className="h-[190px] w-full overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
        <ResizablePanelGroup
          groupRef={groupRef}
          orientation="horizontal"
          defaultLayout={defaultLayout}
          onLayoutChanged={(layout, meta) => {
            onLayoutChanged(layout, meta)
            setSnapshot(layout)
          }}
        >
          <ResizablePanel
            id="colA"
            defaultSize="25%"
            minSize="15%"
            className="flex flex-col items-center justify-center bg-glaze-mint-50 p-4"
          >
            <span className="text-2xs font-medium text-glaze-mint-700">左栏</span>
            <span className="mt-1 font-glaze-display text-xl font-semibold text-glaze-mint-900 tabular-nums">
              {Math.round(snapshot.colA ?? 25)}%
            </span>
          </ResizablePanel>

          <ResizableHandle variant="pill" hue="mint" />

          <ResizablePanel
            id="colB"
            defaultSize="50%"
            minSize="25%"
            className="flex flex-col items-center justify-center bg-glaze-n0 p-4"
          >
            <span className="text-2xs font-medium text-glaze-n600">主栏</span>
            <span className="mt-1 font-glaze-display text-xl font-semibold text-glaze-n900 tabular-nums">
              {Math.round(snapshot.colB ?? 50)}%
            </span>
          </ResizablePanel>

          <ResizableHandle variant="pill" hue="mint" />

          <ResizablePanel
            id="colC"
            defaultSize="25%"
            minSize="15%"
            className="flex flex-col items-center justify-center bg-glaze-sky-50 p-4"
          >
            <span className="text-2xs font-medium text-glaze-sky-700">右栏</span>
            <span className="mt-1 font-glaze-display text-xl font-semibold text-glaze-sky-900 tabular-nums">
              {Math.round(snapshot.colC ?? 25)}%
            </span>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}

/* ============================================================================
 * 8. 三栏邮件工作台（真实业务组合场景）
 * ========================================================================== */
const MAIL_ITEMS = [
  {
    id: 'm1',
    from: '林知夏 · 设计',
    subject: '新版结算页走查记录',
    time: '10:24',
    tag: '设计评审',
    hue: 'periwinkle' as const,
    body: '结算页的三处改动已经走查完：地址选择、优惠券入口和支付方式排序。还剩两个间距问题，周四前改完就可以提测。',
  },
  {
    id: 'm2',
    from: '周牧野 · 基础设施',
    subject: '华东边缘集群 HTTP/3 灰度完成通知',
    time: '09:12',
    tag: '发布公告',
    hue: 'mint' as const,
    body: '上海与杭州 42 个边缘接入点已完成 QUIC 协议切换，P99 建连延迟下降 28%，当前错误率 0.00%。',
  },
  {
    id: 'm3',
    from: '许念 · 产品运营',
    subject: '帮助中心搜索热词周报',
    time: '昨天',
    tag: '周报',
    hue: 'sky' as const,
    body: '本周帮助中心访问量环比增长 34%，搜索最多的三个词是「退款」「发票」和「改地址」。',
  },
]

function ResizableMailWorkbenchDemo() {
  const [selectedId, setSelectedId] = React.useState(MAIL_ITEMS[0].id)
  const activeMail = MAIL_ITEMS.find((m) => m.id === selectedId) ?? MAIL_ITEMS[0]

  return (
    <div className="h-[290px] w-full overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel
          id="mail-list"
          defaultSize="38%"
          minSize="28%"
          maxSize="52%"
          className="flex flex-col bg-glaze-n25 p-3"
        >
          <div className="mb-2 flex items-center justify-between px-2">
            <span className="flex items-center gap-1.5 text-sm font-semibold text-glaze-sky-900">
              <EnvelopeSimple size={15} weight="duotone" className="text-glaze-periwinkle-700" />
              <span>收件箱</span>
            </span>
            <HueTag hue="periwinkle" size="xs">
              3 封未读
            </HueTag>
          </div>
          <div className="flex flex-1 flex-col gap-1.5 overflow-auto">
            {MAIL_ITEMS.map((item) => {
              const selected = item.id === activeMail.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  className={`flex w-full cursor-pointer flex-col gap-1 rounded-[14px] border-0 p-3 text-left transition-colors ${
                    selected ? 'bg-glaze-n0' : 'bg-transparent hover:bg-glaze-n0/70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-sm font-semibold text-glaze-n900">
                      {item.from}
                    </span>
                    <span className="shrink-0 font-glaze-mono text-2xs text-glaze-n600">
                      {item.time}
                    </span>
                  </div>
                  <div className="truncate text-xs text-glaze-n700">{item.subject}</div>
                </button>
              )
            })}
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        <ResizablePanel
          id="mail-detail"
          defaultSize="62%"
          minSize="42%"
          className="flex flex-col justify-between bg-glaze-n0 p-5"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <HueTag hue={activeMail.hue} size="sm">
                {activeMail.tag}
              </HueTag>
              <span className="font-glaze-mono text-xs text-glaze-n600">{activeMail.time}</span>
            </div>
            <h4 className="m-0 mt-3 font-glaze-display text-base font-semibold text-glaze-sky-900">
              {activeMail.subject}
            </h4>
            <div className="mt-1 text-sm font-medium text-glaze-n600">
              发件人：{activeMail.from}
            </div>
            <p className="m-0 mt-4 text-sm leading-relaxed text-glaze-n900">
              {activeMail.body}
            </p>
          </div>
          <div className="flex justify-end border-t border-glaze-n150 pt-3">
            <Button size="sm" variant="primary">
              回复
            </Button>
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

/* ============================================================================
 * Exported Demo Group
 * ========================================================================== */
export const RESIZABLE_DEMO: ComponentDemoGroup = {
  hero: {
    align: 'start',
    minHeight: 400,
    surface: 'canvas',
    render: () => <ResizableHeroDemo />,
    code: `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

export function WorkspaceExample() {
  return (
    <div className="h-[340px] w-full overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="26%" minSize="18%" maxSize="42%">
          {/* 左侧文件树 */}
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize="74%" minSize="40%">
          <ResizablePanelGroup orientation="vertical">
            <ResizablePanel defaultSize="66%" minSize="35%">
              {/* 顶部编辑器 */}
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize="34%" minSize="22%">
              {/* 底部终端输出 */}
            </ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'handle-variants',
      title: '手柄样式',
      description: 'variant 可选 line、pill、gap；hue 设拖动时的高亮颜色。',
      align: 'start',
      surface: 'canvas',
      render: () => <ResizableVariantsDemo />,
      code: `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
import { Tile } from '@/components/ui/tile'

export function GapTilesExample() {
  return (
    <div className="h-[210px] w-full">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel defaultSize="38%" minSize="22%">
          <Tile tone="sky" className="h-full min-h-0">订单</Tile>
        </ResizablePanel>
        <ResizableHandle variant="gap" hue="periwinkle" />
        <ResizablePanel defaultSize="62%" minSize="30%">
          <Tile tone="white" className="h-full min-h-0">营收</Tile>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}`,
    },
    {
      id: 'vertical-split',
      title: '上下分栏',
      align: 'start',
      surface: 'canvas',
      render: () => <ResizableVerticalDemo />,
      code: `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

export function VerticalSplitExample() {
  return (
    <div className="h-[310px] w-full overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="vertical">
        <ResizablePanel defaultSize="48%" minSize="26%">
          {/* SQL 编辑器 */}
        </ResizablePanel>
        <ResizableHandle withHandle hue="sky" />
        <ResizablePanel defaultSize="52%" minSize="26%">
          {/* 查询结果表 */}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}`,
    },
    {
      id: 'collapsible-sidebar',
      title: '折叠面板',
      description: 'collapsible 的面板拖到 minSize 以下会折叠成 collapsedSize；usePanelRef 可以用代码折叠和展开。',
      align: 'start',
      surface: 'canvas',
      render: () => <ResizableCollapsibleDemo />,
      code: `import { Button } from '@/components/ui/button'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useGroupRef,
  usePanelRef,
} from '@/components/ui/resizable'

export function CollapsibleExample() {
  const groupRef = useGroupRef()
  const sidebarRef = usePanelRef()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() =>
            sidebarRef.current?.isCollapsed()
              ? sidebarRef.current.expand()
              : sidebarRef.current?.collapse()
          }
        >
          折叠侧栏
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => groupRef.current?.setLayout({ nav: 28, content: 72 })}
        >
          重置
        </Button>
      </div>
      <div className="h-[240px] overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
        <ResizablePanelGroup groupRef={groupRef} orientation="horizontal">
          <ResizablePanel
            id="nav"
            panelRef={sidebarRef}
            defaultSize="28%"
            minSize="18%"
            maxSize="45%"
            collapsible
            collapsedSize="7%"
          >
            {/* 导航项 */}
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel id="content" defaultSize="72%" minSize="40%">
            {/* 主内容 */}
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}`,
    },
    {
      id: 'snap-sizes',
      title: '吸附位置',
      description: 'snapSizes 设吸附位置；snapBehavior 可选 on-drag、on-release。',
      align: 'start',
      surface: 'canvas',
      render: () => <ResizableSnapDemo />,
      code: `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

export function SnapViewportExample() {
  return (
    <div className="h-[210px] overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="horizontal" snapBehavior="on-drag">
        <ResizablePanel
          id="stage"
          defaultSize="55%"
          minSize="35%"
          maxSize="90%"
          snapSizes={['35%', '55%', '75%', '90%']}
        >
          {/* 预览区 */}
        </ResizablePanel>
        <ResizableHandle withHandle hue="aqua" />
        <ResizablePanel id="backdrop" defaultSize="45%" minSize="10%">
          {/* 空白区 */}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}`,
    },
    {
      id: 'deferred-preview',
      title: '拖动预览线',
      description: 'resizePreviewMode="separator" 配合 ResizableSeparatorOverlay：拖动时只移动预览线，松手后才更新布局。',
      align: 'start',
      surface: 'canvas',
      render: () => <ResizableDeferredPreviewDemo />,
      code: `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  ResizableSeparatorOverlay,
} from '@/components/ui/resizable'

export function DeferredPreviewExample() {
  return (
    <div className="h-[200px] overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
      <ResizablePanelGroup
        orientation="horizontal"
        resizePreviewMode="separator"
        onLayoutChanged={(layout, meta) => {
          if (meta.isUserInteraction) console.log('Committed:', layout)
        }}
      >
        <ResizableSeparatorOverlay hue="coral" className="w-1" />
        <ResizablePanel id="left" defaultSize="45%" minSize="25%">
          {/* 图表 */}
        </ResizablePanel>
        <ResizableHandle withHandle hue="coral" />
        <ResizablePanel id="right" defaultSize="55%" minSize="25%">
          {/* 表格 */}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}`,
    },
    {
      id: 'layout-persistence',
      title: '记住布局',
      align: 'start',
      surface: 'canvas',
      // Restores the saved layout from localStorage during render — browser only.
      clientOnly: true,
      render: () => <ResizablePersistenceDemo />,
      code: `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  useDefaultLayout,
} from '@/components/ui/resizable'

export function PersistedLayoutExample() {
  const { defaultLayout, onLayoutChanged } = useDefaultLayout({
    id: 'my-dashboard-split',
    storage: typeof window !== 'undefined' ? window.localStorage : undefined,
  })

  return (
    <div className="h-[190px] overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
      <ResizablePanelGroup
        orientation="horizontal"
        defaultLayout={defaultLayout}
        onLayoutChanged={onLayoutChanged}
      >
        <ResizablePanel id="colA" defaultSize="25%" minSize="15%" />
        <ResizableHandle variant="pill" hue="mint" />
        <ResizablePanel id="colB" defaultSize="50%" minSize="25%" />
        <ResizableHandle variant="pill" hue="mint" />
        <ResizablePanel id="colC" defaultSize="25%" minSize="15%" />
      </ResizablePanelGroup>
    </div>
  )
}`,
    },
    {
      id: 'mail-workbench',
      title: '收件箱',
      align: 'start',
      surface: 'canvas',
      render: () => <ResizableMailWorkbenchDemo />,
      code: `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

export function MailWorkbench() {
  return (
    <div className="h-[290px] overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel id="mail-list" defaultSize="38%" minSize="28%" maxSize="52%">
          {/* 邮件列表 */}
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel id="mail-detail" defaultSize="62%" minSize="42%">
          {/* 邮件正文预览 */}
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}`,
    },
    {
      id: 'disabled-and-pixel-size',
      title: '锁定手柄与像素尺寸',
      description: 'ResizableHandle 设 disabled 禁止拖动；面板支持传入像素数值（如 defaultSize={180}）。',
      align: 'start',
      surface: 'canvas',
      render: () => (
        <div className="h-44 w-full overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
          <ResizablePanelGroup orientation="horizontal">
            <ResizablePanel id="fixed-nav" defaultSize={180} minSize={140} maxSize={240}>
              <div className="flex h-full flex-col justify-between p-4">
                <span className="text-sm font-semibold text-glaze-n900">锁定栏（180px）</span>
                <span className="text-xs text-glaze-n600">右侧手柄已禁用</span>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle disabled />
            <ResizablePanel id="flex-main" minSize="30%">
              <div className="flex h-full flex-col justify-between bg-glaze-n25 p-4">
                <span className="text-sm font-semibold text-glaze-n900">可调工作区</span>
                <span className="text-xs text-glaze-n600">右侧手柄可正常拖动</span>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle hue="periwinkle" />
            <ResizablePanel id="flex-side" defaultSize="30%" minSize="20%">
              <div className="flex h-full flex-col justify-between p-4">
                <span className="text-sm font-semibold text-glaze-n900">属性面板</span>
                <span className="text-xs text-glaze-n600">minSize=&quot;20%&quot;</span>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      ),
      code: `import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'

export function DisabledAndPixelExample() {
  return (
    <div className="h-44 overflow-hidden rounded-tile shadow-glaze-tile bg-glaze-n0">
      <ResizablePanelGroup orientation="horizontal">
        <ResizablePanel id="fixed-nav" defaultSize={180} minSize={140} maxSize={240}>
          锁定栏
        </ResizablePanel>
        <ResizableHandle withHandle disabled />
        <ResizablePanel id="flex-main" minSize="30%">
          主工作区
        </ResizablePanel>
        <ResizableHandle withHandle hue="periwinkle" />
        <ResizablePanel id="flex-side" defaultSize="30%" minSize="20%">
          属性面板
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}`,
    },
  ],
}
