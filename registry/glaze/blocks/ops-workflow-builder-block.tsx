import * as React from 'react'
import {
  ArrowsSplitIcon,
  BellIcon,
  CheckCircleIcon,
  CircleNotchIcon,
  DatabaseIcon,
  EnvelopeSimpleIcon,
  LightningIcon,
  PlayIcon,
  SparkleIcon,
  TimerIcon,
  TrashIcon,
} from '@phosphor-icons/react'
import { BaseEdge, getSmoothStepPath, Position } from '@xyflow/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { Field, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { ItemIcon } from '@/components/ui/item-icon'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
} from '@/components/ui/number-field'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Switch } from '@/components/ui/switch'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import { TopologyEdgeArrow, TopologyEdgeLabel, useTopologyEdgeState, type TopologyEdgeProps } from '@/components/ui/topology-edge'
import {
  TopologyGroupBadge,
  TopologyGroupHeader,
  TopologyGroupSurface,
  TopologyGroupTitle,
  type TopologyGroupProps,
} from '@/components/ui/topology-group'
import { TopologyNodeCard, TopologyNodeHandle, useTopologyNodeState, type TopologyNodeProps } from '@/components/ui/topology-node'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'
import type { TopologyFlowEdge, TopologyFlowNode } from '@/lib/topology'

export type OpsWorkflowBuilderBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'input-change' | 'none'>

export interface OpsWorkflowBuilderBlockProps extends Omit<React.ComponentProps<'section'>, 'title'> {
  /** Workflow name in the header */
  title?: string
  /** Stages that group the steps on the canvas */
  stages?: WorkflowStage[]
  /** Steps and links on the canvas; pass it together with onWorkflowChange to control them */
  workflow?: Workflow
  /** Steps and links the builder starts with when it manages the workflow itself */
  defaultWorkflow?: Workflow
  /** Called with the next steps and links when a step is added, edited, or deleted */
  onWorkflowChange?: (workflow: Workflow, eventDetails: OpsWorkflowBuilderBlockChangeEventDetails) => void
}

/** Steps and the links between them. They change together, so they are one value. */
export interface Workflow {
  /** Steps on the canvas */
  steps: WorkflowStep[]
  /** Links between the steps */
  links: WorkflowLink[]
}

export type WorkflowStepKind = 'trigger' | 'condition' | 'ai' | 'data' | 'wait' | 'notify' | 'mail'

export interface WorkflowStage {
  id: string
  title: string
  /** Color of the group around its steps */
  hue: Hue
}

export interface WorkflowStep {
  id: string
  /** Id of the stage the step sits in */
  stage: string
  /** Decides the icon, the color and which settings the step has */
  kind: WorkflowStepKind
  name: string
  /** Second line of the card */
  detail?: string
  /** Amount a `condition` step compares with */
  threshold?: number
  /** Tries again this many times after a failure; 0 stops the run */
  retries?: number
}

export interface WorkflowLink {
  /** Id of the step the link leaves */
  from: string
  /** Id of the step the link enters */
  to: string
  /** Branch of a `condition` step */
  when?: 'yes' | 'no'
}

const KINDS: Record<WorkflowStepKind, { label: string; hue: Hue; icon: React.ReactNode }> = {
  trigger: { label: '触发', hue: 'coral', icon: <LightningIcon weight="fill" /> },
  condition: { label: '判断', hue: 'lemon', icon: <ArrowsSplitIcon /> },
  ai: { label: 'AI 处理', hue: 'lilac', icon: <SparkleIcon /> },
  data: { label: '写入数据', hue: 'sky', icon: <DatabaseIcon /> },
  wait: { label: '等待', hue: 'peach', icon: <TimerIcon /> },
  notify: { label: '发通知', hue: 'mint', icon: <BellIcon /> },
  mail: { label: '发邮件', hue: 'aqua', icon: <EnvelopeSimpleIcon /> },
}
const PALETTE: WorkflowStepKind[] = ['ai', 'data', 'wait', 'notify', 'mail']

const DEFAULT_STAGES: WorkflowStage[] = [
  { id: 'receive', title: '收到申请', hue: 'lemon' },
  { id: 'handle', title: '处理', hue: 'lilac' },
  { id: 'reply', title: '答复客户', hue: 'mint' },
]

const DEFAULT_STEPS: WorkflowStep[] = [
  { id: 'start', stage: 'receive', kind: 'trigger', name: '客户申请退款', detail: '来自商城' },
  { id: 'check', stage: 'receive', kind: 'condition', name: '金额超过', threshold: 500 },
  { id: 'reason', stage: 'handle', kind: 'ai', name: '归类退款原因', detail: '按聊天记录', retries: 2 },
  { id: 'approve', stage: 'handle', kind: 'notify', name: '通知主管审批', detail: '客服群' },
  { id: 'refund', stage: 'reply', kind: 'data', name: '原路退款', detail: '支付渠道', retries: 3 },
  { id: 'mail', stage: 'reply', kind: 'mail', name: '发送退款邮件', detail: '含到账时间' },
]

