import * as React from 'react'
import { useDirection } from '@base-ui/react/direction-provider'
import { EnvelopeSimpleIcon, MagnifyingGlassIcon, MapPinIcon, MinusIcon, PhoneIcon, PlusIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'
import { PreviewCard, PreviewCardContent, PreviewCardTrigger } from '@/components/ui/preview-card'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

export interface WorkspaceOrgChartBlockProps extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect'> {
  /** Heading above the chart, followed by the headcount */
  title?: string
  /** Person at the top; everyone else hangs off `reports` */
  root?: OrgPerson
  /** Person selected at first */
  defaultValue?: string
  /** Called with the person whose card was clicked */
  onPersonSelect?: (person: OrgPerson) => void
}

export interface OrgPerson {
  id: string
  name: string
  role: string
  /** Department shown on the card; set it on the people who lead one */
  team?: string
  /** Department color, inherited by everyone below */
  hue?: Hue
  email?: string
  /** Extension or phone number */
  phone?: string
  city?: string
  /** People who report to this person */
  reports?: OrgPerson[]
}

const DEFAULT_ROOT: OrgPerson = {
  id: 'ceo',
  name: '沈言',
  role: '总经理',
  email: 'shen@example.com',
  phone: '8001',
  city: '杭州',
  reports: [
    {
      id: 'product',
      name: '周岭',
      role: '产品总监',
      team: '产品设计',
      hue: 'peach',
      email: 'zhou@example.com',
      phone: '8102',
      city: '杭州',
      reports: [
        { id: 'p1', name: '李禾', role: '产品经理', phone: '8110', city: '杭州' },
        { id: 'p2', name: '闵夏', role: '设计师', phone: '8111', city: '成都' },
        { id: 'p3', name: '魏来', role: '用户研究', phone: '8112', city: '杭州' },
      ],
    },
    {
      id: 'eng',
      name: '陶然',
      role: '技术总监',
      team: '工程',
      hue: 'sky',
      email: 'tao@example.com',
      phone: '8203',
      city: '上海',
      reports: [
        {
          id: 'e1',
          name: '何川',
          role: '前端负责人',
          phone: '8210',
          city: '上海',
          reports: [
            { id: 'e11', name: '邱叶', role: '前端工程师', phone: '8221', city: '上海' },
            { id: 'e12', name: '丁一', role: '前端工程师', phone: '8222', city: '武汉' },
          ],
        },
        { id: 'e2', name: '方远', role: '后端负责人', phone: '8230', city: '上海' },
        { id: 'e3', name: '钟意', role: '测试', phone: '8240', city: '武汉' },
      ],
    },
    {
      id: 'market',
      name: '梁音',
      role: '市场总监',
      team: '市场',
      hue: 'rose',
      email: 'liang@example.com',
      phone: '8304',
      city: '上海',
      reports: [
        { id: 'm1', name: '许愿', role: '内容', phone: '8310', city: '上海' },
        { id: 'm2', name: '白桥', role: '活动', phone: '8311', city: '广州' },
      ],
    },
    {
      id: 'ops',
      name: '纪明',
      role: '运营总监',
      team: '客户成功',
      hue: 'mint',
      email: 'ji@example.com',
      phone: '8405',
      city: '杭州',
      reports: [
        { id: 'o1', name: '罗衫', role: '客户经理', phone: '8410', city: '北京' },
        { id: 'o2', name: '傅青', role: '客服主管', phone: '8411', city: '成都' },
      ],
    },
  ],
}

const ZOOMS = [0.6, 0.8, 1, 1.2]

const headcount = (person: OrgPerson): number =>
  (person.reports ?? []).reduce((sum, report) => sum + 1 + headcount(report), 0)

function pathTo(person: OrgPerson, id: string): OrgPerson[] | null {
  if (person.id === id) return [person]
  for (const report of person.reports ?? []) {
    const path = pathTo(report, id)
    if (path) return [person, ...path]
  }
  return null
}

interface ChartContextValue {
  selected: string
  collapsed: ReadonlySet<string>
  query: string
  onSelect: (person: OrgPerson) => void
  onToggle: (id: string) => void
}
const ChartContext = React.createContext<ChartContextValue | null>(null)

