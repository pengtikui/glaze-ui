import * as React from 'react'
import {
  ArrowCounterClockwise,
  Graph,
  Lightning,
  PlugsConnected,
  Pulse,
  ShareNetwork,
  WarningCircle,
} from '@phosphor-icons/react'
import HomeIcon from 'kubai-icons-react/icons/home'
import { DeviceControlStripCard } from '@/components/cards/device-control-strip-card'
import { DiskTempCard } from '@/components/cards/disk-temp-card'
import { PowerFlowCard } from '@/components/cards/power-flow-card'
import { SignalStrengthCard } from '@/components/cards/signal-strength-card'
import { SslCertExpiryCard } from '@/components/cards/ssl-cert-expiry-card'
import { Button } from '@/components/ui/button'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Grid } from '@/components/ui/grid'
import { HueTag } from '@/components/ui/hue-tag'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { StatusDot } from '@/components/ui/status-dot'
import { StatusPill } from '@/components/ui/status-pill'
import { useToast } from '@/components/ui/toast'
import { TopologyCanvas } from '@/components/ui/topology-canvas'
import {
  TopologyLegend,
  TopologyMinimap,
  TopologyToolbar,
  TopologyToolbarCollapseToggle,
  TopologyToolbarDirectionToggle,
  TopologyToolbarFlowToggle,
  TopologyToolbarGroup,
  TopologyToolbarSearch,
  TopologyToolbarSeparator,
  TopologyToolbarStatusFilter,
  TopologyToolbarZoom,
} from '@/components/ui/topology-controls'
import { TopologyInspector } from '@/components/ui/topology-inspector'
import type { Status } from '@/lib/tokens'
import {
  computeFaultImpact,
  summarizeTopologyStatus,
  type TopologyDirection,
  type TopologyFlowEdge,
  type TopologyFlowNode,
  type TopologySelection,
} from '@/lib/topology'

// ============================================================================
// View 1: Whole-home physical cabling and VLAN zoning topology
// ============================================================================

