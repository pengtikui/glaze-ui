import * as React from 'react'
import {
  BellRingingIcon,
  CheckCircleIcon,
  ShieldWarningIcon,
  SirenIcon,
} from '@phosphor-icons/react'
import { cn } from 'cn'
import { IncidentLogCard } from '@/components/cards/incident-log-card'
import { LiveLogCard, type LiveLogEntry } from '@/components/cards/live-log-card'
import {
  OnCallCard,
  type OnCallPrimary,
  type OnCallSecondary,
} from '@/components/cards/on-call-card'
import { SslCertExpiryCard } from '@/components/cards/ssl-cert-expiry-card'
import { StatusCard } from '@/components/cards/status-card'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import { SegmentedControl, type SegmentedControlChangeEventDetails } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue, Status, TileTone } from '@/lib/tokens'

export type OpsIncidentCommandBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface OpsIncidentCommandBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Block subtitle, usually the current on-call or alert summary */
  subtitle?: string
  /** Current primary on-call info */
  onCall?: IncidentOnCallConfig
  /** Incidents in the queue; pass it together with onIncidentsChange to control the list */
  incidents?: IncidentCommandItem[]
  /** Incidents the block starts with when it manages the list itself */
  defaultIncidents?: IncidentCommandItem[]
  /** Called with the next list when an incident's severity or response stage changes */
  onIncidentsChange?: (incidents: IncidentCommandItem[], eventDetails: OpsIncidentCommandBlockChangeEventDetails) => void
  /** Log entries in the stream; pass it together with onLogsChange to control the list */
  logs?: LiveLogEntry[]
  /** Log entries the stream starts with when it manages the list itself */
  defaultLogs?: LiveLogEntry[]
  /** Called with the next entries when the block adds a log line or the log is cleared */
  onLogsChange?: (logs: LiveLogEntry[], eventDetails: OpsIncidentCommandBlockChangeEventDetails) => void
  /** SSL certificate expiry monitoring data */
  sslCert?: SslCertSummary
  /** Called with the primary on-call's name when they are paged */
  onPageOnCall?: (engineerName: string) => void
  /** Called with the incident id when it is acknowledged */
  onAcknowledge?: (incidentId: string) => void
  /** Called with the incident id when it is marked resolved */
  onResolve?: (incidentId: string) => void
}

export type IncidentSeverity = 'P0' | 'P1' | 'P2'
export type IncidentLifecycleState = 'triggered' | 'acknowledged' | 'resolved'

export interface IncidentOnCallConfig {
  /** On-call team name */
  team: string
  /** Schedule name */
  scheduleName?: string
  /** Primary on-call */
  primary: OnCallPrimary
  /** Secondary on-call */
  secondary?: OnCallSecondary
  /** Time until the next handoff */
  handoffIn: string
}

export interface IncidentCommandItem {
  /** Incident ID */
  id: string
  /** Incident title */
  title: string
  /** Affected service */
  service: string
  /** Severity */
  severity: IncidentSeverity
  /** Response stage */
  lifecycle: IncidentLifecycleState
  /** When it started */
  time: string
  /** Incident summary */
  summary: string
}

export interface SslCertSummary {
  /** Certificate domain */
  domain: string
  /** Issuer */
  issuer: string
  /** Days remaining */
  daysLeft: number
  /** Total validity in days */
  totalDays?: number
  /** Expiry date */
  expiresAt: string
  /** Whether auto-renewal is on */
  autoRenew?: boolean
}

const DEFAULT_ON_CALL: IncidentOnCallConfig = {
  team: '核心链路 SRE',
  scheduleName: '华东主备轮值',
  primary: {
    name: '周明远',
    role: '主值班 · 支付网关与边缘节点',
    initials: '周',
    hue: 'periwinkle',
    status: 'warning',
  },
  secondary: {
    name: '林思瑶',
    initials: '林',
    hue: 'mint',
  },
  handoffIn: '4 小时后交班',
}

