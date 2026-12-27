import * as React from 'react'
import {
  CheckIcon,
  ClockIcon,
  CoinsIcon,
  GaugeIcon,
  PlayIcon,
  SlidersHorizontalIcon,
  SparkleIcon,
  StopIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import {
  AiModelSelector,
  AiModelSelectorContent,
  AiModelSelectorGroup,
  AiModelSelectorItem,
  AiModelSelectorLabel,
  AiModelSelectorTrigger,
  type AiModelOption,
} from '@/components/ui/ai-context-meter'
import { Button } from '@/components/ui/button'
import { CopyButton } from '@/components/ui/copy-button'
import { HueTag } from '@/components/ui/hue-tag'
import { ScrubSlider, ScrubSliderInput, ScrubSliderLabel } from '@/components/ui/scrub-slider'
import { StatusPill } from '@/components/ui/status-pill'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'

export interface AiPromptPlaygroundBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Block subtitle (shows the current model and temperature when omitted) */
  subtitle?: string
  /** Models available for comparison */
  models?: PlaygroundModelOption[]
  /** Prompt shortcuts above the user prompt; picking one fills the prompt */
  presets?: PlaygroundPromptPreset[]
  /** Initial model ID on the left */
  defaultLeftModel?: string
  /** Initial model ID on the right */
  defaultRightModel?: string
  /** Initial system prompt */
  defaultSystemPrompt?: string
  /** Initial user prompt */
  defaultPrompt?: string
  /** Initial temperature (0–1.5) */
  defaultTemperature?: number
  /** Output of the left model; replaces the simulated stream, update it as tokens arrive */
  leftOutput?: PlaygroundOutput
  /** Output of the right model; replaces the simulated stream, update it as tokens arrive */
  rightOutput?: PlaygroundOutput
  /** Called when the side-by-side comparison runs */
  onRun?: (payload: PlaygroundRunPayload) => void
  /** Called when the stop button ends a running comparison */
  onStop?: () => void
  /** Called when an output is adopted; receives the side, its model ID and the text */
  onAdopt?: (payload: PlaygroundAdoptPayload) => void
}

export interface PlaygroundModelOption extends AiModelOption {
  /** Baseline time to first token (ms) */
  ttftMs: number
  /** Baseline generation throughput (tokens/s) */
  tokensPerSec: number
  /** Estimated blended price per 1K tokens (USD) */
  costPer1kTokens: number
  /** Answer style traits (used to simulate differences between model outputs) */
  style: 'structured' | 'concise' | 'analytical' | 'creative'
}

export interface PlaygroundRunPayload {
  /** Model ID on the left */
  leftModel: string
  /** Model ID on the right */
  rightModel: string
  /** System prompt */
  systemPrompt: string
  /** User prompt */
  prompt: string
  /** Sampling temperature */
  temperature: number
}

export interface PlaygroundPromptPreset {
  /** Short name shown on the shortcut */
  label: string
  /** Prompt text the shortcut fills in */
  prompt: string
}

export interface PlaygroundOutput {
  /** Where the run stands: not started, receiving tokens, or finished */
  status: 'ready' | 'streaming' | 'done'
  /** Text generated so far */
  text: string
  /** Time to first token (ms) */
  ttftMs: number
  /** Generation throughput (tokens/s) */
  tokensPerSec: number
  /** Tokens generated so far */
  tokens: number
  /** Cost of the run so far (USD) */
  costUsd: number
}

export interface PlaygroundAdoptPayload {
  /** Side whose output was adopted */
  side: 'left' | 'right'
  /** Model ID on that side */
  model: string
  /** Adopted output text */
  text: string
}