const HOME_PHYSICAL_NODES: TopologyFlowNode[] = [
  // VLAN / Room Groups (ELK auto-computes exact bounds & child coordinates)
  {
    id: 'home-grp-rack',
    type: 'topologyGroup',
    position: { x: 0, y: 0 },
    data: {
      label: 'VLAN 10 · 书房机柜',
      subtitle: '192.168.10.0/24 · 10GbE Fiber',
      kind: 'vlan',
      badge: 'VLAN 10',
      hue: 'accent',
      summary: '3 台万兆主机在线',
    },
  },
  {
    id: 'home-grp-media',
    type: 'topologyGroup',
    position: { x: 0, y: 0 },
    data: {
      label: 'VLAN 20 · 客厅影音',
      subtitle: '192.168.20.0/24 · 有线',
      kind: 'vlan',
      badge: 'VLAN 20',
      hue: 'lilac',
      summary: '2 台设备在线',
    },
  },
  {
    id: 'home-grp-wifi',
    type: 'topologyGroup',
    position: { x: 0, y: 0 },
    data: {
      label: 'VLAN 30 · 全屋 Wi-Fi',
      subtitle: '192.168.30.0/24 · 2.5G PoE++',
      kind: 'zone',
      badge: 'Wi-Fi 7',
      hue: 'sky',
      summary: '32 台终端在线',
    },
  },
  {
    id: 'home-grp-iot',
    type: 'topologyGroup',
    position: { x: 0, y: 0 },
    data: {
      label: 'VLAN 40 · 智能家居',
      subtitle: '192.168.40.0/24 · 单向 ACL 隔离',
      kind: 'vlan',
      badge: 'IoT 隔离',
      hue: 'lemon',
      summary: '42 传感器在线',
    },
  },

  // Dual Broadband Modems (Weak-Current Box)
  {
    id: 'home-isp-ct',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: {
      label: '电信 2000M 光猫（桥接）',
      subtitle: 'FTTR 2.5G 口 · 公网 IPv4 + IPv6',
      kind: 'internet',
      hue: 'accent',
      status: 'normal',
      badge: 'WAN1 主线',
      address: '218.82.xx.42 / /56',
      location: '入户弱电箱',
      layer: '宽带入户',
      description: '主线，光猫桥接，由软路由 PPPoE 拨号，有公网 IPv4 和 IPv6 /56 前缀。',
      metrics: [
        { label: '下行', value: '518 Mbps' },
        { label: '上行', value: '96 Mbps' },
        { label: '光衰', value: '-18.4 dBm' },
      ],
      series: [320, 380, 410, 460, 490, 540, 512, 488, 505, 530, 510, 518],
      seriesLabel: 'WAN1 实时下行',
      seriesUnit: ' Mbps',
      events: [
        { id: 'h1', time: '04:00:12', message: 'PPPoE 重拨完成，已更新 DDNS 域名解析', status: 'normal' },
      ],
    },
  },
  {
    id: 'home-isp-cu',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: {
      label: '联通 1000M 备线光猫',
      subtitle: '桥接 · 备线与访客分流',
      kind: 'internet',
      hue: 'accent',
      status: 'normal',
      badge: 'WAN2 热备',
      address: '112.64.xx.18',
      location: '入户弱电箱',
      layer: '备用宽带',
      description: '备线，主线断网时自动接管，平时走访客 Wi-Fi 和 BT 下载。',
      metrics: [
        { label: '下行', value: '42 Mbps' },
        { label: 'RTT', value: '13ms' },
      ],
      series: [24, 28, 35, 31, 44, 48, 39, 36, 41, 45, 40, 42],
      seriesLabel: 'WAN2 实时下行',
      seriesUnit: ' Mbps',
    },
  },

  // Main Soft Router
  {
    id: 'home-router',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: {
      label: '主软路由 · iKuai + OpenWrt',
      subtitle: '192.168.1.1 · N100 4×2.5G + 2×10G',
      kind: 'firewall',
      tone: 'ink',
      hue: 'accent',
      status: 'normal',
      badge: 'Tailscale + DNS',
      address: '192.168.1.1',
      location: '弱电箱 / 机柜 U1',
      layer: '网关',
      description: '双 WAN 分流、AdGuard Home 广告过滤、VLAN 间防火墙，以及 WireGuard / Tailscale 远程访问。',
      metrics: [
        { label: 'CPU', value: '16%' },
        { label: '温度', value: '44°C' },
        { label: '连接数', value: '8,420' },
      ],
      series: [14, 15, 17, 16, 19, 21, 18, 16, 15, 17, 16, 16],
      seriesLabel: '软路由 CPU 占用',
      seriesUnit: '%',
      events: [
        { id: 'h2', time: '14:10:02', message: 'AdGuard Home 今日已拦截广告/追踪请求 14,280 次', status: 'normal' },
        { id: 'h3', time: '12:42:18', message: 'Tailscale 子网路由正常 (192.168.10.0/24)', status: 'info' },
      ],
    },
  },

  // Core 10G + 2.5G PoE Switch
  {
    id: 'home-switch',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: {
      label: '核心交换机',
      subtitle: '192.168.10.2 · 4×10G SFP+ · 8×2.5G PoE',
      kind: 'switch',
      hue: 'accent',
      status: 'normal',
      badge: 'L2+ VLAN',
      address: '192.168.10.2',
      location: '书房机柜 U2',
      layer: '核心交换',
      description: '书房万兆设备互联，并给客厅、卧室 AP 提供 2.5G PoE++ 供电和回程。',
      metrics: [
        { label: '内网速率', value: '8.6 Gbps' },
        { label: 'PoE 功耗', value: '46 / 150W' },
      ],
      series: [4.2, 5.1, 6.4, 7.8, 9.2, 8.9, 7.4, 8.1, 8.8, 9.1, 8.3, 8.6],
      seriesLabel: '背板转发吞吐',
      seriesUnit: ' Gbps',
    },
  },

  // Group 1: Study 10GbE Rack (VLAN 10)
  {
    id: 'home-pve',
    type: 'topologyNode',
    parentId: 'home-grp-rack',
    position: { x: 0, y: 0 },
    data: {
      label: 'Proxmox VE 虚拟化主机',
      subtitle: '192.168.10.10 · 14 容器 / 4 VMs',
      kind: 'server',
      hue: 'accent',
      status: 'normal',
      badge: '10GbE 光纤',
      address: '192.168.10.10',
      location: '书房机柜 U3',
      layer: '计算主机',
      description: '运行 Home Assistant、Immich 照片库、Emby 影音转码、Vaultwarden 密码库与开发测试容器。',
      metrics: [
        { label: 'CPU', value: '34%' },
        { label: '内存', value: '48/64G' },
      ],
      series: [28, 30, 32, 35, 39, 36, 33, 31, 35, 37, 34, 34],
      seriesLabel: '宿主机 CPU',
      seriesUnit: '%',
    },
  },
  {
    id: 'home-nas',
    type: 'topologyNode',
    parentId: 'home-grp-rack',
    position: { x: 0, y: 0 },
    data: {
      label: '主存储 NAS · 64TB RAID6',
      subtitle: '192.168.10.20 · 双万兆聚合',
      kind: 'nas',
      hue: 'accent',
      status: 'warning',
      statusLabel: '3号盘偏热',
      badge: '2×10G LACP',
      address: '192.168.10.20',
      location: '书房机柜 U5',
      layer: '存储',
      description: '存放照片原图、4K 电影、Time Machine 备份和摄像头录像。',
      metrics: [
        { label: '已用容量', value: '72%' },
        { label: '盘温', value: '48°C', status: 'warning' },
      ],
      series: [42, 43, 44, 45, 46, 47, 47, 48, 48, 48, 47, 48],
      seriesLabel: '硬盘最高温度',
      seriesUnit: '°C',
      events: [
        { id: 'h4', time: '14:28:10', message: '正在执行每周 RAID 数据校验，3 号盘温度升至 48°C', status: 'warning' },
      ],
    },
  },
  {
    id: 'home-mac',
    type: 'topologyNode',
    parentId: 'home-grp-rack',
    position: { x: 0, y: 0 },
    data: {
      label: 'Mac Studio 书房工作站',
      subtitle: '192.168.10.35 · 10GbE 有线',
      kind: 'client',
      hue: 'accent',
      status: 'normal',
      badge: 'SMB 1.1GB/s',
      address: '192.168.10.35',
      location: '书房桌面',
      layer: '工作电脑',
      description: '万兆直连 NAS 剪辑 4K ProRes 素材，连接 PVE 上的开发环境。',
      metrics: [
        { label: 'SMB 读', value: '980 MB/s' },
        { label: '延迟', value: '0.2ms' },
      ],
    },
  },

  // Group 2: Living Room Media & Gaming (VLAN 20)
  {
    id: 'home-atv',
    type: 'topologyNode',
    parentId: 'home-grp-media',
    position: { x: 0, y: 0 },
    data: {
      label: 'Apple TV 4K · 家庭影院',
      subtitle: '192.168.20.12 · Infuse 直连',
      kind: 'client',
      hue: 'lilac',
      status: 'normal',
      badge: '4K HDR',
      address: '192.168.20.12',
      location: '客厅电视柜',
      layer: '影音播放',
      description: '千兆有线，挂载 NAS 共享播放 4K Dolby Vision 原盘。',
      metrics: [
        { label: '码率', value: '82 Mbps' },
        { label: '缓冲', value: '0 次' },
      ],
    },
  },
  {
    id: 'home-ps5',
    type: 'topologyNode',
    parentId: 'home-grp-media',
    position: { x: 0, y: 0 },
    data: {
      label: 'PS5 Pro · 游戏主机',
      subtitle: '192.168.20.18 · NAT Type 1',
      kind: 'client',
      hue: 'lilac',
      status: 'normal',
      badge: '2.5GbE',
      address: '192.168.20.18',
      location: '客厅电视柜',
      layer: '游戏主机',
      description: '走软路由的游戏加速策略和 Full-Cone NAT，联机延迟低于 28ms。',
      metrics: [
        { label: '联机 RTT', value: '24ms' },
        { label: '丢包', value: '0%' },
      ],
    },
  },

  // Group 3: Whole-Home Wi-Fi 7 Mesh (VLAN 30)
  {
    id: 'home-ap-living',
    type: 'topologyNode',
    parentId: 'home-grp-wifi',
    position: { x: 0, y: 0 },
    data: {
      label: '客厅主吸顶 AP · Wi-Fi 7',
      subtitle: '192.168.30.2 · 6GHz MLO',
      kind: 'ap',
      hue: 'sky',
      status: 'normal',
      badge: 'PoE++ 2.5G',
      address: '192.168.30.2',
      location: '客厅吊顶',
      layer: '无线接入',
      description: '覆盖客厅、餐厅和阳台，已开启 802.11k/v/r 漫游和访客 SSID 隔离。',
      metrics: [
        { label: '在线终端', value: '18 台' },
        { label: '协商速率', value: '2.8 Gbps' },
      ],
      series: [14, 15, 16, 17, 19, 18, 17, 18, 19, 18, 17, 18],
      seriesLabel: '连接终端数',
      seriesUnit: ' 台',
    },
  },
  {
    id: 'home-ap-bed',
    type: 'topologyNode',
    parentId: 'home-grp-wifi',
    position: { x: 0, y: 0 },
    data: {
      label: '主卧 / 次卧子 AP · Wi-Fi 7',
      subtitle: '192.168.30.3 · 有线 Mesh 回程',
      kind: 'ap',
      hue: 'sky',
      status: 'normal',
      badge: 'PoE++ 2.5G',
      address: '192.168.30.3',
      location: '主卧过道面板',
      layer: '无线接入',
      description: '2.5G 有线回程，覆盖主卧和次卧。',
      metrics: [
        { label: '在线终端', value: '14 台' },
        { label: '信道干扰', value: '4%' },
      ],
    },
  },

  // Group 4: Isolated Smart Home IoT (VLAN 40)
  {
    id: 'home-iot-hub',
    type: 'topologyNode',
    parentId: 'home-grp-iot',
    position: { x: 0, y: 0 },
    data: {
      label: 'Matter / Zigbee 网关',
      subtitle: '192.168.40.5 · PoE 有线',
      kind: 'iot',
      hue: 'lemon',
      status: 'normal',
      badge: '42 子设备',
      address: '192.168.40.5',
      location: '入户弱电箱',
      layer: '智能家居控制',
      description: '连接全屋灯光、窗帘、温湿度传感器和人体传感器，禁止访问 VLAN 10。',
      metrics: [
        { label: '在线率', value: '100%' },
        { label: '本地延迟', value: '11ms' },
      ],
    },
  },
  {
    id: 'home-nvr-cam',
    type: 'topologyNode',
    parentId: 'home-grp-iot',
    position: { x: 0, y: 0 },
    data: {
      label: '入户 / 阳台安防摄像头 ×4',
      subtitle: '192.168.40.21-24 · RTSP 禁外网',
      kind: 'iot',
      hue: 'lemon',
      status: 'normal',
      badge: '仅内网录像',
      address: '192.168.40.21/29',
      location: '玄关 / 阳台 / 车库',
      layer: '安防监控',
      description: '禁止访问外网，仅通过 RTSP 推流到 PVE 上的 Frigate，录像存到 NAS。',
      metrics: [
        { label: '总码流', value: '24 Mbps' },
        { label: '外网权限', value: '已阻断' },
      ],
    },
  },
]