const DEFAULT_INCIDENTS: IncidentCommandItem[] = [
  {
    id: 'INC-2841',
    title: '华东边缘节点 502 异常率升高',
    service: 'edge-gateway-cn',
    severity: 'P1',
    lifecycle: 'triggered',
    time: '6 分钟前',
    summary: '华东二区上游连接池饱和，部分结算请求返回 502，已自动隔离 2 台异常实例。',
  },
  {
    id: 'INC-2839',
    title: '消息队列消费堆积超过阈值',
    service: 'order-event-worker',
    severity: 'P2',
    lifecycle: 'acknowledged',
    time: '38 分钟前',
    summary: '回调通知消费延迟约 95 秒，正在横向扩容消费者副本至 12 组。',
  },
  {
    id: 'INC-2834',
    title: '华北主库只读副本复制延迟',
    service: 'pg-read-replica-bj',
    severity: 'P2',
    lifecycle: 'resolved',
    time: '3 小时前',
    summary: '批量归档任务已限速，主从复制延迟已恢复至 120ms 以内。',
  },
]

const DEFAULT_LOGS: LiveLogEntry[] = [
  {
    id: 'log-1',
    time: '14:21:08.114',
    level: 'error',
    source: 'edge-gateway',
    message: 'upstream timeout 10.24.18.42:8443 status=502 retry=2',
  },
  {
    id: 'log-2',
    time: '14:21:11.402',
    level: 'warn',
    source: 'lb-controller',
    message: 'instance cn-east-2b-09 marked unhealthy, draining connections',
  },
  {
    id: 'log-3',
    time: '14:21:19.865',
    level: 'info',
    source: 'autoscaler',
    message: 'scaling deployment edge-gateway-cn from 8 to 12 replicas',
  },
  {
    id: 'log-4',
    time: '14:21:27.031',
    level: 'warn',
    source: 'order-worker',
    message: 'consumer lag=4280 partition=3 latency=92s',
  },
  {
    id: 'log-5',
    time: '14:21:35.518',
    level: 'info',
    source: 'health-probe',
    message: 'cn-east-2a probes passing 100%, p99=46ms',
  },
]

const DEFAULT_SSL_CERT: SslCertSummary = {
  domain: 'api.yunfan.cloud',
  issuer: 'DigiCert Global G2',
  daysLeft: 18,
  totalDays: 90,
  expiresAt: '2027-01-07',
  autoRenew: true,
}

const SEVERITY_META: Record<
  IncidentSeverity,
  { hue: Hue; status: Status; tone: TileTone; label: string }
> = {
  P0: { hue: 'coral', status: 'error', tone: 'coral', label: 'P0 严重中断' },
  P1: { hue: 'peach', status: 'warning', tone: 'peach', label: 'P1 核心降级' },
  P2: { hue: 'sky', status: 'info', tone: 'accent', label: 'P2 局部告警' },
}

const LIFECYCLE_META: Record<IncidentLifecycleState, { status: Status; label: string }> = {
  triggered: { status: 'error', label: '待响应' },
  acknowledged: { status: 'warning', label: '处理中' },
  resolved: { status: 'normal', label: '已恢复' },
}

