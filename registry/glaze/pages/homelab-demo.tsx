import * as React from 'react'
import {
  ArrowsClockwiseIcon,
  BroadcastIcon,
  HardDrivesIcon,
  HouseIcon,
  PlusIcon,
  TerminalWindowIcon,
  WifiHighIcon,
} from '@phosphor-icons/react'
import ActivityIcon from 'kubai-icons-react/icons/activity'
import DatabaseIcon from 'kubai-icons-react/icons/database'
import FilmIcon from 'kubai-icons-react/icons/film'
import HardDriveIcon from 'kubai-icons-react/icons/hard-drive'
import HomeIcon from 'kubai-icons-react/icons/home'
import ImagesIcon from 'kubai-icons-react/icons/images'
import NetworkIcon from 'kubai-icons-react/icons/network'
import RouterIcon from 'kubai-icons-react/icons/router'
import ServerIcon from 'kubai-icons-react/icons/server'
import ShieldIcon from 'kubai-icons-react/icons/shield'
import { AppLauncherCard } from '@/components/cards/app-launcher-card'
import { AreaTrendCard } from '@/components/cards/area-trend-card'
import { BarListCard } from '@/components/cards/bar-list-card'
import { DiskTempCard } from '@/components/cards/disk-temp-card'
import { DistributionBarCard } from '@/components/cards/distribution-bar-card'
import { DotMatrixCard } from '@/components/cards/dot-matrix-card'
import { GaugeCard } from '@/components/cards/gauge-card'
import { HierarchyCard } from '@/components/cards/hierarchy-card'
import { HoldActionCard } from '@/components/cards/hold-action-card'
import { JsonInspectorCard } from '@/components/cards/json-inspector-card'
import { LiveLogCard, type LiveLogEntry } from '@/components/cards/live-log-card'
import { MetricCard } from '@/components/cards/metric-card'
import { ProgressCard } from '@/components/cards/progress-card'
import { QuickEntryCard } from '@/components/cards/quick-entry-card'
import { ServerRackCard } from '@/components/cards/server-rack-card'
import { SignalStrengthCard } from '@/components/cards/signal-strength-card'
import { SslCertExpiryCard } from '@/components/cards/ssl-cert-expiry-card'
import { StatusCard } from '@/components/cards/status-card'
import { SwitchCard } from '@/components/cards/switch-card'
import { TreemapCard } from '@/components/cards/treemap-card'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Field, FieldLabel } from '@/components/ui/field'
import { Grid } from '@/components/ui/grid'
import { Input } from '@/components/ui/input'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { StatusPill } from '@/components/ui/status-pill'
import { useToast } from '@/components/ui/toast'
import { HUE_PALETTES, type Hue } from '@/lib/tokens'

const HUE_OPTIONS: { value: Hue; label: string }[] = [
  { value: 'sky', label: '天蓝' },
  { value: 'mint', label: '薄荷' },
  { value: 'peach', label: '杏桃' },
  { value: 'lilac', label: '丁香' },
  { value: 'aqua', label: '湖水' },
  { value: 'periwinkle', label: '长春花' },
]

const NAS_STORAGE_NODES = [
  { name: '4K 影音库', size: 4.8, hue: 'accent' as const },
  { name: 'Immich 原图', size: 2.6, hue: 'accent' as const },
  { name: 'Time Machine', size: 1.9, hue: 'accent' as const },
  { name: '容器与虚拟机', size: 1.2, hue: 'accent' as const },
  { name: '监控录像', size: 0.9, hue: 'accent' as const },
]

const INITIAL_DOCKER_LOGS: LiveLogEntry[] = [
  {
    id: 'dk-1',
    time: '21:14:02.184',
    level: 'info',
    source: 'immich-ml',
    message: 'indexed 148 new assets on Intel QSV in 2.4s',
  },
  {
    id: 'dk-2',
    time: '21:14:11.620',
    level: 'info',
    source: 'caddy-proxy',
    message: 'TLS handshake ok host=photos.home.lab proto=HTTP/3',
  },
  {
    id: 'dk-3',
    time: '21:14:19.045',
    level: 'warn',
    source: 'jellyfin',
    message: 'transcode buffer low on stream #2, boosting QSV clock',
  },
  {
    id: 'dk-4',
    time: '21:14:27.319',
    level: 'info',
    source: 'adguard',
    message: 'blocked 12,480 tracker queries today (24.6% hit ratio)',
  },
  {
    id: 'dk-5',
    time: '21:14:35.802',
    level: 'error',
    source: 'watchtower',
    message: 'ghcr.io rate limit retry in 30s for container grafana',
  },
]