const HOME_PHYSICAL_EDGES: TopologyFlowEdge[] = [
  {
    id: 'hpe-ct-rt',
    source: 'home-isp-ct',
    target: 'home-router',
    type: 'topologyEdge',
    data: { label: '2.5G PPPoE · 8ms', protocol: '2.5GbE WAN1', bandwidth: '518 Mbps', latency: '8.2ms', loss: '0.00%', utilization: 26, status: 'normal' },
  },
  {
    id: 'hpe-cu-rt',
    source: 'home-isp-cu',
    target: 'home-router',
    type: 'topologyEdge',
    data: { label: '1G 备线 · 13ms', protocol: '1GbE Failover', bandwidth: '42 Mbps', latency: '13.4ms', loss: '0.00%', utilization: 4, status: 'normal', dashed: true },
  },
  {
    id: 'hpe-rt-sw',
    source: 'home-router',
    target: 'home-switch',
    type: 'topologyEdge',
    data: { label: '10G SFP+ Trunk', protocol: '802.1Q VLAN Trunk', bandwidth: '1.2 Gbps', latency: '0.15ms', loss: '0.00%', utilization: 12, status: 'normal' },
  },
  {
    id: 'hpe-sw-pve',
    source: 'home-switch',
    target: 'home-pve',
    type: 'topologyEdge',
    data: { label: '10G 光纤 · 0.1ms', protocol: '10GbE SFP+', bandwidth: '2.4 Gbps', latency: '0.1ms', loss: '0.00%', utilization: 24, status: 'normal' },
  },
  {
    id: 'hpe-sw-nas',
    source: 'home-switch',
    target: 'home-nas',
    type: 'topologyEdge',
    data: { label: '20G LACP · 0.2ms', protocol: '2×10GbE LACP', bandwidth: '4.8 Gbps', latency: '0.2ms', loss: '0.00%', utilization: 24, status: 'normal' },
  },
  {
    id: 'hpe-sw-mac',
    source: 'home-switch',
    target: 'home-mac',
    type: 'topologyEdge',
    data: { label: '10GbE 桌面线', protocol: '10GBASE-T', bandwidth: '1.1 Gbps', latency: '0.2ms', loss: '0.00%', utilization: 11, status: 'normal' },
  },
  {
    id: 'hpe-sw-atv',
    source: 'home-switch',
    target: 'home-atv',
    type: 'topologyEdge',
    data: { label: '1GbE 影音口', protocol: 'VLAN 20 Access', bandwidth: '82 Mbps', latency: '0.4ms', loss: '0.00%', utilization: 8, status: 'normal' },
  },
  {
    id: 'hpe-sw-ps5',
    source: 'home-switch',
    target: 'home-ps5',
    type: 'topologyEdge',
    data: { label: '2.5GbE 游戏口', protocol: 'VLAN 20 QoS', bandwidth: '120 Mbps', latency: '0.3ms', loss: '0.00%', utilization: 5, status: 'normal' },
  },
  {
    id: 'hpe-sw-ap1',
    source: 'home-switch',
    target: 'home-ap-living',
    type: 'topologyEdge',
    data: { label: '2.5G PoE++ · 24W', protocol: '2.5GbE PoE++', bandwidth: '410 Mbps', latency: '0.5ms', loss: '0.00%', utilization: 16, status: 'normal' },
  },
  {
    id: 'hpe-sw-ap2',
    source: 'home-switch',
    target: 'home-ap-bed',
    type: 'topologyEdge',
    data: { label: '2.5G PoE++ · 22W', protocol: '2.5GbE PoE++', bandwidth: '260 Mbps', latency: '0.6ms', loss: '0.00%', utilization: 10, status: 'normal' },
  },
  {
    id: 'hpe-sw-iot',
    source: 'home-switch',
    target: 'home-iot-hub',
    type: 'topologyEdge',
    data: { label: '1G PoE · 隔离', protocol: 'VLAN 40 Isolated', bandwidth: '4 Mbps', latency: '0.9ms', loss: '0.00%', utilization: 1, status: 'normal' },
  },
  {
    id: 'hpe-sw-cam',
    source: 'home-switch',
    target: 'home-nvr-cam',
    type: 'topologyEdge',
    data: { label: 'RTSP · 24 Mbps', protocol: 'VLAN 40 -> NVR', bandwidth: '24 Mbps', latency: '1.1ms', loss: '0.00%', utilization: 3, status: 'normal' },
  },
]