const DEFAULT_LINKS: WorkflowLink[] = [
  { from: 'start', to: 'check' },
  { from: 'check', to: 'approve', when: 'yes' },
  { from: 'check', to: 'reason', when: 'no' },
  { from: 'approve', to: 'refund' },
  { from: 'reason', to: 'refund' },
  { from: 'refund', to: 'mail' },
]

const DEFAULT_WORKFLOW: Workflow = { steps: DEFAULT_STEPS, links: DEFAULT_LINKS }

const STEP_MS = 800

/** Steps already passed in the test run, in order; the last one is running until `finished` */
interface Run {
  passed: string[]
  finished: boolean
}
const RunContext = React.createContext<Run | null>(null)

export function OpsWorkflowBuilderBlock({
  title = '退款流程',
  stages = DEFAULT_STAGES,
  workflow: workflowProp,
  defaultWorkflow = DEFAULT_WORKFLOW,
  onWorkflowChange,
  className,
  ...props
}: OpsWorkflowBuilderBlockProps) {
  const nextId = React.useRef(1)
  const [{ steps, links }, setFlow] = useControllableState<Workflow, OpsWorkflowBuilderBlockChangeEventDetails>(
    workflowProp,
    defaultWorkflow,
    onWorkflowChange,
  )
  const [selected, setSelected] = React.useState<string | null>('check')
  const [amount, setAmount] = React.useState(680)
  const [run, setRun] = React.useState<Run | null>(null)
  const [vertical, setVertical] = React.useState(false)

  // Narrow screens run the flow top to bottom, so the steps stay readable
  React.useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)')
    const update = () => setVertical(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])
  const step = steps.find((item) => item.id === selected)
  const running = run !== null && !run.finished

  // Walks one step at a time; a condition picks its branch from the test amount
  React.useEffect(() => {
    if (!run || run.finished) return
    const timer = window.setTimeout(() => {
      const id = run.passed.at(-1)
      const current = steps.find((item) => item.id === id)
      const branch = current?.kind === 'condition' ? (amount > (current.threshold ?? 0) ? 'yes' : 'no') : undefined
      const next = links.find((link) => link.from === id && (!branch || !link.when || link.when === branch))
      setRun(next && !run.passed.includes(next.to) ? { ...run, passed: [...run.passed, next.to] } : { ...run, finished: true })
    }, STEP_MS)
    return () => window.clearTimeout(timer)
  }, [run, steps, links, amount])

  const update = (
    eventDetails: OpsWorkflowBuilderBlockChangeEventDetails,
    nextSteps: WorkflowStep[],
    nextLinks = links,
  ) => {
    if (!setFlow({ steps: nextSteps, links: nextLinks }, eventDetails)) return false
    setRun(null)
    return true
  }
  const edit: StepSettingsProps['onEdit'] = (change, event) =>
    update(
      createChangeEventDetails('input-change', event),
      steps.map((item) => (item.id === selected ? { ...item, ...change } : item)),
    )

  /** Puts the new step right after the selected one, or at the end */
  const add = (kind: WorkflowStepKind, event: React.MouseEvent) => {
    const after = step ?? steps.at(-1)!
    const id = `step-${nextId.current++}`
    const outgoing = links.find((link) => link.from === after.id)
    const added = update(
      createChangeEventDetails('item-press', event),
      [...steps, { id, stage: after.stage, kind, name: KINDS[kind].label, retries: 0 }],
      [
        ...links.map((link) => (link === outgoing ? { ...link, to: id } : link)),
        outgoing ? { from: id, to: outgoing.to } : { from: after.id, to: id },
      ],
    )
    if (added) setSelected(id)
  }

  const remove = (id: string, event: React.MouseEvent) => {
    const next = links.find((link) => link.from === id)
    const removed = update(
      createChangeEventDetails('item-press', event),
      steps.filter((item) => item.id !== id),
      links
        .filter((link) => link.from !== id)
        .flatMap((link) => (link.to !== id ? [link] : next ? [{ ...link, to: next.to }] : [])),
    )
    if (removed) setSelected(null)
  }

  const nodes = React.useMemo<TopologyFlowNode[]>(
    () => [
      ...stages
        .filter((stage) => steps.some((item) => item.stage === stage.id))
        .map((stage) => ({
          id: stage.id,
          type: 'topologyGroup' as const,
          position: { x: 0, y: 0 },
          data: { label: stage.title, hue: stage.hue },
        })),
      ...steps.map((item) => ({
        id: item.id,
        type: 'step',
        parentId: item.stage,
        position: { x: 0, y: 0 },
        width: 208,
        height: 68,
        data: {
          label: item.name,
          subtitle: item.kind === 'condition' ? `¥${item.threshold ?? 0}` : item.detail,
          hue: KINDS[item.kind].hue,
          icon: KINDS[item.kind].icon,
        },
      })),
    ],
    [stages, steps],
  )
  const edges = React.useMemo<TopologyFlowEdge[]>(
    () =>
      links.map((link) => ({
        id: `${link.from}-${link.to}`,
        source: link.from,
        target: link.to,
        type: 'step',
        data: { label: link.when && { yes: '是', no: '否' }[link.when] },
      })),
    [links],
  )

  return (
    <section
      data-slot="ops-workflow-builder-block"
      className={cn('glaze-accent-coral relative flex flex-col overflow-hidden rounded-tile bg-glaze-lemon-50', className)}
      {...props}
    >
      <header className="flex flex-wrap items-center gap-3 px-5 pt-5">
        <h3 className="m-0 mr-auto text-xl font-semibold">{title}</h3>
        <NumberField aria-label="试运行金额" min={0} step={10} value={amount} disabled={running} onValueChange={(value) => setAmount(value ?? 0)}>
          <NumberFieldGroup surface="white" className="w-36">
            <NumberFieldDecrement />
            <NumberFieldInput aria-label="试运行金额" />
            <NumberFieldIncrement />
          </NumberFieldGroup>
        </NumberField>
        <Button loading={running} onClick={() => setRun({ passed: [steps[0]!.id], finished: false })}>
          <PlayIcon size={16} weight="fill" />
          试运行
        </Button>
      </header>

      <div className="relative h-160 md:h-120 lg:h-150">
        <RunContext.Provider value={run}>
          <TopologyCanvas
            nodes={nodes}
            edges={edges}
            nodeTypes={NODE_TYPES}
            edgeTypes={EDGE_TYPES}
            surface="transparent"
            direction={vertical ? 'TB' : 'LR'}
            density="compact"
            traceOnSelect={false}
            layoutOptions={{ rankGap: 40, siblingGap: 28, groupPadding: [44, 16, 16, 16] }}
            fitViewOptions={{ padding: { top: '5%', right: '2%', bottom: '110px', left: '2%' } }}
            fitViewKey={steps.length}
            selection={selected ? { type: 'node', id: selected } : null}
            onSelectionChange={(selection) => setSelected(selection?.type === 'node' ? selection.id : null)}
          />
        </RunContext.Provider>

        {step && (
          <aside
            aria-label="步骤设置"
            className="absolute top-4 right-4 hidden w-68 flex-col gap-4 rounded-overlay bg-glaze-n0 p-4 shadow-glaze-overlay lg:flex"
          >
            <StepSettings key={step.id} step={step} onEdit={edit} onRemove={(event) => remove(step.id, event)} />
          </aside>
        )}

        <div
          role="toolbar"
          aria-label="添加步骤"
          className="absolute inset-x-3 bottom-3 mx-auto flex w-fit max-w-[calc(100%-1.5rem)] gap-1 overflow-x-auto rounded-overlay bg-glaze-n0 p-1.5 shadow-glaze-overlay"
        >
          {PALETTE.map((kind) => (
            <button
              key={kind}
              type="button"
              disabled={running}
              onClick={(event) => add(kind, event)}
              className="flex w-18 shrink-0 cursor-pointer flex-col items-center gap-1.5 rounded-control py-2 text-xs font-medium outline-none hover:bg-glaze-n25 focus-visible:ring-2 focus-visible:ring-glaze-accent-500 disabled:cursor-default disabled:opacity-45"
            >
              <ItemIcon size="sm" hue={KINDS[kind].hue}>
                {KINDS[kind].icon}
              </ItemIcon>
              {KINDS[kind].label}
            </button>
          ))}
        </div>
      </div>

      {step && (
        <div className="flex flex-col gap-4 bg-glaze-n0 p-5 lg:hidden">
          <StepSettings key={step.id} step={step} onEdit={edit} onRemove={(event) => remove(step.id, event)} />
        </div>
      )}
    </section>
  )
}