function formatNowTime(): string {
  const now = new Date()
  const pad = (n: number, len = 2) => String(n).padStart(len, '0')
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}.${pad(now.getMilliseconds(), 3)}`
}

export function OpsIncidentCommandBlock({
  title = '故障指挥中心',
  subtitle,
  onCall = DEFAULT_ON_CALL,
  incidents: incidentsProp,
  defaultIncidents = DEFAULT_INCIDENTS,
  onIncidentsChange,
  logs: logsProp,
  defaultLogs = DEFAULT_LOGS,
  onLogsChange,
  sslCert = DEFAULT_SSL_CERT,
  onPageOnCall,
  onAcknowledge,
  onResolve,
  className,
  ...props
}: OpsIncidentCommandBlockProps) {
  const toast = useToast()
  const [incidents, setIncidents] = useControllableState<IncidentCommandItem[], OpsIncidentCommandBlockChangeEventDetails>(
    incidentsProp,
    defaultIncidents,
    onIncidentsChange,
  )
  const [activeId, setActiveId] = React.useState<string>(incidents[0]?.id ?? '')
  const [logs, setLogs] = useControllableState<LiveLogEntry[], OpsIncidentCommandBlockChangeEventDetails>(
    logsProp,
    defaultLogs,
    onLogsChange,
  )

  const activeIncident = React.useMemo(
    () => incidents.find((item) => item.id === activeId) ?? incidents[0],
    [incidents, activeId],
  )

  const openCount = React.useMemo(
    () => incidents.filter((item) => item.lifecycle !== 'resolved').length,
    [incidents],
  )

  /** Details for a change made from a click, or without an event when a card reports none */
  const detailsFor = (event?: Event | React.SyntheticEvent) =>
    createChangeEventDetails<'item-press' | 'none'>(event ? 'item-press' : 'none', event)

  const appendLog = (level: LiveLogEntry['level'], message: string, event?: Event | React.SyntheticEvent) => {
    setLogs(
      [
        {
          id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          time: formatNowTime(),
          level,
          source: 'incident-cmd',
          message,
        },
        ...logs,
      ],
      detailsFor(event),
    )
  }

  const updateActiveIncident = (patch: Partial<IncidentCommandItem>, event: Event | React.SyntheticEvent) =>
    setIncidents(
      incidents.map((item) => (item.id === activeIncident?.id ? { ...item, ...patch } : item)),
      detailsFor(event),
    )

  const handleSeverityChange = (nextSeverity: IncidentSeverity, eventDetails: SegmentedControlChangeEventDetails) => {
    if (!activeIncident || activeIncident.severity === nextSeverity) return
    if (!updateActiveIncident({ severity: nextSeverity }, eventDetails.event)) return
    appendLog('warn', `${activeIncident.id} 严重等级调整为 ${nextSeverity}`, eventDetails.event)
    toast({
      title: `${activeIncident.id} 已调整为 ${nextSeverity}`,
      status: nextSeverity === 'P0' ? 'error' : 'warning',
    })
  }

  const handleAcknowledge = (event: React.SyntheticEvent) => {
    if (!activeIncident || activeIncident.lifecycle !== 'triggered') return
    if (!updateActiveIncident({ lifecycle: 'acknowledged' }, event)) return
    appendLog('info', `${onCall.primary.name} 已确认响应 ${activeIncident.id}`, event)
    onAcknowledge?.(activeIncident.id)
    toast({ title: `已确认响应 ${activeIncident.id}`, status: 'info' })
  }

  const handleResolve = (event: React.SyntheticEvent) => {
    if (!activeIncident || activeIncident.lifecycle === 'resolved') return
    if (!updateActiveIncident({ lifecycle: 'resolved' }, event)) return
    appendLog('info', `${activeIncident.id} 已标记恢复，告警解除`, event)
    onResolve?.(activeIncident.id)
    toast({ title: `${activeIncident.id} 已标记恢复`, status: 'normal' })
  }

  const handlePage = (event?: React.SyntheticEvent) => {
    appendLog('warn', `已向主值班 ${onCall.primary.name} 发送电话与短信告警`, event)
    onPageOnCall?.(onCall.primary.name)
    toast({
      title: `已呼叫主值班 ${onCall.primary.name}`,
      description: `${onCall.team} · 预计 3 分钟内响应`,
      status: 'warning',
    })
  }

  const statusCardConfig = React.useMemo(() => {
    if (!activeIncident || openCount === 0) {
      return {
        status: 'normal' as Status,
        tone: 'mint' as TileTone,
        statusText: '全部恢复',
        description: '当前无活跃告警 · SLA 99.98%',
      }
    }
    const sev = SEVERITY_META[activeIncident.severity]
    return {
      status: activeIncident.lifecycle === 'resolved' ? ('normal' as Status) : sev.status,
      tone: activeIncident.lifecycle === 'resolved' ? ('mint' as TileTone) : sev.tone,
      statusText: activeIncident.severity,
      description: `${openCount} 起进行中 · ${LIFECYCLE_META[activeIncident.lifecycle].label}`,
    }
  }, [activeIncident, openCount])

  const logCardItems = React.useMemo(
    () =>
      incidents.map((item) => {
        const life = LIFECYCLE_META[item.lifecycle]
        return {
          id: `${item.id} · ${item.severity}`,
          title: item.title,
          service: item.service,
          status:
            item.lifecycle === 'resolved'
              ? ('normal' as Status)
              : item.severity === 'P0'
                ? ('error' as Status)
                : life.status,
          statusLabel: life.label,
          time: item.time,
        }
      }),
    [incidents],
  )

  return (
    <section
      data-slot="ops-incident-command-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold text-glaze-n900">
              {title}
            </h2>
            <StatusPill status={openCount > 0 ? 'warning' : 'normal'} size="sm">
              {openCount > 0 ? `${openCount} 起活跃故障` : '服务正常'}
            </StatusPill>
          </div>
          {subtitle && (
            <p className="m-0 mt-1 text-sm leading-5 text-glaze-n600">{subtitle}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeIncident && (
            <SegmentedControl<IncidentSeverity>
              size="sm"
              aria-label="切换故障严重等级"
              value={activeIncident.severity}
              onValueChange={handleSeverityChange}
              options={[
                { value: 'P0', label: 'P0' },
                { value: 'P1', label: 'P1' },
                { value: 'P2', label: 'P2' },
              ]}
            />
          )}
          <Button
            size="sm"
            variant="secondary"
            disabled={!activeIncident || activeIncident.lifecycle !== 'triggered'}
            onClick={handleAcknowledge}
          >
            <ShieldWarningIcon size={14} weight="bold" />
            <span>确认响应</span>
          </Button>
          <Button
            size="sm"
            variant="primary"
            disabled={!activeIncident || activeIncident.lifecycle === 'resolved'}
            onClick={handleResolve}
          >
            <CheckCircleIcon size={14} weight="bold" />
            <span>标记恢复</span>
          </Button>
        </div>
      </div>

      {activeIncident && (
        <Tile size="f" tone="white" className="gap-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <SirenIcon size={18} weight="duotone" className="shrink-0 text-glaze-coral-500" />
              <span className="font-glaze-mono text-sm font-semibold text-glaze-n600">
                {activeIncident.id}
              </span>
              <HueTag hue={SEVERITY_META[activeIncident.severity].hue} size="xs">
                {SEVERITY_META[activeIncident.severity].label}
              </HueTag>
              <span className="truncate font-glaze-display text-base font-semibold text-glaze-n900">
                {activeIncident.title}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="切换当前指挥故障">
              {incidents.map((item) => {
                const selected = item.id === activeIncident.id
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      'cursor-pointer rounded-full px-3 py-1 font-glaze-mono text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                      selected
                        ? 'bg-glaze-inverse text-glaze-on-inverse'
                        : 'bg-glaze-n50 text-glaze-n700 hover:bg-glaze-n100',
                    )}
                  >
                    {item.id}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-inner bg-glaze-n25 px-4 py-3">
            <div className="min-w-0 flex-1">
              <p className="m-0 text-sm leading-5 text-glaze-n800">{activeIncident.summary}</p>
              <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-glaze-n500">
                <span>影响服务：{activeIncident.service}</span>
                <span>触发时间：{activeIncident.time}</span>
              </div>
            </div>
            <Button size="sm" variant="danger" onClick={handlePage}>
              <BellRingingIcon size={14} weight="bold" />
              <span>升级呼叫</span>
            </Button>
          </div>
        </Tile>
      )}

      <Grid>
        <StatusCard
          size="s"
          label="当前告警等级"
          statusText={statusCardConfig.statusText}
          description={statusCardConfig.description}
          status={statusCardConfig.status}
          tone={statusCardConfig.tone}
        />

        <OnCallCard
          size="w"
          tone="white"
          team={onCall.team}
          scheduleName={onCall.scheduleName}
          primary={{
            ...onCall.primary,
            status: openCount > 0 ? 'warning' : 'normal',
          }}
          secondary={onCall.secondary}
          handoffIn={onCall.handoffIn}
          onPage={() => handlePage()}
        />

        <SslCertExpiryCard
          size="s"
          tone="white"
          domain={sslCert.domain}
          issuer={sslCert.issuer}
          daysLeft={sslCert.daysLeft}
          totalDays={sslCert.totalDays}
          expiresAt={sslCert.expiresAt}
          autoRenew={sslCert.autoRenew}
        />

        <IncidentLogCard
          size="l"
          tone="white"
          title="故障记录"
          range="近 24 小时"
          incidents={logCardItems}
        />

        <LiveLogCard
          size="l"
          tone="ink"
          title="实时诊断日志"
          service={activeIncident?.service ?? 'edge-gateway-cn'}
          entries={logs}
          onClear={() => {
            if (!setLogs([], detailsFor())) return
            toast({ title: '诊断日志已清空', status: 'info' })
          }}
        />
      </Grid>
    </section>
  )
}