// ============================================================================
// View 2: Self-hosted home services and secure remote access architecture
// ============================================================================

const HOME_SERVICES_NODES: TopologyFlowNode[] = [
  {
    id: 'svc-grp-media',
    type: 'topologyGroup',
    position: { x: 0, y: 0 },
    data: {
      label: '影音与相册',
      subtitle: 'PVE Docker · 依赖 NAS 存储池',
      kind: 'cluster',
      badge: 'MEDIA',
      hue: 'lilac',
      summary: '2 服务在线',
    },
  },
  {
    id: 'svc-grp-life',
    type: 'topologyGroup',
    position: { x: 0, y: 0 },
    data: {
      label: '智能家居与个人工具',
      subtitle: 'PVE 本地 SSD',
      kind: 'cluster',
      badge: 'SELF-HOSTED',
      hue: 'sky',
      summary: '2 服务在线',
    },
  },

  {
    id: 'svc-remote-client',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: {
      label: '外出设备 · 手机 / 笔记本',
      subtitle: '5G / 公共 Wi-Fi',
      kind: 'client',
      hue: 'accent',
      status: 'normal',
      badge: 'iOS / macOS',
      address: 'Remote Roaming',
      layer: '外部访问',
      description: '外出时通过 HTTPS 反代或 Tailscale 访问家里的相册、影库和智能家居。',
      metrics: [
        { label: '隧道模式', value: 'P2P 直连' },
        { label: '延迟', value: '22ms' },
      ],
    },
  },
  {
    id: 'svc-tunnel',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: {
      label: 'Tailscale + Lucky 反代网关',
      subtitle: 'HTTPS 自动证书 · 不开放端口',
      kind: 'gateway',
      tone: 'ink',
      hue: 'accent',
      status: 'normal',
      badge: 'TLS 1.3 + ACL',
      address: 'home.example.me',
      layer: '接入网关',
      description: '统一签发 Let’s Encrypt 通配符证书，不对外开放 SSH 和管理端口，内部服务都经反代鉴权。',
      metrics: [
        { label: '日访问', value: '1,840 次' },
        { label: '拦截扫描', value: '64 次' },
      ],
      series: [120, 145, 160, 190, 210, 175, 165, 180, 195, 205, 188, 192],
      seriesLabel: '每小时反代请求',
      seriesUnit: ' req',
    },
  },
  {
    id: 'svc-nas-pool',
    type: 'topologyNode',
    position: { x: 0, y: 0 },
    data: {
      label: 'NAS 存储池',
      subtitle: 'NFSv4 / SMB3 · 64TB RAID6',
      kind: 'nas',
      hue: 'accent',
      status: 'normal',
      badge: '共享存储',
      address: '192.168.10.20:/volume1',
      layer: '存储',
      description: '通过万兆 NFS 挂载给影音和相册容器，每天凌晨增量加密备份到云端。',
      metrics: [
        { label: 'NFS IOPS', value: '3.4k' },
        { label: '可用空间', value: '17.8 TB' },
      ],
    },
  },

  // Media Group
  {
    id: 'svc-emby',
    type: 'topologyNode',
    parentId: 'svc-grp-media',
    position: { x: 0, y: 0 },
    data: {
      label: 'Emby / Jellyfin 影库',
      subtitle: 'Intel QSV 4K 硬件转码',
      kind: 'service',
      hue: 'lilac',
      status: 'normal',
      badge: '2,480 部影片',
      address: 'media.home.me',
      layer: '媒体服务',
      description: '自动匹配海报和字幕，外网播放时用 QSV 实时转码。',
      metrics: [
        { label: '并发流', value: '2 路' },
        { label: 'GPU 转码', value: '28%' },
      ],
    },
  },
  {
    id: 'svc-immich',
    type: 'topologyNode',
    parentId: 'svc-grp-media',
    position: { x: 0, y: 0 },
    data: {
      label: 'Immich 相册',
      subtitle: '以文搜图 · 自动同步',
      kind: 'service',
      hue: 'lilac',
      status: 'normal',
      badge: '84,200 张',
      address: 'photos.home.me',
      layer: '媒体服务',
      description: '照片自动备份到本地，按人物、地点和场景建立索引。',
      metrics: [
        { label: '同步状态', value: '已最新' },
        { label: '索引库', value: '1.8 TB' },
      ],
    },
  },

  // Smart Home & Productivity Group
  {
    id: 'svc-ha',
    type: 'topologyNode',
    parentId: 'svc-grp-life',
    position: { x: 0, y: 0 },
    data: {
      label: 'Home Assistant',
      subtitle: '42 设备 · 18 条本地自动化',
      kind: 'service',
      hue: 'sky',
      status: 'normal',
      badge: 'HomeKit Bridge',
      address: 'ha.home.me',
      layer: '自动化',
      description: '接入米家、Matter 和 HomeKit，断网时灯光和恒温自动化仍在本地运行。',
      metrics: [
        { label: '自动化', value: '18 条' },
        { label: '响应', value: '14ms' },
      ],
    },
  },
  {
    id: 'svc-vault',
    type: 'topologyNode',
    parentId: 'svc-grp-life',
    position: { x: 0, y: 0 },
    data: {
      label: 'Vaultwarden + 个人知识库',
      subtitle: '端到端加密 · 每日快照',
      kind: 'database',
      hue: 'sky',
      status: 'normal',
      badge: 'E2EE',
      address: 'vault.home.me',
      layer: '密码与笔记',
      description: 'Bitwarden 密码同步和个人笔记，存在本地 NVMe，定时加密备份到异地。',
      metrics: [
        { label: '条目', value: '612 项' },
        { label: '备份', value: '今日 03:00' },
      ],
    },
  },
]