interface StepSettingsProps {
  step: WorkflowStep
  onEdit: (change: Partial<WorkflowStep>, event: Event | React.SyntheticEvent) => void
  onRemove: (event: React.MouseEvent) => void
}

function StepSettings({ step, onEdit, onRemove }: StepSettingsProps) {
  const kind = KINDS[step.kind]
  const retries = step.retries ?? 0
  return (
    <>
      <div className="flex items-center gap-3">
        <ItemIcon hue={kind.hue}>{kind.icon}</ItemIcon>
        <span className="flex-1 text-base font-semibold">{kind.label}</span>
        {step.kind !== 'trigger' && step.kind !== 'condition' && (
          <Button size="icon" variant="ghost" aria-label="删除步骤" className="size-8" onClick={onRemove}>
            <TrashIcon size={16} />
          </Button>
        )}
      </div>
      <Field>
        <FieldLabel>名称</FieldLabel>
        <Input value={step.name} onChange={(event) => onEdit({ name: event.target.value }, event)} />
      </Field>
      {step.kind === 'condition' ? (
        <Field>
          <FieldLabel>金额</FieldLabel>
          <NumberField min={0} step={50} value={step.threshold ?? 0} onValueChange={(value, eventDetails) => onEdit({ threshold: value ?? 0 }, eventDetails.event)}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </Field>
      ) : (
        step.kind !== 'trigger' && (
          <Collapsible defaultOpen={retries > 0}>
            <CollapsibleTrigger>失败时</CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col gap-3 pt-3">
              <label className="flex cursor-pointer items-center justify-between text-sm">
                自动重试
                <Switch checked={retries > 0} onCheckedChange={(on, eventDetails) => onEdit({ retries: on ? 1 : 0 }, eventDetails.event)} />
              </label>
              {retries > 0 && (
                <SegmentedControl
                  aria-label="重试次数"
                  size="sm"
                  options={['1', '2', '3'].map((value) => ({ value, label: `${value} 次` }))}
                  value={String(retries)}
                  onValueChange={(value, eventDetails) => onEdit({ retries: Number(value) }, eventDetails.event)}
                />
              )}
            </CollapsibleContent>
          </Collapsible>
        )
      )}
    </>
  )
}

