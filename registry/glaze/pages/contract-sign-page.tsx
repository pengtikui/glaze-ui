import * as React from 'react'
import { addDays, format } from 'date-fns'
import { ArrowUUpLeftIcon, CheckIcon, PrinterIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { DatePicker, DatePickerCalendar, DatePickerContent, DatePickerTrigger } from '@/components/ui/date-picker'
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Field, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Stepper, StepperContent, StepperDescription, StepperIndicator, StepperItem, StepperSeparator, StepperTitle } from '@/components/ui/stepper'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Tile } from '@/components/ui/tile'
import { Timeline, TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineTime, TimelineTitle } from '@/components/ui/timeline'

type FieldId = 'rep' | 'start' | 'ackChanges' | 'initials' | 'email' | 'ackRights' | 'signature' | 'seal'

/** In the order they appear in the contract */
const FIELDS: { id: FieldId; label: string; done: string }[] = [
  { id: 'rep', label: '甲方代表', done: '填写甲方代表' },
  { id: 'start', label: '开始日期', done: '选定开始日期' },
  { id: 'ackChanges', label: '修改与验收', done: '确认修改与验收条款' },
  { id: 'initials', label: '第 1 页简签', done: '简签第 1 页' },
  { id: 'email', label: '收件邮箱', done: '填写收件邮箱' },
  { id: 'ackRights', label: '知识产权', done: '确认知识产权条款' },
  { id: 'signature', label: '甲方签名', done: '签名' },
  { id: 'seal', label: '甲方公章', done: '加盖公章' },
]

interface Stage {
  name: string
  /** Days after the start date */
  after: number
  amount: number
}

const STAGES: Stage[] = [
  { name: '标志方案 3 套', after: 14, amount: 25_800 },
  { name: '包装设计 6 款', after: 35, amount: 34_400 },
  { name: '门店导视与全部源文件', after: 56, amount: 25_800 },
]
const TOTAL = STAGES.reduce((sum, stage) => sum + stage.amount, 0)

type Signature = { kind: 'drawn'; paths: string[] } | { kind: 'typed'; text: string }

interface Values {
  rep: string
  start: Date | null
  ackChanges: boolean
  initials: boolean
  email: string
  ackRights: boolean
  signature: Signature | null
  seal: boolean
}

const EMPTY: Values = { rep: '', start: null, ackChanges: false, initials: false, email: '', ackRights: false, signature: null, seal: false }

interface LogEntry {
  time: string
  who: string
  text: string
}

const LOG: LogEntry[] = [
  { time: '12月28日 10:12', who: '邵一帆', text: '发起合同' },
  { time: '12月28日 10:20', who: '邵一帆', text: '签名并盖章' },
  { time: '12月29日 15:46', who: '姚静宜', text: '法务审阅通过' },
]

const ME = '沈知微'
/** Only for a signature that is typed instead of drawn */
const HAND_FONT = '"Snell Roundhand", "Segoe Script", "Xingkai SC", STXingkai, "Kaiti SC", KaiTi, cursive'
const PAD = { width: 432, height: 180 }

const money = (value: number) => `¥${value.toLocaleString('en-US')}`
const longDate = (date: Date) => format(date, 'yyyy年M月d日')
const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

/** Company seal: the name on the upper arc around a star. */
function Seal({ name, className }: { name: string; className?: string }) {
  const id = React.useId()
  return (
    <svg viewBox="0 0 120 120" role="img" aria-label={name} className={cn('text-glaze-coral-700', className)}>
      <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" strokeWidth="3.5" />
      <path id={id} d="M27.1 77A37 37 0 1 1 92.9 77" fill="none" />
      <text fill="currentColor" className="text-base font-semibold">
        <textPath href={`#${id}`} textLength="146" lengthAdjust="spacingAndGlyphs">
          {name}
        </textPath>
      </text>
      <path d="M60 42l4.7 13.5 14.3.3-11.4 8.6 4.1 13.7L60 70l-11.7 8.1 4.1-13.7L41 55.8l14.3-.3z" fill="currentColor" />
    </svg>
  )
}

