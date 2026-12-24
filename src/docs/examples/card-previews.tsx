import * as React from 'react'
import {
  AirplaneTilt,
  Bed,
  Broadcast,
  Cpu,
  ForkKnife,
  HardDrives,
  House,
  Lamp,
  LockKey,
  MapPin,
  PersonSimpleWalk,
  Pulse,
  ShieldCheck,
  Stack,
  Television,
  Train,
  WifiHigh,
} from '@phosphor-icons/react'
import ActivityIcon from 'kubai-icons-react/icons/activity'
import ChartLineIcon from 'kubai-icons-react/icons/chart-line'
import CodeIcon from 'kubai-icons-react/icons/code'
import DatabaseIcon from 'kubai-icons-react/icons/database'
import FileTextIcon from 'kubai-icons-react/icons/file-text'
import HeadphonesIcon from 'kubai-icons-react/icons/headphones'
import ImagesIcon from 'kubai-icons-react/icons/images'
import KanbanIcon from 'kubai-icons-react/icons/kanban'
import PenToolIcon from 'kubai-icons-react/icons/pen-tool'
import ShieldIcon from 'kubai-icons-react/icons/shield'
import TerminalIcon from 'kubai-icons-react/icons/terminal'
import {
  ActivityFeedCard,
  AiAgentStatusCard,
  AiApprovalCard,
  AiAssistantCard,
  AiClarifyCard,
  AiGuardrailCard,
  AiMemoryCard,
  AiModelEvalCard,
  AiPlanQueueCard,
  AiPromptBarCard,
  AirQualityCard,
  AiSourcesCard,
  AiTokenBudgetCard,
  AiTraceInspectorCard,
  AiTraceWaterfallCard,
  AiVoiceCard,
  AiWorkspaceConsoleCard,
  AlertBannerCard,
  ApiKeyCard,
  AppLauncherCard,
  ApprovalRequestCard,
  AreaTrendCard,
  AssetAllocationCard,
  AssetLabelCard,
  BankCardCard,
  BarListCard,
  BarTrendCard,
  BatteryCard,
  BloodPressureCard,
  BookQuoteCard,
  BrandColorCard,
  BudgetMeterCard,
  BulletTargetCard,
  CalendarCard,
  CameraFeedCard,
  CandidateCard,
  CandlestickChartCard,
  CartSummaryCard,
  ChatPreviewCard,
  ChecklistCard,
  ClockCard,
  CodeDeployCard,
  CohortRetentionCard,
  CommandLauncherCard,
  CommandPaletteBarCard,
  CompareCard,
  ComposedChartCard,
  ContactListCard,
  CountdownCard,
  CouponCard,
  CourseProgressCard,
  CurrencyConverterCard,
  DataTableCard,
  type DataTableRow,
  DateRangeCard,
  DepartureBoardCard,
  DestinationCard,
  DeviceControlStripCard,
  DiskPartitionsCard,
  DiskTempCard,
  DistributionBarCard,
  DonutChartCard,
  DotMatrixCard,
  ErrorGroupCard,
  EvChargingCard,
  EventTicketCard,
  EventTimelineCard,
  ExperimentCard,
  FeatureFlagCard,
  FileDropzoneCard,
  FileListCard,
  FlashcardCard,
  FlightRouteCard,
  FloorDirectoryCard,
  FloorPlanSensorCard,
  ForecastAlertCard,
  FunnelCard,
  GalleryShowcaseCard,
  GanttScheduleCard,
  GaugeCard,
  GeoRegionCard,
  GlobeVisitorsCard,
  GroupedBarChartCard,
  HabitTrackerCard,
  HealthPulseCard,
  HeatmapCard,
  HeroMetricCard,
  HierarchyCard,
  HoldActionCard,
  HoldingsCard,
  HorizontalBarRankCard,
  HotelStayCard,
  IncidentLogCard,
  InteractiveAnalyticsCard,
  InvoiceHistoryCard,
  ItemListCard,
  JsonInspectorCard,
  KanbanMiniCard,
  KeypadCard,
  KpiStripCard,
  LeaderboardCard,
  LeaveBalanceCard,
  LineTrendCard,
  LiveLogCard,
  LiveStreamCard,
  LoanRepaymentCard,
  LyricsCard,
  MarketMoversCard,
  MarketSentimentCard,
  MediaPlayerCard,
  MedicationCard,
  MeetingRoomCard,
  MemberCodeCard,
  MembersCard,
  MenuBoardCard,
  MetricCard,
  MetricComparisonTableCard,
  MilestoneBannerCard,
  MiniCalendarDayCard,
  MoodCard,
  MoonPhaseCard,
  MultiMetricCard,
  MultiRadarCompareCard,
  NodeHealthChainCard,
  NotificationDigestCard,
  NpsScoreCard,
  NutritionCard,
  ObjectDetailCard,
  OnboardingChecklistCard,
  OnCallCard,
  OrderBookCard,
  OrderTrackingCard,
  OtpVerifyCard,
  PaletteStripCard,
  ParkingCard,
  PhaseTimelineCard,
  PhotoAdjustCard,
  PhotoCarouselCard,
  PipelineRunCard,
  PnlCalendarCard,
  PollCard,
  PomodoroCard,
  PortfolioSummaryCard,
  PostcardCard,
  PowerFlowCard,
  PricingPlansCard,
  PrizeWheelCard,
  ProductCard,
  ProfileCard,
  ProgressCard,
  QuickActionGridCard,
  QuickEntryCard,
  QuickFormCard,
  QuickNoteCard,
  QuickSettingsCard,
  QuizCard,
  QuoteCard,
  RadialGoalsCard,
  RatingCard,
  ReadingProgressCard,
  ReadingStackCard,
  ReceiptCard,
  RecipeCard,
  ReleaseChangelogCard,
  ResourceAllocationCard,
  ReviewSummaryCard,
  RideTripCard,
  RingCard,
  RunSplitsCard,
  SankeyFlowCard,
  SavingsGoalCard,
  ScatterBubbleCard,
  ScheduleAgendaCard,
  ScoreboardCard,
  SeatMapCard,
  SectorHeatmapCard,
  ServerRackCard,
  ServerResourceCard,
  ServiceMeshCard,
  ServiceStatusMatrixCard,
  ShiftRosterCard,
  SignalStrengthCard,
  SinceLastVisitCard,
  SleepStagesCard,
  SliderControlCard,
  SocialAppDownloadCard,
  SocialAudienceTrendCard,
  SocialCommunityInviteCard,
  SocialFollowerCard,
  SocialGithubContribCard,
  SocialHubBannerCard,
  SocialLinksStackCard,
  SocialMilestoneFeedCard,
  SocialNewsletterCard,
  SocialPlatformRowCard,
  SocialPostHighlightCard,
  SocialPresenceListCard,
  SocialQrCard,
  SocialStatusCard,
  SocialSupportCard,
  SocialVideoDropCard,
  SparkMetricCard,
  SplitBillCard,
  SplitCompareCard,
  SslCertExpiryCard,
  StampRewardCard,
  StatusCard,
  StepsCard,
  StepSequencerCard,
  StockLevelCard,
  StockScreenerCard,
  StoryCard,
  StreakCard,
  SubscriptionPlanCard,
  SunburstCard,
  SunPathCard,
  SupportTicketCard,
  SwipeTransferCard,
  SwitchCard,
  TagCloudCard,
  TemperatureCard,
  TickerTapeCard,
  TopologyMapCard,
  TournamentBracketCard,
  TradeTicketCard,
  TransactionListCard,
  TransitBoardCard,
  TreemapCard,
  TripItineraryCard,
  TruckLoadCard,
  TypeSpecimenCard,
  UptimeStripCard,
  VinylCard,
  VoiceMemoCard,
  WarehouseMapCard,
  WatchlistCard,
  WaterfallChartCard,
  WaterIntakeCard,
  WeatherCard,
  WeatherForecastCard,
  WebhookRetryCard,
  WindCompassCard,
  YearPixelsCard,
} from '@/components/cards'
import { SCENES } from '@/lib/scenes'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { ItemIcon } from '@/components/ui/item-icon'
import { useToast } from '@/components/ui/toast'
import { StatusPill } from '@/components/ui/status-pill'

const SAMPLE_TABLE_ROWS: DataTableRow[] = [
  {
    id: '1',
    name: '季度规划',
    group: '规划',
    groupHue: 'periwinkle',
    owner: '林一',
    ownerAvatar: '林',
    ownerHue: 'rose',
    progress: 100,
    stateKey: 'done',
    stateLabel: '已完成',
    status: 'normal',
    updatedAt: '11月20日',
  },
  {
    id: '2',
    name: '设计评审',
    group: '设计',
    groupHue: 'lilac',
    owner: '周舟',
    ownerAvatar: '周',
    ownerHue: 'aqua',
    progress: 75,
    stateKey: 'doing',
    stateLabel: '进行中',
    status: 'info',
    updatedAt: '今天 11:00',
  },
  {
    id: '3',
    name: '性能回归',
    group: '工程',
    groupHue: 'sky',
    owner: '陈晨',
    ownerAvatar: '陈',
    ownerHue: 'lemon',
    progress: 40,
    stateKey: 'risk',
    stateLabel: '有风险',
    status: 'error',
    updatedAt: '今天 09:20',
  },
]

const OK_30: ('ok' | 'warn' | 'down')[] = Array.from({ length: 30 }, (_, i) =>
  i === 14 ? 'warn' : i === 22 ? 'down' : 'ok',
)

/** Deterministic OHLCV series: seeded LCG random walk scaled to end at `lastClose`, no Math.random. */
function makeFinanceCandles(
  seed: number,
  count: number,
  lastClose: number,
  volatility: number,
  baseVolume: number,
  stepDays: number,
  labelMode: 'day' | 'month',
) {
  let state = seed
  const rand = () => {
    state = (state * 1664525 + 1013904223) % 4294967296
    return state / 4294967296
  }
  const pad = (n: number) => String(n).padStart(2, '0')
  const cursor = new Date(Date.UTC(2026, 11, 4))
  const labels: string[] = []
  for (let i = 0; i < count; i++) {
    labels.unshift(
      labelMode === 'month'
        ? `${cursor.getUTCFullYear()}-${pad(cursor.getUTCMonth() + 1)}`
        : `${pad(cursor.getUTCMonth() + 1)}-${pad(cursor.getUTCDate())}`,
    )
    if (labelMode === 'month') {
      cursor.setUTCMonth(cursor.getUTCMonth() - 1)
    } else {
      cursor.setUTCDate(cursor.getUTCDate() - stepDays)
      // Daily series skip weekends.
      while (stepDays === 1 && (cursor.getUTCDay() === 0 || cursor.getUTCDay() === 6)) {
        cursor.setUTCDate(cursor.getUTCDate() - 1)
      }
    }
  }

  let prevClose = 100
  const raw = labels.map((t) => {
    const o = prevClose * (1 + (rand() - 0.5) * volatility * 0.4)
    const move = (rand() - 0.46) * volatility * 2
    const c = o * (1 + move)
    const h = Math.max(o, c) * (1 + rand() * volatility * 0.6)
    const l = Math.min(o, c) * (1 - rand() * volatility * 0.6)
    const v = Math.round(baseVolume * (0.55 + rand() * 0.9 + Math.abs(move) * 18))
    prevClose = c
    return { t, o, h, l, c, v }
  })
  const k = lastClose / prevClose
  const round = (n: number) => Math.round(n * k * 100) / 100
  return raw.map((d) => ({ t: d.t, o: round(d.o), h: round(d.h), l: round(d.l), c: round(d.c), v: d.v }))
}

const FINANCE_CANDLE_PERIODS = [
  { id: 'day', label: '日K', candles: makeFinanceCandles(20261214, 40, 1688.2, 0.014, 32000, 1, 'day') },
  { id: 'week', label: '周K', candles: makeFinanceCandles(7723, 40, 1688.2, 0.03, 158000, 7, 'day') },
  { id: 'month', label: '月K', candles: makeFinanceCandles(4211, 40, 1688.2, 0.06, 642000, 30, 'month') },
]

export interface BlockPreviewContext {
  toast: ReturnType<typeof useToast>
  demoSwitch: boolean
  setDemoSwitch: (v: boolean) => void
}

export type CardPreviewRenderers = Record<string, (ctx: BlockPreviewContext) => React.ReactNode>

/** A made-up year of sleep: mostly fine, with rough patches, and nothing after December 24, 2026 */
function getSleepYear(year: number) {
  return Array.from({ length: 365 }, (_, day) => {
    if (year === 2026 && day > 357) return null
    const wave = Math.sin(day / 26 + year) + Math.sin(day * 1.7 + year) * 0.9
    return wave > 0.7 ? 0 : wave > -0.4 ? 1 : wave > -1.2 ? 2 : 3
  })
}