const HOME_SERVICES_EDGES: TopologyFlowEdge[] = [
  {
    id: 'hse-client-gw',
    source: 'svc-remote-client',
    target: 'svc-tunnel',
    type: 'topologyEdge',
    data: { label: 'WireGuard · 22ms', protocol: 'Tailscale / HTTPS', bandwidth: '68 Mbps', latency: '22ms', loss: '0.00%', status: 'normal' },
  },
  {
    id: 'hse-gw-emby',
    source: 'svc-tunnel',
    target: 'svc-emby',
    type: 'topologyEdge',
    data: { label: 'HTTPS · 24 Mbps', protocol: 'Reverse Proxy', bandwidth: '24 Mbps', latency: '2.4ms', status: 'normal' },
  },
  {
    id: 'hse-gw-immich',
    source: 'svc-tunnel',
    target: 'svc-immich',
    type: 'topologyEdge',
    data: { label: 'HTTPS · 同步中', protocol: 'Reverse Proxy', bandwidth: '38 Mbps', latency: '3.1ms', status: 'normal' },
  },
  {
    id: 'hse-gw-ha',
    source: 'svc-tunnel',
    target: 'svc-ha',
    type: 'topologyEdge',
    data: { label: 'WSS · 实时状态', protocol: 'WebSocket TLS', bandwidth: '0.4 Mbps', latency: '1.8ms', status: 'normal' },
  },
  {
    id: 'hse-gw-vault',
    source: 'svc-tunnel',
    target: 'svc-vault',
    type: 'topologyEdge',
    data: { label: 'TLS 1.3 · E2EE', protocol: 'HTTPS', bandwidth: '0.2 Mbps', latency: '1.4ms', status: 'normal' },
  },
  {
    id: 'hse-nas-emby',
    source: 'svc-nas-pool',
    target: 'svc-emby',
    type: 'topologyEdge',
    data: { label: 'NFS 10G · 媒体库', protocol: 'NFSv4 RO', bandwidth: '180 MB/s', latency: '0.3ms', status: 'normal', dashed: true },
  },
  {
    id: 'hse-nas-immich',
    source: 'svc-nas-pool',
    target: 'svc-immich',
    type: 'topologyEdge',
    data: { label: 'NFS 10G · 原图盘', protocol: 'NFSv4 RW', bandwidth: '92 MB/s', latency: '0.3ms', status: 'normal', dashed: true },
  },
]