function SignatureInk({ value, className }: { value: Signature; className?: string }) {
  if (value.kind === 'typed') {
    return (
      <span className={cn('block truncate text-4xl leading-none text-glaze-accent-900', className)} style={{ fontFamily: HAND_FONT }}>
        {value.text}
      </span>
    )
  }
  return (
    <svg viewBox={`0 0 ${PAD.width} ${PAD.height}`} role="img" aria-label="手写签名" className={cn('text-glaze-accent-900', className)}>
      {value.paths.map((path, index) => (
        <path key={index} d={path} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  )
}

/** Runs a curve through the midpoints, so quick strokes stay round. */
function toPath(points: [number, number][]) {
  const [first, ...rest] = points
  if (!first) return ''
  if (rest.length === 0) return `M${first[0]} ${first[1]}h0.01`
  let path = `M${first[0]} ${first[1]}`
  rest.forEach((point, index) => {
    const next = rest[index + 1]
    path += next
      ? `Q${point[0]} ${point[1]} ${((point[0] + next[0]) / 2).toFixed(1)} ${((point[1] + next[1]) / 2).toFixed(1)}`
      : `L${point[0]} ${point[1]}`
  })
  return path
}

function SignaturePad({ paths, onChange }: { paths: string[]; onChange: (paths: string[]) => void }) {
  const [stroke, setStroke] = React.useState<[number, number][]>([])
  const place = (event: React.PointerEvent<SVGSVGElement>): [number, number] => {
    const box = event.currentTarget.getBoundingClientRect()
    return [
      Math.round(((event.clientX - box.left) / box.width) * PAD.width),
      Math.round(((event.clientY - box.top) / box.height) * PAD.height),
    ]
  }
  const finish = () => {
    if (stroke.length > 0) onChange([...paths, toPath(stroke)])
    setStroke([])
  }
  return (
    <svg
      viewBox={`0 0 ${PAD.width} ${PAD.height}`}
      role="img"
      aria-label="手写区"
      className="block w-full cursor-crosshair touch-none rounded-inner bg-glaze-n25 text-glaze-n900"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        setStroke([place(event)])
      }}
      onPointerMove={(event) => {
        if (stroke.length > 0) setStroke([...stroke, place(event)])
      }}
      onPointerUp={finish}
      onPointerCancel={finish}
    >
      <line x1="32" x2={PAD.width - 32} y1="136" y2="136" className="stroke-glaze-n300" strokeDasharray="4 6" />
      {[...paths, toPath(stroke)].map((path, index) => (
        <path key={index} d={path} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      ))}
    </svg>
  )
}

function SignatureDialog({ open, onOpenChange, onSign }: { open: boolean; onOpenChange: (open: boolean) => void; onSign: (value: Signature) => void }) {
  const [mode, setMode] = React.useState<'draw' | 'type'>('draw')
  const [paths, setPaths] = React.useState<string[]>([])
  const [text, setText] = React.useState(ME)
  const ready = mode === 'draw' ? paths.length > 0 : text.trim() !== ''

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>签名</DialogTitle>
        </DialogHeader>
        <DialogBody className="flex flex-col gap-4">
          <SegmentedControl
            aria-label="签名方式"
            options={[
              { value: 'draw', label: '手写' },
              { value: 'type', label: '输入姓名' },
            ]}
            value={mode}
            onValueChange={setMode}
          />
          {mode === 'draw' ? (
            <SignaturePad paths={paths} onChange={setPaths} />
          ) : (
            <>
              <div className="flex aspect-[432/180] items-center justify-center overflow-hidden rounded-inner bg-glaze-n25 px-6">
                <span className="truncate py-2 text-6xl leading-normal text-glaze-n900" style={{ fontFamily: HAND_FONT }}>{text}</span>
              </div>
              <Input aria-label="姓名" value={text} maxLength={20} onChange={(event) => setText(event.target.value)} />
            </>
          )}
        </DialogBody>
        <DialogFooter>
          {mode === 'draw' && (
            <span className="me-auto flex gap-2">
              <Button variant="secondary" disabled={paths.length === 0} onClick={() => setPaths(paths.slice(0, -1))}>
                <ArrowUUpLeftIcon size={16} weight="bold" />
                退一笔
              </Button>
              <Button variant="secondary" disabled={paths.length === 0} onClick={() => setPaths([])}>清空</Button>
            </span>
          )}
          <Button disabled={!ready} onClick={() => onSign(mode === 'draw' ? { kind: 'drawn', paths } : { kind: 'typed', text: text.trim() })}>
            使用签名
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

interface TextFieldProps extends Omit<React.ComponentProps<typeof Input>, 'value' | 'size' | 'surface'> {
  label: string
  value: string
  /** The contract is signed: the value is shown as text */
  locked: boolean
  /** Returns the message to show when the text cannot be used */
  validate?: (value: string) => string | undefined
  onCommit: (value: string, moveOn: boolean) => void
}

/** A blank in the contract. Its value counts once the field is left or Enter is pressed. */
function TextField({ label, value, locked, validate, onCommit, ...props }: TextFieldProps) {
  const [text, setText] = React.useState(value)
  const [error, setError] = React.useState<string>()
  const commit = (moveOn: boolean) => {
    const next = text.trim()
    const problem = next ? validate?.(next) : undefined
    setError(problem)
    if (problem) onCommit('', false)
    else if (next !== value || moveOn) onCommit(next, moveOn && next !== '')
  }
  if (locked) return <Filled label={label}>{value}</Filled>
  return (
    <Field invalid={Boolean(error)}>
      <FieldLabel>{label}</FieldLabel>
      <Input
        surface="white"
        value={text}
        onChange={(event) => {
          setText(event.target.value)
          setError(undefined)
        }}
        onBlur={() => commit(false)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && !event.nativeEvent.isComposing) commit(true)
        }}
        {...props}
      />
      <FieldError match={Boolean(error)}>{error}</FieldError>
    </Field>
  )
}

