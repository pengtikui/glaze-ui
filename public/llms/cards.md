# Glaze 160 Specialized Cards Catalog

Cards are specialized Bento components on the same dimension as UI components. Install any card via `npx shadcn@latest add @glaze/<slug>` and import from `@/components/cards/<slug>`.

| Code | Component | Registry Name | Size | Domain | Slots / Structure |
| --- | --- | --- | --- | --- | --- |
| S1 | `StatusCard` | `@glaze/status-card` | S | ops | 状态 — 标签 · 状态大字 · 状态点 |
| S2 | `MetricCard` | `@glaze/metric-card` | S | metrics | 指标 — 标签 · 主数字 · 单位 · 图标 |
| S3 | `ProgressCard` | `@glaze/progress-card` | S | metrics | 进度条 — 标签 · 数值 · 线性进度条 |
| S4 | `RingCard` | `@glaze/ring-card` | S | metrics | 环形进度 — 标签 · 环形图 · 说明 |
| S5 | `MetricBarsCard` | `@glaze/metric-bars-card` | S | metrics | 指标 · 柱图 — 标签 · 数值 · 7 天迷你柱 |
| S6 | `DotMatrixCard` | `@glaze/dot-matrix-card` | S | metrics | 点阵占比 — 标签 · 24 点阵 · 统计 |
| S7 | `GaugeCard` | `@glaze/gauge-card` | S | ops | 仪表盘 — 标签 · 弧形表盘 · 百分比 |
| S8 | `QuickEntryCard` | `@glaze/quick-entry-card` | S | controls | 快捷入口 — 图标底 · 标题 · 跳转箭头 |
| S9 | `CompareCard` | `@glaze/compare-card` | S | metrics | 两项对比 — 两项数值对比条 · 差值 |
| S10 | `CountdownCard` | `@glaze/countdown-card` | S | collaboration | 倒计时 — 事件名 · 剩余天数 · 进度格 |
| S11 | `SwitchCard` | `@glaze/switch-card` | S | controls | 开关 — 图标 · 实时 Switch 开关 |
| S12 | `MembersCard` | `@glaze/members-card` | S | collaboration | 成员 — 人数 · 头像组 · 活跃说明 |
| S13 | `ClockCard` | `@glaze/clock-card` | S | collaboration | 时钟 — 城市 · 实时时间 · 日期 |
| S14 | `WeatherCard` | `@glaze/weather-card` | S | ops | 天气 — 城市 · 温度 · 体感湿度 |
| S15 | `BatteryCard` | `@glaze/battery-card` | S | ops | 电量 — 设备 · 5 段电芯 · 剩余时长 |
| S16 | `TemperatureCard` | `@glaze/temperature-card` | S | controls | 温度调节 — 房间 · 可交互 ± 调温 |
| S17 | `QuotaCard` | `@glaze/quota-card` | S | metrics | 配额 — 已用/总量 · 进度 · 重置日 |
| S18 | `StreakCard` | `@glaze/streak-card` | S | collaboration | 连续打卡 — 天数 · 7 天完成点阵 |
| S19 | `RatingCard` | `@glaze/rating-card` | S | metrics | 评分 — 大数字评分 · 五星 · 评价数 |
| S20 | `SliderControlCard` | `@glaze/slider-control-card` | S | controls | 滑块 — 实时数值 · 嵌入式 Slider |
| S21 | `MiniCalendarDayCard` | `@glaze/mini-calendar-day-card` | S | collaboration | 今日日期 — 月份胶囊 · 超大日期 · 日程数 |
| S22 | `CurrencyCard` | `@glaze/currency-card` | S | metrics | 汇率 — 币种对 · 现价 · 涨跌胶囊 |
| S23 | `HealthPulseCard` | `@glaze/health-pulse-card` | S | ops | 心率 — BPM 大数字 · 心电折线 |
| S24 | `WaterIntakeCard` | `@glaze/water-intake-card` | S | collaboration | 饮水记录 — 杯数统计 · 点击 +1 交互 |
| S25 | `SignalStrengthCard` | `@glaze/signal-strength-card` | S | ops | 信号强度 — SSID · 4 格信号柱 · 延迟 |
| S26 | `DiskTempCard` | `@glaze/disk-temp-card` | S | ops | 硬件温度 — 温度 · 竖条温度计 · 设备 |
| S27 | `TagCloudCard` | `@glaze/tag-cloud-card` | S | collaboration | 标签云 — 标题 · 多色 HueTag 集合 |
| S28 | `QuickActionGridCard` | `@glaze/quick-action-grid-card` | S | controls | 快捷操作 — 4 个高密度快捷按钮 |
| S29 | `SparkAreaCard` | `@glaze/spark-area-card` | S | charts | 指标 · 面积图 — KPI · 环比胶囊 · 渐变面积微图 |
| S30 | `RadialScoreCard` | `@glaze/radial-score-card` | S | charts | 多环评分 — 多环径向进度 · 中心得分 |
| S31 | `AiTokenBudgetCard` | `@glaze/ai-token-budget-card` | S | ai | Token 用量 — Token 环形用量 · 缓存命中 · 费用 |
| S32 | `AiAgentStatusCard` | `@glaze/ai-agent-status-card` | S | ai | AI 运行状态 — 模型标识 · 状态点 · 子智能体数 |
| S33 | `SocialFollowerCard` | `@glaze/social-follower-card` | S | social | 粉丝数 — 65 平台预设 · 粉丝大数 · 增长胶囊 · 关注按钮 |
| S34 | `SocialStatusCard` | `@glaze/social-status-card` | S | social | 社交状态 — 平台标识 · 状态点 · 正在进行的动态 |
| S35 | `SocialLinkTileCard` | `@glaze/social-link-tile-card` | S | social | 主页链接 — 平台图标 · 跳转角标 · 账号与指标胶囊 |
| S36 | `SocialQrCard` | `@glaze/social-qr-card` | S | social | 二维码名片 — 品牌徽章 · 自适应点阵码 · 账号一键复制 |
| S37 | `SocialSupportCard` | `@glaze/social-support-card` | S | social | 赞赏 — 支持者头像组 · 目标进度条 · 多档位打赏支持 |
| S38 | `SocialAudioNowCard` | `@glaze/social-audio-now-card` | S | social | 正在播放 — 唱片封面 · 动态声波条 · 播停与红心收藏 |
| S39 | `SocialCommunityInviteCard` | `@glaze/social-community-invite-card` | S | social | 社区邀请 — 在线状态点 · 成员头像组 · 一键加入社区 |
| S40 | `StockQuoteCard` | `@glaze/stock-quote-card` | S | finance | 个股报价 — 代码 + 交易状态 · 涨跌幅胶囊 · 现价大字 + 涨跌额 · 分时微线 |
| S41 | `MarketIndexCard` | `@glaze/market-index-card` | S | finance | 大盘指数 — 指数名 + 代码 · 点位大字 + 涨跌点 · 面积微图 · 最高/最低 |
| S42 | `MarketSentimentCard` | `@glaze/market-sentiment-card` | S | finance | 市场情绪 — 情绪标签胶囊 · 四段半圆仪表 + 指针 · 昨日/上周对比 |
| W1 | `AreaTrendCard` | `@glaze/area-trend-card` | W | charts | 面积趋势 — 标题 · 现值 · 面积折线 |
| W2 | `AppLauncherCard` | `@glaze/app-launcher-card` | W | controls | 应用入口 — 8 宫格彩色应用入口 |
| W3 | `StepsCard` | `@glaze/steps-card` | W | collaboration | 步骤流程 — 编号进度 · 当前激活步骤 |
| W4 | `ObjectDetailCard` | `@glaze/object-detail-card` | W | ops | 对象详情 — 图标 · 标题 · 属性键值 |
| W5 | `MultiMetricCard` | `@glaze/multi-metric-card` | W | metrics | 多指标 — 3 列并排大指标 |
| W6 | `HeatmapCard` | `@glaze/heatmap-card` | W | charts | 热力图 — 7×24 活跃色阶方块矩阵 |
| W7 | `AlertBannerCard` | `@glaze/alert-banner-card` | W | ops | 告警横幅 — 标题 · 说明 · 动作按钮 |
| W8 | `DistributionBarCard` | `@glaze/distribution-bar-card` | W | metrics | 分布条 — 堆叠彩色比例条 · 图例 |
| W9 | `MediaPlayerCard` | `@glaze/media-player-card` | W | controls | 媒体播放器 — 封面 · 播停切歌 · 进度条 |
| W10 | `DualSeriesTrendCard` | `@glaze/dual-series-trend-card` | W | charts | 双线对比 — 实线/虚线双序列对比 |
| W11 | `UptimeStripCard` | `@glaze/uptime-strip-card` | W | ops | 30 天可用性 — 30 根可用性绿条 · Tooltip |
| W12 | `ProfileSummaryCard` | `@glaze/profile-summary-card` | W | collaboration | 个人名片 — 头像 · 职位 · 状态 · 3 指标 |
| W13 | `CommandLauncherCard` | `@glaze/command-launcher-card` | W | controls | 命令搜索 — 基于 cmdk 的卡片内模糊命令筛选与触发 |
| W14 | `FlightRouteCard` | `@glaze/flight-route-card` | W | collaboration | 航班行程 — 三字码 · 虚线航迹 · 登机口 |
| W15 | `WeatherForecastCard` | `@glaze/weather-forecast-card` | W | ops | 天气预报 — 5 天最高/最低温与降水率 |
| W16 | `ServerResourceCard` | `@glaze/server-resource-card` | W | ops | 服务器资源 — CPU / RAM / Disk 并排环图 |
| W17 | `BudgetMeterCard` | `@glaze/budget-meter-card` | W | metrics | 预算 — 自动语义 Meter · 分类标签 |
| W18 | `PomodoroCard` | `@glaze/pomodoro-card` | W | collaboration | 番茄钟 — 可运行倒计时 · 开始/重置 |
| W19 | `QuickNoteCard` | `@glaze/quick-note-card` | W | collaboration | 便签 — 可编辑文本区 · 字数统计 |
| W20 | `DeviceControlStripCard` | `@glaze/device-control-strip-card` | W | controls | 设备开关 — 3 组可切换智能设备开关 |
| W21 | `SparkMetricRowCard` | `@glaze/spark-metric-row-card` | W | metrics | 多指标 · 柱图 — 3 组紧凑 KPI + 迷你柱图 |
| W22 | `MilestoneBannerCard` | `@glaze/milestone-banner-card` | W | collaboration | 里程碑 — 版本号 · 进度条 · 负责人头像 |
| W23 | `CodeDeployCard` | `@glaze/code-deploy-card` | W | ops | 部署状态 — 仓库 · 分支 · SHA · 构建耗时 |
| W24 | `NotificationDigestCard` | `@glaze/notification-digest-card` | W | collaboration | 消息摘要 — 未读数 · 分类标签 · 最新预览 |
| W25 | `StackedAreaTrendCard` | `@glaze/stacked-area-trend-card` | W | charts | 堆叠面积趋势 — 多端流量堆叠面积 · 可点击图例 |
| W26 | `HorizontalBarRankCard` | `@glaze/horizontal-bar-rank-card` | W | charts | 条形排行 — 横向圆角条形图 · 悬停提示 |
| W27 | `TargetLineCard` | `@glaze/target-line-card` | W | charts | 折线 · 目标线 — 折线 · 目标参考线 · 状态标签 |
| W28 | `AiPromptBarCard` | `@glaze/ai-prompt-bar-card` | W | ai | AI 提问栏 — 模型选择 · 思考联网开关 · 快捷建议 |
| W29 | `AiApprovalCard` | `@glaze/ai-approval-card` | W | ai | 操作审批 — 风险等级 · 命令预览 · 批准/拒绝 |
| W30 | `DateRangeCard` | `@glaze/date-range-card` | W | collaboration | 日期区间 — 基于 Calendar + Popover 的跨月区间选择与预设切换 |
| W31 | `OtpVerifyCard` | `@glaze/otp-verify-card` | W | controls | 两步验证 — 基于 OTPField 的 6 位安全验证码实时校验 |
| W32 | `NodeHealthChainCard` | `@glaze/node-health-chain-card` | W | ops | 服务链路 — 基于 TopologyKindIcon 的上游依赖延迟链条 |
| W33 | `SocialBioBannerCard` | `@glaze/social-bio-banner-card` | W | social | 个人简介 — 头像认证 · 简介坐标 · 关注与复制主页链接 |
| W34 | `SocialPlatformRowCard` | `@glaze/social-platform-row-card` | W | social | 多平台粉丝 — 全网总粉 · 4 平台粉丝数与增速快捷矩阵 |
| W35 | `SocialPostHighlightCard` | `@glaze/social-post-highlight-card` | W | social | 置顶动态 — 平台账号 · 置顶推文正文 · 交互点赞与互动数 |
| W36 | `SocialNewsletterCard` | `@glaze/social-newsletter-card` | W | social | 邮件订阅 — 读者头像组 · 最新期数 · 胶囊邮箱输入与一键订阅 |
| W37 | `SocialVideoDropCard` | `@glaze/social-video-drop-card` | W | social | 最新视频 — 柔彩封面 · 订阅追番与稍后再看 · 播放量互动 |
| W38 | `SocialGithubContribCard` | `@glaze/social-github-contrib-card` | W | social | GitHub 提交记录 — 7×18 绿阶贡献热力图 · 连续提交 · 语言条与 Follow |
| W39 | `SocialAppDownloadCard` | `@glaze/social-app-download-card` | W | social | App 下载 — 应用图标 · 4.9★ 评分 · 交互式获取/下载按钮 |
| W40 | `PortfolioSummaryCard` | `@glaze/portfolio-summary-card` | W | finance | 投资组合 — 总资产大字 · 盈亏胶囊 + 收益率 · 周期分段切换 · 净值面积图 |
| W41 | `SectorHeatmapCard` | `@glaze/sector-heatmap-card` | W | finance | 板块热力 — 涨跌图例条 · 板块热力网格（权重跨 2 列）· 名称 + 涨跌幅 |
| W42 | `CurrencyConverterCard` | `@glaze/currency-converter-card` | W | finance | 汇率换算 — 金额输入 · 源/目标币种下拉 · 交换按钮 · 换算结果与单位汇率 |
| W43 | `BankCardCard` | `@glaze/bank-card-card` | W | finance | 银行卡 — 银行名 + 卡组织 · 芯片 · 掩码卡号 + 显隐按钮 · 可用余额 |
| W44 | `PowerFlowCard` | `@glaze/power-flow-card` | W | ops | 能源流向 — 光伏 / 储能 / 电网 / 负载四节点与动态功率流点 |
| W45 | `SinceLastVisitCard` | `@glaze/since-last-visit-card` | W | metrics | 上次访问至今 — 增量事件胶囊 · 带上次访问标注线的趋势面积图 |
| W46 | `ForecastAlertCard` | `@glaze/forecast-alert-card` | W | metrics | 配额预测告警 — 用量摘要 · 预警胶囊 · 虚线预测趋势与配额红线 |
| W47 | `WebhookRetryCard` | `@glaze/webhook-retry-card` | W | ops | Webhook 重试 — 端点地址 · 退避重试轴 · 失败码与立即重试按钮 |
| T1 | `BarListCard` | `@glaze/bar-list-card` | T | collaboration | 排行列表 — 总指标 · 进度条排行列表 |
| T2 | `EventTimelineCard` | `@glaze/event-timeline-card` | T | collaboration | 事件时间线 — 时间戳 · 状态点 · 事件描述 |
| T3 | `VerticalBarsCard` | `@glaze/vertical-bars-card` | T | charts | 柱状趋势 — 大数字 · 多月竖柱 |
| T4 | `ChecklistCard` | `@glaze/checklist-card` | T | collaboration | 待办清单 — 真实 Checkbox · 完成统计 |
| T5 | `LeaderboardCard` | `@glaze/leaderboard-card` | T | collaboration | 排行榜 — 名次徽章 · 头像 · 得分 |
| T6 | `FileListCard` | `@glaze/file-list-card` | T | collaboration | 最近文件 — 文件类型图标 · 体积时间 |
| T7 | `ScheduleAgendaCard` | `@glaze/schedule-agenda-card` | T | collaboration | 今日日程 — 色条 · 时间 · 会议地点 |
| T8 | `DiskPartitionsCard` | `@glaze/disk-partitions-card` | T | ops | 磁盘分区 — 多卷 Meter · 挂载路径 |
| T9 | `ContactListCard` | `@glaze/contact-list-card` | T | collaboration | 联系人 — 头像 · 角色 · 在线状态点 |
| T10 | `HabitTrackerCard` | `@glaze/habit-tracker-card` | T | collaboration | 习惯打卡 — 多习惯 × 7 日胶囊点阵 |
| T11 | `PriceTickerCard` | `@glaze/price-ticker-card` | T | metrics | 自选行情 — 代码 · 现价 · 涨跌胶囊 |
| T12 | `QuickSettingsCard` | `@glaze/quick-settings-card` | T | controls | 设置开关 — 多项真实 Switch 偏好项 |
| T13 | `FunnelCard` | `@glaze/funnel-card` | T | charts | 转化漏斗 — 4 阶段递减宽条 · 转化率 |
| T14 | `RadialGoalsCard` | `@glaze/radial-goals-card` | T | charts | 多环目标 — 3 环径向进度 · 目标明细行 |
| T15 | `StackedColumnCard` | `@glaze/stacked-column-card` | T | charts | 堆叠柱状图 — 总指标 · 多状态堆叠竖柱 |
| T16 | `AiPlanQueueCard` | `@glaze/ai-plan-queue-card` | T | ai | AI 计划与队列 — 阶段进度条 · 执行步骤 · 待办队列 |
| T17 | `AiSourcesCard` | `@glaze/ai-sources-card` | T | ai | 参考来源 — 语义命中文档 · 相关度 · 摘要跳转 |
| T18 | `SocialLinksStackCard` | `@glaze/social-links-stack-card` | T | social | 链接列表 — 头像抬头 · 胶囊堆叠链接树 · 底部社媒栏 |
| T19 | `SocialPresenceListCard` | `@glaze/social-presence-list-card` | T | social | 多平台状态 — 总体可用状态 · 多平台实时动态与粉丝数列表 |
| T20 | `SocialMilestoneFeedCard` | `@glaze/social-milestone-feed-card` | T | social | 涨粉里程碑 — 跨平台成就时间轴 · 平台图标与高亮数据胶囊 |
| T21 | `MarketMoversCard` | `@glaze/market-movers-card` | T | finance | 涨跌幅榜 — 榜单分段切换 · 排名行（序号 · 代码/名称 · 现价 · 涨跌幅） |
| T22 | `OrderBookCard` | `@glaze/order-book-card` | T | finance | 买卖盘口 — 五档卖盘深度条 · 最新价 + 涨跌幅 + 价差 · 五档买盘深度条 |
| T23 | `TransactionListCard` | `@glaze/transaction-list-card` | T | finance | 交易流水 — 流水行（类型图标 · 标题/说明 · 带符号金额 · 时间） |
| L1 | `HeroMetricCard` | `@glaze/hero-metric-card` | L | metrics | 主指标 — 深色底 · 趋势线 · 3 副指标 |
| L2 | `DonutChartCard` | `@glaze/donut-chart-card` | L | charts | 环形图 — 多段圆环 · 中心汇总 · 图例 |
| L3 | `ItemListCard` | `@glaze/item-list-card` | L | collaboration | 明细列表 — 图标 · 标题 · 状态胶囊列表 |
| L4 | `CalendarCard` | `@glaze/calendar-card` | L | collaboration | 日历 — 月份切换 · 事件圆点 · 日期选择 |
| L5 | `GroupedBarChartCard` | `@glaze/grouped-bar-chart-card` | L | charts | 分组柱状图 — 双色并排分组柱状图 |
| L6 | `KanbanMiniCard` | `@glaze/kanban-mini-card` | L | collaboration | 迷你看板 — 泳道计数 · 任务卡片组 |
| L7 | `ActivityFeedCard` | `@glaze/activity-feed-card` | L | collaboration | 动态 — 头像 · 动作目标 · 时间 |
| L8 | `ServerRackCard` | `@glaze/server-rack-card` | L | ops | 机架监控 — 深色机柜 · 状态灯 · 负载条 |
| L9 | `FloorPlanSensorCard` | `@glaze/floor-plan-sensor-card` | L | ops | 房间传感器 — 4 房间温湿度与灯光状态 |
| L10 | `RevenueBreakdownCard` | `@glaze/revenue-breakdown-card` | L | metrics | 收入构成 — 总营收 · 堆叠条 · 分渠道 |
| L11 | `ChatPreviewCard` | `@glaze/chat-preview-card` | L | collaboration | 会话预览 — 团队会话 · 快捷回复 |
| L12 | `GalleryMosaicCard` | `@glaze/gallery-mosaic-card` | L | collaboration | 相册 — 2×2 柔彩色块相册封面 |
| L13 | `IncidentLogCard` | `@glaze/incident-log-card` | L | ops | 告警日志 — 事件编号 · 影响服务 · 状态 |
| L14 | `ComposedRevenueCard` | `@glaze/composed-revenue-card` | L | charts | 双轴组合图 — 堆叠柱状 + 折线双 Y 轴 |
| L15 | `ScatterBubbleCard` | `@glaze/scatter-bubble-card` | L | charts | 散点气泡图 — 多组 X/Y 散点 · Z 轴气泡映射 |
| L16 | `MultiRadarCompareCard` | `@glaze/multi-radar-compare-card` | L | charts | 雷达对比 — 单/双序列对比 · 多边形/同心圆切换 |
| L17 | `AiAssistantCard` | `@glaze/ai-assistant-card` | L | ai | AI 对话 — 流式推理折叠 · 对话流 · 实时发送 |
| L18 | `AiTraceInspectorCard` | `@glaze/ai-trace-inspector-card` | L | ai | AI 执行过程 — 思维链步骤 · 检索胶囊 · 工具入参输出 |
| L19 | `ServiceMeshCard` | `@glaze/service-mesh-card` | L | ops | 服务依赖 — 核心指标带 · 紧凑交互拓扑预览 |
| L20 | `QuickFormCard` | `@glaze/quick-form-card` | L | controls | 快捷表单 — 基于 TanStack Form 的轻量工单提交与实时校验 |
| L21 | `CreatorProfileGridCard` | `@glaze/creator-profile-grid-card` | L | social | 创作者主页 — 简介认证 · 2×2 平台入口 · 精选作品条 |
| L22 | `SocialAudienceTrendCard` | `@glaze/social-audience-trend-card` | L | social | 涨粉趋势 — 多平台分段切换 · 面积趋势图 · 互动率与日均净增 |
| L23 | `SocialDesignShowcaseCard` | `@glaze/social-design-showcase-card` | L | social | 设计作品集 — Figma/Dribbble/Behance 风格 · 2×2 作品画廊与点赞收藏 |
| L24 | `CandlestickChartCard` | `@glaze/candlestick-chart-card` | L | finance | K 线 — 周期分段切换 · 开/高/低/量 · 蜡烛图 + MA5 + 成交量条 · 悬停十字线 |
| L25 | `AssetAllocationCard` | `@glaze/asset-allocation-card` | L | finance | 资产配置 — 环形图 + 中心总资产 · 图例行（色点 · 占比 · 市值 · 涨跌） |
| L26 | `WatchlistCard` | `@glaze/watchlist-card` | L | finance | 自选股 — 分组分段切换 · 行（代码/名称 · 走势微线 · 现价 · 涨跌幅 · 星标） |
| L27 | `TradeTicketCard` | `@glaze/trade-ticket-card` | L | finance | 快捷下单 — 买卖方向切换 · 委托类型 · 价格/数量步进 · 仓位快捷 · 金额与手续费汇总 |
| F1 | `DataTableCard` | `@glaze/data-table-card` | F | data-views | 数据表格 — 基于 TanStack DataTable 的排序、搜索、筛选与列显隐通栏卡 |
| F2 | `HierarchyCard` | `@glaze/hierarchy-card` | F | data-views | 层级结构 — 根节点 · 多分支节点树 |
| F3 | `PhaseTimelineCard` | `@glaze/phase-timeline-card` | F | data-views | 阶段时间轴 — 横向里程碑节点连线 |
| F4 | `DistributionBusCard` | `@glaze/distribution-bus-card` | F | data-views | 占比分布 — 横向占比分布与节点明细 |
| F5 | `KpiStripCard` | `@glaze/kpi-strip-card` | F | metrics | 指标带 — 4 列通栏大数字与环比 |
| F6 | `PricingPlansCard` | `@glaze/pricing-plans-card` | F | data-views | 定价方案 — 3 栏方案对比 · 推荐高亮 |
| F7 | `ServiceStatusMatrixCard` | `@glaze/service-status-matrix-card` | F | ops | 服务状态 — 多服务可用性条与状态胶囊 |
| F8 | `GanttScheduleCard` | `@glaze/gantt-schedule-card` | F | data-views | 甘特图 — 多泳道时间条 · 负责人 |
| F9 | `ReleaseChangelogCard` | `@glaze/release-changelog-card` | F | data-views | 版本记录 — 3 列版本卡片 · 亮点列表 |
| F10 | `ResourceAllocationCard` | `@glaze/resource-allocation-card` | F | data-views | 资源分配 — 堆叠占比条 · 4 部门配额与头像 |
| F11 | `CommandPaletteBarCard` | `@glaze/command-palette-bar-card` | F | controls | 命令栏 — 深色命令输入 · ⌘K CommandDialog 弹窗 |
| F12 | `MetricComparisonTableCard` | `@glaze/metric-comparison-table-card` | F | data-views | 指标对比表 — 横向指标矩阵 · 最优值高亮 |
| F13 | `InteractiveAnalyticsCard` | `@glaze/interactive-analytics-card` | F | charts | 多视图趋势 — 面积/折线/柱状即时切换 · 3 KPI 摘要带 |
| F14 | `ComposedOverviewCard` | `@glaze/composed-overview-card` | F | charts | 全年经营总览 — 12 月柱状 + 面积 + 折线双轴全景 |
| F15 | `AiWorkspaceConsoleCard` | `@glaze/ai-workspace-console-card` | F | ai | AI 代码工作区 — 变更文件树 · 代码/Diff 审查 · 终端输出 |
| F16 | `AiModelEvalCard` | `@glaze/ai-model-eval-card` | F | ai | 模型评测 — 延迟/吞吐/推理得分对比 · 一键切换主路由 |
| F17 | `TopologyMapCard` | `@glaze/topology-map-card` | F | ops | 网络拓扑 — 实时流量连线 · 上下游路径追踪 · 缩放工具栏 |
| F18 | `SplitCompareCard` | `@glaze/split-compare-card` | F | data-views | 分栏对比 — 基于 Resizable 的双版本灰度配置与指标拖拽对照 |
| F19 | `SocialHubBannerCard` | `@glaze/social-hub-banner-card` | F | social | 社交主页 — 创作者名片 · 全网粉丝汇总 · 4 列平台状态与粉丝矩阵 |
| F20 | `StockScreenerCard` | `@glaze/stock-screener-card` | F | finance | 行情筛选 — 搜索 + 板块筛选 · 现价/涨跌幅/成交量/市值/市盈率 · 近 7 日走势 · 分页 |
| F21 | `TickerTapeCard` | `@glaze/ticker-tape-card` | F | finance | 行情跑马灯 — 实时标签胶囊 + 状态点 · 无缝循环行情带 · 两端渐隐 |
