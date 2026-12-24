import * as React from 'react'
import { ChartBarIcon, GitBranchIcon, GraphIcon, SirenIcon } from '@phosphor-icons/react'
import { DevOpsReleaseGateBlock } from '@/components/blocks/devops-release-gate-block'
import { OpsCicdConsoleBlock } from '@/components/blocks/ops-cicd-console-block'
import { OpsIncidentCommandBlock } from '@/components/blocks/ops-incident-command-block'
import { TopologyHealthPanelBlock } from '@/components/blocks/topology-health-panel-block'
import { CodeDeployCard } from '@/components/cards/code-deploy-card'
import { CommandPaletteBarCard } from '@/components/cards/command-palette-bar-card'
import { ContactListCard } from '@/components/cards/contact-list-card'
import { DiskPartitionsCard } from '@/components/cards/disk-partitions-card'
import { GaugeCard } from '@/components/cards/gauge-card'
import { IncidentLogCard } from '@/components/cards/incident-log-card'
import { LineTrendCard } from '@/components/cards/line-trend-card'
import { LiveLogCard, type LiveLogEntry } from '@/components/cards/live-log-card'
import { MultiRadarCompareCard } from '@/components/cards/multi-radar-compare-card'
import { OnCallCard } from '@/components/cards/on-call-card'
import { ProgressCard } from '@/components/cards/progress-card'
import { ReleaseChangelogCard } from '@/components/cards/release-changelog-card'
import { ResourceAllocationCard } from '@/components/cards/resource-allocation-card'
import { ScatterBubbleCard } from '@/components/cards/scatter-bubble-card'
import { ServerRackCard } from '@/components/cards/server-rack-card'
import { ServerResourceCard } from '@/components/cards/server-resource-card'
import { ServiceStatusMatrixCard } from '@/components/cards/service-status-matrix-card'
import { SslCertExpiryCard } from '@/components/cards/ssl-cert-expiry-card'
import { UptimeStripCard } from '@/components/cards/uptime-strip-card'
import { Button } from '@/components/ui/button'
import { Grid } from '@/components/ui/grid'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusPill } from '@/components/ui/status-pill'
import { useToast } from '@/components/ui/toast'

type CloudOpsView = 'overview' | 'incidents' | 'release' | 'topology'

const OK_30: ('ok' | 'warn' | 'down')[] = Array.from({ length: 30 }, (_, i) =>
  i === 17 ? 'warn' : 'ok',
)

const INITIAL_CLUSTER_LOGS: LiveLogEntry[] = [
  {
    id: 'cl-1',
    time: '14:32:08.114',
    level: 'info',
    source: 'ingress-sh',
    message: 'HTTP/3 QUIC reload completed in 38ms, 0 dropped conns',
  },
  {
    id: 'cl-2',
    time: '14:32:14.502',
    level: 'warn',
    source: 'queue-pool',
    message: 'worker-04 CPU 84%, HPA scaling replicas 8 -> 10',
  },
  {
    id: 'cl-3',
    time: '14:32:19.865',
    level: 'info',
    source: 'pg-primary',
    message: 'WAL archive segment 00000004000001A2 synced to object store',
  },
  {
    id: 'cl-4',
    time: '14:32:26.031',
    level: 'error',
    source: 'cdn-edge-sg',
    message: 'origin probe timeout 10.24.6.18:8443 retry=1 recovered=true',
  },
  {
    id: 'cl-5',
    time: '14:32:31.418',
    level: 'info',
    source: 'cert-manager',
    message: 'certificate api.yunfan.cloud verified, 42 days remaining',
  },
]