/** A value that can no longer be changed */
function Filled({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5 text-sm">
      <span className="font-semibold">{label}</span>
      <span className="break-words">{children}</span>
    </div>
  )
}

function Clause({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="m-0 text-lg font-semibold">{title}</h2>
      {children}
    </section>
  )
}

const PROSE = 'm-0 text-sm leading-7'

/** A contract to fill in and sign. The button in the header goes from one open spot to the next. */
export function ContractSignPage() {
  const reducedMotion = useReducedMotion()
  const contractRef = React.useRef<HTMLDivElement>(null)
  const [values, setValues] = React.useState(EMPTY)
  const [log, setLog] = React.useState(LOG)
  const [signing, setSigning] = React.useState(false)
  const [completed, setCompleted] = React.useState<Date | null>(null)

  const locked = completed !== null
  const open = FIELDS.filter((field) => !values[field.id])
  const next = open[0]
  const filled = FIELDS.length - open.length

  const goTo = (id: FieldId) => {
    const spot = contractRef.current?.querySelector<HTMLElement>(`[data-field="${id}"]`)
    if (!spot) return
    spot.scrollIntoView({ block: 'center', behavior: reducedMotion ? 'auto' : 'smooth' })
    spot.querySelector<HTMLElement>('input, button, [role=checkbox]')?.focus({ preventScroll: true })
  }

  const record = (text: string) =>
    setLog((current) => [...current, { time: `今天 ${format(new Date(), 'HH:mm')}`, who: ME, text }])

  const fill = <Id extends FieldId>(id: Id, value: Values[Id], moveOn = false) => {
    const wasOpen = !values[id]
    setValues((current) => ({ ...current, [id]: value }))
    if (wasOpen && value) record(FIELDS.find((field) => field.id === id)!.done)
    if (moveOn) {
      const following = open.find((field) => field.id !== id)
      if (following) requestAnimationFrame(() => goTo(following.id))
    }
  }

  const parties = [
    { name: '归云设计工作室', person: '邵一帆', state: '12月28日已签' },
    { name: '青禾茶业法务部', person: '姚静宜', state: '12月29日已审阅' },
    { name: '青禾茶业有限公司', person: ME, state: completed ? '今天已签' : '等你签署' },
  ]

  /** The next open spot is tinted, all others are gray */
  const spot = (id: FieldId) => ({
    'data-field': id,
    className: cn('rounded-inner transition-colors duration-200', next?.id === id ? 'bg-glaze-accent-100' : 'bg-glaze-n25'),
  })
  const slot = (id: FieldId) =>
    cn(
      'glaze-focus flex cursor-pointer items-center justify-center border border-dashed text-sm font-medium transition-colors disabled:cursor-default',
      values[id]
        ? 'border-transparent bg-transparent'
        : next?.id === id
          ? 'border-glaze-accent-500 bg-glaze-accent-100 text-glaze-accent-700'
          : 'border-glaze-n300 bg-glaze-n0 text-glaze-n700 hover:border-glaze-n500',
    )

  const acknowledge = (id: 'ackChanges' | 'ackRights', text: string) => {
    const { className, ...field } = spot(id)
    return (
      <label {...field} className={cn(className, 'flex cursor-pointer items-start gap-3 px-4 py-3 text-sm font-medium has-data-disabled:cursor-default')}>
        <Checkbox className="data-disabled:opacity-100" checked={values[id]} disabled={locked} onCheckedChange={(checked) => fill(id, checked)} />
        {text}
      </label>
    )
  }

  const representative = spot('rep')
  const start = spot('start')
  const email = spot('email')

  return (
    <main data-slot="contract-sign" className="glaze-accent-sky min-h-dvh bg-glaze-canvas px-5 pb-6 text-glaze-n900 sm:px-8 sm:pb-8">
      <div className="mx-auto flex max-w-312 flex-col">
        <header className="sticky top-0 z-20 flex items-center justify-between gap-4 bg-glaze-canvas py-4 sm:py-6 print:static">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-3">
            <h1 className="m-0 max-w-full font-glaze-display text-2xl sm:truncate font-semibold tracking-tight">品牌设计服务合同</h1>
            <span className="text-sm text-glaze-n600">QH-2026-118</span>
          </div>
          <div className="shrink-0 print:hidden">
            {completed ? (
              <Button onClick={() => window.print()}>
                <PrinterIcon size={16} weight="bold" />
                打印
              </Button>
            ) : next ? (
              <Button onClick={() => goTo(next.id)}>
                下一处
                <span>{`${filled + 1}/${FIELDS.length}`}</span>
              </Button>
            ) : (
              <Button
                onClick={() => {
                  setCompleted(new Date())
                  record('完成签署')
                }}
              >
                <CheckIcon size={16} weight="bold" />
                完成签署
              </Button>
            )}
          </div>
        </header>

        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] print:block">
          <div ref={contractRef} className="flex min-w-0 flex-col gap-4 print:block">
            <Tile render={<article aria-label="合同第 1 页" />} className="justify-start gap-8 sm:p-8 print:break-after-page">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <section aria-label="甲方" {...representative} className={cn(representative.className, 'flex flex-col gap-4 p-5')}>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-glaze-n600">甲方（委托方）</span>
                    <span className="text-base font-semibold">青禾茶业有限公司</span>
                  </div>
                  <TextField
                    label="代表"
                    placeholder="姓名"
                    autoComplete="name"
                    locked={locked}
                    value={values.rep}
                    onCommit={(value, moveOn) => fill('rep', value, moveOn)}
                  />
                </section>
                <section aria-label="乙方" className="flex flex-col gap-4 rounded-inner bg-glaze-n25 p-5">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-glaze-n500">乙方（设计方）</span>
                    <span className="text-base font-semibold">归云设计工作室</span>
                  </div>
                  <Filled label="代表">邵一帆</Filled>
                </section>
              </div>

              <Clause title="一、服务内容">
                <p className={PROSE}>乙方为甲方的“青禾”茶叶品牌设计标志、6 款产品包装和门店导视，并交付可直接印刷的源文件。</p>
              </Clause>

              <Clause title="二、工期与付款">
                <p className={PROSE}>工作自开始日期起共 56 天，分三个阶段交付。</p>
                <div {...start} className={cn(start.className, 'p-5')}>
                  {locked ? (
                    <Filled label="开始日期">{values.start && longDate(values.start)}</Filled>
                  ) : (
                    <Field className="sm:max-w-64">
                      <FieldLabel>开始日期</FieldLabel>
                      <DatePicker value={values.start} onValueChange={(value) => fill('start', value)}>
                        <DatePickerTrigger surface="white" aria-label="开始日期">{values.start ? longDate(values.start) : '选择日期'}</DatePickerTrigger>
                        <DatePickerContent>
                          <DatePickerCalendar />
                        </DatePickerContent>
                      </DatePicker>
                    </Field>
                  )}
                </div>
                <Table className="max-sm:[&_:is(td,th)]:px-1.5">
                  <TableHeader>
                    <TableRow>
                      <TableHead>交付内容</TableHead>
                      <TableHead>完成日期</TableHead>
                      <TableHead className="text-end">付款</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {STAGES.map((stage) => (
                      <TableRow key={stage.name}>
                        <TableCell className="font-medium">{stage.name}</TableCell>
                        <TableCell className="whitespace-nowrap">{values.start ? longDate(addDays(values.start, stage.after)) : `开始后 ${stage.after} 天`}</TableCell>
                        <TableCell className="text-end">{money(stage.amount)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                <p className={PROSE}>合同总额 {money(TOTAL)}（人民币捌万陆仟元整），含税。每阶段验收后 7 个工作日内支付当期款项。</p>
              </Clause>

              <Clause title="三、修改与验收">
                <p className={PROSE}>每阶段包含 3 轮修改，超出后每轮 800 元。甲方收到交付内容后 5 个工作日内书面回复，逾期未回复视为验收通过。</p>
                {acknowledge('ackChanges', '我已阅读修改次数和逾期验收的约定。')}
              </Clause>

              <footer className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 text-sm text-glaze-n600">
                第 1 页，共 2 页
                <span className="flex items-center gap-3">
                  甲方简签
                  <span data-field="initials">
                    <button
                      type="button"
                      disabled={locked}
                      aria-pressed={values.initials}
                      aria-label={values.initials ? '知微，撤销简签' : undefined}
                      onClick={() => fill('initials', !values.initials)}
                      className={cn(slot('initials'), 'glaze-hit-area h-10 min-w-24 rounded-full px-4')}
                    >
                      {values.initials ? <SignatureInk value={{ kind: 'typed', text: '知微' }} className="text-2xl" /> : '简签'}
                    </button>
                  </span>
                </span>
              </footer>
            </Tile>

            <Tile render={<article aria-label="合同第 2 页" />} className="justify-start gap-8 sm:p-8">
              <Clause title="四、文件交付">
                <p className={PROSE}>全部源文件发送至收件邮箱。乙方保留备份 12 个月，期间甲方可要求重新发送。</p>
                <div {...email} className={cn(email.className, 'p-5')}>
                  <div className="sm:max-w-80">
                    <TextField
                      label="收件邮箱"
                      type="email"
                      placeholder="邮箱"
                      autoComplete="email"
                      locked={locked}
                      value={values.email}
                      validate={(value) => (isEmail(value) ? undefined : '邮箱格式不对')}
                      onCommit={(value, moveOn) => fill('email', value, moveOn)}
                    />
                  </div>
                </div>
              </Clause>

              <Clause title="五、知识产权">
                <p className={PROSE}>甲方付清全部款项后，采用方案的著作财产权归甲方。未采用的方案归乙方，乙方不得用于其他茶叶品牌。乙方可在作品集中展示已公开的成果。</p>
                {acknowledge('ackRights', '我已阅读采用方案与未采用方案的归属约定。')}
              </Clause>

              <Clause title="六、保密">
                <p className={PROSE}>双方对合作中得知的配方、销售数据和未上市产品保密，合同结束后两年内仍然有效。</p>
              </Clause>

              <Clause title="七、违约与解除">
                <p className={PROSE}>乙方延期交付的，每延期一天减收当期款项的 0.5%，最多减收 10%。甲方中途解除合同的，应支付已完成阶段的款项，进行中的阶段按实际进度结算。</p>
              </Clause>

              <Clause title="八、争议">
                <p className={PROSE}>双方先行协商；协商不成的，由杭州市西湖区人民法院管辖。本合同一式两份，双方签名盖章后生效。</p>
              </Clause>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <section aria-label="甲方签署" className="flex flex-col gap-4 rounded-inner bg-glaze-n25 p-5 text-sm">
                  <span className="font-semibold">甲方：青禾茶业有限公司</span>
                  <div className="flex flex-wrap items-center gap-4">
                    <span data-field="signature" className="flex min-w-32 flex-1">
                      <button
                        type="button"
                        disabled={locked}
                        aria-label={values.signature ? `${values.signature.kind === 'typed' ? values.signature.text : ''} 重新签名` : undefined}
                        onClick={() => setSigning(true)}
                        className={cn(slot('signature'), 'h-28 w-full rounded-inner')}
                      >
                        {values.signature ? <SignatureInk value={values.signature} className="max-h-24 max-w-full py-2" /> : '在此签名'}
                      </button>
                    </span>
                    <span data-field="seal" className="flex">
                      <button
                        type="button"
                        disabled={locked}
                        aria-pressed={values.seal}
                        aria-label={values.seal ? '青禾茶业有限公司，撤下公章' : undefined}
                        onClick={() => fill('seal', !values.seal)}
                        className={cn(slot('seal'), 'size-28 rounded-full')}
                      >
                        {values.seal ? (
                          <motion.span
                            className="block"
                            initial={reducedMotion ? false : { scale: 1.5, opacity: 0, rotate: -8 }}
                            animate={{ scale: 1, opacity: 1, rotate: -8 }}
                            transition={{ duration: 0.22, ease: [0.4, 0, 1, 1] }}
                          >
                            <Seal name="青禾茶业有限公司" className="size-28" />
                          </motion.span>
                        ) : (
                          '盖章'
                        )}
                      </button>
                    </span>
                  </div>
                  <span className="text-glaze-n600">日期：{completed ? longDate(completed) : ''}</span>
                </section>
                <section aria-label="乙方签署" className="flex flex-col gap-4 rounded-inner bg-glaze-n25 p-5 text-sm">
                  <span className="font-semibold">乙方：归云设计工作室</span>
                  <div className="flex flex-wrap items-center gap-4">
                    <span className="flex h-28 min-w-32 flex-1 items-center justify-center">
                      <SignatureInk value={{ kind: 'typed', text: '邵一帆' }} className="py-2" />
                    </span>
                    <Seal name="归云设计工作室" className="size-28 rotate-6" />
                  </div>
                  <span className="text-glaze-n600">日期：2026年12月28日</span>
                </section>
              </div>
              <footer className="text-sm text-glaze-n600">第 2 页，共 2 页</footer>
            </Tile>
          </div>

          <aside aria-label="签署进度" className="flex min-w-0 flex-col gap-4 lg:sticky lg:top-22 print:hidden">
            <Tile tone="accent" className="min-h-0 gap-4">
              <h2 className="m-0 text-lg font-semibold">{completed ? '合同已生效' : next ? `下一处：${next.label}` : '已全部填好'}</h2>
              <div className="flex flex-col gap-3">
                <span className="text-4xl font-bold tracking-tight">
                  {filled}
                  <span className="text-xl font-semibold text-(--tile-soft)"> / {FIELDS.length}</span>
                </span>
                <Progress value={filled} max={FIELDS.length} aria-label="签署进度" />
              </div>
            </Tile>

            <Tile render={<section />} className="min-h-0 justify-start gap-5">
              <h2 className="m-0 text-lg font-semibold">签署顺序</h2>
              <Stepper orientation="vertical" value={completed ? parties.length : parties.length - 1}>
                {parties.map((party, index) => (
                  <StepperItem key={party.name} value={index}>
                    <StepperSeparator />
                    <StepperIndicator />
                    <StepperContent>
                      <StepperTitle>{party.name}</StepperTitle>
                      <StepperDescription>{`${party.person} · ${party.state}`}</StepperDescription>
                    </StepperContent>
                  </StepperItem>
                ))}
              </Stepper>
            </Tile>

            <Tile render={<section />} className="min-h-0 justify-start gap-5">
              <h2 className="m-0 text-lg font-semibold">记录</h2>
              <ScrollArea className="flex max-h-52 flex-col">
                <Timeline aria-live="polite">
                  {log.toReversed().map((entry, index) => (
                    <TimelineItem key={log.length - index} status="info">
                      <TimelineConnector />
                      <TimelineDot />
                      <TimelineContent>
                        <TimelineTitle className="font-medium">{`${entry.who} ${entry.text}`}</TimelineTitle>
                        <TimelineTime>{entry.time}</TimelineTime>
                      </TimelineContent>
                    </TimelineItem>
                  ))}
                </Timeline>
              </ScrollArea>
            </Tile>
          </aside>
        </div>
      </div>

      <SignatureDialog
        open={signing}
        onOpenChange={setSigning}
        onSign={(value) => {
          fill('signature', value)
          setSigning(false)
        }}
      />
    </main>
  )
}