export function WorkspaceOrgChartBlock({
  title = '组织架构',
  root = DEFAULT_ROOT,
  defaultValue = 'e1',
  onPersonSelect,
  className,
  ...props
}: WorkspaceOrgChartBlockProps) {
  const [selected, setSelected] = React.useState(defaultValue)
  const [collapsed, setCollapsed] = React.useState<ReadonlySet<string>>(new Set())
  const [query, setQuery] = React.useState('')
  const [zoom, setZoom] = React.useState(2)
  const direction = useDirection()
  const stageRef = React.useRef<HTMLDivElement>(null)
  const drag = React.useRef<{ x: number; y: number; left: number; top: number } | null>(null)
  const path = pathTo(root, selected) ?? [root]

  // Start with the person at the top in the middle of the view
  React.useEffect(() => {
    const stage = stageRef.current
    if (stage) {
      const center = (stage.scrollWidth - stage.clientWidth) / 2
      stage.scrollLeft = direction === 'rtl' ? -center : center
    }
  }, [zoom, direction])

  const context: ChartContextValue = {
    selected,
    collapsed,
    query: query.trim(),
    onSelect: (person) => {
      setSelected(person.id)
      onPersonSelect?.(person)
    },
    onToggle: (id) =>
      setCollapsed((current) => {
        const next = new Set(current)
        if (!next.delete(id)) next.add(id)
        return next
      }),
  }

  return (
    <section
      data-slot="workspace-org-chart-block"
      className={cn('glaze-accent-sky relative overflow-hidden rounded-tile bg-glaze-sky-50', className)}
      {...props}
    >
      <header className="flex flex-wrap items-center gap-3 px-5 pt-5 sm:px-8 sm:pt-7">
        <h3 className="m-0 me-auto flex items-baseline gap-3 text-2xl font-semibold tracking-tight">
          {title}
          <span className="text-sm font-normal text-glaze-n600">{headcount(root) + 1} 人</span>
        </h3>
        <InputGroup surface="white" className="w-full sm:w-56">
          <InputGroupAddon>
            <MagnifyingGlassIcon size={16} />
          </InputGroupAddon>
          <InputGroupInput
            aria-label="找人"
            placeholder="姓名或职位"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </InputGroup>
      </header>

      <div
        ref={stageRef}
        className="cursor-grab overflow-auto px-6 pt-8 pb-14 active:cursor-grabbing"
        onPointerDown={(event) => {
          // Touch already scrolls on its own
          if (event.pointerType !== 'mouse' || (event.target as Element).closest('button')) return
          const { scrollLeft: left, scrollTop: top } = event.currentTarget
          drag.current = { x: event.clientX, y: event.clientY, left, top }
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerMove={(event) => {
          if (!drag.current) return
          event.currentTarget.scrollLeft = drag.current.left - (event.clientX - drag.current.x)
          event.currentTarget.scrollTop = drag.current.top - (event.clientY - drag.current.y)
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        <ChartContext.Provider value={context}>
          <ul className="m-0 mx-auto flex w-max list-none justify-center p-0" style={{ zoom: ZOOMS[zoom] }}>
            <Branch person={root} depth={0} hue="accent" />
          </ul>
        </ChartContext.Provider>
      </div>

      <footer className="flex flex-wrap items-center gap-3 bg-glaze-sky-100 px-5 py-3 text-glaze-sky-900 sm:px-8">
        <nav aria-label="汇报关系" className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-1 text-sm">
          {path.map((person, i) => (
            <React.Fragment key={person.id}>
              {i > 0 && <span className="text-glaze-sky-700">/</span>}
              <button
                type="button"
                onClick={() => context.onSelect(person)}
                className={cn(
                  'cursor-pointer rounded-thumb px-1 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                  i === path.length - 1 ? 'font-semibold' : 'text-glaze-sky-700',
                )}
              >
                {person.name}
              </button>
            </React.Fragment>
          ))}
        </nav>
        <span className="flex items-center gap-1 rounded-full bg-glaze-n0 p-1 text-glaze-n900">
          <Button size="icon" variant="ghost" className="size-8" aria-label="缩小" disabled={zoom === 0} onClick={() => setZoom(zoom - 1)}>
            <MinusIcon size={14} />
          </Button>
          <span className="w-11 text-center text-xs tabular-nums">{Math.round(ZOOMS[zoom]! * 100)}%</span>
          <Button size="icon" variant="ghost" className="size-8" aria-label="放大" disabled={zoom === ZOOMS.length - 1} onClick={() => setZoom(zoom + 1)}>
            <PlusIcon size={14} />
          </Button>
        </span>
      </footer>
    </section>
  )
}

const LINE = 'before:border-glaze-n400 after:border-glaze-n400 before:absolute after:absolute'

/** The first two levels spread sideways under a shared line; deeper ones stack along a spine to save width. */
function Branch({ person, depth, hue: inherited }: { person: OrgPerson; depth: number; hue: Hue }) {
  const { collapsed, onToggle } = React.useContext(ChartContext)!
  const hue = person.hue ?? inherited
  const reports = person.reports ?? []
  const open = reports.length > 0 && !collapsed.has(person.id)

  return (
    <li
      className={cn(
        'relative flex flex-col',
        depth === 0 && 'items-center',
        depth === 1 && [
          LINE,
          'items-center px-3 pt-6',
          'before:top-0 before:end-1/2 before:h-6 before:w-1/2 before:border-t before:border-e first:before:border-t-0',
          'after:top-0 after:start-1/2 after:w-1/2 after:border-t last:after:border-t-0',
        ],
        depth > 1 && [
          LINE,
          'pt-3 ps-6',
          'before:top-0 before:start-0 before:h-10 before:w-6 before:rounded-es-item before:border-b before:border-s',
          'after:top-0 after:start-0 after:h-full after:border-s last:after:hidden',
        ],
      )}
    >
      <div className={cn('relative w-max', reports.length > 0 && 'pb-3')}>
        <PersonCard person={person} depth={depth} hue={hue} />
        {reports.length > 0 && (
          <button
            type="button"
            aria-expanded={open}
            aria-label={`${person.name}的下属`}
            onClick={() => onToggle(person.id)}
            className="glaze-hit-area absolute bottom-0 left-1/2 flex h-6 min-w-6 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full bg-glaze-n0 px-1.5 text-xs font-medium text-glaze-n700 shadow-glaze-subtle outline-none [--glaze-hit-size:32px] hover:text-glaze-n900 focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
          >
            {open ? <MinusIcon size={12} weight="bold" /> : `+${headcount(person)}`}
          </button>
        )}
      </div>
      {open && (
        <>
          {depth === 0 && <span className="h-5 border-s border-glaze-n400" />}
          <ul className={cn('m-0 flex list-none p-0', depth > 0 && 'ms-4 flex-col self-start')}>
            {reports.map((report) => (
              <Branch key={report.id} person={report} depth={depth + 1} hue={hue} />
            ))}
          </ul>
        </>
      )}
    </li>
  )
}

function PersonCard({ person, depth, hue }: { person: OrgPerson; depth: number; hue: Hue }) {
  const { selected, query, onSelect } = React.useContext(ChartContext)!
  const palette = HUE_PALETTES[hue]
  const isSelected = selected === person.id
  const dimmed = query !== '' && !`${person.name}${person.role}${person.team ?? ''}`.toLowerCase().includes(query.toLowerCase())

  return (
    <PreviewCard>
      <PreviewCardTrigger
        render={<button type="button" aria-pressed={isSelected} onClick={() => onSelect(person)} />}
        className={cn(
          'flex cursor-pointer items-center gap-3 text-start transition-opacity outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500 focus-visible:ring-offset-2',
          depth === 0 && 'glaze-on-dark rounded-overlay bg-glaze-sky-dark py-4 pe-7 ps-4 text-glaze-n0',
          depth === 1 && 'w-52 flex-col items-start rounded-overlay p-4 pb-5',
          depth > 1 && 'rounded-full bg-glaze-n0 py-1.5 pe-5 ps-1.5 text-glaze-n900',
          isSelected && 'ring-2 ring-glaze-accent-500 ring-offset-2 ring-offset-glaze-sky-50',
          dimmed && 'opacity-30',
        )}
        style={depth === 1 ? { backgroundColor: palette[300], color: palette[900] } : undefined}
      >
        {depth === 1 && <span className="text-lg font-semibold">{person.team ?? person.role}</span>}
        <span className="flex items-center gap-3">
          <Avatar hue={depth === 0 ? 'sky' : hue} size={depth === 0 ? 'lg' : 'md'}>
            <AvatarFallback>{person.name.slice(0, 1)}</AvatarFallback>
          </Avatar>
          <span className="flex flex-col">
            <span className={cn('font-semibold', depth === 0 ? 'text-xl' : 'text-sm')}>{person.name}</span>
            <span className={cn('text-xs', depth > 1 && 'text-glaze-n600', depth === 0 && 'text-glaze-n0/75')}>{person.role}</span>
          </span>
        </span>
      </PreviewCardTrigger>
      <PreviewCardContent side="bottom" className="w-64">
        <div className="flex flex-col gap-3 text-sm">
          <span className="flex flex-col">
            <span className="text-base font-semibold">{person.name}</span>
            <span className="text-glaze-n600">{person.role}</span>
          </span>
          <span className="flex flex-col gap-1.5 text-glaze-n700">
            {person.phone && (
              <span className="flex items-center gap-2">
                <PhoneIcon size={16} aria-label="分机" />
                {person.phone}
              </span>
            )}
            {person.email && (
              <span className="flex items-center gap-2">
                <EnvelopeSimpleIcon size={16} aria-label="邮箱" />
                {person.email}
              </span>
            )}
            {person.city && (
              <span className="flex items-center gap-2">
                <MapPinIcon size={16} aria-label="城市" />
                {person.city}
              </span>
            )}
          </span>
        </div>
      </PreviewCardContent>
    </PreviewCard>
  )
}