export function CloudOpsDemoPage() {
  const toast = useToast()
  const [view, setView] = React.useState<CloudOpsView>('overview')
  const [clusterLogs, setClusterLogs] = React.useState<LiveLogEntry[]>(INITIAL_CLUSTER_LOGS)

  return (
    <div className="glaze-accent-mint flex flex-col gap-8">
      <header className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-glaze-n900">
              生产集群监控
            </h1>
            <p className="m-0 text-sm text-glaze-n600">
              华东 / 华北 / 新加坡 · 142 个 Pod 运行正常 · P99 延迟 18ms
            </p>
          </div>

          <div className="flex items-center gap-3">
            <StatusPill status="normal">SLA 99.98%</StatusPill>
            <Button
              variant="primary"
              onClick={() => toast({ title: '巡检已开始', description: '18 个接入点', status: 'info' })}
            >
              开始巡检
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto pb-0.5">
          <SegmentedControl<CloudOpsView>
            size="sm"
            aria-label="切换运维视图"
            value={view}
            onValueChange={setView}
            options={[
              { value: 'overview', label: '集群总览', icon: <ChartBarIcon size={14} weight="bold" /> },
              { value: 'incidents', label: '故障指挥', icon: <SirenIcon size={14} weight="bold" /> },
              { value: 'release', label: '发布与流水线', icon: <GitBranchIcon size={14} weight="bold" /> },
              { value: 'topology', label: '服务拓扑', icon: <GraphIcon size={14} weight="bold" /> },
            ]}
          />
        </div>
      </header>

      {view === 'overview' && (
        <Grid>
          <UptimeStripCard
            tone="white"
            service="API 网关"
            uptimePct="99.98%"
            days={OK_30}
          />
          <ServerResourceCard
            tone="white"
            nodeName="k8s-prod-sh-01"
            description="主控节点 · 16 核 · 64 GB"
            status={<StatusPill status="normal" size="sm">运行中</StatusPill>}
            metrics={[
              { label: 'CPU', value: 41, detail: '6.6 / 16 核' },
              { label: '内存', value: 66, detail: '42.2 / 64 GB' },
              { label: '磁盘', value: 52, detail: '520 GB / 1 TB' },
            ]}
          />

          <GaugeCard
            tone="accent"
            label="边缘网关吞吐"
            subLabel="4.8 / 10 Gbps"
            percent={48}
            description="峰值上限 10 Gbps"
          />
          <ProgressCard
            tone="white"
            label="对象存储流量包"
            used={6420}
            total={10000}
            unit="GB"
            description="距下月重置还有 3 天"
          />
          <CodeDeployCard
            tone="white"
            className="justify-start gap-4"
            repo="core-gateway-rs"
            branch="main"
            commit="9c41f0b"
            duration="38s"
            status="normal"
            statusLabel="灰度 100%"
          />
          <OnCallCard
            tone="accent"
            team="核心 SRE 值班"
            scheduleName="华东主备轮值"
            primary={{
              name: '陆远',
              role: '主值班 · 网关与存储链路',
              initials: '陆',
              hue: 'accent',
              status: 'normal',
            }}
            secondary={{
              name: '沈清',
              initials: '沈',
              hue: 'accent',
            }}
            handoffIn="5 小时后交班"
            onPage={() =>
              toast({
                title: '已呼叫主值班 陆远',
                description: '核心 SRE 值班 · 预计 3 分钟内响应',
                status: 'warning',
              })
            }
          />

          <ServerRackCard
            tone="ink"
            rackName="上海可用区 A · 物理宿主机"
            blades={[
              { id: 'SH-A-01', role: 'Ingress 网关', load: 42, status: 'normal', temp: '46°C' },
              { id: 'SH-A-02', role: 'Postgres 主库', load: 68, status: 'normal', temp: '54°C' },
              { id: 'SH-A-03', role: 'Redis 集群', load: 35, status: 'normal', temp: '41°C' },
              { id: 'SH-A-04', role: 'Worker 计算池', load: 84, status: 'warning', temp: '65°C' },
              { id: 'SH-A-05', role: '日志与追踪', load: 57, status: 'normal', temp: '49°C' },
              { id: 'SH-A-06', role: '备份与归档', load: 23, status: 'normal', temp: '38°C' },
            ]}
          />

          <IncidentLogCard
            tone="white"
            title="告警记录"
            range="近 24 小时"
            incidents={[
              { id: 'INC-409', title: '亚太边缘缓存命中率短暂下降', service: 'CDN Edge', status: 'warning', statusLabel: '已自愈', time: '28 分钟前' },
              { id: 'INC-408', title: 'Worker-04 CPU 触发弹性扩容', service: 'Queue Pool', status: 'info', statusLabel: '扩容完成', time: '2 小时前' },
              { id: 'INC-407', title: '定时全量备份校验通过', service: 'PG Primary', status: 'normal', statusLabel: '健康', time: '6 小时前' },
              { id: 'INC-406', title: '证书自动续签完成 (365 天)', service: 'TLS Ingress', status: 'normal', statusLabel: '健康', time: '14 小时前' },
            ]}
          />

          <DiskPartitionsCard
            tone="white"
            title="存储卷用量"
            volumes={[
              { name: 'pg-data-primary', usedGb: 780, totalGb: 1024, mount: '/var/lib/pg' },
              { name: 'clickhouse-logs', usedGb: 1620, totalGb: 2048, mount: '/data/ch' },
              { name: 'minio-artifacts', usedGb: 410, totalGb: 1024, mount: '/data/s3' },
              { name: 'prometheus-tsdb', usedGb: 185, totalGb: 512, mount: '/data/tsdb' },
            ]}
          />

          <ContactListCard
            tone="white"
            title="今日值班"
            contacts={[
              { name: '陆远', role: '主值班 · SRE', initials: '陆', hue: 'accent', status: 'normal' },
              { name: '沈清', role: '备值班 · DBA', initials: '沈', hue: 'accent', status: 'normal' },
              { name: '高翔', role: '网络与安全', initials: '高', hue: 'accent', status: 'info' },
              { name: '许诺', role: '发布协调人', initials: '许', hue: 'accent', status: 'disabled' },
            ]}
          />

          <SslCertExpiryCard
            size="w"
            tone="white"
            domain="api.yunfan.cloud"
            issuer="DigiCert Global G2"
            daysLeft={42}
            totalDays={90}
            expiresAt="2027-01-31"
            autoRenew
          />

          <MultiRadarCompareCard
            tone="white"
            title="稳定性评分"
            subtitle="综合得分 94.2 / 100"
            angleKey="label"
            data={[
              { label: '可用性', current: 98, baseline: 90 },
              { label: '低延迟', current: 92, baseline: 82 },
              { label: '弹性伸缩', current: 88, baseline: 76 },
              { label: '安全合规', current: 96, baseline: 88 },
              { label: '成本效率', current: 85, baseline: 79 },
              { label: '可观测性', current: 95, baseline: 84 },
            ]}
            series={[
              { dataKey: 'current', label: '生产集群' },
              { dataKey: 'baseline', label: '行业基准' },
            ]}
          />

          <ScatterBubbleCard
            tone="white"
            title="节点延迟与吞吐"
            subtitle="气泡大小：并发连接数"
            badge="实时"
            badgeHue="accent"
            xKey="latency"
            yKey="qps"
            zKey="conns"
            xLabel="延迟"
            yLabel="吞吐"
            xUnit="ms"
            yUnit=" req/s"
            series={[
              {
                name: '生产节点',
                data: [
                  { latency: 12, qps: 1850, conns: 210 },
                  { latency: 16, qps: 2620, conns: 290 },
                  { latency: 21, qps: 3340, conns: 340 },
                  { latency: 25, qps: 4100, conns: 390 },
                ],
              },
              {
                name: '金丝雀节点',
                data: [
                  { latency: 10, qps: 2100, conns: 240 },
                  { latency: 14, qps: 3050, conns: 320 },
                  { latency: 18, qps: 4320, conns: 410 },
                ],
              },
            ]}
          />

          <LiveLogCard
            tone="ink"
            size="l"
            title="集群实时日志"
            service="k8s-prod-sh-01"
            entries={clusterLogs}
            onClear={() => {
              setClusterLogs([])
              toast({ title: '集群日志已清空', status: 'info' })
            }}
          />

          <LineTrendCard
            tone="accent"
            title="网关 P99 延迟"
            currentValue="18 ms"
            targetValue={25}
            targetLabel="SLA 上限 25ms"
            status="normal"
            statusLabel="低于阈值"
            xKey="t"
            data={[
              { t: '08:00', p99: 16 },
              { t: '10:00', p99: 21 },
              { t: '12:00', p99: 23 },
              { t: '14:00', p99: 19 },
              { t: '16:00', p99: 17 },
              { t: '18:00', p99: 18 },
            ]}
            series={[{ dataKey: 'p99', label: 'P99 延迟', unit: 'ms' }]}
          />

          <LineTrendCard
            tone="white"
            title="网关 5xx 比例"
            currentValue="0.04%"
            targetValue={0.1}
            targetLabel="SLA 上限 0.1%"
            status="normal"
            statusLabel="低于阈值"
            xKey="t"
            data={[
              { t: '08:00', rate: 0.03 },
              { t: '10:00', rate: 0.05 },
              { t: '12:00', rate: 0.08 },
              { t: '14:00', rate: 0.06 },
              { t: '16:00', rate: 0.04 },
              { t: '18:00', rate: 0.04 },
            ]}
            series={[{ dataKey: 'rate', label: '5xx 比例', unit: '%' }]}
          />

          <ServiceStatusMatrixCard
            tone="white"
            title="服务状态"
            services={[
              { name: '认证服务', region: '多活', uptime: '100.0%', status: 'normal', bars: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
              { name: '实时推送', region: '华东/华北', uptime: '99.96%', status: 'normal', bars: [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1] },
              { name: '异步任务队列', region: '华东', uptime: '99.99%', status: 'normal', bars: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
              { name: '检索服务', region: '新加坡', uptime: '99.92%', status: 'normal', bars: [1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1] },
            ]}
          />

          <ResourceAllocationCard
            tone="white"
            title="算力成本分摊"
            teams={[
              { name: '核心交易', share: 38, hue: 'accent', members: ['陆', '陈'], quota: '128 vCPU' },
              { name: 'AI 推理', share: 28, hue: 'sky', members: ['周', '林'], quota: '8 × H100' },
              { name: '数据平台', share: 22, hue: 'lilac', members: ['吴', '沈'], quota: '96 vCPU' },
              { name: '基础运维', share: 12, hue: 'peach', members: ['高'], quota: '48 vCPU' },
            ]}
          />

          <ReleaseChangelogCard
            tone="white"
            releases={[
              {
                version: 'v4.12.0',
                date: '2026-11-26',
                hue: 'accent',
                title: '边缘网关零停机热重载',
                highlights: ['HTTP/3 QUIC 握手延迟降低 22%', '金丝雀发布自动回滚'],
              },
              {
                version: 'v4.11.4',
                date: '2026-11-18',
                hue: 'accent',
                title: '日志压缩与冷热分层',
                highlights: ['ClickHouse 存储占用下降 31%', 'Trace 关联检索降到秒级'],
              },
              {
                version: 'v4.11.0',
                date: '2026-11-09',
                hue: 'accent',
                title: '多区域故障演练自动化',
                highlights: ['新增延迟与丢包注入实验', '自动生成 SLO 影响报告'],
              },
            ]}
          />

          <CommandPaletteBarCard
            tone="accent"
            placeholder="搜索节点、告警 ID 或命令…"
            quickActions={[
              { label: '查看 Pod 日志', shortcut: '⌘L' },
              { label: '切换只读模式', shortcut: '⌘R' },
              { label: '回滚上一版', shortcut: '⌘Z' },
            ]}
            onAction={(label) => toast({ title: label, status: 'info' })}
          />
        </Grid>
      )}

      {view === 'incidents' && (
        <OpsIncidentCommandBlock
          title="故障指挥中心"
          subtitle="华东 / 华北 / 新加坡 · 实时告警联动"
        />
      )}

      {view === 'release' && (
        <div className="flex flex-col gap-8">
          <DevOpsReleaseGateBlock
            title="灰度发布卡点"
            subtitle="core-gateway-rs · 生产集群放量窗口"
          />
          <OpsCicdConsoleBlock
            title="CI/CD 流水线"
            subtitle="主干构建与容器发布记录"
          />
        </div>
      )}

      {view === 'topology' && (
        <TopologyHealthPanelBlock
          title="服务调用拓扑"
          subtitle="边缘网关、鉴权、核心 API 与数据层状态"
        />
      )}
    </div>
  )
}