export const CARD_PREVIEW_RENDERERS: CardPreviewRenderers = {
  'spark-metric-card': () => (
    <SparkMetricCard
      tone="sky"
      label="今日活跃会话"
      value="18.4"
      unit="k"
      delta="+14.2%"
      points={[24, 32, 29, 44, 52, 48, 66, 74]}
    />
  ),
  'radial-goals-card': () => (
    <RadialGoalsCard
      tone="white"
      title="季度目标"
      subtitle="Q4 OKR"
      centerValue="86%"
      goals={[
        { name: '营收达成', value: 94, hue: 'periwinkle', detail: '¥462万' },
        { name: '净留存', value: 86, hue: 'aqua', detail: '124%' },
        { name: '交付周期', value: 78, hue: 'peach', detail: '4.2 天' },
      ]}
    />
  ),
  'bar-trend-card': () => (
    <BarTrendCard
      tone="white"
      title="本周工单处理"
      totalValue="342"
      unit="单"
      xKey="day"
      stacked
      data={[
        { day: '一', done: 42, doing: 18 },
        { day: '二', done: 54, doing: 14 },
        { day: '三', done: 48, doing: 22 },
        { day: '四', done: 61, doing: 16 },
        { day: '五', done: 52, doing: 15 },
      ]}
      series={[
        { dataKey: 'done', label: '已解决', hue: 'mint' },
        { dataKey: 'doing', label: '处理中', hue: 'peach' },
      ]}
    />
  ),
  'horizontal-bar-rank-card': () => (
    <HorizontalBarRankCard
      tone="white"
      title="模块调用量"
      subtitle="单位：万次"
      categoryKey="name"
      valueKey="calls"
      valueLabel="调用量"
      unit="万"
      hue="sky"
      data={[
        { name: '身份鉴权', calls: 148 },
        { name: '消息推送', calls: 116 },
        { name: '文件存储', calls: 92 },
        { name: '全文检索', calls: 74 },
      ]}
    />
  ),
  'line-trend-card': () => (
    <LineTrendCard
      tone="white"
      title="API P99 延迟"
      currentValue="18 ms"
      targetValue={25}
      targetLabel="SLA 上限"
      status="normal"
      statusLabel="达标"
      xKey="t"
      data={[
        { t: '08:00', p99: 16, p50: 7 },
        { t: '10:00', p99: 22, p50: 9 },
        { t: '12:00', p99: 24, p50: 10 },
        { t: '14:00', p99: 19, p50: 8 },
        { t: '16:00', p99: 18, p50: 8 },
      ]}
      series={[
        { dataKey: 'p99', label: 'P99 延迟', hue: 'periwinkle', unit: 'ms' },
        { dataKey: 'p50', label: 'P50 延迟', hue: 'aqua', unit: 'ms', dashed: true },
      ]}
    />
  ),
  'composed-chart-card': () => (
    <ComposedChartCard
      tone="white"
      title="季度收入与毛利率"
      delta="+3.2pt"
      xKey="q"
      leftYTickFormatter={(v) => `¥${v}万`}
      rightYTickFormatter={(v) => `${v}%`}
      data={[
        { q: 'Q1', ent: 210, pro: 100, rate: 66 },
        { q: 'Q2', ent: 248, pro: 117, rate: 69 },
        { q: 'Q3', ent: 282, pro: 130, rate: 71 },
        { q: 'Q4', ent: 318, pro: 145, rate: 74 },
      ]}
      series={[
        { type: 'bar', dataKey: 'ent', label: '企业版', hue: 'periwinkle', yAxisId: 'left', stackId: 's', unit: '万' },
        { type: 'bar', dataKey: 'pro', label: '专业版', hue: 'sky', yAxisId: 'left', stackId: 's', unit: '万' },
        { type: 'line', dataKey: 'rate', label: '毛利率', hue: 'coral', yAxisId: 'right', unit: '%' },
      ]}
    />
  ),
  'scatter-bubble-card': () => (
    <ScatterBubbleCard
                    tone="white"
                    title="节点延迟与吞吐"
                    subtitle="气泡大小：并发连接数"
                    badge="6 个节点"
                    xKey="latency"
                    yKey="qps"
                    zKey="size"
                    xLabel="延迟"
                    yLabel="吞吐"
                    xUnit="ms"
                    yUnit=" req/s"
                    series={[
                      {
                        name: '主集群',
                        hue: 'periwinkle',
                        data: [
                          { latency: 12, qps: 1800, size: 200 },
                          { latency: 17, qps: 2700, size: 280 },
                          { latency: 23, qps: 3600, size: 350 },
                        ],
                      },
                      {
                        name: '灰度',
                        hue: 'aqua',
                        data: [
                          { latency: 10, qps: 2200, size: 220 },
                          { latency: 15, qps: 3400, size: 310 },
                          { latency: 19, qps: 4250, size: 380 },
                        ],
                      },
                    ]}
                  />
  ),
  'multi-radar-compare-card': () => (
    <MultiRadarCompareCard
                    tone="white"
                    title="版本能力对比"
                    angleKey="dim"
                    data={[
                      { dim: '性能', cur: 95, base: 76 },
                      { dim: '稳定性', cur: 96, base: 70 },
                      { dim: '安全', cur: 92, base: 74 },
                      { dim: '易用性', cur: 94, base: 80 },
                      { dim: '扩展性', cur: 90, base: 72 },
                      { dim: '文档', cur: 88, base: 68 },
                    ]}
                    series={[
                      { dataKey: 'cur', label: 'v2.0', hue: 'periwinkle', unit: '分' },
                      { dataKey: 'base', label: '行业基准', hue: 'aqua', unit: '分', fillOpacity: 0.14 },
                    ]}
                  />
  ),
  'interactive-analytics-card': () => (
    <InteractiveAnalyticsCard
                    tone="white"
                    title="业务增长"
                    summaries={[
                      { label: '累计活跃用户', value: '128.4k', delta: '+18.6%', status: 'normal' },
                      { label: '留存率', value: '68.4%', delta: '+2.4%', status: 'info' },
                      { label: '转化率', value: '12.8%', delta: '+1.5%', status: 'normal' },
                    ]}
                    xKey="m"
                    referenceLine={{ y: 500, label: '目标' }}
                    data={[
                      { m: '1月', active: 360, paid: 180 },
                      { m: '2月', active: 420, paid: 215 },
                      { m: '3月', active: 465, paid: 248 },
                      { m: '4月', active: 530, paid: 290 },
                      { m: '5月', active: 610, paid: 342 },
                      { m: '6月', active: 685, paid: 396 },
                    ]}
                    series={[
                      { dataKey: 'active', label: '活跃团队', hue: 'periwinkle', unit: '个' },
                      { dataKey: 'paid', label: '付费团队', hue: 'aqua', unit: '个' },
                    ]}
                  />
  ),
  'status-card': () => (
    <StatusCard tone="mint" label="系统状态" statusText="全部正常" status="normal" description="14 服务在线" animated />
  ),
  'metric-card': () => (
    <MetricCard tone="sky" label="今日请求" value="48.2" unit="k" icon={<WifiHigh size={18} />} />
  ),
  'progress-card': () => (
    <ProgressCard tone="peach" label="存储已用" percent={71} description="11.4 TB / 共 16 TB" />
  ),
  'ring-card': () => (
    <RingCard tone="white" label="完成率" numerator={42} denominator={50} description="本周剩余 8 项任务" />
  ),
  'dot-matrix-card': () => (
    <DotMatrixCard tone="white" label="容器存活" subLabel="22 / 24 运行" total={24} active={22} />
  ),
  'gauge-card': () => (
    <GaugeCard tone="aqua" label="CPU 负载" percent={34} description="4 核心 · 42°C" />
  ),
  'quick-entry-card': ({ toast }) => (
    <QuickEntryCard
                    tone="lilac"
                    title="接口文档"
                    subtitle="42 个接口 · 昨天更新"
                    icon={<FileTextIcon />}
                    onClick={() => toast({ title: '已打开接口文档', status: 'info' })}
                  />
  ),
  'compare-card': () => (
    <CompareCard
                    tone="rose"
                    label="本周对比上周"
                    delta="+18%"
                    primary={{ label: '本周', value: 84, display: '84h' }}
                    secondary={{ label: '上周', value: 71, display: '71h' }}
                  />
  ),
  'countdown-card': () => (
    <CountdownCard tone="sky-dark" label="版本发布倒计时" remaining={6} unit="天" deadlineText="12 月 3 日发布" totalSteps={10} elapsedSteps={4} />
  ),
  'switch-card': ({ demoSwitch, setDemoSwitch }) => (
    <SwitchCard
                    tone="white"
                    title="夜间备份"
                    description={demoSwitch ? '已启用 · 03:00' : '已暂停'}
                    checked={demoSwitch}
                    onCheckedChange={setDemoSwitch}
                    icon={<DatabaseIcon />}
                    iconHue="mint"
                  />
  ),
  'members-card': () => (
    <MembersCard
                    tone="white"
                    label="项目成员"
                    countLabel="12 人"
                    members={[
                      { label: '林', hue: 'rose' },
                      { label: '周', hue: 'aqua' },
                      { label: '陈', hue: 'lemon' },
                      { label: '吴', hue: 'peach' },
                    ]}
                    description="今日 8 人在线"
                  />
  ),
  'clock-card': () => (
    <ClockCard tone="ink" weekday="上海 · 周五" live />
  ),
  'weather-card': () => (
    <WeatherCard tone="sky" city="上海" temp={21} condition="晴朗" feelsLike="湿度 52%" />
  ),
  'battery-card': () => (
    <BatteryCard tone="mint" device="MacBook Pro" percent={86} charging remaining="充电中 · 18 分钟充满" />
  ),
  'temperature-card': () => (
    <TemperatureCard tone="aqua" room="客厅空调" defaultValue={23} mode="制冷" />
  ),
  'streak-card': () => (
    <StreakCard tone="peach" label="阅读打卡" days={28} week={[true, true, true, true, true, true, false]} />
  ),
  'rating-card': () => (
    <RatingCard tone="lemon" label="应用评分" score="4.9" reviews="2,184 条评价" />
  ),
  'slider-control-card': () => (
    <SliderControlCard tone="white" label="环境光亮度" defaultValue={72} unit="%" hue="periwinkle" />
  ),
  'mini-calendar-day-card': () => (
    <MiniCalendarDayCard tone="rose" month="11 月" day={27} weekday="周五" eventsCount={4} />
  ),
  'health-pulse-card': () => (
    <HealthPulseCard tone="rose" bpm={64} zone="静息 · 正常" />
  ),
  'water-intake-card': () => (
    <WaterIntakeCard tone="sky" defaultValue={5} goal={8} />
  ),
  'signal-strength-card': () => (
    <SignalStrengthCard tone="white" ssid="Studio-6G" bars={4} latency="1.2 ms" band="Wi-Fi 6E" />
  ),
  'disk-temp-card': () => (
    <DiskTempCard tone="coral" label="SSD 温度" tempC={48} maxC={75} device="NVMe 2TB" />
  ),
  'tag-cloud-card': () => (
    <TagCloudCard
                    tone="white"
                    label="热门话题"
                    tags={[
                      { text: 'TypeScript', hue: 'periwinkle' },
                      { text: 'Kubernetes', hue: 'lilac' },
                      { text: 'React 19', hue: 'sky' },
                      { text: 'PostgreSQL', hue: 'aqua' },
                      { text: 'Rust', hue: 'mint' },
                    ]}
                  />
  ),
  'quick-action-grid-card': () => (
    <QuickActionGridCard
                    tone="white"
                    label="快捷操作"
                    actions={[
                      { id: '1', label: '灯光', icon: <Lamp size={14} />, hue: 'peach' },
                      { id: '2', label: '门锁', icon: <LockKey size={14} />, hue: 'mint' },
                      { id: '3', label: '影院', icon: <Television size={14} />, hue: 'lilac' },
                      { id: '4', label: '布防', icon: <ShieldCheck size={14} />, hue: 'sky' },
                    ]}
                  />
  ),
  'area-trend-card': () => (
    <AreaTrendCard tone="white" title="本周吞吐" summary="4.2k req/s · +18%" points={[18, 26, 22, 34, 30, 42, 39, 48]} axisLabels={['周一', '周三', '周五', '周日']} />
  ),
  'app-launcher-card': () => (
    <AppLauncherCard
                    tone="white"
                    title="常用应用"
                    summary="8 个"
                    apps={[
                      { id: '1', name: '文档', icon: <FileTextIcon />, hue: 'sky' },
                      { id: '2', name: '代码', icon: <CodeIcon />, hue: 'periwinkle' },
                      { id: '3', name: '看板', icon: <KanbanIcon />, hue: 'mint' },
                      { id: '4', name: '监控', icon: <ActivityIcon />, hue: 'peach', count: 2 },
                      { id: '5', name: '设计', icon: <PenToolIcon />, hue: 'lilac' },
                      { id: '6', name: '相册', icon: <ImagesIcon />, hue: 'rose' },
                      { id: '7', name: '终端', icon: <TerminalIcon />, hue: 'aqua' },
                      { id: '8', name: '安全', icon: <ShieldIcon />, hue: 'lemon' },
                    ]}
                  />
  ),
  'steps-card': () => (
    <StepsCard tone="sky" title="节点初始化" steps={['安装镜像', '配置网络', '挂载存储', '接入监控']} currentStep={2} />
  ),
  'object-detail-card': () => (
    <ObjectDetailCard
                    tone="white"
                    name="DS920+ 主存储"
                    subtitle="10.10.10.20 · DSM 7.2"
                    status="normal"
                    icon={<HardDrives size={20} weight="duotone" />}
                    iconHue="sky"
                    fields={[
                      { label: '阵列', value: 'RAID 5' },
                      { label: '运行', value: '48 天' },
                      { label: '温度', value: '38°C' },
                      { label: '容量', value: '12.4 / 16 TB' },
                    ]}
                  />
  ),
  'multi-metric-card': () => (
    <MultiMetricCard
      tone="mint"
      title="性能指标"
      items={[
        { label: '可用率', value: '99.98', unit: '%', delta: '+0.02%', hue: 'mint' },
        { label: 'P95 延迟', value: '14', unit: 'ms', bars: [28, 22, 19, 16, 14], hue: 'sky' },
        { label: '错误率', value: '0.02', unit: '%', hue: 'periwinkle' },
      ]}
    />
  ),
  'heatmap-card': () => (
    <HeatmapCard tone="white" title="代码提交" />
  ),
  'alert-banner-card': ({ toast }) => (
    <AlertBannerCard
                    tone="coral"
                    title="证书将于 7 天后过期"
                    description="api.example.com · 12 月 4 日到期"
                    actionLabel="续签"
                    onAction={() => toast({ title: '已开始续签', status: 'normal' })}
                  />
  ),
  'distribution-bar-card': () => (
    <DistributionBarCard
                    tone="white"
                    title="磁盘占用"
                    summary="已用 11.4 TB"
                    segments={[
                      { name: '影音库', percent: 46, color: 'var(--glaze-lilac-500)' },
                      { name: '照片备份', percent: 28, color: 'var(--glaze-rose-500)' },
                      { name: '容器镜像', percent: 16, color: 'var(--glaze-sky-500)' },
                      { name: '其他', percent: 10, color: 'var(--glaze-n100)' },
                    ]}
                  />
  ),
  'media-player-card': () => (
    <MediaPlayerCard tone="lilac-dark" title="Night Drive Synth" artist="Studio Mix · Hi-Res" progress={62} />
  ),
  'uptime-strip-card': () => (
    <UptimeStripCard tone="white" service="结算网关" uptimePct="99.94%" days={OK_30} />
  ),
  'profile-card': ({ toast }) => (
    <ProfileCard
      tone="white"
      name="林墨"
      handle="@linmo.design"
      initials="林"
      avatarHue="periwinkle"
      verified
      status="normal"
      statusLabel="在线"
      bio="独立设计师，做界面也写代码，偶尔录视频。"
      location="上海 · UTC+8"
      tags={['界面设计', 'React', '开源']}
      profileUrl="https://linmo.design"
      onFollowChange={(f) => toast({ title: f ? '已关注林墨' : '已取消关注', status: 'normal' })}
      onShare={(url) => toast({ title: '已复制主页链接', description: url, status: 'info' })}
    />
  ),
  'flight-route-card': () => (
    <FlightRouteCard
                    tone="sky-dark"
                    flightNo="CA 1502"
                    fromCode="SHA"
                    fromCity="上海虹桥"
                    toCode="PEK"
                    toCity="北京首都"
                    departTime="09:00"
                    arriveTime="11:15"
                    gate="A12"
                  />
  ),
  'weather-forecast-card': () => (
    <WeatherForecastCard
                    tone="sky"
                    location="上海"
                    days={[
                      { day: '今', high: 22, low: 14, rain: '10%' },
                      { day: '六', high: 24, low: 15, rain: '5%' },
                      { day: '日', high: 20, low: 13, rain: '40%' },
                      { day: '一', high: 19, low: 11, rain: '15%' },
                      { day: '二', high: 23, low: 14, rain: '0%' },
                    ]}
                  />
  ),
  'server-resource-card': () => (
    <ServerResourceCard
      tone="white"
      nodeName="k8s-worker-02"
      description="8 核 · 32 GB · 上海 A 区"
      status={<StatusPill status="normal" size="sm">运行中</StatusPill>}
      metrics={[
        { label: 'CPU', value: 38, detail: '3 / 8 核' },
        { label: '内存', value: 84, detail: '26.9 / 32 GB' },
        { label: '磁盘', value: 49, detail: '245 / 500 GB' },
      ]}
    />
  ),
  'budget-meter-card': () => (
    <BudgetMeterCard
                    tone="white"
                    label="本月云资源预算"
                    spent={14200}
                    budget={20000}
                    categories={[
                      { name: '计算', amount: '¥7,800', hue: 'periwinkle' },
                      { name: '存储', amount: '¥3,900', hue: 'aqua' },
                      { name: '带宽', amount: '¥2,500', hue: 'peach' },
                    ]}
                  />
  ),
  'pomodoro-card': () => (
    <PomodoroCard tone="coral" task="写周报" minutes={25} />
  ),
  'quick-note-card': () => (
    <QuickNoteCard tone="lemon" defaultValue="周五前把报价单发给客户，记得附上去年的合同。" />
  ),
  'device-control-strip-card': () => (
    <DeviceControlStripCard
      tone="white"
      title="书房设备"
      devices={[
        { id: '1', label: '屏幕挂灯', description: '4500K', hue: 'peach', defaultChecked: true },
        { id: '2', label: '空气净化', description: '静音档', hue: 'mint', defaultChecked: true },
        { id: '3', label: '桌面音箱', description: '蓝牙待机', hue: 'periwinkle', defaultChecked: false },
      ]}
    />
  ),
  'milestone-banner-card': () => (
    <MilestoneBannerCard
                    tone="mint"
                    version="v2.0.0"
                    title="结算中心上线"
                    progress={88}
                    dueDate="12 月 03 日"
                    owners={[
                      { initials: '林', hue: 'rose' },
                      { initials: '周', hue: 'aqua' },
                      { initials: '吴', hue: 'peach' },
                    ]}
                  />
  ),
  'code-deploy-card': () => (
    <CodeDeployCard
                    tone="white"
                    repo="web-console"
                    branch="main"
                    commit="f48d29a"
                    duration="34s"
                    status="normal"
                  />
  ),
  'notification-digest-card': () => (
    <NotificationDigestCard
                    tone="white"
                    unreadCount={7}
                    categories={[
                      { label: '评论', count: 3, hue: 'sky' },
                      { label: 'PR 评审', count: 2, hue: 'periwinkle' },
                      { label: '告警', count: 2, hue: 'coral' },
                    ]}
                    latest="周舟 批准了你的合并请求 #142"
                  />
  ),
  'bar-list-card': () => (
    <BarListCard
                    tone="white"
                    label="容器内存占用"
                    bigValue="9.3"
                    bigUnit="GB"
                    subtitle="共 32 GB"
                    items={[
                      { label: 'Immich', value: '3.8 GB', percent: 78 },
                      { label: 'Jellyfin', value: '2.6 GB', percent: 56 },
                      { label: 'Postgres', value: '1.8 GB', percent: 40 },
                      { label: 'Grafana', value: '1.1 GB', percent: 26 },
                    ]}
                  />
  ),
  'event-timeline-card': () => (
    <EventTimelineCard
                    tone="white"
                    title="系统事件"
                    events={[
                      { time: '14:20', text: '自动快照备份完成', status: 'normal' },
                      { time: '12:05', text: '发布 v2.0 候选版本', status: 'info' },
                      { time: '09:40', text: '节点 04 温度短时升高', status: 'warning' },
                      { time: '昨天', text: 'SSL 证书自动续期', status: 'normal' },
                    ]}
                  />
  ),
  'checklist-card': () => (
    <ChecklistCard
                    tone="white"
                    title="发版检查清单"
                    items={[
                      { id: '1', label: '更新版本号和变更日志', checked: true, tag: '文档', hue: 'periwinkle' },
                      { id: '2', label: '评审数据库迁移脚本', checked: true, tag: '后端', hue: 'sky' },
                      { id: '3', label: '跑完回归测试', checked: true, tag: 'QA', hue: 'mint' },
                      { id: '4', label: '灰度 10% 流量观察一小时', checked: false, tag: '运维', hue: 'peach' },
                    ]}
                  />
  ),
  'leaderboard-card': () => (
    <LeaderboardCard
                    tone="white"
                    title="本月贡献榜"
                    entries={[
                      { name: '林一', initials: '林', hue: 'rose', score: '142 PR', sub: '后端' },
                      { name: '周舟', initials: '周', hue: 'aqua', score: '98 PR', sub: '前端' },
                      { name: '陈晨', initials: '陈', hue: 'lemon', score: '76 PR', sub: '基础设施' },
                      { name: '吴越', initials: '吴', hue: 'peach', score: '64 PR', sub: '文档' },
                    ]}
                  />
  ),
  'file-list-card': () => (
    <FileListCard
                    tone="white"
                    title="最近文件"
                    files={[
                      { name: 'Q4-报价单.pdf', type: 'pdf', size: '4.2 MB', updated: '10 分钟前' },
                      { name: 'billing.ts', type: 'code', size: '3.8 KB', updated: '1 小时前' },
                      { name: '首页改版.png', type: 'img', size: '1.6 MB', updated: '昨天' },
                      { name: '发布说明.md', type: 'doc', size: '18 KB', updated: '2 天前' },
                    ]}
                  />
  ),
  'schedule-agenda-card': () => (
    <ScheduleAgendaCard
                    tone="sky"
                    dateLabel="11月27日 · 日程"
                    events={[
                      { time: '10:00', title: '产品双周评审', room: '会议室 3A', hue: 'periwinkle' },
                      { time: '14:00', title: '首页性能排查', room: '腾讯会议', hue: 'aqua' },
                      { time: '16:30', title: 'Q4 目标复盘', room: '大圆桌', hue: 'peach' },
                    ]}
                  />
  ),
  'disk-partitions-card': () => (
    <DiskPartitionsCard
                    tone="white"
                    title="存储卷"
                    volumes={[
                      { name: 'nvme-system', usedGb: 180, totalGb: 512, mount: '/' },
                      { name: 'raid-media', usedGb: 8400, totalGb: 10000, mount: '/mnt/media' },
                      { name: 'ssd-docker', usedGb: 310, totalGb: 512, mount: '/var/lib/docker' },
                    ]}
                  />
  ),
  'contact-list-card': () => (
    <ContactListCard
                    tone="white"
                    title="值班成员"
                    contacts={[
                      { name: '陆远', role: '主值班', initials: '陆', hue: 'sky', status: 'normal' },
                      { name: '沈清', role: '数据库', initials: '沈', hue: 'mint', status: 'normal' },
                      { name: '高翔', role: '网络', initials: '高', hue: 'peach', status: 'info' },
                      { name: '许诺', role: '安全', initials: '许', hue: 'lilac', status: 'disabled' },
                    ]}
                  />
  ),
  'habit-tracker-card': () => (
    <HabitTrackerCard
                    tone="mint"
                    title="习惯打卡"
                    habits={[
                      { name: '晨间阅读', hue: 'mint', days: [true, true, true, true, true, false, false] },
                      { name: '每日喝水', hue: 'sky', days: [true, true, true, true, false, false, false] },
                      { name: '晚间拉伸', hue: 'peach', days: [true, false, true, true, true, false, false] },
                    ]}
                  />
  ),
  'quick-settings-card': () => (
    <QuickSettingsCard
                    tone="white"
                    title="偏好设置"
                    settings={[
                      { id: '1', label: '自动深色模式', desc: '日落后开启', hue: 'periwinkle', defaultChecked: true },
                      { id: '2', label: '减弱动态效果', desc: '跟随系统设置', hue: 'sky', defaultChecked: false },
                      { id: '3', label: '错误自动上报', desc: '匿名发送诊断信息', hue: 'mint', defaultChecked: true },
                      { id: '4', label: '测试版功能', desc: '已开启 2 项', hue: 'peach', defaultChecked: true },
                    ]}
                  />
  ),
  'funnel-card': () => (
    <FunnelCard
                    tone="periwinkle"
                    title="注册转化漏斗"
                    steps={[
                      { label: '落地页访问', count: '32,000', pct: 100 },
                      { label: '开始试用', count: '14,800', pct: 68 },
                      { label: '创建项目', count: '6,120', pct: 44 },
                      { label: '付费升级', count: '1,480', pct: 22 },
                    ]}
                  />
  ),
  'hero-metric-card': () => (
    <HeroMetricCard
                    tone="sky-dark"
                    label="月活跃用户"
                    value="128,490"
                    delta="环比 +14.2%"
                    subMetrics={[
                      { label: '日活', value: '42.6k' },
                      { label: '次日留存', value: '68.4%' },
                      { label: '平均时长', value: '14.2m' },
                    ]}
                  />
  ),
  'donut-chart-card': () => (
    <DonutChartCard
                    tone="white"
                    title="流量来源占比"
                    totalValue="100%"
                    totalLabel="总访问"
                    segments={[
                      { name: '自然搜索', value: 44, display: '44%', color: 'var(--glaze-periwinkle-500)' },
                      { name: '直接访问', value: 28, display: '28%', color: 'var(--glaze-aqua-500)' },
                      { name: '社区推荐', value: 18, display: '18%', color: 'var(--glaze-peach-500)' },
                      { name: '其他', value: 10, display: '10%', color: 'var(--glaze-rose-500)' },
                    ]}
                  />
  ),
  'item-list-card': () => (
    <ItemListCard
                    tone="white"
                    title="核心服务"
                    summary="4 个"
                    rows={[
                      { mark: <Broadcast size={16} />, hue: 'sky', name: 'API 网关集群', subtitle: '12 实例运行中', value: '12 ms', status: 'normal' },
                      { mark: <HardDrives size={16} />, hue: 'mint', name: '主数据库集群', subtitle: '主从同步正常', value: '4 ms', status: 'normal' },
                      { mark: <Cpu size={16} />, hue: 'peach', name: '图像转码队列', subtitle: '堆积 18 项任务', value: '78%', status: 'warning' },
                      { mark: <Pulse size={16} />, hue: 'lilac', name: '推送服务', subtitle: '长连接在线', value: '4.2k', status: 'info' },
                    ]}
                  />
  ),
  'calendar-card': () => (
    <CalendarCard tone="lilac" defaultYear={2026} defaultMonth={11} todayDay={27} eventDays={[4, 11, 18, 20, 27]} />
  ),
  'grouped-bar-chart-card': () => (
    <GroupedBarChartCard
                    tone="white"
                    title="季度营收对比"
                    legendA="今年"
                    legendB="去年"
                    groups={[
                      { label: 'Q1', a: 280, b: 210 },
                      { label: 'Q2', a: 340, b: 255 },
                      { label: 'Q3', a: 390, b: 295 },
                      { label: 'Q4', a: 460, b: 340 },
                    ]}
                  />
  ),
  'kanban-mini-card': () => (
    <KanbanMiniCard
                    tone="white"
                    title="本次迭代"
                    columns={[
                      {
                        name: '进行中',
                        hue: 'sky',
                        cards: [
                          { title: '补全接口文档', tag: '文档', owner: '周舟' },
                          { title: '订单页联调', tag: '前端', owner: '林一' },
                        ],
                      },
                      {
                        name: '已完成',
                        hue: 'mint',
                        cards: [
                          { title: '支付回调重构', tag: '后端', owner: '林一' },
                          { title: '登录页改版', tag: '设计', owner: '陈晨' },
                        ],
                      },
                    ]}
                  />
  ),
  'activity-feed-card': () => (
    <ActivityFeedCard
                    tone="white"
                    title="团队动态"
                    feed={[
                      { user: '林一', initials: '林', hue: 'rose', action: '合并了', target: 'PR #142 订单导出', time: '5 分钟前' },
                      { user: '周舟', initials: '周', hue: 'aqua', action: '更新了', target: '接口文档', time: '22 分钟前' },
                      { user: '吴越', initials: '吴', hue: 'peach', action: '发布了', target: 'v2.3.0', time: '1 小时前' },
                      { user: '陈晨', initials: '陈', hue: 'lemon', action: '通过了', target: '支付回调评审', time: '2 小时前' },
                    ]}
                  />
  ),
  'server-rack-card': () => (
    <ServerRackCard
                    tone="ink"
                    rackName="Core Rack #01"
                    blades={[
                      { id: 'BLD-01', role: 'Ingress', load: 34, status: 'normal', temp: '42°C' },
                      { id: 'BLD-02', role: 'Database', load: 62, status: 'normal', temp: '51°C' },
                      { id: 'BLD-03', role: 'Storage', load: 48, status: 'normal', temp: '45°C' },
                      { id: 'BLD-04', role: 'AI Worker', load: 88, status: 'warning', temp: '68°C' },
                    ]}
                  />
  ),
  'floor-plan-sensor-card': () => (
    <FloorPlanSensorCard
                    tone="aqua"
                    title="全屋传感器"
                    rooms={[
                      { name: '客厅', temp: '23.4°', humidity: '52%', lightOn: true, hue: 'peach' },
                      { name: '主卧', temp: '22.0°', humidity: '54%', lightOn: false, hue: 'lilac' },
                      { name: '书房', temp: '24.1°', humidity: '48%', lightOn: true, hue: 'sky' },
                      { name: '厨房', temp: '25.0°', humidity: '58%', lightOn: false, hue: 'mint' },
                    ]}
                  />
  ),
  'chat-preview-card': () => (
    <ChatPreviewCard
      tone="white"
      channel="产品研发群"
      messages={[
        { sender: '周舟', text: '登录页改版什么时候上线？', time: '10:02' },
        { sender: '林一', text: '今晚灰度，明早全量', mine: true, time: '10:05' },
      ]}
    />
  ),
  'gallery-showcase-card': ({ toast }) => (
    <GalleryShowcaseCard
      tone="white"
      platform="figma"
      title="林墨工作室"
      handle="@linmo.design"
      subtitle="28 个文件 · 4.2 万次复用"
      items={[
        { id: 'gs1', title: '后台界面套件 v2', subtitle: 'UI Kit', likes: 842, views: '18K', hue: 'periwinkle', artStyle: 'ui-grid' },
        { id: 'gs2', title: '配色方案合集', subtitle: '配色', likes: 624, views: '12K', hue: 'rose', artStyle: 'palette' },
        { id: 'gs3', title: '记账 App 原型', subtitle: 'iOS', likes: 519, views: '9.4K', hue: 'sky', artStyle: 'mobile-app' },
        { id: 'gs4', title: '中文排版规范', subtitle: 'Type', likes: 412, views: '7.8K', hue: 'mint', artStyle: 'typography' },
      ]}
      onFollowChange={(f) => toast({ title: f ? '已关注' : '已取消关注', status: 'normal' })}
      onSelect={(item) => toast({ title: `预览作品：${item.title}`, status: 'info' })}
    />
  ),
  'incident-log-card': () => (
    <IncidentLogCard
                    tone="white"
                    title="近期告警"
                    incidents={[
                      { id: 'INC-21', title: '缓存节点短暂抖动', service: 'Edge CDN', status: 'warning', statusLabel: '已恢复', time: '20 分钟前' },
                      { id: 'INC-20', title: '弹性扩容 2 实例', service: 'API Pool', status: 'info', statusLabel: '已完成', time: '2 小时前' },
                      { id: 'INC-19', title: '例行灾备演练通过', service: 'Core DB', status: 'normal', statusLabel: '正常', time: '8 小时前' },
                    ]}
                  />
  ),
  'data-table-card': () => (
    <DataTableCard tone="white" title="交付物" rows={SAMPLE_TABLE_ROWS} />
  ),
  'hierarchy-card': () => (
    <HierarchyCard
                    tone="white"
                    rootTitle="Platform Core"
                    rootSubtitle="4 区域多活 · 142 Pods"
                    rootIcon={<House size={18} />}
                    groups={[
                      {
                        mark: <Broadcast size={16} />,
                        hue: 'aqua',
                        name: '接入层',
                        meta: 'Edge',
                        status: 'normal',
                        statusLabel: '在线',
                        children: [{ name: 'HTTP/3 网关', tag: 'Edge', tagHue: 'aqua', meta: '18 节点', status: 'normal' }],
                      },
                      {
                        mark: <Stack size={16} />,
                        hue: 'periwinkle',
                        name: '服务层',
                        meta: 'Mesh',
                        status: 'normal',
                        statusLabel: '健康',
                        children: [{ name: '业务集群', tag: 'K8s', tagHue: 'periwinkle', meta: '142 Pods', status: 'normal' }],
                      },
                      {
                        mark: <HardDrives size={16} />,
                        hue: 'mint',
                        name: '存储层',
                        meta: 'Data',
                        status: 'normal',
                        statusLabel: '同步中',
                        children: [{ name: '分布式主从库', tag: 'PG', tagHue: 'mint', meta: '延迟 0 ms', status: 'normal' }],
                      },
                    ]}
                  />
  ),
  'phase-timeline-card': () => (
    <PhaseTimelineCard
                    tone="white"
                    title="发布计划"
                    subtitle="4 个阶段 · 已完成 2 个"
                    phases={[
                      { name: '需求冻结', date: '11/01', state: 'done' },
                      { name: '设计定稿', date: '11/12', state: 'done' },
                      { name: '工程验收', date: '11/27', state: 'cur' },
                      { name: '全量上线', date: '12/05', state: 'todo' },
                    ]}
                  />
  ),
  'kpi-strip-card': () => (
    <KpiStripCard
                    tone="white"
                    metrics={[
                      { label: '总营收', value: '¥462.8万', delta: '+21%', status: 'normal', sub: '目标 ¥380万' },
                      { label: '活跃客户', value: '1,284', delta: '+64', status: 'normal', sub: '月留存 96.4%' },
                      { label: '平均响应', value: '14 ms', delta: '-18%', status: 'info', sub: 'P95 · 近 7 天' },
                      { label: '满意度', value: '4.92', delta: '+0.1', status: 'normal', sub: '1,420 条评价' },
                    ]}
                  />
  ),
  'pricing-plans-card': () => (
    <PricingPlansCard
                    tone="white"
                    plans={[
                      { id: 's', name: '标准版', price: '¥199', period: '/月', hue: 'sky', features: ['10 名成员', '5 个项目', '邮件支持'] },
                      { id: 'p', name: '专业版', price: '¥699', period: '/月', badge: '推荐', hue: 'periwinkle', highlighted: true, features: ['不限成员', '不限项目', '优先客服'] },
                      { id: 'e', name: '企业版', price: '定制', period: '年度', hue: 'aqua', features: ['私有部署', 'SSO 登录', 'SLA 99.99%'] },
                    ]}
                  />
  ),
  'service-status-matrix-card': () => (
    <ServiceStatusMatrixCard
                    tone="white"
                    title="服务可用性"
                    services={[
                      { name: '身份认证', region: '全球', uptime: '100%', status: 'normal', bars: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1] },
                      { name: '消息推送', region: '亚太', uptime: '99.95%', status: 'normal', bars: [1, 1, 1, 1, 0, 1, 1, 1, 1, 1] },
                    ]}
                  />
  ),
  'gantt-schedule-card': () => (
    <GanttScheduleCard
                    tone="white"
                    title="迭代排期"
                    weeks={['W1', 'W2', 'W3', 'W4']}
                    lanes={[
                      { name: '登录页改版', owner: '周舟', startPct: 0, widthPct: 40, hue: 'lilac' },
                      { name: '订单接口重构', owner: '林一', startPct: 25, widthPct: 50, hue: 'sky' },
                      { name: '联调与验收', owner: '全员', startPct: 60, widthPct: 40, hue: 'mint' },
                    ]}
                  />
  ),
  'release-changelog-card': () => (
    <ReleaseChangelogCard
                    tone="white"
                    releases={[
                      { version: 'v2.0.0', date: '11-27', hue: 'mint', title: '团队空间与权限', highlights: ['按角色分配权限', '导出操作记录'] },
                      { version: 'v1.8.0', date: '11-15', hue: 'sky', title: '账单与发票', highlights: ['在线开票', '月度账单邮件'] },
                      { version: 'v1.5.0', date: '11-02', hue: 'periwinkle', title: '搜索提速', highlights: ['全文检索', '键盘快捷键'] },
                    ]}
                  />
  ),
  'resource-allocation-card': () => (
    <ResourceAllocationCard
                    tone="white"
                    title="算力配额"
                    teams={[
                      { name: '核心平台', share: 40, hue: 'periwinkle', members: ['林', '陆'], quota: '128C' },
                      { name: 'AI 实验室', share: 30, hue: 'lilac', members: ['周'], quota: '8 GPU' },
                      { name: '数据工程', share: 20, hue: 'aqua', members: ['陈'], quota: '64C' },
                      { name: '测试环境', share: 10, hue: 'peach', members: ['吴'], quota: '32C' },
                    ]}
                  />
  ),
  'command-palette-bar-card': ({ toast }) => (
    <CommandPaletteBarCard
                    tone="ink"
                    quickActions={[
                      { label: '新建工单', shortcut: '⌘N' },
                      { label: '切换主题', shortcut: '⌘T' },
                      { label: '导出报表', shortcut: '⌘E' },
                    ]}
                    onAction={(label) => toast({ title: `已执行：${label}`, status: 'info' })}
                  />
  ),
  'metric-comparison-table-card': () => (
    <MetricComparisonTableCard
                    tone="white"
                    title="节点对比"
                    columns={['上海', '北京', '新加坡']}
                    rows={[
                      { metric: 'P99 延迟', values: ['12 ms', '16 ms', '34 ms'], bestIndex: 0 },
                      { metric: '峰值 QPS', values: ['18,400', '16,900', '19,200'], bestIndex: 2 },
                      { metric: '月可用率', values: ['99.99%', '99.97%', '99.98%'], bestIndex: 0 },
                    ]}
                  />
  ),
  'ai-token-budget-card': () => (
    <AiTokenBudgetCard
      label="上下文预算"
      usage={{
        usedTokens: 54_800,
        maxTokens: 200_000,
        inputTokens: 21_000,
        cachedTokens: 24_200,
        reasoningTokens: 5_800,
        outputTokens: 3_800,
        estimatedCost: '$0.16',
      }}
      cacheHitRate="64%"
      tone="white"
    />
  ),
  'ai-agent-status-card': () => (
    <AiAgentStatusCard
      agentName="代码助手"
      modelName="Gemini 3 Pro"
      status="normal"
      statusText="运行中"
      activeSubagents={3}
      ttft="0.42s"
      tone="mint"
    />
  ),
  'ai-prompt-bar-card': ({ toast }) => (
    <AiPromptBarCard
      onSubmitPrompt={(prompt) => toast({ title: '已发送', description: prompt, status: 'info' })}
    />
  ),
  'ai-approval-card': ({ toast }) => (
    <AiApprovalCard
      title="扩容生产网关"
      description="inference-gateway 副本 6 → 10，每月多 $420。"
      command="kubectl scale deploy/inference-gateway --replicas=10 -n prod-ai"
      risk="high"
      onDecision={(d) =>
        toast({
          title: d === 'approved' ? '已批准' : '已拒绝',
          status: d === 'approved' ? 'normal' : 'warning',
        })
      }
    />
  ),
  'ai-plan-queue-card': () => (
    <AiPlanQueueCard
      steps={[
        { id: '1', title: '读取订单表结构', status: 'done', duration: '0.4s' },
        { id: '2', title: '编写导出接口', status: 'done', duration: '2.1s' },
        { id: '3', title: '运行类型检查', status: 'running' },
        { id: '4', title: '提交合并请求', status: 'pending' },
      ]}
      queueItems={[
        { id: 'q1', title: '更新接口文档', meta: '文档', status: 'running' },
        { id: 'q2', title: '部署到预发环境', meta: '部署', status: 'pending' },
      ]}
    />
  ),
  'ai-sources-card': () => (
    <AiSourcesCard
      sources={[
        {
          id: 's1',
          title: 'PostgreSQL 连接与认证配置',
          url: 'https://www.postgresql.org/docs/current/runtime-config-connection.html',
          domain: 'postgresql.org',
          snippet: 'max_connections 默认 100，调大前先确认内存够用。',
          score: 0.98,
          hue: 'periwinkle',
        },
        {
          id: 's2',
          title: 'PgBouncer 配置说明',
          url: 'https://www.pgbouncer.org/config.html',
          domain: 'pgbouncer.org',
          snippet: 'transaction 模式下，事务结束后连接立即归还，适合短事务的 Web 服务。',
          score: 0.94,
          hue: 'sky',
        },
        {
          id: 's3',
          title: 'HikariCP：连接池该设多大',
          url: 'https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing',
          domain: 'github.com',
          snippet: '连接数 ≈ CPU 核数 × 2 + 磁盘数，连接池不是越大越好。',
          score: 0.91,
          hue: 'mint',
        },
      ]}
    />
  ),
  'ai-assistant-card': () => <AiAssistantCard />,
  'ai-trace-inspector-card': () => (
    <AiTraceInspectorCard
      steps={[
        { id: '1', label: '检索近 4 小时网关 P99 指标', status: 'complete', duration: '140ms' },
        {
          id: '2',
          label: '关联发布日志与缓存命中率变化',
          status: 'complete',
          duration: '260ms',
          links: [{ label: 'grafana/p99', href: 'https://grafana.example.com/d/p99' }],
        },
        { id: '3', label: '输出限速与副本分流建议', status: 'complete', duration: '310ms' },
      ]}
      toolCall={{
        name: 'query_prometheus',
        title: '查询延迟指标',
        state: 'output-available',
        duration: '140ms',
        input: { cluster: 'ap-east-1', metric: 'http_p99_ms' },
        output: { peakMs: 842, baselineMs: 112 },
      }}
    />
  ),
  'ai-workspace-console-card': () => (
    <AiWorkspaceConsoleCard
      tree={[
        {
          path: 'src',
          name: 'src/api',
          type: 'folder',
          children: [
            { path: 'src/api/orders.ts', name: 'orders.ts', type: 'file', status: 'added' },
            { path: 'src/api/export.ts', name: 'export.ts', type: 'file', status: 'added' },
            { path: 'src/api/rate-limit.ts', name: 'rate-limit.ts', type: 'file', status: 'modified' },
          ],
        },
      ]}
      defaultPath="src/api/rate-limit.ts"
      files={{
        'src/api/orders.ts': {
          path: 'src/api/orders.ts',
          language: 'ts',
          code: `export async function listOrders(page = 1) {\n  return db.order.findMany({ skip: (page - 1) * 20, take: 20 })\n}`,
        },
        'src/api/export.ts': {
          path: 'src/api/export.ts',
          language: 'ts',
          code: `export async function exportOrders(month: string) {\n  const rows = await listOrders()\n  return toCsv(rows, month)\n}`,
        },
        'src/api/rate-limit.ts': {
          path: 'src/api/rate-limit.ts',
          language: 'diff',
          diff: true,
          code: `--- a/rate-limit.ts\n+++ b/rate-limit.ts\n- const LIMIT = 60\n+ const LIMIT = 120\n+ const WINDOW_MS = 60_000`,
        },
      }}
    />
  ),
  'ai-model-eval-card': ({ toast }) => (
    <AiModelEvalCard
      rows={[
        { id: 'gemini-3-pro', name: 'Gemini 3 Pro', provider: 'Google', contextWindow: '1M', tag: '推理强', hue: 'periwinkle', ttft: '0.42s', throughput: '118 tok/s', costPer1M: '$1.25', reasoningScore: 96, codingScore: 95, status: 'normal' },
        { id: 'claude-4-sonnet', name: 'Claude 4 Sonnet', provider: 'Anthropic', contextWindow: '200k', tag: '擅长编码', hue: 'peach', ttft: '0.58s', throughput: '92 tok/s', costPer1M: '$3.00', reasoningScore: 93, codingScore: 97, status: 'normal' },
        { id: 'gpt-5-mini', name: 'GPT-5 Mini', provider: 'OpenAI', contextWindow: '128k', tag: '速度快', hue: 'mint', ttft: '0.21s', throughput: '185 tok/s', costPer1M: '$0.30', reasoningScore: 86, codingScore: 88, status: 'info' },
      ]}
      onSelectDefault={(id) => toast({ title: '已设为默认模型', description: id, status: 'normal' })}
    />
  ),
  'service-mesh-card': () => (
    <ServiceMeshCard
      title="交易服务"
      badge="MESH"
      status="normal"
      statusLabel="4/4 在线"
      metrics={[
        { label: 'P99 延迟', value: '18ms' },
        { label: '吞吐', value: '9.4k rps' },
        { label: '错误率', value: '0.02%' },
      ]}
      nodes={[
        {
          id: 'm-gw',
          type: 'topologyNode',
          position: { x: 16, y: 78 },
          data: { label: 'Ingress GW', subtitle: 'TLS 1.3', kind: 'gateway', tone: 'sky-dark', hue: 'sky' },
        },
        {
          id: 'm-api',
          type: 'topologyNode',
          position: { x: 256, y: 20 },
          data: { label: 'Order API', subtitle: '8 pods', kind: 'service', hue: 'periwinkle' },
        },
        {
          id: 'm-db',
          type: 'topologyNode',
          position: { x: 256, y: 136 },
          data: { label: 'PG Primary', subtitle: '12ms', kind: 'database', hue: 'peach' },
        },
      ]}
      edges={[
        { id: 'me-1', source: 'm-gw', target: 'm-api', type: 'topologyEdge', data: { label: 'gRPC · 6ms' } },
        { id: 'me-2', source: 'm-gw', target: 'm-db', type: 'topologyEdge', data: { label: 'Read · 9ms', dashed: true } },
      ]}
    />
  ),
  'topology-map-card': ({ toast }) => (
    <TopologyMapCard
      title="生产网络拓扑"
      subtitle="4 个节点 · 3 条链路"
      tag="VPC-PROD"
      status="normal"
      statusLabel="全部正常"
      onExpand={() => toast({ title: '已全屏打开', status: 'info' })}
      nodes={[
        {
          id: 'tm-group',
          type: 'topologyGroup',
          position: { x: 274, y: 16 },
          style: { width: 512, height: 248 },
          data: { label: 'AZ-A · 业务子网', subtitle: '10.20.1.0/24', kind: 'az', badge: 'AZ-A', hue: 'periwinkle', summary: '3 节点在线' },
        },
        {
          id: 'tm-edge',
          type: 'topologyNode',
          position: { x: 20, y: 98 },
          data: { label: 'Edge ALB', subtitle: '10.20.0.10', kind: 'load-balancer', tone: 'sky-dark', hue: 'sky' },
        },
        {
          id: 'tm-svc',
          type: 'topologyNode',
          parentId: 'tm-group',
          extent: 'parent',
          position: { x: 20, y: 84 },
          data: { label: 'Checkout API', subtitle: 'k8s · 10 pods', kind: 'service', hue: 'periwinkle' },
        },
        {
          id: 'tm-cache',
          type: 'topologyNode',
          parentId: 'tm-group',
          extent: 'parent',
          position: { x: 274, y: 46 },
          data: { label: 'Redis Cache', subtitle: '0.4ms', kind: 'cache', hue: 'rose' },
        },
        {
          id: 'tm-pg',
          type: 'topologyNode',
          parentId: 'tm-group',
          extent: 'parent',
          position: { x: 274, y: 146 },
          data: { label: 'PostgreSQL', subtitle: 'Primary RW', kind: 'database', hue: 'peach' },
        },
      ]}
      edges={[
        { id: 'tme-1', source: 'tm-edge', target: 'tm-svc', type: 'topologyEdge', data: { label: 'HTTPS · 1.8G' } },
        { id: 'tme-2', source: 'tm-svc', target: 'tm-cache', type: 'topologyEdge', data: { label: '0.4ms' } },
        { id: 'tme-3', source: 'tm-svc', target: 'tm-pg', type: 'topologyEdge', data: { label: 'SQL · 9ms' } },
      ]}
    />
  ),
  'command-launcher-card': ({ toast }) => (
    <CommandLauncherCard
      tone="white"
      title="快捷命令"
      items={[
        { label: '新建流水线', shortcut: '⌘D' },
        { label: '切换到生产集群', shortcut: '⌘P' },
        { label: '导出本月指标', shortcut: '⌘E' },
        { label: '打开诊断助手', shortcut: '⌘I' },
      ]}
      onSelect={(label) => toast({ title: `已执行：${label}`, status: 'info' })}
    />
  ),
  'date-range-card': () => (
    <DateRangeCard
      tone="white"
      title="统计周期"
      accent="periwinkle"
    />
  ),
  'otp-verify-card': ({ toast }) => (
    <OtpVerifyCard
      tone="white"
      expectedCode="248910"
      onVerify={(_, ok) =>
        toast({
          title: ok ? '验证通过' : '验证码不对，试试 248910',
          status: ok ? 'normal' : 'warning',
        })
      }
    />
  ),
  'node-health-chain-card': () => (
    <NodeHealthChainCard
      tone="white"
      title="支付链路"
      summaryStatus="normal"
      summaryLabel="端到端 14ms"
      nodes={[
        { id: 'c1', label: 'Edge ALB', kind: 'load-balancer', hue: 'sky', status: 'normal', latency: '4ms' },
        { id: 'c2', label: 'Checkout', kind: 'service', hue: 'periwinkle', status: 'normal', latency: '6ms' },
        { id: 'c3', label: 'Redis', kind: 'cache', hue: 'mint', status: 'normal', latency: '1ms' },
        { id: 'c4', label: 'Postgres', kind: 'database', hue: 'peach', status: 'normal', latency: '3ms' },
      ]}
    />
  ),
  'quick-form-card': ({ toast }) => (
    <QuickFormCard
      tone="white"
      onSubmitValues={(v) =>
        toast({ title: '工单已提交', description: `${v.title} (${v.category})`, status: 'normal' })
      }
    />
  ),
  'split-compare-card': () => (
    <SplitCompareCard
      tone="white"
      left={{
        badge: '稳定版 v4.11',
        badgeHue: 'sky',
        title: '主集群',
        status: 'normal',
        statusLabel: '90% 流量',
        metrics: [
          { label: 'P99 延迟', value: '24ms' },
          { label: '错误率', value: '0.02%' },
          { label: 'CPU 均值', value: '52%' },
        ],
        snippet: 'protocol: http2\npool_size: 128\nkeepalive: 30s',
      }}
      right={{
        badge: '灰度 v4.12',
        badgeHue: 'mint',
        title: '灰度集群',
        status: 'normal',
        statusLabel: '10% 流量',
        metrics: [
          { label: 'P99 延迟', value: '18ms' },
          { label: '错误率', value: '0.00%' },
          { label: 'CPU 均值', value: '41%' },
        ],
        snippet: 'protocol: http3-quic\npool_size: 256\nkeepalive: 60s',
      }}
    />
  ),
  'social-follower-card': ({ toast }) => (
    <SocialFollowerCard
      platform="youtube"
      handle="@LinmoDev"
      followers="58.9K"
      delta="+2.4K"
      verified
      showBell
      trendBars={[38, 52, 46, 68, 74, 86, 100]}
      tone="white"
      onFollowChange={(f) =>
        toast({ title: f ? '已订阅 @LinmoDev' : '已取消订阅', status: f ? 'normal' : 'info' })
      }
    />
  ),
  'social-status-card': () => (
    <SocialStatusCard
      platform="spotify"
      status="normal"
      statusLabel="正在听歌"
      activity="Midnight City"
      detail="M83 · Hurry Up, We're Dreaming"
      elapsed="02:18 / 04:03"
      tone="mint"
      href="https://open.spotify.com"
    />
  ),
  'social-qr-card': ({ toast }) => (
    <SocialQrCard
      platform="wechat"
      title="加我微信"
      handle="linmo_studio"
      tone="mint"
      onCopy={(id) => toast({ title: '已复制微信号', description: id, status: 'normal' })}
    />
  ),
  'social-support-card': ({ toast }) => (
    <SocialSupportCard
      platform="coffee"
      title="请我喝杯咖啡"
      tiers={['1 杯', '3 杯', '5 杯']}
      supporters={186}
      goalPercent={78}
      tone="peach"
      onSupport={(tier) => toast({ title: `感谢支持（${tier}）`, status: 'normal' })}
    />
  ),
  'social-community-invite-card': ({ toast }) => (
    <SocialCommunityInviteCard
      platform="discord"
      communityName="独立开发者社区"
      subtitle="每周四 20:00 语音分享"
      onlineCount="348 在线"
      memberCount="12.4K 成员"
      tone="periwinkle"
      onJoinChange={(j) => toast({ title: j ? '已加入' : '已退出', status: 'normal' })}
    />
  ),
  'social-platform-row-card': ({ toast }) => (
    <SocialPlatformRowCard
      title="全平台粉丝"
      totalFollowers="248.6K"
      totalDelta="+7.4%"
      tone="white"
      platforms={[
        { id: 'bili', platform: 'bilibili', followers: '92.4K', delta: '+8.2%' },
        { id: 'xhs', platform: 'xiaohongshu', followers: '68.5K', delta: '+11%' },
        { id: 'x', platform: 'x', followers: '49.6K', delta: '+4.1%' },
        { id: 'gh', platform: 'github', followers: '38.1K', delta: '+5.2%' },
      ]}
      onPlatformClick={(item) => toast({ title: `打开 ${item.label ?? item.platform} 主页`, description: `${item.followers} 粉丝`, status: 'info' })}
    />
  ),
  'social-post-highlight-card': ({ toast }) => (
    <SocialPostHighlightCard
      platform="x"
      author="林墨 Linmo"
      handle="@linmo_ui"
      timestamp="2 小时前"
      content="新视频发了：用一个周末把个人主页重做了一遍，过程和踩过的坑都在里面，欢迎来看。"
      pinned
      likes={1284}
      replies="96"
      reposts="312"
      views="48.2K"
      tone="sky"
      onLikeChange={(liked) => toast({ title: liked ? '已点赞' : '已取消点赞', status: 'info' })}
    />
  ),
  'social-newsletter-card': ({ toast }) => (
    <SocialNewsletterCard
      platform="substack"
      title="设计工程周刊"
      description="第 86 期 · 上周五发出"
      subscribers="18.4K 读者"
      cadence="每周五 · 免费"
      tone="sky"
      onSubscribe={(email) => toast({ title: '订阅成功', description: `已向 ${email} 发送欢迎邮件`, status: 'normal' })}
    />
  ),
  'social-video-drop-card': ({ toast }) => (
    <SocialVideoDropCard
      platform="bilibili"
      title="周末重做个人主页：从草图到上线"
      subtitle="EP.42 · 设计与前端"
      duration="18:42"
      views="84.2K 播放"
      likes="6.4K"
      publishedAt="昨天更新"
      tone="white"
      onPlay={() => toast({ title: '正在打开 B站 视频', status: 'info' })}
      onSubscribeChange={(s) => toast({ title: s ? '已关注 UP 主' : '已取消关注', status: 'normal' })}
    />
  ),
  'social-github-contrib-card': ({ toast }) => (
    <SocialGithubContribCard
      username="pengtikui"
      subtitle="132 个仓库 · 上海"
      totalCommits="1,428"
      streak="连续 42 天"
      stars="4.6K"
      tone="white"
      onFollowChange={(f) => toast({ title: f ? '已关注 @pengtikui' : '已取消关注', status: 'normal' })}
    />
  ),
  'social-app-download-card': ({ toast }) => (
    <SocialAppDownloadCard
      store="appstore"
      appName="轻记"
      tagline="笔记与待办清单"
      category="效率 · 免费"
      rating="4.9"
      reviewCount="3.2K 评分"
      versionInfo="v2.4 · 42 MB"
      devices={['iOS', 'macOS', 'iPadOS']}
      appIconHue="periwinkle"
      tone="white"
      onDownload={() => toast({ title: '正在打开 App Store', status: 'normal' })}
    />
  ),
  'social-links-stack-card': ({ toast }) => (
    <SocialLinksStackCard
      name="林墨 Linmo"
      handle="@linmo.design"
      initials="林"
      avatarHue="lilac"
      verified
      tone="white"
      links={[
        { id: 'l1', title: '开源项目', subtitle: 'GitHub · 132 个仓库', platform: 'github', badge: '4.6K ★' },
        { id: 'l2', title: 'B站频道', subtitle: '每周五更新', platform: 'bilibili', badge: '92.4K' },
        { id: 'l3', title: '小红书', subtitle: '配色和版式笔记', platform: 'xiaohongshu', badge: 'HOT' },
        { id: 'l4', title: '小宇宙播客', subtitle: 'EP.28 独立创作者访谈', platform: 'xiaoyuzhou', badge: 'NEW' },
        { id: 'l5', title: '知识星球', subtitle: '答疑和作品点评', platform: 'zsxq', badge: '3.2K' },
      ]}
      socialBar={['x', 'github', 'bilibili', 'xiaohongshu', 'wechat']}
      onLinkClick={(item) => toast({ title: `正在打开 ${item.title}`, status: 'info' })}
      onSocialClick={(p) => toast({ title: `正在打开 ${p}`, status: 'info' })}
    />
  ),
  'social-presence-list-card': ({ toast }) => (
    <SocialPresenceListCard
      title="各平台状态"
      overallStatus="normal"
      overallLabel="4 个在线"
      tone="white"
      accounts={[
        { id: 'p1', platform: 'bilibili', handle: '林墨Design', status: 'error', statusText: '直播中 · 写代码', followers: '92.4K' },
        { id: 'p2', platform: 'github', handle: '@pengtikui', status: 'normal', statusText: '刚推送 3 个提交', followers: '38.1K' },
        { id: 'p3', platform: 'netease-music', handle: '林墨的歌单', status: 'info', statusText: '正在听 · 夜航星', followers: '4.2K' },
        { id: 'p4', platform: 'discord', handle: 'linmo#0420', status: 'normal', statusText: '在线', followers: '6.2K' },
        { id: 'p5', platform: 'xiaohongshu', handle: '@林墨聊设计', status: 'warning', statusText: '28 分钟前发布笔记', followers: '68.5K' },
      ]}
      onAccountClick={(acc) => toast({ title: `${acc.handle} · ${acc.statusText}`, status: 'info' })}
    />
  ),
  'social-milestone-feed-card': ({ toast }) => (
    <SocialMilestoneFeedCard
      title="里程碑"
      summary="近 90 天"
      tone="white"
      milestones={[
        { id: 'm1', platform: 'bilibili', title: '粉丝破 10 万', metric: '100K 粉', date: '11月24日' },
        { id: 'm2', platform: 'xiaohongshu', title: '配色教程上热门', metric: '12.4W 赞', date: '11月12日' },
        { id: 'm3', platform: 'github', title: '开源项目登上周榜', metric: '4.6K ★', date: '10月29日' },
        { id: 'm4', platform: 'youtube', title: '单条视频播放破 10 万', metric: '108K 播', date: '10月14日' },
        { id: 'm5', platform: 'xiaoyuzhou', title: '播客订阅破 3 万', metric: '31.2K 订', date: '09月28日' },
      ]}
      onSelect={(item) => toast({ title: item.title, description: item.metric, status: 'normal' })}
    />
  ),
  'social-audience-trend-card': () => (
    <SocialAudienceTrendCard
      title="全网涨粉趋势"
      tone="white"
      channels={[
        {
          id: 'all',
          platform: 'website',
          label: '全网',
          totalFollowers: '312.6K',
          delta: '+18.4K / 30 天',
          engagementRate: '6.8%',
          dailyAvg: '+614',
          hue: 'periwinkle',
          data: [
            { date: '11/01', followers: 294200 },
            { date: '11/06', followers: 297800 },
            { date: '11/11', followers: 301500 },
            { date: '11/16', followers: 304900 },
            { date: '11/21', followers: 308700 },
            { date: '11/26', followers: 312600 },
          ],
        },
        {
          id: 'bili',
          platform: 'bilibili',
          totalFollowers: '92.4K',
          delta: '+7.6K',
          engagementRate: '8.4%',
          dailyAvg: '+253',
          data: [
            { date: '11/01', followers: 84800 },
            { date: '11/06', followers: 86100 },
            { date: '11/11', followers: 87900 },
            { date: '11/16', followers: 89200 },
            { date: '11/21', followers: 91000 },
            { date: '11/26', followers: 92400 },
          ],
        },
        {
          id: 'xhs',
          platform: 'xiaohongshu',
          totalFollowers: '68.5K',
          delta: '+6.2K',
          engagementRate: '9.1%',
          dailyAvg: '+206',
          data: [
            { date: '11/01', followers: 62300 },
            { date: '11/06', followers: 63400 },
            { date: '11/11', followers: 65100 },
            { date: '11/16', followers: 66200 },
            { date: '11/21', followers: 67300 },
            { date: '11/26', followers: 68500 },
          ],
        },
        {
          id: 'x',
          platform: 'x',
          totalFollowers: '49.6K',
          delta: '+2.4K',
          engagementRate: '4.5%',
          dailyAvg: '+80',
          data: [
            { date: '11/01', followers: 47200 },
            { date: '11/06', followers: 47600 },
            { date: '11/11', followers: 48100 },
            { date: '11/16', followers: 48600 },
            { date: '11/21', followers: 49100 },
            { date: '11/26', followers: 49600 },
          ],
        },
      ]}
    />
  ),
  'social-hub-banner-card': ({ toast }) => (
    <SocialHubBannerCard
      name="林墨 Linmo"
      handle="@linmo.design"
      bio="独立设计师，做界面也写代码，各平台同步更新。"
      initials="林"
      avatarHue="periwinkle"
      verified
      location="上海 · 远程"
      tags={['界面设计', '开源', '视频']}
      status="normal"
      statusLabel="在线"
      totalAudience="312.6K"
      audienceDelta="+8.4% / 30 天"
      profileUrl="https://linmo.design"
      tone="white"
      platforms={[
        { id: 'h1', platform: 'bilibili', handle: '林墨Design', followers: '92.4K', delta: '+8.2%', status: 'error', statusText: '直播中' },
        { id: 'h2', platform: 'xiaohongshu', handle: '@林墨聊设计', followers: '68.5K', delta: '+11%', status: 'normal', statusText: '刚更新' },
        { id: 'h3', platform: 'youtube', handle: '@LinmoDev', followers: '58.9K', delta: '+9.4%', status: 'normal', statusText: '周更' },
        { id: 'h4', platform: 'x', name: 'X (Twitter)', handle: '@linmo_ui', followers: '49.6K', delta: '+4.1%', status: 'normal', statusText: '活跃' },
        { id: 'h5', platform: 'github', handle: 'pengtikui', followers: '38.1K', delta: '+5.2%', status: 'normal', statusText: '刚提交' },
        { id: 'h6', platform: 'wechat-mp', handle: '林墨设计工程', followers: '24.8K', delta: '+6.0%', status: 'info', statusText: '每周五' },
        { id: 'h7', platform: 'xiaoyuzhou', handle: '设计电波 FM', followers: '31.2K', delta: '+14%', status: 'info', statusText: '新单集' },
        { id: 'h8', platform: 'figma', handle: '@linmo', followers: '19.4K', delta: '+7.1%', status: 'normal', statusText: '新文件' },
      ]}
      onPlatformClick={(item) => toast({ title: `打开 ${item.name ?? item.platform}`, description: `${item.handle} · ${item.followers}`, status: 'info' })}
      onShare={(url) => toast({ title: '已复制主页链接', description: url, status: 'info' })}
      onFollowChange={(f) => toast({ title: f ? '已关注林墨' : '已取消关注', status: 'normal' })}
    />
  ),
  'quote-card': () => (
    <QuoteCard
      tone="white"
      symbol="600519"
      name="贵州茅台"
      price="1,688.50"
      change="+20.56"
      changePct="+1.23%"
      trend="up"
      marketStatus="交易中"
      points={[
        1667.9, 1671.2, 1669.4, 1673.8, 1676.5, 1674.1, 1672.6, 1678.3, 1681.7, 1679.2, 1683.4,
        1686.9, 1684.6, 1685.8, 1688.5,
      ]}
    />
  ),
  'market-sentiment-card': () => (
    <MarketSentimentCard tone="white" score={68} label="贪婪" yesterday={62} lastWeek={74} />
  ),
  'portfolio-summary-card': () => (
    <PortfolioSummaryCard
      tone="periwinkle"
      title="账户总资产"
      defaultPeriod="day"
      stats={[
        { label: '持仓市值', value: '1,024,300.00' },
        { label: '可用资金', value: '262,130.52' },
      ]}
      periods={[
        {
          id: 'day',
          label: '日',
          total: '1,286,430.52',
          pnl: '+12,480.36',
          pnlPct: '+0.98%',
          trend: 'up',
          pnlLabel: '今日盈亏',
          points: [
            1273950, 1276420, 1275180, 1278640, 1281300, 1279860, 1282540, 1284910, 1283370,
            1285220, 1286430,
          ],
        },
        {
          id: 'week',
          label: '周',
          total: '1,286,430.52',
          pnl: '+28,915.20',
          pnlPct: '+2.30%',
          trend: 'up',
          pnlLabel: '本周盈亏',
          points: [1257515, 1264280, 1260930, 1271640, 1273950, 1286430],
        },
        {
          id: 'month',
          label: '月',
          total: '1,286,430.52',
          pnl: '-18,642.75',
          pnlPct: '-1.43%',
          trend: 'down',
          pnlLabel: '本月盈亏',
          points: [
            1305073, 1311840, 1298620, 1302450, 1287310, 1271960, 1264280, 1258740, 1269530,
            1262180, 1273950, 1286430,
          ],
        },
        {
          id: 'year',
          label: '年',
          total: '1,286,430.52',
          pnl: '+186,204.18',
          pnlPct: '+16.92%',
          trend: 'up',
          pnlLabel: '今年盈亏',
          points: [
            1100226, 1118400, 1096750, 1142380, 1175900, 1168240, 1214660, 1249870, 1305073,
            1262180, 1286430,
          ],
        },
      ]}
    />
  ),
  'sector-heatmap-card': () => (
    <SectorHeatmapCard
      tone="white"
      title="板块涨跌"
      sectors={[
        { name: '半导体', changePct: 3.42, weight: 2 },
        { name: '白酒', changePct: 1.86, weight: 2 },
        { name: '新能源车', changePct: -2.18 },
        { name: '银行', changePct: 0.42 },
        { name: '人工智能', changePct: 2.65 },
        { name: '医药生物', changePct: -0.87 },
        { name: '证券', changePct: 1.24 },
        { name: '煤炭', changePct: -1.52 },
        { name: '房地产', changePct: -3.05 },
        { name: '军工', changePct: 0.76 },
      ]}
    />
  ),
  'currency-converter-card': () => (
    <CurrencyConverterCard
      tone="sky"
      defaultFrom="USD"
      defaultTo="CNY"
      defaultAmount={1000}
      updatedAt="14:32 更新"
      currencies={[
        { code: 'CNY', name: '人民币', rateToBase: 1 },
        { code: 'USD', name: '美元', rateToBase: 7.1825 },
        { code: 'HKD', name: '港币', rateToBase: 0.9216 },
        { code: 'EUR', name: '欧元', rateToBase: 7.7843 },
        { code: 'GBP', name: '英镑', rateToBase: 9.1204 },
        { code: 'JPY', name: '日元', rateToBase: 0.0479 },
      ]}
    />
  ),
  'bank-card-card': () => (
    <BankCardCard
      tone="ink"
      bank="招商银行 · 一卡通"
      network="UnionPay"
      holder="林清野"
      number="6225 8801 3672 4821"
      expiry="09/29"
      balance="128,460.52"
    />
  ),
  'market-movers-card': () => (
    <MarketMoversCard
      tone="white"
      title="沪深涨跌榜"
      lists={[
        {
          id: 'gainers',
          label: '涨幅榜',
          items: [
            { symbol: '688981', name: '中芯国际', price: '98.36', changePct: 12.48 },
            { symbol: '300750', name: '宁德时代', price: '268.40', changePct: 7.92 },
            { symbol: '002594', name: '比亚迪', price: '312.85', changePct: 6.35 },
            { symbol: '601138', name: '工业富联', price: '24.18', changePct: 5.87 },
            { symbol: '300308', name: '中际旭创', price: '142.60', changePct: 5.21 },
            { symbol: '002475', name: '立讯精密', price: '41.75', changePct: 4.66 },
          ],
        },
        {
          id: 'losers',
          label: '跌幅榜',
          items: [
            { symbol: '601012', name: '隆基绿能', price: '16.82', changePct: -6.74 },
            { symbol: '000002', name: '万科A', price: '7.35', changePct: -5.18 },
            { symbol: '600276', name: '恒瑞医药', price: '46.90', changePct: -4.25 },
            { symbol: '601888', name: '中国中免', price: '68.14', changePct: -3.96 },
            { symbol: '300059', name: '东方财富', price: '22.47', changePct: -3.12 },
            { symbol: '601318', name: '中国平安', price: '52.08', changePct: -2.34 },
          ],
        },
        {
          id: 'turnover',
          label: '成交额',
          items: [
            { symbol: '300750', name: '宁德时代', price: '268.40', changePct: 7.92 },
            { symbol: '600519', name: '贵州茅台', price: '1,688.50', changePct: 1.23 },
            { symbol: '300059', name: '东方财富', price: '22.47', changePct: -3.12 },
            { symbol: '688981', name: '中芯国际', price: '98.36', changePct: 12.48 },
            { symbol: '002594', name: '比亚迪', price: '312.85', changePct: 6.35 },
            { symbol: '601318', name: '中国平安', price: '52.08', changePct: -2.34 },
          ],
        },
      ]}
    />
  ),
  'order-book-card': () => (
    <OrderBookCard
      tone="white"
      symbol="600519"
      lastPrice={1688.2}
      changePct={1.24}
      asks={[
        { price: 1688.3, size: 12 },
        { price: 1688.5, size: 38 },
        { price: 1688.88, size: 126 },
        { price: 1689.0, size: 254 },
        { price: 1689.5, size: 87 },
      ]}
      bids={[
        { price: 1688.2, size: 46 },
        { price: 1688.0, size: 312 },
        { price: 1687.8, size: 95 },
        { price: 1687.5, size: 168 },
        { price: 1687.0, size: 221 },
      ]}
    />
  ),
  'transaction-list-card': () => (
    <TransactionListCard
      tone="white"
      title="交易流水"
      subtitle="本周 6 笔"
      transactions={[
        { id: 'tx-1', type: 'buy', title: '买入 招商银行', sub: '600036 · 1,000 股 @ 38.62', amount: '-¥38,620.00', time: '今天 10:42' },
        { id: 'tx-2', type: 'sell', title: '卖出 宁德时代', sub: '300750 · 200 股 @ 268.50', amount: '+¥53,700.00', time: '今天 09:35' },
        { id: 'tx-3', type: 'dividend', title: '分红 长江电力', sub: '600900 · 每 10 股派 8.20 元', amount: '+¥1,640.00', time: '昨天 16:00' },
        { id: 'tx-4', type: 'deposit', title: '银证转入', sub: '招商银行储蓄卡 · 尾号 6411', amount: '+¥100,000.00', time: '12-02 09:12' },
        { id: 'tx-5', type: 'buy', title: '买入 腾讯控股', sub: '00700 · 300 股 @ HK$412.60', amount: '-HK$123,780.00', time: '12-01 14:28' },
        { id: 'tx-6', type: 'withdraw', title: '银证转出', sub: '招商银行储蓄卡 · 尾号 6411', amount: '-¥20,000.00', time: '11-28 15:06' },
      ]}
    />
  ),
  'candlestick-chart-card': () => (
    <CandlestickChartCard
      tone="white"
      symbol="600519"
      name="贵州茅台"
      periods={FINANCE_CANDLE_PERIODS}
      defaultPeriod="day"
    />
  ),
  'asset-allocation-card': () => (
    <AssetAllocationCard
      tone="white"
      title="资产配置"
      total="128.64万"
      totalLabel="总资产（元）"
      assets={[
        { name: 'A 股', value: 52.8, amount: '52.80万', hue: 'periwinkle', delta: '+2.4%' },
        { name: '港股', value: 21.36, amount: '21.36万', hue: 'aqua', delta: '-0.8%' },
        { name: '美股', value: 18.72, amount: '18.72万', hue: 'sky', delta: '+1.6%' },
        { name: '公募基金', value: 16.4, amount: '16.40万', hue: 'peach', delta: '+0.5%' },
        { name: '债券', value: 12.86, amount: '12.86万', hue: 'lilac', delta: '+0.1%' },
        { name: '现金', value: 6.5, amount: '6.50万', hue: 'lemon' },
      ]}
    />
  ),
  'watchlist-card': () => (
    <WatchlistCard
      tone="white"
      title="自选"
      selected="600519"
      groups={[
        {
          id: 'cn',
          label: '沪深',
          items: [
            { symbol: '600519', name: '贵州茅台', price: '1,688.20', changePct: 1.24, points: [1662, 1668, 1665, 1674, 1671, 1680, 1677, 1684, 1688] },
            { symbol: '300750', name: '宁德时代', price: 268.5, changePct: 2.86, points: [254, 256, 255, 259, 262, 261, 265, 266, 268.5] },
            { symbol: '600036', name: '招商银行', price: 38.62, changePct: -0.44, points: [39.1, 39.0, 38.9, 39.0, 38.8, 38.7, 38.75, 38.6, 38.62] },
            { symbol: '002594', name: '比亚迪', price: 312.4, changePct: 0.92, points: [305, 307, 306, 309, 308, 311, 310, 313, 312.4] },
            { symbol: '601318', name: '中国平安', price: 52.18, changePct: -1.36, points: [53.4, 53.2, 53.3, 52.9, 52.7, 52.8, 52.4, 52.3, 52.18] },
            { symbol: '688981', name: '中芯国际', price: 96.75, changePct: 0, points: [96.2, 96.9, 96.4, 97.1, 96.6, 96.9, 96.5, 96.8, 96.75] },
          ],
        },
        {
          id: 'hk',
          label: '港股',
          items: [
            { symbol: '00700', name: '腾讯控股', price: 412.6, changePct: 1.08, points: [402, 404, 403, 407, 406, 409, 408, 411, 412.6] },
            { symbol: '09988', name: '阿里巴巴-W', price: 86.35, changePct: -0.63, points: [88.1, 87.6, 87.9, 87.2, 87.0, 86.8, 86.9, 86.5, 86.35] },
            { symbol: '03690', name: '美团-W', price: 168.9, changePct: 2.37, points: [160, 161, 163, 162, 165, 164, 167, 166, 168.9] },
            { symbol: '01810', name: '小米集团-W', price: 28.45, changePct: 3.12, points: [26.8, 27.0, 27.2, 27.1, 27.6, 27.9, 28.0, 28.3, 28.45] },
            { symbol: '00941', name: '中国移动', price: 74.2, changePct: -0.27, points: [74.9, 74.7, 74.8, 74.5, 74.6, 74.3, 74.4, 74.1, 74.2] },
            { symbol: '02318', name: '中国平安', price: 46.85, changePct: -1.05, points: [48.0, 47.8, 47.6, 47.7, 47.3, 47.2, 47.0, 46.9, 46.85] },
          ],
        },
        {
          id: 'us',
          label: '美股',
          items: [
            { symbol: 'AAPL', name: '苹果', price: 238.72, changePct: 0.58, points: [233, 234, 236, 235, 237, 236, 238, 237.5, 238.72] },
            { symbol: 'NVDA', name: '英伟达', price: 142.36, changePct: 3.45, points: [132, 134, 133, 136, 138, 137, 140, 141, 142.36] },
            { symbol: 'MSFT', name: '微软', price: 436.18, changePct: -0.32, points: [440, 439, 441, 438, 437, 438, 436, 437, 436.18] },
            { symbol: 'TSLA', name: '特斯拉', price: 352.94, changePct: -2.14, points: [366, 364, 361, 363, 358, 356, 357, 354, 352.94] },
            { symbol: 'AMZN', name: '亚马逊', price: 214.05, changePct: 1.17, points: [208, 209, 211, 210, 212, 211, 213, 213.5, 214.05] },
            { symbol: 'PDD', name: '拼多多', price: 104.62, changePct: 0.74, points: [101, 102, 101.5, 103, 102.6, 103.8, 103.5, 104.2, 104.62] },
          ],
        },
      ]}
    />
  ),
  'trade-ticket-card': () => (
    <TradeTicketCard
      tone="white"
      symbol="600036"
      name="招商银行"
      lastPrice={38.62}
      available={286500}
      holding={3200}
      lotSize={100}
      feeRate={0.0003}
      defaultQuantity={1000}
    />
  ),
  'stock-screener-card': () => (
    <StockScreenerCard
      tone="white"
      title="行情筛选"
      subtitle="沪深两市 · 按涨跌幅排序 · 延时 15 分钟"
      stocks={[
        { symbol: '600519', name: '贵州茅台', sector: '白酒', price: 1688.2, changePct: 1.24, volume: '3.28万手', marketCap: '2.12万亿', pe: 24.6, points: [1662, 1668, 1665, 1674, 1671, 1680, 1688.2] },
        { symbol: '000858', name: '五粮液', sector: '白酒', price: 148.36, changePct: 0.82, volume: '18.6万手', marketCap: '5,758亿', pe: 17.9, points: [145.2, 146.0, 145.6, 147.1, 146.8, 147.9, 148.36] },
        { symbol: '300750', name: '宁德时代', sector: '新能源', price: 268.5, changePct: 2.86, volume: '42.1万手', marketCap: '1.18万亿', pe: 22.3, points: [254, 256, 255, 259, 262, 265, 268.5] },
        { symbol: '002594', name: '比亚迪', sector: '新能源', price: 312.4, changePct: 0.92, volume: '21.7万手', marketCap: '9,092亿', pe: 26.8, points: [305, 307, 306, 309, 308, 311, 312.4] },
        { symbol: '601012', name: '隆基绿能', sector: '新能源', price: 18.42, changePct: -2.38, volume: '96.4万手', marketCap: '1,396亿', pe: null, points: [19.6, 19.4, 19.5, 19.1, 18.9, 18.7, 18.42] },
        { symbol: '600036', name: '招商银行', sector: '银行', price: 38.62, changePct: -0.44, volume: '58.3万手', marketCap: '9,740亿', pe: 6.7, points: [39.1, 39.0, 38.9, 39.0, 38.8, 38.7, 38.62] },
        { symbol: '601398', name: '工商银行', sector: '银行', price: 6.28, changePct: 0.32, volume: '214万手', marketCap: '2.24万亿', pe: 6.2, points: [6.21, 6.23, 6.22, 6.25, 6.24, 6.27, 6.28] },
        { symbol: '688981', name: '中芯国际', sector: '半导体', price: 96.75, changePct: 4.12, volume: '67.9万手', marketCap: '7,718亿', pe: 148.5, points: [89.4, 90.8, 90.1, 92.6, 93.2, 94.9, 96.75] },
        { symbol: '002371', name: '北方华创', sector: '半导体', price: 428.6, changePct: 3.05, volume: '9.84万手', marketCap: '2,286亿', pe: 41.2, points: [404, 409, 407, 415, 418, 423, 428.6] },
        { symbol: '600276', name: '恒瑞医药', sector: '医药', price: 47.93, changePct: -1.16, volume: '31.5万手', marketCap: '3,057亿', pe: 56.4, points: [49.2, 49.0, 48.8, 48.9, 48.5, 48.2, 47.93] },
        { symbol: '300760', name: '迈瑞医疗', sector: '医药', price: 262.18, changePct: 0, volume: '6.12万手', marketCap: '3,179亿', pe: 25.1, points: [261.4, 262.6, 261.9, 262.8, 262.0, 262.5, 262.18] },
        { symbol: '688235', name: '百济神州', sector: '医药', price: 176.3, changePct: 1.87, volume: '4.37万手', marketCap: '2,412亿', pe: null, points: [169.8, 171.2, 170.6, 172.9, 173.5, 174.8, 176.3] },
      ]}
    />
  ),
  'ticker-tape-card': () => (
    <TickerTapeCard
      tone="ink"
      label="实时行情"
      speedSeconds={40}
      items={[
        { symbol: '000001', name: '上证指数', price: '3,286.41', changePct: 0.62 },
        { symbol: '399001', name: '深证成指', price: '10,512.76', changePct: 0.94 },
        { symbol: '399006', name: '创业板指', price: '2,198.33', changePct: 1.38 },
        { symbol: 'HSI', name: '恒生指数', price: '19,864.55', changePct: -0.76 },
        { symbol: 'HSTECH', name: '恒生科技', price: '4,472.18', changePct: -1.12 },
        { symbol: 'IXIC', name: '纳斯达克', price: '19,480.91', changePct: 0.83 },
        { symbol: 'SPX', name: '标普 500', price: '6,049.88', changePct: 0.24 },
        { symbol: '600519', name: '贵州茅台', price: '1,688.20', changePct: 1.24 },
        { symbol: '00700', name: '腾讯控股', price: '412.60', changePct: 1.08 },
        { symbol: 'NVDA', name: '英伟达', price: '142.36', changePct: 3.45 },
        { symbol: 'USDCNH', name: '美元/离岸人民币', price: '7.2684', changePct: 0 },
      ]}
    />
  ),
  'power-flow-card': () => (
    <PowerFlowCard
      solarKw={4.8}
      batteryKw={1.6}
      batteryPct={82}
      gridKw={-0.7}
      homeKw={2.5}
    />
  ),
  'since-last-visit-card': () => (
    <SinceLastVisitCard
      lastVisitTime="昨天 18:40"
      lastVisitPoint="昨天 18时"
      highlights={[
        { label: '+14 条提交', hue: 'mint' },
        { label: '+2 条告警', hue: 'peach' },
      ]}
      data={[
        { label: '昨天 06时', value: 180 },
        { label: '昨天 12时', value: 240 },
        { label: '昨天 18时', value: 210 },
        { label: '今日 00时', value: 165 },
        { label: '今日 06时', value: 295 },
        { label: '今日 12时', value: 368 },
      ]}
    />
  ),
  'forecast-alert-card': () => (
    <ForecastAlertCard
      title="API 调用配额"
      usageText="78.4 / 100 万次"
      alertLabel="预计 5 天后超限"
      limit={100}
      todayPoint="20日"
      data={[
        { label: '10日', actual: 32 },
        { label: '15日', actual: 54 },
        { label: '20日', actual: 78.4, forecast: 78.4 },
        { label: '25日', forecast: 102 },
        { label: '30日', forecast: 126 },
      ]}
    />
  ),
  'webhook-retry-card': () => (
    <WebhookRetryCard
      endpoint="POST https://hooks.acme.dev/v1/orders"
      errorMessage="HTTP 503 Service Unavailable · 下次退避 15 分钟后"
      attempts={[
        { delay: '即时', state: 'failed', code: '503' },
        { delay: '1m', state: 'failed', code: '503' },
        { delay: '5m', state: 'failed', code: '503' },
        { delay: '15m', state: 'retrying' },
        { delay: '1h', state: 'pending' },
      ]}
    />
  ),
  'file-dropzone-card': ({ toast }) => (
    <FileDropzoneCard
      tone="white"
      title="上传财务凭证"
      subtitle="最多 5 个文件"
      accept=".pdf,.png,.jpg,.xlsx"
      maxFiles={5}
      maxSize={10 * 1024 * 1024}
      hint="PDF、PNG、JPG 或 XLSX · 单文件 ≤ 10 MB"
      onValueChange={(files) => {
        if (files.length > 0) {
          toast({ title: `已选择 ${files.length} 个文件`, status: 'normal' })
        }
      }}
    />
  ),
  'waterfall-chart-card': () => (
    <WaterfallChartCard
      tone="white"
      title="Q4 ARR 净增拆解"
      subtitle="单位：万元"
      delta="+¥148万"
      deltaStatus="normal"
      totalHue="periwinkle"
      yTickFormatter={(v) => `¥${v}万`}
      valueFormatter={(v, kind) =>
        kind === 'total' ? `¥${v}万` : `${v > 0 ? '+' : ''}¥${v}万`
      }
      data={[
        { label: '期初 ARR', value: 620, isTotal: true },
        { label: '新签客户', value: 186 },
        { label: '增购升级', value: 74 },
        { label: '降级缩容', value: -38 },
        { label: '客户流失', value: -74 },
        { label: '期末 ARR', isTotal: true },
      ]}
    />
  ),
  'sankey-flow-card': () => (
    <SankeyFlowCard
      tone="white"
      title="获客转化流向"
      subtitle="近 30 天 · 访客数"
      totalLabel="42,800 访客"
      valueFormatter={(v) => `${Number(v).toLocaleString('zh-CN')} 人`}
      nodes={[
        { name: '自然搜索', hue: 'periwinkle' },
        { name: '内容社区', hue: 'sky' },
        { name: '广告投放', hue: 'peach' },
        { name: '注册试用', hue: 'aqua' },
        { name: '直接离开', hue: 'rose' },
        { name: '付费转化', hue: 'mint' },
        { name: '试用沉睡', hue: 'lemon' },
      ]}
      links={[
        { source: 0, target: 3, value: 9400 },
        { source: 0, target: 4, value: 10200 },
        { source: 1, target: 3, value: 6800 },
        { source: 1, target: 4, value: 5400 },
        { source: 2, target: 3, value: 4200 },
        { source: 2, target: 4, value: 6800 },
        { source: 3, target: 5, value: 6400 },
        { source: 3, target: 6, value: 14000 },
      ]}
    />
  ),
  'treemap-card': () => (
    <TreemapCard
      tone="white"
      title="云资源月度开销"
      subtitle="11 月账单 · 按服务"
      total="¥48,600"
      valueFormatter={(v) => `¥${Number(v).toLocaleString('zh-CN')}`}
      data={[
        { name: 'GPU 推理', size: 18400, hue: 'periwinkle' },
        { name: '容器集群', size: 11200, hue: 'sky' },
        { name: '托管数据库', size: 7800, hue: 'aqua' },
        { name: '对象存储', size: 5100, hue: 'mint' },
        { name: 'CDN 流量', size: 3600, hue: 'peach' },
        { name: '日志检索', size: 2500, hue: 'lilac' },
      ]}
    />
  ),
  'bullet-target-card': () => (
    <BulletTargetCard
      tone="white"
      title="季度核心指标"
      subtitle="截至 11 月 27 日"
      items={[
        { label: '新签收入', value: 462, target: 420, max: 550, ranges: [250, 380, 550], unit: '万', hue: 'periwinkle' },
        { label: '净留存率', value: 118, target: 115, max: 140, ranges: [90, 110, 140], unit: '%', hue: 'mint' },
        { label: '工单首响', value: 84, target: 90, max: 100, ranges: [60, 80, 100], unit: '%', hue: 'peach' },
      ]}
    />
  ),
  'ai-voice-card': () => (
    <AiVoiceCard
      tone="white"
      title="语音助手"
      modelLabel="Realtime · 4o"
      defaultState="listening"
      duration="00:24"
      caption="帮我查一下上海到北京明天上午的直飞航班。"
      hue="periwinkle"
    />
  ),
  'ai-trace-waterfall-card': () => (
    <AiTraceWaterfallCard
      tone="white"
      title="故障根因分析链路"
      totalMs={2400}
      defaultSelectedId="sp-2"
      spans={[
        { id: 'sp-1', label: '规划排查步骤', kind: 'agent', depth: 0, startMs: 0, durationMs: 2400, status: 'complete', meta: '4 spans', detail: '主智能体编排指标查询与日志关联。' },
        { id: 'sp-2', label: '查询延迟指标', kind: 'tool', depth: 1, startMs: 120, durationMs: 420, status: 'complete', meta: 'prometheus', detail: '检索近 4 小时 ap-east-1 网关 P99 延迟。' },
        { id: 'sp-3', label: '召回运维手册', kind: 'retrieval', depth: 1, startMs: 560, durationMs: 380, status: 'complete', meta: '3 docs', detail: '命中限流与连接池调优文档。' },
        { id: 'sp-4', label: '生成诊断结论', kind: 'llm', depth: 1, startMs: 980, durationMs: 1320, status: 'complete', meta: '1.8k tok', detail: '输出扩容与限速配置建议。' },
      ]}
    />
  ),
  'ai-guardrail-card': ({ toast }) => (
    <AiGuardrailCard
      tone="white"
      kind="pii"
      title="检测到客户手机号"
      description="外发客服工单前已自动脱敏处理"
      ruleName="PII-CN-PHONE"
      redactedLabel="手机号"
      excerptBefore="请联系客户 "
      excerptSecret="138-0013-8000"
      excerptAfter=" 确认发票寄送地址。"
      onAllow={() => toast({ title: '已本次放行', status: 'warning' })}
      onBlock={() => toast({ title: '已维持脱敏拦截', status: 'normal' })}
    />
  ),
  'ai-clarify-card': ({ toast }) => (
    <AiClarifyCard
      tone="white"
      title="导出订单报表使用哪种口径？"
      description="不同口径对应的结算金额略有差异"
      options={[
        { value: '按支付成功时间统计', description: '与财务收款流水对齐', shortcut: '1' },
        { value: '按订单创建时间统计', description: '与运营转化漏斗对齐', shortcut: '2' },
        { value: '按确认收货时间统计', description: '不含退款订单', shortcut: '3' },
      ]}
      placeholder="或输入自定义统计口径…"
      onValueChange={(v) => toast({ title: '已确认口径', description: v, status: 'info' })}
    />
  ),
  'hold-action-card': ({ toast }) => (
    <HoldActionCard
      tone="white"
      title="清空预发缓存"
      description="将刷新全部 Redis 热点键，短时延迟可能上升"
      actionLabel="长按清空"
      holdingLabel="继续按住…"
      confirmedLabel="已清空"
      variant="danger"
      duration={1200}
      onConfirm={() => toast({ title: '已清空预发缓存', status: 'warning' })}
    />
  ),
  'json-inspector-card': () => (
    <JsonInspectorCard
      tone="white"
      title="订单回调载荷"
      subtitle="POST /webhooks/payment · 42ms"
      badge="200 OK"
      rootName="payload"
      defaultExpandDepth={2}
      data={{
        event: 'order.paid',
        orderId: 'ORD-20261127-8841',
        amount: 29800,
        currency: 'CNY',
        customer: {
          id: 'cus_92a8f1',
          name: '星云科技',
          region: '上海',
        },
        items: [
          { sku: 'pro-seat', qty: 10, price: 2980 },
        ],
        paidAt: '2026-11-27T14:22:08Z',
      }}
    />
  ),
  'subscription-plan-card': ({ toast }) => (
    <SubscriptionPlanCard
      tone="white"
      planName="团队专业版"
      status="normal"
      statusLabel="生效中"
      price="¥699"
      cycle="/ 月"
      renewalDate="2026-12-27"
      seatsUsed={17}
      seatsTotal={20}
      upgradeLabel="升级席位"
      onUpgrade={() => toast({ title: '正在打开套餐管理', status: 'info' })}
    />
  ),
  'invoice-history-card': ({ toast }) => (
    <InvoiceHistoryCard
      tone="white"
      title="账单发票"
      subtitle="近 4 期"
      invoices={[
        { id: 'INV-2026-11', period: '2026 年 11 月', amount: '¥2,980.00', status: 'normal', statusLabel: '已支付', date: '11-01' },
        { id: 'INV-2026-10', period: '2026 年 10 月', amount: '¥2,980.00', status: 'normal', statusLabel: '已支付', date: '10-01' },
        { id: 'INV-2026-09', period: '2026 年 9 月', amount: '¥2,480.00', status: 'normal', statusLabel: '已支付', date: '09-01' },
        { id: 'INV-2026-08', period: '2026 年 8 月', amount: '¥2,480.00', status: 'warning', statusLabel: '待开票', date: '08-01' },
      ]}
      onDownload={(id) => toast({ title: `正在下载 ${id}.pdf`, status: 'info' })}
    />
  ),
  'order-tracking-card': () => (
    <OrderTrackingCard
      tone="white"
      orderNo="SF1648290312"
      carrier="顺丰速运"
      status="info"
      statusLabel="派送中"
      eta="今天 18:00 前送达"
      currentStep={2}
      steps={[
        { label: '已揽收', time: '11-26 14:20' },
        { label: '上海转运中心', time: '11-27 04:15' },
        { label: '浦东营业部派件', time: '11-27 09:40' },
        { label: '签收' },
      ]}
    />
  ),
  'cohort-retention-card': () => (
    <CohortRetentionCard
      tone="white"
      title="周留存矩阵"
      subtitle="2026 年 10–11 月新注册团队"
      hue="periwinkle"
      headers={['第 0 周', '第 1 周', '第 2 周', '第 3 周', '第 4 周', '第 5 周']}
      rows={[
        { cohort: '10 月第 3 周', size: 1240, values: [100, 68, 56, 49, 44, 41] },
        { cohort: '10 月第 4 周', size: 1385, values: [100, 71, 59, 52, 47, null] },
        { cohort: '11 月第 1 周', size: 1510, values: [100, 73, 62, 54, null, null] },
        { cohort: '11 月第 2 周', size: 1620, values: [100, 75, 64, null, null, null] },
        { cohort: '11 月第 3 周', size: 1740, values: [100, 77, null, null, null, null] },
      ]}
    />
  ),
  'experiment-card': ({ toast }) => (
    <ExperimentCard
      tone="white"
      title="结账页单步表单实验"
      status="normal"
      statusLabel="已显著"
      confidence="98.6%"
      uplift="+14.2%"
      variants={[
        { id: 'control', name: '对照组 A · 分步结账', rate: '4.22%', percent: 68, samples: '14.2k 样本', hue: 'sky' },
        { id: 'treatment', name: '实验组 B · 单页结账', rate: '4.82%', percent: 86, samples: '14.4k 样本', winner: true, hue: 'mint' },
      ]}
      onShip={(id) => toast({ title: `已提交全量发布（${id}）`, status: 'normal' })}
    />
  ),
  'api-key-card': ({ toast }) => (
    <ApiKeyCard
      tone="white"
      name="生产结算密钥"
      keyPrefix="ak_prod_9f2a"
      secretKey="ak_prod_9f2a8c4e1b7d6032a5e9f4c18d2b7a90"
      scopes={['orders:read', 'billing:write', 'webhooks']}
      lastUsed="3 分钟前 · 10.20.4.18"
      status="normal"
      statusLabel="启用中"
      onRotate={() => toast({ title: '已生成新密钥，旧密钥 24 小时后失效', status: 'warning' })}
    />
  ),
  'pipeline-run-card': ({ toast }) => (
    <PipelineRunCard
      tone="white"
      repo="acme/checkout-service"
      branch="main"
      commit="7c4e19a · 优化并发扣库存锁"
      runNumber="#482"
      totalDuration="4m 18s"
      status="normal"
      statusLabel="全部通过"
      defaultSelectedStageId="deploy"
      stages={[
        { id: 'lint', name: '代码检查', duration: '24s', status: 'normal' },
        { id: 'test', name: '单元测试', duration: '1m 12s', status: 'normal' },
        { id: 'build', name: '镜像构建', duration: '1m 38s', status: 'normal' },
        { id: 'deploy', name: '灰度发布', duration: '1m 04s', status: 'normal' },
      ]}
      onRerun={() => toast({ title: '已触发重新运行 #482', status: 'info' })}
    />
  ),
  'live-log-card': () => (
    <LiveLogCard
      tone="ink"
      title="实时日志"
      service="payment-gateway-02"
      entries={[
        { id: 'l1', time: '14:22:08.112', level: 'info', source: 'http', message: 'POST /v1/charges 200 18ms req=9a21f' },
        { id: 'l2', time: '14:22:09.405', level: 'info', source: 'cache', message: 'hit merchant:8841 ttl=284s' },
        { id: 'l3', time: '14:22:11.028', level: 'warn', source: 'pool', message: 'pg connection wait 142ms (active 28/32)' },
        { id: 'l4', time: '14:22:12.640', level: 'error', source: 'webhook', message: 'retry #3 timeout https://hooks.partner.io/pay' },
        { id: 'l5', time: '14:22:14.219', level: 'info', source: 'http', message: 'GET /v1/orders/8841 200 11ms req=9a224' },
        { id: 'l6', time: '14:22:15.890', level: 'info', source: 'worker', message: 'settlement batch #1042 committed (312 rows)' },
      ]}
    />
  ),
  'ssl-cert-expiry-card': () => (
    <SslCertExpiryCard
      tone="white"
      domain="api.qingyun.io"
      issuer="Let’s Encrypt"
      daysLeft={18}
      totalDays={90}
      expiresAt="2026-12-15"
      autoRenew
    />
  ),
  'on-call-card': ({ toast }) => (
    <OnCallCard
      tone="white"
      team="核心基础设施"
      scheduleName="亚太区 P1 轮值"
      primary={{
        name: '陆远',
        role: '主值班 · SRE',
        initials: '陆',
        hue: 'sky',
        status: 'normal',
      }}
      secondary={{
        name: '沈清',
        initials: '沈',
        hue: 'mint',
      }}
      handoffIn="6 小时后交班"
      onPage={() => toast({ title: '已向主值班人陆远发送呼叫', status: 'warning' })}
    />
  ),
  'pnl-calendar-card': () => (
    <PnlCalendarCard
      tone="white"
      title="收益日历"
      monthLabel="2026 年 11 月"
      month="2026-11"
      totalPnl="+¥18,420"
      totalTrend="up"
      winRate="68%"
      days={[
        { day: 2, pnl: 2180 },
        { day: 3, pnl: -960 },
        { day: 4, pnl: 3420 },
        { day: 5, pnl: 1250 },
        { day: 6, pnl: -1840 },
        { day: 9, pnl: 4120 },
        { day: 10, pnl: 860 },
        { day: 11, pnl: -620 },
        { day: 12, pnl: 2740 },
        { day: 13, pnl: 1580 },
        { day: 16, pnl: -2310 },
        { day: 17, pnl: 1940 },
        { day: 18, pnl: 3260 },
        { day: 19, pnl: -480 },
        { day: 20, pnl: 2890 },
        { day: 23, pnl: -1120 },
        { day: 24, pnl: 1640 },
        { day: 25, pnl: -890 },
        { day: 26, pnl: 940 },
        { day: 27, pnl: -1180 },
      ]}
    />
  ),
  'holdings-card': ({ toast }) => (
    <HoldingsCard
      tone="white"
      title="持仓明细"
      totalValue="1,024,300.00"
      totalPnl="+84,620.00"
      totalPnlPct={9.01}
      positions={[
        { symbol: '600519', name: '贵州茅台', qty: 200, avgCost: 1542.0, lastPrice: 1688.5, marketValue: '337,700', pnl: '+29,300', pnlPct: 9.5, weight: 33 },
        { symbol: '300750', name: '宁德时代', qty: 1000, avgCost: 238.4, lastPrice: 268.5, marketValue: '268,500', pnl: '+30,100', pnlPct: 12.63, weight: 26 },
        { symbol: '600036', name: '招商银行', qty: 6000, avgCost: 39.2, lastPrice: 38.62, marketValue: '231,720', pnl: '-3,480', pnlPct: -1.48, weight: 23 },
        { symbol: '002594', name: '比亚迪', qty: 600, avgCost: 262.8, lastPrice: 310.63, marketValue: '186,380', pnl: '+28,700', pnlPct: 18.2, weight: 18 },
      ]}
      onSelect={(sym) => toast({ title: `查看持仓 ${sym}`, status: 'info' })}
    />
  ),
  'savings-goal-card': () => (
    <SavingsGoalCard
      tone="mint"
      title="备用金计划"
      saved={72000}
      target={100000}
      monthlyPlan="每月存入 ¥4,000"
      eta="预计 7 个月达成"
      hue="mint"
    />
  ),
  'approval-request-card': ({ toast }) => (
    <ApprovalRequestCard
      tone="white"
      title="华东节点弹性扩容预算"
      category="费用审批"
      requester={{
        name: '陈晨',
        role: '基础设施负责人',
        initials: '陈',
        hue: 'lemon',
      }}
      summary="双十二大促期间临时增加 16 台计算节点，预计持续 14 天。"
      amountOrMeta="¥18,400"
      submittedAt="12 分钟前"
      onDecision={(d) =>
        toast({
          title: d === 'approved' ? '已批准该申请' : '已驳回该申请',
          status: d === 'approved' ? 'normal' : 'warning',
        })
      }
    />
  ),
  'onboarding-checklist-card': ({ toast }) => (
    <OnboardingChecklistCard
      tone="white"
      title="空间初始化"
      subtitle="已完成 2 / 4 项"
      steps={[
        { id: 's1', title: '创建首个项目', description: '已创建「结算中心」', completed: true },
        { id: 's2', title: '绑定企业单点登录', description: '已接入 OIDC 身份源', completed: true },
        { id: 's3', title: '配置告警接收群', description: '推送延迟与错误告警', completed: false, actionLabel: '去配置' },
        { id: 's4', title: '邀请首批成员', description: '至少邀请 2 位协作者', completed: false, actionLabel: '发邀请' },
      ]}
      onStepAction={(id) => toast({ title: `打开步骤：${id}`, status: 'info' })}
    />
  ),
  'poll-card': ({ toast }) => (
    <PollCard
      tone="white"
      question="本周技术分享主题"
      defaultValue="p2"
      options={[
        { id: 'p1', label: 'PostgreSQL 索引优化', votes: 14, hue: 'sky' },
        { id: 'p2', label: '边缘缓存一致性实践', votes: 23, hue: 'periwinkle' },
        { id: 'p3', label: '前端构建提速复盘', votes: 11, hue: 'mint' },
      ]}
      onValueChange={(id) => toast({ title: `已投票给选项 ${id}`, status: 'normal' })}
    />
  ),
  'nps-score-card': () => (
    <NpsScoreCard
      tone="white"
      title="Q4 客户净推荐值"
      score={62}
      delta="+6"
      deltaStatus="normal"
      responses={1284}
      promoters={71}
      passives={20}
      detractors={9}
    />
  ),
  'geo-region-card': ({ toast }) => (
    <GeoRegionCard
      tone="white"
      title="区域请求分布"
      subtitle="近 24 小时"
      totalValue="486.2"
      unit="万次"
      regions={[
        { code: 'CN', name: '华东 · 上海', value: '184.6万', percent: 38, delta: '+12.4%', deltaStatus: 'normal', hue: 'periwinkle' },
        { code: 'BJ', name: '华北 · 北京', value: '126.4万', percent: 26, delta: '+8.1%', deltaStatus: 'normal', hue: 'sky' },
        { code: 'SZ', name: '华南 · 深圳', value: '97.2万', percent: 20, delta: '+5.6%', deltaStatus: 'normal', hue: 'aqua' },
        { code: 'SG', name: '亚太 · 新加坡', value: '48.6万', percent: 10, delta: '+16.2%', deltaStatus: 'info', hue: 'mint' },
        { code: 'US', name: '北美 · 硅谷', value: '29.4万', percent: 6, delta: '-2.1%', deltaStatus: 'warning', hue: 'peach' },
      ]}
      onSelect={(code) => toast({ title: `已筛选区域：${code}`, status: 'info' })}
    />
  ),
  'globe-visitors-card': () => (
    <GlobeVisitorsCard
      total={2846}
      places={[
        { id: 'shanghai', name: '上海', location: [31.23, 121.47], visitors: 1204 },
        { id: 'singapore', name: '新加坡', location: [1.35, 103.82], visitors: 486 },
        { id: 'tokyo', name: '东京', location: [35.68, 139.69], visitors: 352 },
        { id: 'berlin', name: '柏林', location: [52.52, 13.4], visitors: 218 },
        { id: 'san-francisco', name: '旧金山', location: [37.77, -122.42], visitors: 164 },
      ]}
    />
  ),
  'event-ticket-card': () => (
    <EventTicketCard
      title="秋日音乐会"
      venue="上海东方艺术中心"
      details={[
        { label: '日期', value: '11 月 28 日' },
        { label: '入场', value: '19:00' },
        { label: '座位', value: '6 排 12 座' },
      ]}
      ticketNo="SH-2811-0612"
    />
  ),
  'member-code-card': () => (
    <MemberCodeCard brand="半山咖啡" level="金卡会员" balance="1,280" memberNo="8820260417356" />
  ),
  'photo-adjust-card': () => (
    <PhotoAdjustCard src="/photos/lake.svg" alt="湖上帆船" defaultAdjustments={{ exposure: 12, saturation: 24 }} />
  ),
  'swipe-transfer-card': () => (
    <SwipeTransferCard
      recipient="许清禾"
      initials="许"
      hue="rose"
      account="招商银行 · 尾号 6042"
      amount="¥1,280.00"
      onConfirm={() => new Promise((resolve) => setTimeout(resolve, 1200))}
    />
  ),
  'brand-color-card': () => <BrandColorCard />,
  'air-quality-card': () => (
    <AirQualityCard
      location="上海 · 静安"
      aqi={68}
      pollutants={[
        { label: 'PM2.5', value: 42 },
        { label: 'PM10', value: 71 },
        { label: '臭氧', value: 88 },
      ]}
    />
  ),
  'medication-card': () => (
    <MedicationCard
      tone="mint"
      name="阿莫西林"
      dosage="0.5 g · 饭后"
      doses={[{ time: '08:00', taken: true }, { time: '13:00' }, { time: '20:00' }]}
    />
  ),
  'blood-pressure-card': () => (
    <BloodPressureCard systolic={118} diastolic={76} pulse={68} measuredAt="今天 07:40" />
  ),
  'reading-progress-card': () => (
    <ReadingProgressCard title="置身事内" author="兰小欢" page={218} totalPages={352} timeLeft="还剩约 3 小时" hue="peach" />
  ),
  'flashcard-card': () => (
    <FlashcardCard
      tone="lemon"
      words={[
        { term: 'serendipity', hint: '/ˌserənˈdɪpəti/', meaning: '意外发现美好事物的运气' },
        { term: 'resilient', hint: '/rɪˈzɪliənt/', meaning: '有韧性的，能很快恢复的' },
        { term: 'ambiguous', hint: '/æmˈbɪɡjuəs/', meaning: '含糊的，可作多种解释的' },
      ]}
    />
  ),
  'parking-card': ({ toast }) => (
    <ParkingCard
      place="前滩太古里停车场"
      spot="B2-117"
      elapsed="2 小时 18 分"
      fee="¥30"
      rate="¥10 / 小时"
      onPay={() => toast({ title: '已缴费，15 分钟内离场', status: 'normal' })}
    />
  ),
  'leave-balance-card': () => (
    <LeaveBalanceCard
      items={[
        { label: '年假', left: 7, total: 12 },
        { label: '病假', left: 4, total: 5, hue: 'mint' },
        { label: '调休', left: 1.5, total: 3, hue: 'peach' },
      ]}
    />
  ),
  'sleep-stages-card': () => (
    <SleepStagesCard
      start="23:36"
      end="07:12"
      stages={[
        { kind: 'awake', minutes: 8 },
        { kind: 'light', minutes: 34 },
        { kind: 'deep', minutes: 48 },
        { kind: 'light', minutes: 42 },
        { kind: 'rem', minutes: 22 },
        { kind: 'light', minutes: 38 },
        { kind: 'deep', minutes: 36 },
        { kind: 'light', minutes: 46 },
        { kind: 'rem', minutes: 34 },
        { kind: 'awake', minutes: 6 },
        { kind: 'light', minutes: 52 },
        { kind: 'rem', minutes: 44 },
        { kind: 'light', minutes: 36 },
        { kind: 'awake', minutes: 10 },
      ]}
    />
  ),
  'course-progress-card': ({ toast }) => (
    <CourseProgressCard
      course="统计学入门"
      icon={<FeatureIcon surface="soft"><ChartLineIcon /></FeatureIcon>}
      chapters={[
        { title: '数据的分布', progress: 100 },
        { title: '概率基础', progress: 100 },
        { title: '抽样与估计', progress: 100 },
        { title: '假设检验', progress: 40 },
        { title: '线性回归', progress: 0 },
        { title: '方差分析', progress: 0 },
      ]}
      timeLeft="还剩 4 小时 20 分"
      onContinue={() => toast({ title: '假设检验 · 12:40', status: 'info' })}
    />
  ),
  'hotel-stay-card': () => (
    <HotelStayCard
      hotel="青石客舍"
      address="杭州市西湖区满觉陇路 58 号"
      room="庭院大床房 · 含双早 · 2 位成人"
      checkIn={{ date: '10 月 16 日 周五', time: '14:00' }}
      checkOut={{ date: '10 月 18 日 周日', time: '12:00' }}
      nights={2}
    />
  ),
  'ride-trip-card': () => (
    <RideTripCard
      status="司机正在赶来"
      etaMinutes={4}
      progress={62}
      driver={{ name: '周师傅', initials: '周', rating: 4.9, hue: 'sky' }}
      car="白色 比亚迪 汉"
      plate="沪A·D52816"
    />
  ),
  'ev-charging-card': ({ toast }) => (
    <EvChargingCard
      tone="aqua"
      station="龙阳路超充站 · 06 号桩"
      level={64}
      target={90}
      timeLeft="还需 18 分钟"
      stats={[
        { label: '功率', value: '142 kW' },
        { label: '已充', value: '31.6 kWh' },
        { label: '单价', value: '¥1.28 / kWh' },
        { label: '费用', value: '¥40.45' },
      ]}
      onStop={() => toast({ title: '已停止充电', status: 'info' })}
    />
  ),
  'coupon-card': () => (
    <CouponCard amount="¥50" condition="满 300 可用" title="秋冬上新券" scope="外套、针织、鞋靴" expires="11 月 30 日到期" />
  ),
  'support-ticket-card': ({ toast }) => (
    <SupportTicketCard
      ticketNo="#20418"
      subject="导出的对账单缺少 9 月最后两天的数据"
      customer={{ name: '沈知行', initials: '沈', company: '云杉供应链', hue: 'aqua' }}
      priority={{ label: '高', hue: 'coral' }}
      minutesLeft={24}
      slaMinutes={60}
      onAccept={() => toast({ title: '已分配给你', status: 'normal' })}
    />
  ),
  'meeting-room-card': ({ toast }) => (
    <MeetingRoomCard
      room="望江"
      location="18 楼"
      capacity={12}
      now={13.4}
      bookings={[
        { start: 9.5, end: 11, title: '周会' },
        { start: 11.5, end: 12.5, title: '候选人面试' },
        { start: 14.5, end: 16, title: '预算评审' },
        { start: 17, end: 18, title: '客户演示' },
      ]}
      onBook={() => toast({ title: '已预订 13:30–14:30', status: 'normal' })}
    />
  ),
  'feature-flag-card': () => (
    <FeatureFlagCard
      flagKey="checkout-one-page"
      description="单页结算"
      environment="生产"
      defaultRollout={25}
      segments={['内部员工', '上海']}
    />
  ),
  'loan-repayment-card': () => (
    <LoanRepaymentCard
      title="公寓贷款"
      icon={
        <ItemIcon>
          <House weight="fill" />
        </ItemIcon>
      }
      terms="等额本息 · 年利率 3.25%"
      remaining={1284600}
      paidPeriods={62}
      totalPeriods={360}
      next={{ date: '11 月 20 日', amount: 6480 }}
    />
  ),
  'live-stream-card': () => (
    <LiveStreamCard
      title="秋季新品首发"
      duration="01:24:36"
      viewers={12846}
      trend={[1200, 3800, 5200, 7600, 7100, 9400, 11800, 10900, 13600, 14200, 12100, 12846]}
      stats={[
        { label: '最高', value: '14,208' },
        { label: '点赞', value: '8.6 万' },
        { label: '成交', value: '¥36.2 万' },
      ]}
    />
  ),
  'nutrition-card': () => (
    <NutritionCard
      calories={1320}
      goal={1900}
      nutrients={[
        { label: '蛋白质', value: 72, goal: 110, hue: 'accent' },
        { label: '碳水', value: 148, goal: 210, hue: 'peach' },
        { label: '脂肪', value: 41, goal: 60, hue: 'aqua' },
      ]}
      meals={[
        { name: '早餐', items: '燕麦牛奶、水煮蛋', calories: 410 },
        { name: '午餐', items: '鸡胸沙拉、全麦面包', calories: 620 },
        { name: '加餐', items: '苹果、混合坚果', calories: 290 },
      ]}
    />
  ),
  'quiz-card': () => (
    <QuizCard
      questions={[
        { question: '下面哪种云通常预示雷雨？', options: ['卷云', '积雨云', '层云', '高积云'], answer: 1 },
        { question: '气压下降时，天气通常会？', options: ['转晴', '转阴或下雨', '保持不变', '降温结冰'], answer: 1 },
        { question: '风从哪里吹向哪里？', options: ['高压到低压', '低压到高压', '赤道到两极', '海洋到陆地'], answer: 0 },
      ]}
    />
  ),
  'transit-board-card': () => (
    <TransitBoardCard
      stop="常德路北京西路"
      subtitle="步行 3 分钟"
      departures={[
        { line: '15', destination: '天钥桥路', minutes: 0, following: 11, hue: 'mint' },
        { line: '21', destination: '东方渔人码头', minutes: 4, following: 16, hue: 'sky' },
        { line: '23', destination: '打浦桥', minutes: 7, following: 19, hue: 'peach' },
        { line: '40', destination: '上海火车站', minutes: 12, hue: 'lilac' },
        { line: '304', destination: '静安寺', minutes: 18, hue: 'rose' },
      ]}
    />
  ),
  'product-card': ({ toast }) => (
    <ProductCard
      name="头戴式降噪耳机"
      price="¥899"
      originalPrice="¥1,099"
      rating={{ score: 4.8, count: '2,304' }}
      colors={[
        { name: '雾蓝', hue: 'sky', media: <FeatureIcon hue="sky" surface="none" className="size-26"><HeadphonesIcon /></FeatureIcon> },
        { name: '杏色', hue: 'peach', media: <FeatureIcon hue="peach" surface="none" className="size-26"><HeadphonesIcon /></FeatureIcon> },
        { name: '豆绿', hue: 'mint', media: <FeatureIcon hue="mint" surface="none" className="size-26"><HeadphonesIcon /></FeatureIcon> },
      ]}
      onAddToCart={(color) => toast({ title: `已加入购物车：${color.name}`, status: 'normal' })}
    />
  ),
  'cart-summary-card': ({ toast }) => (
    <CartSummaryCard
      items={[
        { id: 'mug', name: '粗陶马克杯', variant: '米白', price: 68, quantity: 2 },
        { id: 'tea', name: '桂花乌龙茶', variant: '100 g', price: 86, quantity: 1 },
        { id: 'tray', name: '胡桃木托盘', variant: '中号', price: 129, quantity: 1 },
      ]}
      freeShippingFrom={399}
      shipping={12}
      onCheckout={() => toast({ title: '订单已生成', status: 'normal' })}
    />
  ),
  'review-summary-card': () => (
    <ReviewSummaryCard
      score={4.6}
      distribution={[1624, 412, 138, 46, 84]}
      keywords={[
        { label: '做工扎实', count: 386 },
        { label: '发货快', count: 271 },
        { label: '颜色好看', count: 198 },
        { label: '偏重', count: 64 },
      ]}
    />
  ),
  'split-bill-card': ({ toast }) => (
    <SplitBillCard
      title="周五聚餐"
      subtitle="10 月 16 日 · 顺和小馆"
      people={[
        { name: '林听雨', initials: '林', amount: 128, paid: true, hue: 'sky' },
        { name: '陈屿', initials: '陈', amount: 128, paid: true, hue: 'mint' },
        { name: '苏木', initials: '苏', amount: 96, paid: true, hue: 'peach' },
        { name: '何远山', initials: '何', amount: 128, hue: 'lilac' },
        { name: '白小满', initials: '白', amount: 96, hue: 'rose' },
      ]}
      onRemind={(p) => toast({ title: `已提醒${p.name}`, status: 'normal' })}
    />
  ),
  'candidate-card': ({ toast }) => (
    <CandidateCard
      name="顾清和"
      initials="顾"
      hue="lilac"
      position="高级产品设计师"
      stages={['筛选', '初面', '作品', '终面']}
      currentStage={2}
      facts={[
        { label: '经验', value: '7 年' },
        { label: '最近公司', value: '山海出行' },
        { label: '期望薪资', value: '35–40K' },
        { label: '最快到岗', value: '两周内' },
      ]}
      skills={['设计系统', '用户研究', '动效']}
      onAdvance={() => toast({ title: '已进入终面', status: 'normal' })}
      onReject={() => toast({ title: '已淘汰', status: 'info' })}
    />
  ),
  'ai-memory-card': () => (
    <AiMemoryCard
      memories={[
        { id: '1', text: '住在成都，时区 UTC+8', time: '9 月 12 日' },
        { id: '2', text: '写周报时先列数据，再写结论', time: '9 月 28 日' },
        { id: '3', text: '对花生过敏，推荐菜谱时避开', time: '10 月 3 日' },
        { id: '4', text: '正在准备 11 月的半程马拉松', time: '10 月 9 日' },
        { id: '5', text: '代码示例用 TypeScript', time: '昨天' },
      ]}
    />
  ),
  'run-splits-card': () => (
    <RunSplitsCard
      title="滨江晨跑"
      subtitle="今天 06:32"
      distance={10.02}
      stats={[
        { label: '用时', value: '52:18' },
        { label: '平均配速', value: `5'13"` },
        { label: '平均心率', value: '152' },
      ]}
      splits={[
        { pace: 332, heartRate: 138 },
        { pace: 324, heartRate: 145 },
        { pace: 318, heartRate: 148 },
        { pace: 316, heartRate: 151 },
        { pace: 312, heartRate: 153 },
        { pace: 315, heartRate: 154 },
        { pace: 320, heartRate: 154 },
        { pace: 308, heartRate: 157 },
        { pace: 302, heartRate: 160 },
        { pace: 291, heartRate: 166 },
      ]}
    />
  ),
  'trip-itinerary-card': () => (
    <TripItineraryCard
      title="京都三日"
      subtitle="11 月 20–22 日 · 2 人"
      days={[
        {
          label: '周五',
          stops: [
            { time: '09:20', title: '浦东 → 关西', detail: 'MU515 · T1 登机口 24', icon: <AirplaneTilt size={20} weight="fill" />, hue: 'sky' },
            { time: '14:10', title: '特快 Haruka', detail: '关西机场 → 京都 · 5 车 12A', icon: <Train size={20} weight="fill" />, hue: 'lilac' },
            { time: '15:40', title: '入住 四条町屋', detail: '下京区 · 自助办理', icon: <Bed size={20} weight="fill" />, hue: 'peach' },
            { time: '18:30', title: '锦市场晚餐', detail: '已订 2 位', icon: <ForkKnife size={20} weight="fill" />, hue: 'coral' },
            { time: '20:30', title: '鸭川散步', detail: '回住处 12 分钟', icon: <PersonSimpleWalk size={20} weight="fill" />, hue: 'aqua' },
          ],
        },
        {
          label: '周六',
          stops: [
            { time: '08:00', title: '清水寺', detail: '早上人少', icon: <MapPin size={20} weight="fill" />, hue: 'mint' },
            { time: '11:30', title: '二年坂散步', icon: <PersonSimpleWalk size={20} weight="fill" />, hue: 'aqua' },
            { time: '17:00', title: '东福寺红叶', detail: '闭园 18:30', icon: <MapPin size={20} weight="fill" />, hue: 'coral' },
          ],
        },
        {
          label: '周日',
          stops: [
            { time: '09:30', title: '岚山竹林', icon: <MapPin size={20} weight="fill" />, hue: 'mint' },
            { time: '13:00', title: '退房取行李', icon: <Bed size={20} weight="fill" />, hue: 'peach' },
            { time: '18:45', title: '关西 → 浦东', detail: 'MU516 · 起飞前 2 小时到', icon: <AirplaneTilt size={20} weight="fill" />, hue: 'sky' },
          ],
        },
      ]}
    />
  ),
  'stock-level-card': ({ toast }) => (
    <StockLevelCard
      title="门店库存"
      items={[
        { name: '桂花乌龙茶', sku: 'TEA-012', stock: 18, safety: 40, capacity: 160, dailySales: 9 },
        { name: '粗陶马克杯', sku: 'MUG-204', stock: 86, safety: 30, capacity: 120, dailySales: 4 },
        { name: '胡桃木托盘', sku: 'TRY-031', stock: 12, safety: 20, capacity: 80, dailySales: 2 },
        { name: '亚麻餐巾', sku: 'NAP-118', stock: 142, safety: 50, capacity: 200, dailySales: 6 },
        { name: '手冲滤纸', sku: 'FLT-007', stock: 210, safety: 80, capacity: 300, dailySales: 15 },
      ]}
      onReorder={(item) => toast({ title: `已提交补货：${item.name}`, status: 'normal' })}
    />
  ),
  'seat-map-card': ({ toast }) => (
    <SeatMapCard
      title="长安三万里"
      subtitle="今天 19:40 · 3 号激光厅"
      rows={7}
      blocks={[2, 6, 2]}
      price={48}
      taken={['1-4', '1-5', '3-3', '3-4', '4-5', '4-6', '4-7', '5-1', '5-2', '5-8', '6-4', '6-5', '7-9', '7-10']}
      defaultSelected={['5-5', '5-6']}
      onConfirm={(seats) => toast({ title: `已锁定 ${seats.length} 个座位`, status: 'normal' })}
    />
  ),
  'error-group-card': () => (
    <ErrorGroupCard
      groups={[
        {
          message: "TypeError: Cannot read properties of null (reading 'id')",
          source: 'checkout/summary.tsx:84',
          events: 1284,
          users: 312,
          trend: [12, 18, 22, 40, 86, 140, 210, 188, 164, 172, 120, 112],
          lastSeen: '2 分钟前',
        },
        {
          message: 'TimeoutError: payment-gateway 5000ms',
          source: 'POST /api/orders',
          events: 436,
          users: 98,
          trend: [8, 12, 60, 92, 48, 20, 16, 24, 40, 52, 36, 28],
          lastSeen: '11 分钟前',
        },
        {
          message: 'ChunkLoadError: Loading chunk 42 failed',
          source: 'app/router.ts:17',
          events: 152,
          users: 87,
          trend: [30, 24, 20, 16, 12, 10, 9, 8, 7, 6, 6, 4],
          lastSeen: '1 小时前',
        },
        {
          message: 'RangeError: Invalid time value',
          source: 'reports/export.ts:203',
          events: 41,
          users: 9,
          trend: [0, 0, 2, 4, 3, 6, 2, 8, 5, 4, 3, 4],
          lastSeen: '3 小时前',
        },
        {
          message: 'AbortError: The user aborted a request',
          source: 'search/suggest.ts:58',
          events: 28,
          users: 21,
          trend: [4, 2, 3, 1, 2, 3, 2, 1, 4, 2, 3, 1],
          lastSeen: '5 小时前',
        },
      ]}
    />
  ),
  'shift-roster-card': () => (
    <ShiftRosterCard
      title="静安店 · 第 42 周"
      today={3}
      days={[
        { label: '周一', date: '10/12' },
        { label: '周二', date: '10/13' },
        { label: '周三', date: '10/14' },
        { label: '周四', date: '10/15' },
        { label: '周五', date: '10/16' },
        { label: '周六', date: '10/17' },
        { label: '周日', date: '10/18' },
      ]}
      shifts={{
        am: { label: '早班', hours: '8–16', hue: 'lemon' },
        pm: { label: '中班', hours: '12–20', hue: 'sky' },
        night: { label: '晚班', hours: '16–24', hue: 'lilac' },
      }}
      staff={[
        { name: '方晓晴', initials: '方', hue: 'peach', shifts: ['am', 'am', null, 'am', 'am', 'pm', null] },
        { name: '贺之舟', initials: '贺', hue: 'sky', shifts: ['pm', 'pm', 'pm', null, null, 'am', 'am'] },
        { name: '宋以宁', initials: '宋', hue: 'mint', shifts: ['night', null, 'night', 'night', 'night', null, 'pm'] },
        { name: '罗一鸣', initials: '罗', hue: 'lilac', shifts: [null, 'night', 'am', 'pm', 'pm', 'night', 'night'] },
      ]}
    />
  ),
  'vinyl-card': () => <VinylCard title="慢车去海边" artist="南风乐队" cover={SCENES.rings} defaultPlaying />,
  'moon-phase-card': () => <MoonPhaseCard phase={0.17} rise="09:42" set="20:15" />,
  'wind-compass-card': () => <WindCompassCard degrees={52} speed={18} gust={31} />,
  'mood-card': () => <MoodCard />,
  'type-specimen-card': () => (
    <TypeSpecimenCard
      name="IBM Plex Sans"
      defaultWeight={600}
      weights={[
        { value: 400, label: '常规' },
        { value: 500, label: '中等' },
        { value: 600, label: '半粗' },
        { value: 700, label: '粗体' },
      ]}
    />
  ),
  'book-quote-card': () => (
    <BookQuoteCard
      quote="她把地图折好放回抽屉，心想，迷路也是一种认识城市的办法。"
      highlight="迷路也是一种认识城市的办法"
      book="河岸散步"
      author="温以宁"
      page={86}
      defaultLiked
    />
  ),
  'voice-memo-card': () => (
    <VoiceMemoCard
      title="和装修队的电话"
      recordedAt="今天 10:24"
      duration={148}
      defaultPosition={56}
      levels={Array.from({ length: 72 }, (_, i) =>
        Math.min(1, 0.16 + Math.abs(Math.sin(i * 0.9) * Math.cos(i * 0.23)) * 0.8 + (i % 7 === 0 ? 0.12 : 0)),
      )}
    />
  ),
  'stamp-reward-card': () => <StampRewardCard shop="半山咖啡" reward="拿铁" defaultStamps={7} />,
  'scoreboard-card': () => (
    <ScoreboardCard
      home={{ name: '江湾联队', score: 2, hue: 'coral' }}
      away={{ name: '北岸青年', score: 1, hue: 'sky' }}
      clock="67:20"
      competition="业余联赛 第 9 轮"
      events={[
        { side: 'home', time: "12'", player: '许然' },
        { side: 'away', time: "38'", player: '贺之舟' },
        { side: 'home', time: "61'", player: '陈舟' },
      ]}
    />
  ),
  'postcard-card': () => (
    <PostcardCard
      picture={SCENES.lake}
      stamp={SCENES.flowers}
      alt="湖上的帆船"
      message="风很大，帽子差点飞进湖里。下次带你来。"
      from="小满"
      to={['林悦 收', '上海市徐汇区', '天平路 88 号']}
      place="大理"
      date="12.18"
    />
  ),
  'sun-path-card': () => <SunPathCard sunrise="06:52" sunset="16:56" now="14:30" change="+1 分钟" />,
  'truck-load-card': () => (
    <TruckLoadCard
      plate="沪A·D8820"
      dock="3 号月台"
      departAt="18:30"
      capacity={24}
      stops={[
        { name: '杭州', pallets: 8, hue: 'periwinkle' },
        { name: '绍兴', pallets: 5, hue: 'peach' },
        { name: '宁波', pallets: 6, hue: 'mint' },
      ]}
    />
  ),
  'asset-label-card': () => (
    <AssetLabelCard
      code="PMP-0427-A"
      name="离心泵 · 2 号冷却回路"
      notice="断电后检修"
      fields={[
        { label: '功率', value: '7.5 kW' },
        { label: '投用', value: '2025-03' },
        { label: '下次保养', value: '2027-01' },
      ]}
    />
  ),
  'palette-strip-card': () => <PaletteStripCard defaultColors={['#FCE8C8', '#F2C14E', '#E86A58', '#8557A8', '#173B45']} />,
  'destination-card': () => <DestinationCard picture={SCENES.dawn} region="浙江" name="莫干山" price="¥1,280" />,
  'story-card': () => (
    <StoryCard
      author="江听雨"
      authorHue="peach"
      frames={[
        { picture: SCENES.night, caption: '第一晚的营地，风停了以后能听见溪水', time: '2 小时前' },
        { picture: SCENES.forest, caption: '下山的路全是松针', time: '1 小时前' },
        { picture: SCENES.noodles, caption: '山脚下这碗面，走了十公里来吃', time: '20 分钟前' },
      ]}
    />
  ),
  'lyrics-card': () => (
    <LyricsCard
      title="慢车去海边"
      artist="南风乐队"
      defaultLine={2}
      lines={['把闹钟留在抽屉里', '车窗外的田一格一格', '我们坐最慢的那班车', '去看没有名字的海', '你说浪像在翻书', '一页也不肯折角', '那就再坐一站吧']}
    />
  ),
  'receipt-card': () => (
    <ReceiptCard
      store="禾木烘焙"
      time="2026-12-24 08:12"
      number="A0318-2247"
      items={[
        { name: '海盐可颂', quantity: 2, price: 16 },
        { name: '全麦吐司', quantity: 1, price: 28 },
        { name: '热美式', quantity: 1, price: 18 },
      ]}
      adjustments={[{ label: '会员优惠', amount: -7.8 }]}
      payment="微信支付"
    />
  ),
  'recipe-card': () => (
    <RecipeCard
      picture={SCENES.dish}
      name="溏心蛋沙拉"
      minutes={15}
      servings={2}
      ingredients={[
        { name: '鸡蛋', amount: 2, unit: '个' },
        { name: '生菜', amount: 150, unit: '克' },
        { name: '小番茄', amount: 8, unit: '颗' },
        { name: '海盐' },
      ]}
    />
  ),
  'keypad-card': () => <KeypadCard name="输入 1234" onSubmit={(code) => code === '1234'} />,
  'reading-stack-card': () => (
    <ReadingStackCard
      articles={[
        { title: '为什么老城区的树更高', source: '街道笔记', minutes: 8, hue: 'peach' },
        { title: '一家书店的三次搬家', source: '城市周刊', minutes: 12, hue: 'mint' },
        { title: '夜班公交上的人', source: '南风窗口', minutes: 6, hue: 'periwinkle' },
        { title: '给阳台番茄的一封信', source: '小园记', minutes: 4, hue: 'lemon' },
      ]}
    />
  ),
  'floor-directory-card': () => (
    <FloorDirectoryCard
      building="青柚百货"
      defaultFloor="3F"
      floors={[
        { label: '5F', name: '影院与餐厅', shops: ['光点影院', '小满火锅'], hue: 'lilac' },
        { label: '4F', name: '童装与玩具', shops: ['木马乐园', '积木工坊'], hue: 'rose' },
        { label: '3F', name: '家居', shops: ['一间家具', '北岸灯具', '纸杯咖啡'], hue: 'peach' },
        { label: '2F', name: '服装', shops: ['慢线', '禾木'], hue: 'lemon' },
        { label: '1F', name: '美妆与珠宝', shops: ['白鹭', '郁青'], hue: 'mint' },
        { label: 'B1', name: '超市与停车', shops: ['青柚生鲜', '停车场'], hue: 'aqua' },
      ]}
    />
  ),
  'photo-carousel-card': () => (
    <PhotoCarouselCard
      title="冬天的北线"
      meta="12 月 · 5 张"
      photos={[
        { src: SCENES.snow, alt: '雪山缆车' },
        { src: SCENES.cabin, alt: '林间木屋' },
        { src: SCENES.night, alt: '星空下的帐篷' },
        { src: SCENES.forest, alt: '松林' },
        { src: SCENES.city, alt: '傍晚的城市' },
      ]}
    />
  ),
  'camera-feed-card': () => <CameraFeedCard name="院子" picture={SCENES.cabin} timestamp="2026-12-24 17:42:08" />,
  'prize-wheel-card': () => (
    <PrizeWheelCard
      title="满 88 元，转一次"
      prizes={[
        { name: '8 折券', hue: 'lemon' },
        { name: '帆布袋', hue: 'mint' },
        { name: '再接再厉', hue: 'sky', blank: true },
        { name: '免单', hue: 'coral' },
        { name: '10 元券', hue: 'peach' },
        { name: '贴纸', hue: 'lilac' },
        { name: '下次再来', hue: 'aqua', blank: true },
        { name: '热可可', hue: 'rose' },
      ]}
    />
  ),
  'sunburst-card': () => (
    <SunburstCard
      title="家庭支出"
      totalLabel="12 月"
      valueFormatter={(value) => `¥${value.toLocaleString()}`}
      data={[
        { name: '住房', hue: 'periwinkle', children: [{ name: '房贷', value: 6200 }, { name: '物业水电', value: 1180 }] },
        { name: '吃饭', hue: 'peach', children: [{ name: '买菜', value: 1860 }, { name: '外出就餐', value: 1420 }, { name: '咖啡', value: 360 }] },
        { name: '出行', hue: 'aqua', children: [{ name: '地铁', value: 420 }, { name: '加油', value: 780 }] },
        { name: '孩子', hue: 'rose', children: [{ name: '课程', value: 2400 }, { name: '玩具', value: 350 }] },
      ]}
    />
  ),
  'year-pixels-card': () => (
    <YearPixelsCard
      title="每天睡得怎么样"
      defaultYear={2026}
      levels={[
        { label: '很好', hue: 'mint' },
        { label: '还行', hue: 'lemon' },
        { label: '一般', hue: 'peach' },
        { label: '没睡好', hue: 'coral' },
      ]}
      getDays={getSleepYear}
    />
  ),
  'warehouse-map-card': () => (
    <WarehouseMapCard
      name="嘉定仓 · 1 层"
      defaultBin="C-05"
      aisles={['A', 'B', 'C', 'D', 'E', 'F'].map((label, aisle) => ({
        label,
        bins: Array.from({ length: 16 }, (_, i) => {
          const fill = (aisle * 37 + i * 29 + ((i * aisle) % 5) * 11) % 118
          return fill > 100 ? 100 : fill < 12 ? 0 : fill
        }),
      }))}
    />
  ),
  'departure-board-card': () => (
    <DepartureBoardCard
      title="出发"
      time="14:26"
      destinationLength={8}
      departures={[
        { time: '14:40', flight: 'MU5137', destination: '北京首都', gate: 'B12', remark: '正在登机', state: 'boarding' },
        { time: '14:55', flight: 'CZ3524', destination: '广州白云', gate: 'B07', remark: '15:05 登机' },
        { time: '15:10', flight: 'CA1858', destination: '成都天府', gate: 'C21', remark: '晚点 40 分钟', state: 'delayed' },
        { time: '15:25', flight: 'HO1252', destination: '昆明长水', gate: 'A03', remark: '准点' },
        { time: '15:50', flight: 'MU5722', destination: '大理凤仪', gate: 'B04', remark: '准点' },
      ]}
    />
  ),
  'tournament-bracket-card': () => (
    <TournamentBracketCard
      title="公司乒乓球赛"
      rounds={[
        {
          name: '四分之一决赛',
          matches: [
            { home: { name: '林悦', hue: 'peach', score: 3 }, away: { name: '许然', hue: 'sky', score: 1 } },
            { home: { name: '陈舟', hue: 'mint', score: 2 }, away: { name: '周宁', hue: 'lilac', score: 3 } },
            { home: { name: '方晓晴', hue: 'rose', score: 3 }, away: { name: '罗一鸣', hue: 'aqua', score: 0 } },
            { home: { name: '宋以宁', hue: 'coral', score: 1 }, away: { name: '贺之舟', hue: 'lemon', score: 3 } },
          ],
        },
        {
          name: '半决赛',
          matches: [
            { home: { name: '林悦', hue: 'peach', score: 3 }, away: { name: '周宁', hue: 'lilac', score: 2 } },
            { home: { name: '方晓晴', hue: 'rose' }, away: { name: '贺之舟', hue: 'lemon' }, time: '今天 18:00' },
          ],
        },
        { name: '决赛', matches: [{ home: { name: '林悦', hue: 'peach' }, time: '周五 18:30' }] },
      ]}
    />
  ),
  'step-sequencer-card': () => (
    <StepSequencerCard
      title="地下室节拍"
      tracks={[
        { name: '踩镲', hue: 'lemon', sound: 'hat', steps: [0, 2, 4, 6, 8, 10, 12, 14, 15] },
        { name: '军鼓', hue: 'rose', sound: 'snare', steps: [4, 12] },
        { name: '底鼓', hue: 'periwinkle', sound: 'kick', steps: [0, 3, 8, 10] },
        { name: '贝斯', hue: 'aqua', sound: 'bass', steps: [0, 6, 8, 14] },
      ]}
    />
  ),
  'menu-board-card': () => (
    <MenuBoardCard
      title="巷口小馆"
      meta="11:00–21:30"
      picture={SCENES.noodles}
      sections={[
        {
          name: '面',
          items: [
            { name: '红烧牛肉面', price: 32 },
            { name: '藤椒鸡丝面', price: 26, spicy: true },
            { name: '菌菇清汤面', price: 24, vegetarian: true },
            { name: '葱油拌面', price: 18, vegetarian: true },
          ],
        },
        {
          name: '小菜',
          items: [
            { name: '拍黄瓜', price: 12, vegetarian: true },
            { name: '口水鸡', price: 28, spicy: true },
            { name: '桂花糖藕', price: 16, soldOut: true },
            { name: '溏心蛋', price: 6 },
          ],
        },
        {
          name: '喝的',
          items: [
            { name: '冰豆浆', price: 8 },
            { name: '酸梅汤', price: 10 },
            { name: '热黄酒', price: 22 },
          ],
        },
      ]}
    />
  ),
}