function StepNode({ id, data, selected }: TopologyNodeProps) {
  const state = useTopologyNodeState(id, { selected })
  const run = React.useContext(RunContext)
  const passed = run?.passed.includes(id) ?? false
  const current = run !== null && !run.finished && run.passed.at(-1) === id
  return (
    <TopologyNodeCard
      hue={data.hue}
      selected={state.selected || current}
      density="compact"
      className={cn('h-17 w-52 cursor-pointer flex-row items-center gap-3 p-3 transition-opacity', run && !passed && 'opacity-45')}
    >
      <TopologyNodeHandle type="target" />
      <ItemIcon hue={data.hue}>{data.icon}</ItemIcon>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-sm font-semibold">{data.label}</span>
        {data.subtitle && <span className="truncate text-xs text-glaze-n600">{data.subtitle}</span>}
      </span>
      {current ? (
        <CircleNotchIcon size={18} weight="bold" className="shrink-0 animate-spin text-glaze-accent-500" aria-label="运行中" />
      ) : (
        passed && <CheckCircleIcon size={18} weight="fill" className="shrink-0 text-glaze-mint-500" aria-label="已完成" />
      )}
      <TopologyNodeHandle type="source" />
    </TopologyNodeCard>
  )
}

function StageGroup({ data, selected }: TopologyGroupProps) {
  return (
    <TopologyGroupSurface hue={data.hue} selected={selected}>
      <TopologyGroupHeader>
        <TopologyGroupBadge>{data.label.slice(0, 1)}</TopologyGroupBadge>
        <TopologyGroupTitle>{data.label}</TopologyGroupTitle>
      </TopologyGroupHeader>
    </TopologyGroupSurface>
  )
}

/** Thick once the test run has gone through it */
function StepEdge({ id, source, target, data, selected, ...position }: TopologyEdgeProps) {
  const state = useTopologyEdgeState(id, { selected })
  const run = React.useContext(RunContext)
  const at = run?.passed.indexOf(source) ?? -1
  const passed = at >= 0 && run?.passed[at + 1] === target
  const [path, labelX, labelY] = getSmoothStepPath({ ...position, borderRadius: 20 })
  const stroke = passed ? 'var(--glaze-mint-500)' : state.stroke
  return (
    <>
      <BaseEdge path={path} style={{ stroke, strokeWidth: passed ? 3.5 : 2, transition: 'stroke 200ms' }} />
      <TopologyEdgeArrow x={position.targetX} y={position.targetY} angle={position.targetPosition === Position.Top ? 90 : 0} stroke={stroke} />
      {data?.label && (
        <TopologyEdgeLabel x={labelX} y={labelY} selected={state.selected}>
          {data.label}
        </TopologyEdgeLabel>
      )}
    </>
  )
}

// Outside the component, so React Flow gets the same objects on every render
const NODE_TYPES = { step: StepNode, topologyGroup: StageGroup }
const EDGE_TYPES = { step: StepEdge }