const DEFAULT_MODELS: PlaygroundModelOption[] = [
  {
    id: 'claude-sonnet-4.5',
    name: 'Claude Sonnet 4.5',
    provider: 'Anthropic',
    contextWindow: '200K',
    tag: '均衡',
    hue: 'periwinkle',
    description: '推理与中文表达稳健，适合长文档和代码评审',
    ttftMs: 420,
    tokensPerSec: 78,
    costPer1kTokens: 0.009,
    style: 'structured',
  },
  {
    id: 'gemini-2.5-flash',
    name: 'Gemini 2.5 Flash',
    provider: 'Google',
    contextWindow: '1M',
    tag: '极速',
    hue: 'mint',
    description: '首字快、吞吐高，适合高频交互和实时流式输出',
    ttftMs: 210,
    tokensPerSec: 164,
    costPer1kTokens: 0.0018,
    style: 'concise',
  },
  {
    id: 'gpt-5-mini',
    name: 'GPT-5 Mini',
    provider: 'OpenAI',
    contextWindow: '256K',
    tag: '性价比',
    hue: 'sky',
    description: '指令遵循清晰，适合结构化提取与日常客服',
    ttftMs: 290,
    tokensPerSec: 122,
    costPer1kTokens: 0.0032,
    style: 'analytical',
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek R1',
    provider: 'DeepSeek',
    contextWindow: '128K',
    tag: '推理',
    hue: 'lilac',
    description: '复杂逻辑与数学链路详尽，成本可控',
    ttftMs: 680,
    tokensPerSec: 64,
    costPer1kTokens: 0.0024,
    style: 'creative',
  },
]

const DEFAULT_PRESETS: PlaygroundPromptPreset[] = [
  {
    label: '发版说明润色',
    prompt: '把「修复了账单导出超时、支持按部门筛选、暗色模式下表格边框太亮」改写成面向客户的发版公告，3 条要点。',
  },
  {
    label: '慢查询诊断',
    prompt: '订单表 4000 万行按 tenant_id + created_at 分页变慢，给出 3 个可立即落地的索引与查询优化方案。',
  },
  {
    label: '增长实验方案',
    prompt: '为 B2B SaaS 的 14 天试用转化设计一组 A/B 实验：明确假设、分组指标与止损护栏。',
  },
]

function buildSimulatedOutput(
  model: PlaygroundModelOption,
  prompt: string,
  temperature: number,
): string {
  const topic = prompt.trim().slice(0, 32)
  const tempNote =
    temperature >= 0.9
      ? '（高发散度采样，增加备选角度）'
      : temperature <= 0.3
        ? '（低温度确定性输出）'
        : '（标准均衡采样）'

  if (model.style === 'concise') {
    return [
      `核心结论 ${tempNote}`,
      `围绕「${topic}」，建议按优先级推进三步：`,
      '1. 先解决高频卡点：缩短等待耗时，把导出和筛选耗时压到 1 秒内。',
      '2. 明确验收口径：用对比数据和具体界面状态验证，不依赖主观描述。',
      '3. 小范围灰度：先开放 10% 客户观察报错率，稳定后全量推送。',
    ].join('\n\n')
  }

  if (model.style === 'analytical') {
    return [
      `拆解方案 ${tempNote}`,
      `针对「${topic}」，按影响面与投入拆为三层：`,
      '• 立刻见效：聚焦当前最显性的体验短板，给出可感知的结果说明。',
      '• 中期固化：把筛选条件、权限范围与主题对比度纳入自动化回归用例。',
      '• 指标追踪：上线后连续观察 7 天使用频次与工单下降幅度。',
    ].join('\n\n')
  }

  if (model.style === 'creative') {
    return [
      `推演与建议 ${tempNote}`,
      `从使用者视角重新组织「${topic}」：`,
      '一、把内部改动翻译成用户收益——少谈修 Bug，多说省下的时间。',
      '二、提供清晰的筛选路径，让管理员在 2 次点击内定位部门数据。',
      '三、统一暗色模式下的弱分割线层级，长时间看报表也不刺眼。',
    ].join('\n\n')
  }

  return [
    `优化版本 ${tempNote}`,
    `基于你的需求「${topic}」，整理为可直接发布的 3 条更新：`,
    '1. 账单导出更稳更快：大数据量报表改为后台异步生成，不再超时中断。',
    '2. 新增按部门筛选：在列表顶部可直接按团队维度快速聚焦明细。',
    '3. 暗色视图观感升级：柔和化表格分割线与对比度，夜间核对数据更舒适。',
  ].join('\n\n')
}

function estimateCost(tokens: number, costPer1k: number): number {
  return Number(((tokens / 1000) * costPer1k).toFixed(4))
}