type HomeViewKey = 'physical' | 'services'
type HomePageMode = 'topology' | 'infra'

const HOME_VIEWS: Record<
  HomeViewKey,
  {
    badge: string
    nodes: TopologyFlowNode[]
    edges: TopologyFlowEdge[]
    defaultSelectedId: string
    quickFaultNodeId: string
    quickFaultLabel: string
  }
> = {
  physical: {
    badge: 'HOME.LAN · 10GbE + Wi-Fi 7',
    nodes: HOME_PHYSICAL_NODES,
    edges: HOME_PHYSICAL_EDGES,
    defaultSelectedId: 'home-nas',
    quickFaultNodeId: 'home-isp-ct',
    quickFaultLabel: '模拟主线断网',
  },
  services: {
    badge: 'HOMELAB · SELF-HOSTED',
    nodes: HOME_SERVICES_NODES,
    edges: HOME_SERVICES_EDGES,
    defaultSelectedId: 'svc-tunnel',
    quickFaultNodeId: 'svc-nas-pool',
    quickFaultLabel: '模拟 NAS 离线',
  },
}

export function HomeNetworkDemoPage() {
  const toast = useToast()
  const [pageMode, setPageMode] = React.useState<HomePageMode>('topology')
  const [view, setView] = React.useState<HomeViewKey>('physical')
  const [direction, setDirection] = React.useState<TopologyDirection>('LR')
  const [animateFlow, setAnimateFlow] = React.useState(true)
  const [searchQuery, setSearchQuery] = React.useState('')
  const [statusFilter, setStatusFilter] = React.useState<'all' | Status>('all')
  const [selection, setSelection] = React.useState<TopologySelection | null>(() =>
    typeof window !== 'undefined' && window.innerWidth >= 1024
      ? { type: 'node', id: 'home-nas' }
      : null,
  )
  const [faultNodeIds, setFaultNodeIds] = React.useState<string[]>([])

  const currentView = HOME_VIEWS[view]

  const faultImpact = React.useMemo(
    () => computeFaultImpact(currentView.nodes, currentView.edges, faultNodeIds),
    [currentView, faultNodeIds],
  )

  const summary = React.useMemo(
    () => summarizeTopologyStatus(currentView.nodes, faultImpact.nodeStatuses),
    [currentView, faultImpact],
  )
  const healthyCount = summary.total - summary.warning - summary.error

  const handleViewChange = (next: string) => {
    const key = next as HomeViewKey
    setView(key)
    setFaultNodeIds([])
    setSearchQuery('')
    setStatusFilter('all')
    setSelection(
      typeof window !== 'undefined' && window.innerWidth >= 1024
        ? { type: 'node', id: HOME_VIEWS[key].defaultSelectedId }
        : null,
    )
  }

  const handleToggleFault = (nodeId: string) => {
    const targetLabel =
      currentView.nodes.find((n) => n.id === nodeId)?.data.label ?? nodeId
    const exists = faultNodeIds.includes(nodeId)
    setFaultNodeIds((prev) =>
      exists ? prev.filter((id) => id !== nodeId) : [...prev, nodeId],
    )
    toast(
      exists
        ? { title: `已恢复：${targetLabel}`, status: 'normal' }
        : { title: `已模拟断连：${targetLabel}`, status: 'error' },
    )
  }

  const hasQuickFault = faultNodeIds.includes(currentView.quickFaultNodeId)

  return (
    <div className="glaze-accent-mint flex h-dvh w-screen flex-col overflow-hidden bg-glaze-canvas text-glaze-n900">
      {/* Workbench Header */}
      <header className="z-20 flex shrink-0 flex-wrap items-center justify-between gap-3 px-5 pt-4 pb-2">
        <div className="flex min-w-0 items-center gap-3">
          <FeatureIcon icon={HomeIcon} hue="accent" surface="solid" size={24} className="size-10 rounded-control" />
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <h1 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
              家庭网络
            </h1>
            <HueTag hue="accent" size="xs">
              {currentView.badge}
            </HueTag>
          </div>
        </div>

        {/* Top View & Layer Switchers */}
        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl<HomePageMode>
            size="sm"
            aria-label="切换家庭网络视图"
            value={pageMode}
            onValueChange={setPageMode}
            options={[
              { value: 'topology', label: '网络拓扑', icon: <Graph size={14} weight="bold" /> },
              { value: 'infra', label: '能源与设备', icon: <Lightning size={14} weight="bold" /> },
            ]}
          />
          {pageMode === 'topology' && (
            <SegmentedControl
              size="sm"
              value={view}
              onValueChange={handleViewChange}
              options={[
                {
                  value: 'physical',
                  label: '设备与布线',
                  icon: <PlugsConnected size={15} weight="duotone" />,
                },
                {
                  value: 'services',
                  label: '服务与远程访问',
                  icon: <ShareNetwork size={15} weight="duotone" />,
                },
              ]}
            />
          )}
        </div>

        {/* Health Summary & Fault Drill */}
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-3 rounded-full bg-glaze-n0 px-3.5 py-2 text-xs font-medium lg:flex">
            <span className="inline-flex items-center gap-1.5 text-glaze-mint-700">
              <StatusDot status="normal" size="sm" />
              <span>{healthyCount} 在线</span>
            </span>
            {summary.warning > 0 && (
              <span className="inline-flex items-center gap-1.5 text-glaze-peach-700">
                <StatusDot status="warning" size="sm" />
                <span>{summary.warning} 注意</span>
              </span>
            )}
            {summary.error > 0 && (
              <span className="inline-flex items-center gap-1.5 text-glaze-coral-700">
                <StatusDot status="error" size="sm" />
                <span>{summary.error} 离线</span>
              </span>
            )}
          </div>

          <Button
            size="sm"
            variant={hasQuickFault ? 'danger' : 'secondary'}
            onClick={() => handleToggleFault(currentView.quickFaultNodeId)}
          >
            <WarningCircle size={15} weight="bold" />
            <span>{hasQuickFault ? '结束演练' : currentView.quickFaultLabel}</span>
          </Button>

          {faultNodeIds.length > 0 && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setFaultNodeIds([])
                toast({ title: '已全部恢复', status: 'normal' })
              }}
            >
              <ArrowCounterClockwise size={14} />
              <span>重置</span>
            </Button>
          )}
        </div>
      </header>

      {/* Main ELK-Powered Interactive Topology Viewport or Energy & Devices Dashboard */}
      {pageMode === 'topology' ? (
        <main className="relative flex-1 overflow-hidden">
          <TopologyCanvas
            key={view}
            nodes={currentView.nodes}
            edges={currentView.edges}
            defaultCollapsedGroupIds={view === 'physical' ? ['home-grp-media', 'home-grp-iot'] : undefined}
            direction={direction}
            animateFlow={animateFlow}
            selection={selection}
            onSelectionChange={setSelection}
            searchQuery={searchQuery}
            statusFilter={statusFilter}
            nodeStatusOverrides={faultImpact.nodeStatuses}
            edgeStatusOverrides={faultImpact.edgeStatuses}
            fitViewKey={`${view}-${direction}`}
            fitViewOptions={{
              // Keep the graph clear of the legend, the toolbar and the open inspector.
              padding: {
                top: '56px',
                bottom: '88px',
                left: '24px',
                right: selection && window.innerWidth >= 1024 ? '396px' : '24px',
              },
            }}
            draggable
          >
            <TopologyLegend position="top-left" />

            {faultImpact.impactedCount > 0 && (
              <div className="pointer-events-none absolute top-4 left-1/2 z-10 -translate-x-1/2">
                <StatusPill status="error">
                  <Pulse size={14} weight="bold" />
                  <span>
                    {faultNodeIds.length} 处故障 · 影响 {faultImpact.impactedCount} 个下游设备或服务
                  </span>
                </StatusPill>
              </div>
            )}

            <TopologyToolbar position="bottom-center">
              <TopologyToolbarSearch value={searchQuery} onValueChange={setSearchQuery} />
              <TopologyToolbarStatusFilter value={statusFilter} onValueChange={setStatusFilter} />
              <TopologyToolbarGroup>
                <TopologyToolbarDirectionToggle size="icon" onDirectionChange={setDirection} />
                <TopologyToolbarFlowToggle size="icon" onAnimateFlowChange={setAnimateFlow} />
                <TopologyToolbarCollapseToggle />
              </TopologyToolbarGroup>
              <TopologyToolbarSeparator />
              <TopologyToolbarZoom />
            </TopologyToolbar>

            {/* The open inspector covers this corner */}
            {!selection && <TopologyMinimap position="bottom-right" className="hidden xl:block" />}
          </TopologyCanvas>

          {/* Right Floating Device / Link Telemetry Inspector (sheet overlay on mobile) */}
          {selection && (
            <div
              onClick={(e) => {
                if (e.target === e.currentTarget) {
                  e.stopPropagation()
                  setSelection(null)
                }
              }}
              className="fixed inset-0 z-30 flex items-end justify-center bg-glaze-scrim p-3 md:pointer-events-none md:absolute md:inset-auto md:top-3 md:right-4 md:bottom-20 md:z-20 md:w-[356px] md:items-start md:justify-end md:bg-transparent md:p-0"
            >
              <TopologyInspector
                nodes={currentView.nodes}
                edges={currentView.edges}
                selection={selection}
                onClose={() => setSelection(null)}
                onSelect={setSelection}
                nodeStatusOverrides={faultImpact.nodeStatuses}
                edgeStatusOverrides={faultImpact.edgeStatuses}
                isFaultInjected={
                  selection.type === 'node' && faultNodeIds.includes(selection.id)
                }
                onToggleFault={handleToggleFault}
                className="pointer-events-auto max-h-[82dvh] w-full max-w-[440px] md:max-h-full md:max-w-[356px]"
              />
            </div>
          )}
        </main>
      ) : (
        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto flex max-w-312 flex-col gap-6 px-5 pt-4 pb-10">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="m-0 font-glaze-display text-xl font-semibold text-glaze-n900">
                  能源与基础设施
                </h2>
                <p className="m-0 mt-1 text-sm text-glaze-n600">
                  光伏储能 · 无线回程 · 存储盘温与反代证书
                </p>
              </div>
              <StatusPill status="normal" size="sm">
                全屋供电与网络正常
              </StatusPill>
            </div>

            <Grid>
              <PowerFlowCard
                size="w"
                tone="white"
                title="家庭能源流向"
                solarKw={3.6}
                batteryKw={1.4}
                batteryPct={84}
                gridKw={-0.5}
                homeKw={1.7}
              />

              <SignalStrengthCard
                size="s"
                tone="white"
                ssid="Home-WiFi7-MLO"
                bars={4}
                latency="0.8 ms"
                band="Wi-Fi 7 · 6GHz"
              />

              <DiskTempCard
                size="s"
                tone="accent"
                label="NAS 3 号盘温度"
                tempC={48}
                maxC={75}
                device="DS920+ · Bay 3"
              />

              <DeviceControlStripCard
                size="w"
                tone="white"
                title="机柜与网络控制"
                devices={[
                  { id: 'poe-fan', label: '交换机强冷', description: 'PoE++ 46W', hue: 'accent', defaultChecked: true },
                  { id: 'nas-sleep', label: 'NAS 夜间休眠', description: '01:00–07:00', hue: 'accent', defaultChecked: true },
                  { id: 'guest-wifi', label: '访客无线', description: 'VLAN 50 限速', hue: 'accent', defaultChecked: false },
                ]}
                onCheckedChange={(id, checked) => {
                  const labels: Record<string, string> = {
                    'poe-fan': '交换机强冷',
                    'nas-sleep': 'NAS 夜间休眠',
                    'guest-wifi': '访客无线',
                  }
                  toast({
                    title: `${labels[id] ?? id}${checked ? '已开启' : '已关闭'}`,
                    status: 'info',
                  })
                }}
              />

              <SslCertExpiryCard
                size="s"
                tone="white"
                domain="*.home.me"
                issuer="Let’s Encrypt E6"
                daysLeft={52}
                totalDays={90}
                expiresAt="2027-02-10"
                autoRenew
              />

              <DiskTempCard
                size="s"
                tone="white"
                label="PVE 缓存盘温度"
                tempC={42}
                maxC={75}
                device="Samsung 990 Pro"
              />
            </Grid>
          </div>
        </main>
      )}
    </div>
  )
}