const CLUSTER_CONFIG = {
  cluster: 'homelab-pve',
  quorum: { expectedVotes: 3, onlineNodes: 3, status: 'quorate' },
  network: { subnet: '10.10.0.0/16', vlans: [10, 20, 30, 40], tailscaleExit: true },
  reverseProxy: {
    engine: 'Caddy v2.9',
    wildcardDomain: '*.home.lab',
    acmeAutoRenew: true,
  },
  storage: { pool: 'ds920-raid6', capacityTB: 16, usedTB: 11.4, nfsMount: '10.10.10.20:/volume1' },
}

export function HomelabDemoPage() {
  const toast = useToast()
  const [autoBackup, setAutoBackup] = React.useState(true)
  const [dnsGuard, setDnsGuard] = React.useState(true)
  const [dockerLogs, setDockerLogs] = React.useState<LiveLogEntry[]>(INITIAL_DOCKER_LOGS)
  const [addOpen, setAddOpen] = React.useState(false)
  const [newName, setNewName] = React.useState('')
  const [newUrl, setNewUrl] = React.useState('http://10.10.10.')
  const [newHue, setNewHue] = React.useState<Hue>('aqua')

  const [services, setServices] = React.useState<
    { id: string; name: string; icon: React.ReactNode; hue: Hue; count?: number; url: string }[]
  >([
    { id: 'dsm', name: '群晖 NAS', icon: <HardDriveIcon />, hue: 'accent', url: '10.10.10.20:5000' },
    { id: 'owrt', name: 'OpenWrt', icon: <RouterIcon />, hue: 'accent', url: '10.10.10.1' },
    { id: 'graf', name: 'Grafana', icon: <ActivityIcon />, hue: 'accent', count: 1, url: '10.10.10.32:3000' },
    { id: 'ha', name: '智能家居', icon: <HomeIcon />, hue: 'accent', url: '10.10.10.35:8123' },
    { id: 'immich', name: '家庭相册', icon: <ImagesIcon />, hue: 'accent', url: '10.10.10.20:2283' },
    { id: 'jelly', name: '影音库', icon: <FilmIcon />, hue: 'accent', url: '10.10.10.20:8096' },
    { id: 'pve', name: 'Proxmox', icon: <ServerIcon />, hue: 'accent', url: '10.10.10.10:8006' },
    { id: 'adg', name: 'AdGuard', icon: <ShieldIcon />, hue: 'accent', url: '10.10.10.1:3001' },
  ])

  const handleAddService = (e: React.SubmitEvent) => {
    e.preventDefault()
    if (!newName.trim()) return
    const item = {
      id: String(Date.now()),
      name: newName.trim(),
      icon: newName.trim().slice(0, 1),
      hue: newHue,
      url: newUrl.trim() || '10.10.10.50',
    }
    setServices((prev) => [item, ...prev.slice(0, 7)])
    setNewName('')
    setAddOpen(false)
    toast({
      title: `已添加 ${item.name}`,
      description: item.url,
      status: 'normal',
    })
  }

  return (
    <div className="glaze-accent-aqua flex flex-col gap-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-2">
          <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-glaze-n900">
            晚上好，内网一切正常
          </h1>
          <p className="m-0 text-base text-glaze-n700">
            3 台物理主机 · 14 个在线容器 · 今日广告拦截 12,480 次
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <StatusPill status="normal">WAN 1000M 已连通</StatusPill>
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger
              render={
                <Button variant="primary">
                  <PlusIcon size={16} weight="bold" />
                  添加服务
                </Button>
              }
            />
            <DialogContent>
              <DialogHeader>
                <DialogTitle>添加服务</DialogTitle>
              </DialogHeader>
              <DialogBody>
                <form id="add-service-form" onSubmit={handleAddService} className="flex flex-col gap-4">
                  <Field>
                    <FieldLabel>服务名称</FieldLabel>
                    <Input
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="例如：青龙面板 / Alist"
                      required
                    />
                  </Field>
                  <Field>
                    <FieldLabel>内网地址</FieldLabel>
                    <Input value={newUrl} onChange={(e) => setNewUrl(e.target.value)} />
                  </Field>
                  <Field>
                    <FieldLabel>图标颜色</FieldLabel>
                    <Select
                      items={HUE_OPTIONS}
                      value={newHue}
                      onValueChange={(v) => v && setNewHue(v)}
                    >
                      <SelectTrigger aria-label="颜色">
                        <SelectValue placeholder="请选择" />
                      </SelectTrigger>
                      <SelectContent>
                        {HUE_OPTIONS.map((o) => (
                          <SelectItem key={o.value} value={o.value}>
                            {o.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </form>
              </DialogBody>
              <DialogFooter>
                <DialogClose render={<Button variant="secondary">取消</Button>} />
                <Button variant="primary" type="submit" form="add-service-form">
                  添加
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Menu>
            <MenuTrigger render={<Button variant="secondary">快捷操作</Button>} />
            <MenuContent align="end">
              <MenuItem
                onClick={() => toast({ title: '测速完成', description: '平均内网延迟 1.2ms', status: 'normal' })}
              >
                <ArrowsClockwiseIcon size={14} />
                重新测速
              </MenuItem>
              <MenuItem
                onClick={() => toast({ title: '终端已连接', description: 'root@pve-node-01', status: 'info' })}
              >
                <TerminalWindowIcon size={14} />
                打开终端
              </MenuItem>
            </MenuContent>
          </Menu>
        </div>
      </header>

      <Grid>
        <StatusCard
          tone="white"
          label="网络状态"
          statusText="全部在线"
          status="normal"
          description="14 / 14 服务正常 · 无告警"
          animated
        />
        <MetricCard
          tone="accent"
          label="当前下行带宽"
          value="312"
          unit="Mbps"
          icon={<WifiHighIcon size={18} weight="bold" />}
        />
        <GaugeCard
          tone="accent"
          label="PVE 宿主 CPU"
          percent={28}
          description="Intel N100 · 44°C"
        />
        <ProgressCard
          tone="white"
          label="群晖 RAID 空间"
          percent={71}
          description="已用 11.4 TB / 共 16 TB"
        />

        <AppLauncherCard
          tone="white"
          title="常用服务"
          summary={`${services.length} 个`}
          apps={services.map((s) => ({
            ...s,
            onClick: () =>
              toast({ title: `正在打开 ${s.name}`, description: s.url, status: 'info' }),
          }))}
        />
        <AreaTrendCard
          tone="white"
          title="24 小时流量趋势"
          summary="峰值 340 Mbps · +14%"
          points={[120, 145, 190, 160, 220, 280, 240, 310, 290, 340, 295, 312]}
          axisLabels={['00:00', '06:00', '12:00', '18:00', '24:00']}
        />

        <ServerRackCard
          tone="aqua-dark"
          rackName="核心机柜"
          blades={[
            { id: 'NODE-01', role: 'Proxmox 主机', load: 32, status: 'normal', temp: '44°C' },
            { id: 'NODE-02', role: 'DS920+ NAS', load: 58, status: 'normal', temp: '39°C' },
            { id: 'NODE-03', role: 'OpenWrt 软路由', load: 18, status: 'normal', temp: '36°C' },
            { id: 'NODE-04', role: 'AI 推理节点', load: 86, status: 'warning', temp: '67°C' },
          ]}
        />

        <BarListCard
          tone="white"
          label="容器内存排行"
          bigValue="10.3"
          bigUnit="GB"
          subtitle="共 32 GB"
          items={[
            { label: 'Immich 相册', value: '3.8 GB', percent: 76 },
            { label: 'Jellyfin 转码', value: '2.9 GB', percent: 58 },
            { label: 'Home Assistant', value: '1.6 GB', percent: 34 },
            { label: 'Grafana + Prom', value: '1.4 GB', percent: 28 },
            { label: 'AdGuard Home', value: '0.6 GB', percent: 14 },
          ]}
        />

        <SwitchCard
          tone="white"
          title="夜间快照备份"
          description={autoBackup ? '每日 03:00 自动执行' : '已暂停'}
          checked={autoBackup}
          onCheckedChange={setAutoBackup}
          icon={<DatabaseIcon />}
          iconHue="accent"
        />
        <SwitchCard
          tone="white"
          title="DNS 广告过滤"
          description={dnsGuard ? '拦截率 24.6%' : '已关闭'}
          checked={dnsGuard}
          onCheckedChange={setDnsGuard}
          icon={<ShieldIcon />}
          iconHue="accent"
        />

        <SignalStrengthCard
          tone="white"
          ssid="Home-6G-Mesh"
          bars={4}
          latency="1.1 ms"
          band="Wi-Fi 6E · 160MHz"
        />
        <DiskTempCard
          tone="white"
          label="NVMe 缓存温度"
          tempC={46}
          maxC={75}
          device="Samsung 990 Pro"
        />

        <DotMatrixCard
          tone="white"
          label="容器状态"
          subLabel="23 / 24 运行"
          total={24}
          active={23}
        />
        <QuickEntryCard
          tone="accent"
          title="查看 VLAN 拓扑"
          subtitle="4 个子网"
          icon={<NetworkIcon />}
          onClick={() => toast({ title: 'VLAN 拓扑正常', description: '4 个子网路由表无冲突', status: 'normal' })}
        />
        <SslCertExpiryCard
          tone="white"
          size="s"
          domain="*.home.lab"
          issuer="Let’s Encrypt E6"
          daysLeft={64}
          totalDays={90}
          expiresAt="2027-02-22"
          autoRenew
        />
        <HoldActionCard
          tone="white"
          size="s"
          title="节点安全重启"
          description="先迁移运行中容器，再重启 pve-node-01"
          actionLabel="长按重启"
          holdingLabel="继续按住确认…"
          confirmedLabel="已下发重启"
          duration={1400}
          variant="danger"
          onConfirm={() =>
            toast({
              title: '已下发 pve-node-01 安全重启',
              description: '运行中容器正在热迁移至 NODE-02',
              status: 'warning',
            })
          }
        />

        <TreemapCard
          size="l"
          tone="white"
          title="NAS 存储分布"
          subtitle="群晖 DS920+ · RAID 6"
          total="11.4 / 16 TB"
          data={NAS_STORAGE_NODES}
          valueFormatter={(value) => `${value} TB`}
        />

        <LiveLogCard
          size="l"
          tone="ink"
          title="容器实时日志"
          service="dockerd · pve-node-01"
          entries={dockerLogs}
          onClear={() => {
            setDockerLogs([])
            toast({ title: '容器日志已清空', status: 'info' })
          }}
        />

        <DistributionBarCard
          tone="white"
          title="今日流量分布"
          total="184.2"
          unit="GB"
          summary="近 24 小时"
          segments={[
            { name: '群晖 NAS', percent: 41, amount: '76 GB', color: HUE_PALETTES.accent[700] },
            { name: 'Jellyfin', percent: 26, amount: '48 GB', color: HUE_PALETTES.accent[500] },
            { name: 'Immich', percent: 17, amount: '32 GB', color: HUE_PALETTES.accent[300] },
            { name: 'AI 节点', percent: 10, amount: '18 GB', color: 'var(--glaze-n400)' },
            { name: '其他设备', percent: 6, amount: '10 GB', color: 'var(--glaze-n300)' },
          ]}
        />

        <JsonInspectorCard
          size="f"
          tone="white"
          title="集群配置"
          subtitle="/etc/pve/corosync.conf · 3 节点在线"
          badge="JSON"
          rootName="homelab"
          data={CLUSTER_CONFIG}
          defaultExpandDepth={2}
        />

        <HierarchyCard
          tone="white"
          rootTitle="HomeLab Core"
          rootSubtitle="10.10.0.0/16 · 3 台主机"
          rootIcon={<HouseIcon size={18} />}
          groups={[
            {
              mark: <BroadcastIcon size={16} />,
              hue: 'accent',
              name: '基础设施',
              meta: 'VLAN 10',
              status: 'normal',
              statusLabel: '在线',
              children: [
                { name: 'OpenWrt 主路由', tag: 'GW', tagHue: 'accent', meta: '10.10.10.1', status: 'normal' },
                { name: 'AdGuard DNS', tag: 'DNS', tagHue: 'accent', meta: '拦截 1.2w/日', status: 'normal' },
              ],
            },
            {
              mark: <HardDrivesIcon size={16} />,
              hue: 'lilac',
              name: '存储与影音',
              meta: 'VLAN 20',
              status: 'normal',
              statusLabel: '运行中',
              children: [
                { name: '群晖 DS920+', tag: 'NAS', tagHue: 'lilac', meta: '71% 已用', status: 'normal' },
                { name: 'Jellyfin 4K', tag: 'Media', tagHue: 'lilac', meta: '2 路硬解中', status: 'normal' },
              ],
            },
            {
              mark: <HouseIcon size={16} />,
              hue: 'peach',
              name: '物联网',
              meta: 'VLAN 30',
              status: 'normal',
              statusLabel: '62 台',
              children: [
                { name: 'Home Assistant', tag: 'IoT', tagHue: 'peach', meta: '延迟 8ms', status: 'normal' },
                { name: 'Zigbee2MQTT', tag: 'Mesh', tagHue: 'peach', meta: '网关在线', status: 'normal' },
              ],
            },
          ]}
        />
      </Grid>
    </div>
  )
}