function makeInitialState(
  model: PlaygroundModelOption,
  prompt: string,
  temperature: number,
): PlaygroundOutput {
  const text = buildSimulatedOutput(model, prompt, temperature)
  const tokens = Math.max(96, Math.round(text.length * 1.35))
  return {
    status: 'done',
    text,
    ttftMs: model.ttftMs,
    tokensPerSec: model.tokensPerSec,
    tokens,
    costUsd: estimateCost(tokens, model.costPer1kTokens),
  }
}

export function AiPromptPlaygroundBlock({
  title = '提示词对比',
  subtitle,
  models = DEFAULT_MODELS,
  presets = DEFAULT_PRESETS,
  defaultLeftModel,
  defaultRightModel,
  defaultSystemPrompt = '你是资深产品与技术写作助手，回答直接、克制，避免空话和营销形容词。',
  defaultPrompt = presets[0]?.prompt ?? '',
  defaultTemperature = 0.5,
  leftOutput,
  rightOutput,
  onRun,
  onStop,
  onAdopt,
  className,
  ...props
}: AiPromptPlaygroundBlockProps) {
  const toast = useToast()
  const safeModels = models.length >= 2 ? models : DEFAULT_MODELS
  const [leftModelId, setLeftModelId] = React.useState(defaultLeftModel ?? safeModels[0].id)
  const [rightModelId, setRightModelId] = React.useState(defaultRightModel ?? safeModels[1].id)
  const [systemPrompt, setSystemPrompt] = React.useState(defaultSystemPrompt)
  const [prompt, setPrompt] = React.useState(defaultPrompt)
  const [temperature, setTemperature] = React.useState(defaultTemperature)
  const [showSystemPrompt, setShowSystemPrompt] = React.useState(true)
  const [adoptedSide, setAdoptedSide] = React.useState<'left' | 'right' | null>(null)

  const leftModel = safeModels.find((m) => m.id === leftModelId) ?? safeModels[0]
  const rightModel = safeModels.find((m) => m.id === rightModelId) ?? safeModels[1]

  const [leftSimulated, setLeftState] = React.useState<PlaygroundOutput>(() =>
    makeInitialState(leftModel, defaultPrompt, defaultTemperature),
  )
  const [rightSimulated, setRightState] = React.useState<PlaygroundOutput>(() =>
    makeInitialState(rightModel, defaultPrompt, defaultTemperature),
  )
  // An output passed in comes from a real run, the simulated one only fills in when there is none
  const leftState = leftOutput ?? leftSimulated
  const rightState = rightOutput ?? rightSimulated

  const timersRef = React.useRef<number[]>([])

  const clearTimers = React.useCallback(() => {
    for (const id of timersRef.current) {
      window.clearInterval(id)
      window.clearTimeout(id)
    }
    timersRef.current = []
  }, [])

  React.useEffect(() => clearTimers, [clearTimers])

  const isRunning = leftState.status === 'streaming' || rightState.status === 'streaming'

  const stopRun = () => {
    clearTimers()
    setLeftState((prev) => (prev.status === 'streaming' ? { ...prev, status: 'done' } : prev))
    setRightState((prev) => (prev.status === 'streaming' ? { ...prev, status: 'done' } : prev))
    toast({ title: '已停止生成', status: 'info' })
    onStop?.()
  }

  const startSideStream = (
    model: PlaygroundModelOption,
    fullText: string,
    setter: React.Dispatch<React.SetStateAction<PlaygroundOutput>>,
  ) => {
    const jitter = Math.round((temperature - 0.5) * 40)
    const ttftMs = Math.max(120, model.ttftMs + jitter)
    const tokensPerSec = Math.max(30, model.tokensPerSec - Math.round(temperature * 6))
    const stepSize = Math.max(4, Math.round(tokensPerSec / 14))

    setter({
      status: 'streaming',
      text: '',
      ttftMs,
      tokensPerSec,
      tokens: 0,
      costUsd: 0,
    })

    const delayId = window.setTimeout(() => {
      let cursor = 0
      const intervalId = window.setInterval(() => {
        cursor = Math.min(fullText.length, cursor + stepSize)
        const slice = fullText.slice(0, cursor)
        const tokens = Math.max(1, Math.round(slice.length * 1.35))
        const finished = cursor >= fullText.length
        setter({
          status: finished ? 'done' : 'streaming',
          text: slice,
          ttftMs,
          tokensPerSec,
          tokens,
          costUsd: estimateCost(tokens, model.costPer1kTokens),
        })
        if (finished) {
          window.clearInterval(intervalId)
        }
      }, 45)
      timersRef.current.push(intervalId)
    }, Math.min(ttftMs, 500))

    timersRef.current.push(delayId)
  }

  const handleRun = () => {
    if (!prompt.trim()) {
      toast({ title: '请先输入用户提示词', status: 'warning' })
      return
    }
    clearTimers()
    setAdoptedSide(null)
    const leftFull = buildSimulatedOutput(leftModel, prompt, temperature)
    const rightFull = buildSimulatedOutput(rightModel, prompt, temperature)

    if (!leftOutput) startSideStream(leftModel, leftFull, setLeftState)
    if (!rightOutput) startSideStream(rightModel, rightFull, setRightState)

    onRun?.({
      leftModel: leftModel.id,
      rightModel: rightModel.id,
      systemPrompt,
      prompt,
      temperature,
    })
    toast({
      title: '开始并排对比',
      description: `${leftModel.name} vs ${rightModel.name}`,
      status: 'info',
    })
  }

  const fasterSide =
    leftState.ttftMs < rightState.ttftMs
      ? 'left'
      : rightState.ttftMs < leftState.ttftMs
        ? 'right'
        : null
  const cheaperSide =
    leftState.costUsd < rightState.costUsd
      ? 'left'
      : rightState.costUsd < leftState.costUsd
        ? 'right'
        : null

  const resolvedSubtitle =
    subtitle ?? `${leftModel.name} 对比 ${rightModel.name} · 温度 ${temperature.toFixed(1)}`

  const renderSideTile = (
    side: 'left' | 'right',
    model: PlaygroundModelOption,
    onSelectModel: (id: string) => void,
    state: PlaygroundOutput,
  ) => {
    const isFaster = fasterSide === side
    const isCheaper = cheaperSide === side
    const isAdopted = adoptedSide === side

    return (
      <Tile
        tone="white"
        className={cn(
          'min-h-0 justify-between gap-4 p-5 transition-colors',
          isAdopted && 'ring-2 ring-inset ring-glaze-mint-500',
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <AiModelSelector value={model.id} onValueChange={onSelectModel}>
              <AiModelSelectorTrigger aria-label="选择模型" hue={model.hue}>{model.name}</AiModelSelectorTrigger>
              <AiModelSelectorContent side="bottom" align="start">
                <AiModelSelectorGroup>
                  <AiModelSelectorLabel>选择模型</AiModelSelectorLabel>
                  {safeModels.map((item) => (
                    <AiModelSelectorItem key={item.id} model={item} />
                  ))}
                </AiModelSelectorGroup>
              </AiModelSelectorContent>
            </AiModelSelector>

            <StatusPill
              status={
                state.status === 'streaming'
                  ? 'info'
                  : state.status === 'done'
                    ? 'normal'
                    : 'disabled'
              }
              size="sm"
            >
              {state.status === 'streaming' ? '生成中' : state.status === 'done' ? '已完成' : '就绪'}
            </StatusPill>
          </div>

          <div className="flex items-center gap-1.5">
            <CopyButton
              value={state.text}
              size="sm"
              variant="ghost"
              disabled={!state.text}
              onCopied={() => toast({ title: `已复制 ${model.name} 输出`, status: 'normal' })}
            />
            <Button
              size="sm"
              variant={isAdopted ? 'soft' : 'secondary'}
              hue="mint"
              disabled={state.status !== 'done'}
              onClick={() => {
                setAdoptedSide(side)
                toast({ title: `已采纳 ${model.name} 的输出`, status: 'normal' })
                onAdopt?.({ side, model: model.id, text: state.text })
              }}
            >
              <CheckIcon size={14} weight="bold" />
              <span>{isAdopted ? '已采纳' : '采纳'}</span>
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <HueTag hue={isFaster ? 'mint' : 'sky'} tone={isFaster ? 'soft' : 'neutral'} size="sm">
            <ClockIcon size={12} weight="bold" />
            <span className="font-glaze-mono tabular-nums">TTFT {state.ttftMs}ms</span>
          </HueTag>
          <HueTag hue="periwinkle" tone="neutral" size="sm">
            <GaugeIcon size={12} weight="bold" />
            <span className="font-glaze-mono tabular-nums">{state.tokensPerSec} tok/s</span>
          </HueTag>
          <HueTag hue={isCheaper ? 'mint' : 'peach'} tone={isCheaper ? 'soft' : 'neutral'} size="sm">
            <CoinsIcon size={12} weight="bold" />
            <span className="font-glaze-mono tabular-nums">${state.costUsd.toFixed(4)}</span>
          </HueTag>
        </div>

        <div className="min-h-56 flex-1 rounded-inner bg-glaze-n25 p-4 text-sm leading-relaxed whitespace-pre-wrap text-glaze-n900">
          {state.text || (
            <span className="text-glaze-n600">等待首字响应…</span>
          )}
          {state.status === 'streaming' && (
            <span
              aria-hidden="true"
              className="ms-0.5 inline-block h-4 w-1.5 animate-pulse rounded-full bg-glaze-accent-500 align-middle"
            />
          )}
        </div>

        <div className="flex items-center justify-between text-xs text-glaze-n600 tabular-nums">
          <span>{model.provider} · 上下文 {model.contextWindow ?? '128K'}</span>
          <span className="font-glaze-mono">{state.tokens} tokens</span>
        </div>
      </Tile>
    )
  }

  return (
    <section
      data-slot="ai-prompt-playground-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold tracking-tight text-glaze-n900">
            {title}
          </h2>
          <p className="mt-0.5 mb-0 text-sm text-glaze-n600">{resolvedSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowSystemPrompt((prev) => !prev)}
          >
            <SlidersHorizontalIcon size={14} weight="bold" />
            <span>{showSystemPrompt ? '隐藏系统提示词' : '系统提示词'}</span>
          </Button>

          {isRunning ? (
            <Button variant="danger" size="sm" onClick={stopRun}>
              <StopIcon size={14} weight="fill" />
              <span>停止生成</span>
            </Button>
          ) : (
            <Button size="sm" onClick={handleRun}>
              <PlayIcon size={14} weight="fill" />
              <span>运行对比</span>
            </Button>
          )}
        </div>
      </div>

      <Tile tone="white" size="f" className="gap-4 p-5">
        {showSystemPrompt && (
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-glaze-n600">系统提示词</span>
            <Textarea
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
              placeholder="定义模型角色、语气与约束…"
              className="min-h-16"
            />
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-glaze-n600">用户提示词</span>
            <div className="flex flex-wrap items-center gap-1.5">
              {presets.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => setPrompt(preset.prompt)}
                  className="cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                >
                  <HueTag hue="periwinkle" tone="soft" size="xs">
                    <SparkleIcon size={11} weight="fill" />
                    <span>{preset.label}</span>
                  </HueTag>
                </button>
              ))}
            </div>
          </div>

          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                e.preventDefault()
                handleRun()
              }
            }}
            placeholder="输入要同时评测的提示词，按 ⌘+Enter 运行…"
            className="min-h-24"
          />
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <ScrubSlider
            value={temperature}
            min={0}
            max={1.5}
            step={0.1}
            format={{ minimumFractionDigits: 1 }}
            onValueChange={setTemperature}
            className="w-full max-w-xs"
          >
            <ScrubSliderLabel>采样温度</ScrubSliderLabel>
            <ScrubSliderInput />
          </ScrubSlider>

          <div className="flex items-center gap-2">
            <span className="text-xs text-glaze-n600">
              {temperature <= 0.3
                ? '偏确定性，适合抽取与代码'
                : temperature >= 0.9
                  ? '偏发散，适合创意构思'
                  : '均衡输出'}
            </span>
            <Button size="md" onClick={handleRun} disabled={isRunning}>
              <PlayIcon size={15} weight="fill" />
              <span>并排运行</span>
            </Button>
          </div>
        </div>
      </Tile>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {renderSideTile('left', leftModel, setLeftModelId, leftState)}
        {renderSideTile('right', rightModel, setRightModelId, rightState)}
      </div>
    </section>
  )
}
