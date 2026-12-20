# Glaze 171 Specialized Cards Catalog

Cards are specialized Bento components on the same dimension as UI components. Install any card via `npx shadcn@latest add @glaze/<slug>` and import from `@/components/cards/<slug>`.

| Code | Component | Registry Name | Size | Domain | Slots / Structure |
| --- | --- | --- | --- | --- | --- |
| S1 | `StatusCard` | `@glaze/status-card` | S | ops | 状态 — 标签 · 状态大字 · 状态点 |
| S2 | `MetricCard` | `@glaze/metric-card` | S | metrics | 指标 — 标签 · 主数字 · 单位 · 图标 |
| S3 | `ProgressCard` | `@glaze/progress-card` | S | metrics | 进度与配额 — 标签 · 百分比或用量/总量 · 线性进度条 · 说明 |
| S4 | `RingCard` | `@glaze/ring-card` | S | metrics | 环形进度与评分 — 单环进度或多环径向评分 · 中心指标 · 图例 |
| S5 | `SparkMetricCard` | `@glaze/spark-metric-card` | S | metrics | 微图指标 — KPI · 环比胶囊 · 面积/柱状/折线微图 |
| S6 | `DotMatrixCard` | `@glaze/dot-matrix-card` | S | metrics | 点阵占比 — 标签 · 24 点阵 · 统计 |
| S7 | `GaugeCard` | `@glaze/gauge-card` | S | metrics | 仪表盘 — 标签 · 弧形表盘 · 百分比 |
| S8 | `QuickEntryCard` | `@glaze/quick-entry-card` | S | controls | 快捷入口 — 图标或平台徽章 · 标题 · 角标 · 跳转箭头 |
| S9 | `CompareCard` | `@glaze/compare-card` | S | metrics | 两项对比 — 两项数值对比条 · 差值 |
| S10 | `CountdownCard` | `@glaze/countdown-card` | S | life | 倒计时 — 事件名 · 剩余天数 · 进度格 |
| S11 | `SwitchCard` | `@glaze/switch-card` | S | controls | 开关 — 图标 · 实时 Switch 开关 |
| S12 | `MembersCard` | `@glaze/members-card` | S | workspace | 成员 — 人数 · 头像组 · 活跃说明 |
| S13 | `ClockCard` | `@glaze/clock-card` | S | life | 时钟 — 城市 · 实时时间 · 日期 |
| S14 | `WeatherCard` | `@glaze/weather-card` | S | life | 天气 — 城市 · 温度 · 体感湿度 |
| S15 | `BatteryCard` | `@glaze/battery-card` | S | life | 电量 — 设备 · 5 段电芯 · 剩余时长 |
| S16 | `TemperatureCard` | `@glaze/temperature-card` | S | life | 温度调节 — 房间 · 可交互 ± 调温 |
| S17 | `StreakCard` | `@glaze/streak-card` | S | life | 连续打卡 — 天数 · 7 天完成点阵 |
| S18 | `RatingCard` | `@glaze/rating-card` | S | metrics | 评分 — 大数字评分 · 五星 · 评价数 |
| S19 | `SliderControlCard` | `@glaze/slider-control-card` | S | controls | 滑块 — 实时数值 · 嵌入式 Slider |
| S20 | `MiniCalendarDayCard` | `@glaze/mini-calendar-day-card` | S | life | 今日日期 — 月份胶囊 · 超大日期 · 日程数 |
| S21 | `HealthPulseCard` | `@glaze/health-pulse-card` | S | life | 心率 — BPM 大数字 · 心电折线 |
| S22 | `WaterIntakeCard` | `@glaze/water-intake-card` | S | life | 饮水记录 — 杯数统计 · 点击 +1 交互 |
| S23 | `SignalStrengthCard` | `@glaze/signal-strength-card` | S | ops | 信号强度 — SSID · 4 格信号柱 · 延迟 |
| S24 | `DiskTempCard` | `@glaze/disk-temp-card` | S | ops | 硬件温度 — 温度 · 竖条温度计 · 设备 |
| S25 | `TagCloudCard` | `@glaze/tag-cloud-card` | S | workspace | 标签云 — 标题 · 多色 HueTag 集合 |
| S26 | `QuickActionGridCard` | `@glaze/quick-action-grid-card` | S | controls | 快捷操作 — 4 个高密度快捷按钮 |
| S27 | `AiTokenBudgetCard` | `@glaze/ai-token-budget-card` | S | ai | Token 用量 — Token 环形用量 · 缓存命中 · 费用 |
| S28 | `AiAgentStatusCard` | `@glaze/ai-agent-status-card` | S | ai | AI 运行状态 — 模型标识 · 状态点 · 子智能体数 |
| S29 | `SocialFollowerCard` | `@glaze/social-follower-card` | S | social | 粉丝数 — 平台预设 · 粉丝大数 · 增长胶囊 · 关注按钮 |
| S30 | `SocialStatusCard` | `@glaze/social-status-card` | S | social | 社交状态 — 平台标识 · 状态点 · 正在进行的动态 |
| S31 | `SocialQrCard` | `@glaze/social-qr-card` | S | social | 二维码名片 — 品牌徽章 · 自适应点阵码 · 账号一键复制 |
| S32 | `SocialSupportCard` | `@glaze/social-support-card` | S | social | 赞赏 — 支持者头像组 · 目标进度条 · 多档位打赏支持 |
| S33 | `SocialCommunityInviteCard` | `@glaze/social-community-invite-card` | S | social | 社区邀请 — 在线状态点 · 成员头像组 · 一键加入社区 |
| S34 | `QuoteCard` | `@glaze/quote-card` | S | finance | 行情报价 — 代码/币种对 · 涨跌幅胶囊 · 现价 · 分时微图 · 区间高低 |
| S35 | `MarketSentimentCard` | `@glaze/market-sentiment-card` | S | finance | 市场情绪 — 情绪标签胶囊 · 四段半圆仪表 + 指针 · 昨日/上周对比 |
| S36 | `HoldActionCard` | `@glaze/hold-action-card` | S | controls | 长按确认 — 危险操作说明 · 长按进度确认按钮 |
| S37 | `SslCertExpiryCard` | `@glaze/ssl-cert-expiry-card` | S | ops | 证书到期 — 域名 · 剩余天数 · 自动续签状态 · 到期进度条 |
| S38 | `SavingsGoalCard` | `@glaze/savings-goal-card` | S | finance | 储蓄目标 — 已存金额 · 目标占比 · 进度条 · 每月定投计划 |
| S39 | `PollCard` | `@glaze/poll-card` | S | workspace | 快速投票 — 问题 · 可投票选项条 · 实时占比与票数 |
| W1 | `AreaTrendCard` | `@glaze/area-trend-card` | W | charts | 面积趋势 — 单序列或堆叠多序列面积图 · 现值 · 图例 |
| W2 | `LineTrendCard` | `@glaze/line-trend-card` | W | charts | 折线对比与目标线 — 双线对比或目标参考线 · 状态胶囊 |
| W3 | `AppLauncherCard` | `@glaze/app-launcher-card` | W | controls | 应用入口 — 8 宫格彩色应用入口 |
| W4 | `StepsCard` | `@glaze/steps-card` | W | workspace | 步骤流程 — 编号进度 · 当前激活步骤 |
| W5 | `ObjectDetailCard` | `@glaze/object-detail-card` | W | ops | 对象详情 — 图标 · 标题 · 属性键值 |
| W6 | `MultiMetricCard` | `@glaze/multi-metric-card` | W | metrics | 多指标 — 3 列并排指标 · 可选环比与迷你柱图 |
| W7 | `HeatmapCard` | `@glaze/heatmap-card` | W | charts | 热力图 — 7×24 活跃色阶方块矩阵 |
| W8 | `AlertBannerCard` | `@glaze/alert-banner-card` | W | ops | 告警横幅 — 标题 · 说明 · 动作按钮 |
| W9 | `DistributionBarCard` | `@glaze/distribution-bar-card` | W | metrics | 分布条 — 堆叠彩色比例条 · 横向图例或纵向明细 |
| W10 | `MediaPlayerCard` | `@glaze/media-player-card` | W | life | 媒体播放器 — 封面 · 播停切歌 · 进度条 · 支持 S 紧凑模式 |
| W11 | `UptimeStripCard` | `@glaze/uptime-strip-card` | W | ops | 30 天可用性 — 30 根可用性绿条 · Tooltip |
| W12 | `ProfileCard` | `@glaze/profile-card` | W | social | 个人名片 — 头像认证 · 简介/职位 · 关注分享或 3 栏数据指标 |
| W13 | `CommandLauncherCard` | `@glaze/command-launcher-card` | W | controls | 命令搜索 — 卡片内模糊命令筛选与触发 |
| W14 | `FlightRouteCard` | `@glaze/flight-route-card` | W | life | 航班行程 — 三字码 · 虚线航迹 · 登机口 |
| W15 | `WeatherForecastCard` | `@glaze/weather-forecast-card` | W | life | 天气预报 — 5 天最高/最低温与降水率 |
| W16 | `ServerResourceCard` | `@glaze/server-resource-card` | W | ops | 服务器资源 — CPU / RAM / Disk 并排环图 |
| W17 | `BudgetMeterCard` | `@glaze/budget-meter-card` | W | commerce | 预算 — 自动语义 Meter · 分类标签 |
| W18 | `PomodoroCard` | `@glaze/pomodoro-card` | W | life | 番茄钟 — 可运行倒计时 · 开始/重置 |
| W19 | `QuickNoteCard` | `@glaze/quick-note-card` | W | life | 便签 — 可编辑文本区 · 字数统计 |
| W20 | `DeviceControlStripCard` | `@glaze/device-control-strip-card` | W | life | 设备开关 — 3 组可切换智能设备开关 |
| W21 | `MilestoneBannerCard` | `@glaze/milestone-banner-card` | W | workspace | 里程碑 — 版本号 · 进度条 · 负责人头像 |
| W22 | `CodeDeployCard` | `@glaze/code-deploy-card` | W | ops | 部署状态 — 仓库 · 分支 · SHA · 构建耗时 |
| W23 | `NotificationDigestCard` | `@glaze/notification-digest-card` | W | workspace | 消息摘要 — 未读数 · 分类标签 · 最新预览 |
| W24 | `HorizontalBarRankCard` | `@glaze/horizontal-bar-rank-card` | W | charts | 条形排行 — 横向圆角条形图 · 悬停提示 |
| W25 | `AiPromptBarCard` | `@glaze/ai-prompt-bar-card` | W | ai | AI 提问栏 — 模型选择 · 思考联网开关 · 快捷建议 |
| W26 | `AiApprovalCard` | `@glaze/ai-approval-card` | W | ai | 操作审批 — 风险等级 · 命令预览 · 批准/拒绝 |
| W27 | `DateRangeCard` | `@glaze/date-range-card` | W | workspace | 日期区间 — 跨月区间选择与预设切换 |
| W28 | `OtpVerifyCard` | `@glaze/otp-verify-card` | W | controls | 两步验证 — 6 位安全验证码实时校验 |
| W29 | `NodeHealthChainCard` | `@glaze/node-health-chain-card` | W | ops | 服务链路 — 上游依赖延迟链条 |
| W30 | `SocialPlatformRowCard` | `@glaze/social-platform-row-card` | W | social | 多平台粉丝 — 全网总粉 · 4 平台粉丝数与增速快捷矩阵 |
| W31 | `SocialPostHighlightCard` | `@glaze/social-post-highlight-card` | W | social | 置顶动态 — 平台账号 · 置顶推文正文 · 交互点赞与互动数 |
| W32 | `SocialNewsletterCard` | `@glaze/social-newsletter-card` | W | social | 邮件订阅 — 读者头像组 · 最新期数 · 胶囊邮箱输入与一键订阅 |
| W33 | `SocialVideoDropCard` | `@glaze/social-video-drop-card` | W | social | 最新视频 — 柔彩封面 · 订阅追番与稍后再看 · 播放量互动 |
| W34 | `SocialGithubContribCard` | `@glaze/social-github-contrib-card` | W | social | GitHub 提交记录 — 7×18 绿阶贡献热力图 · 连续提交 · 语言条与 Follow |
| W35 | `SocialAppDownloadCard` | `@glaze/social-app-download-card` | W | social | App 下载 — 应用图标 · 评分 · 交互式获取/下载按钮 |
| W36 | `PortfolioSummaryCard` | `@glaze/portfolio-summary-card` | W | finance | 投资组合 — 总资产大字 · 盈亏胶囊 + 收益率 · 周期分段切换 · 净值面积图 |
| W37 | `SectorHeatmapCard` | `@glaze/sector-heatmap-card` | W | finance | 板块热力 — 涨跌图例条 · 板块热力网格 · 名称 + 涨跌幅 |
| W38 | `CurrencyConverterCard` | `@glaze/currency-converter-card` | W | finance | 汇率换算 — 金额输入 · 源/目标币种下拉 · 交换按钮 · 换算结果 |
| W39 | `BankCardCard` | `@glaze/bank-card-card` | W | finance | 银行卡 — 银行名 + 卡组织 · 芯片 · 掩码卡号 + 显隐按钮 · 可用余额 |
| W40 | `PowerFlowCard` | `@glaze/power-flow-card` | W | life | 能源流向 — 光伏 / 储能 / 电网 / 负载四节点与动态功率流点 |
| W41 | `SinceLastVisitCard` | `@glaze/since-last-visit-card` | W | charts | 上次访问至今 — 增量事件胶囊 · 带上次访问标注线的趋势面积图 |
| W42 | `ForecastAlertCard` | `@glaze/forecast-alert-card` | W | commerce | 配额预测告警 — 用量摘要 · 预警胶囊 · 虚线预测趋势与配额红线 |
| W43 | `WebhookRetryCard` | `@glaze/webhook-retry-card` | W | ops | Webhook 重试 — 端点地址 · 退避重试轴 · 失败码与立即重试按钮 |
| W44 | `FileDropzoneCard` | `@glaze/file-dropzone-card` | W | controls | 文件上传 — 拖拽上传区 · 格式限制提示 · 已选文件队列 |
| W45 | `BulletTargetCard` | `@glaze/bullet-target-card` | W | charts | 目标子弹图 — 多指标实绩 vs 目标线 · 优/良/差区间带 |
| W46 | `AiVoiceCard` | `@glaze/ai-voice-card` | W | ai | AI 语音对话 — 动态声球与声波条 · 状态切换 · 实时字幕 |
| W47 | `AiGuardrailCard` | `@glaze/ai-guardrail-card` | W | ai | AI 安全护栏 — 策略命中类型 · 敏感文本脱敏摘录 · 放行/拦截 |
| W48 | `AiClarifyCard` | `@glaze/ai-clarify-card` | W | ai | AI 澄清追问 — 快捷键多选项确认 · 自定义补充输入 |
| W49 | `SubscriptionPlanCard` | `@glaze/subscription-plan-card` | W | commerce | 当前套餐 — 套餐版本 · 续费日期 · 席位进度条 · 升级入口 |
| W50 | `OrderTrackingCard` | `@glaze/order-tracking-card` | W | commerce | 订单物流 — 订单号 · 承运商 · 横向节点进度 · 预计送达 |
| W51 | `ExperimentCard` | `@glaze/experiment-card` | W | charts | A/B 实验对照 — 实验组与对照组转化率 · 置信度 · 推全按钮 |
| W52 | `ApiKeyCard` | `@glaze/api-key-card` | W | ops | API 密钥 — 掩码密钥显隐 · 一键复制 · 作用域 · 轮换按钮 |
| W53 | `OnCallCard` | `@glaze/on-call-card` | W | ops | 值班排班 — 主/备值班人头像 · 交班倒计时 · 呼出按钮 |
| W54 | `ApprovalRequestCard` | `@glaze/approval-request-card` | W | workspace | 审批请求 — 申请人头像 · 事由摘要 · 金额/范围 · 同意/驳回 |
| W55 | `NpsScoreCard` | `@glaze/nps-score-card` | W | metrics | NPS 净推荐值 — NPS 得分 · 推荐/中立/贬损三段分布条 |
| T1 | `BarListCard` | `@glaze/bar-list-card` | T | metrics | 排行列表 — 总指标 · 进度条排行列表 |
| T2 | `EventTimelineCard` | `@glaze/event-timeline-card` | T | workspace | 事件时间线 — 时间戳 · 状态点 · 事件描述 |
| T3 | `BarTrendCard` | `@glaze/bar-trend-card` | T | charts | 柱状趋势 — 大数字 · 单序列或堆叠多序列竖柱 |
| T4 | `ChecklistCard` | `@glaze/checklist-card` | T | workspace | 待办清单 — 复选框 · 完成统计 · 分类标签 |
| T5 | `LeaderboardCard` | `@glaze/leaderboard-card` | T | workspace | 排行榜 — 名次徽章 · 头像 · 得分 |
| T6 | `FileListCard` | `@glaze/file-list-card` | T | workspace | 最近文件 — 文件类型图标 · 体积时间 |
| T7 | `ScheduleAgendaCard` | `@glaze/schedule-agenda-card` | T | workspace | 今日日程 — 色条 · 时间 · 会议地点 |
| T8 | `DiskPartitionsCard` | `@glaze/disk-partitions-card` | T | ops | 磁盘分区 — 多卷 Meter · 挂载路径 |
| T9 | `ContactListCard` | `@glaze/contact-list-card` | T | workspace | 联系人 — 头像 · 角色 · 在线状态点 |
| T10 | `HabitTrackerCard` | `@glaze/habit-tracker-card` | T | life | 习惯打卡 — 多习惯 × 7 日胶囊点阵 |
| T11 | `QuickSettingsCard` | `@glaze/quick-settings-card` | T | controls | 设置开关 — 多项实时 Switch 偏好项 |
| T12 | `FunnelCard` | `@glaze/funnel-card` | T | charts | 转化漏斗 — 4 阶段递减宽条 · 转化率 |
| T13 | `RadialGoalsCard` | `@glaze/radial-goals-card` | T | charts | 多环目标 — 3 环径向进度 · 目标明细行 |
| T14 | `AiPlanQueueCard` | `@glaze/ai-plan-queue-card` | T | ai | AI 计划与队列 — 阶段进度条 · 执行步骤 · 待办队列 |
| T15 | `AiSourcesCard` | `@glaze/ai-sources-card` | T | ai | 参考来源 — 语义命中文档 · 相关度 · 摘要跳转 |
| T16 | `SocialLinksStackCard` | `@glaze/social-links-stack-card` | T | social | 链接列表 — 头像抬头 · 胶囊堆叠链接树 · 底部社媒栏 |
| T17 | `SocialPresenceListCard` | `@glaze/social-presence-list-card` | T | social | 多平台状态 — 总体可用状态 · 多平台实时动态与粉丝数列表 |
| T18 | `SocialMilestoneFeedCard` | `@glaze/social-milestone-feed-card` | T | social | 涨粉里程碑 — 跨平台成就时间轴 · 平台图标与高亮数据胶囊 |
| T19 | `MarketMoversCard` | `@glaze/market-movers-card` | T | finance | 涨跌幅榜 — 榜单分段切换 · 排名行（代码/现价/涨跌幅） |
| T20 | `OrderBookCard` | `@glaze/order-book-card` | T | finance | 买卖盘口 — 五档卖盘深度条 · 最新价 + 价差 · 五档买盘深度条 |
| T21 | `TransactionListCard` | `@glaze/transaction-list-card` | T | finance | 交易流水 — 类型图标 · 标题/说明 · 带符号金额 · 时间 |
| T22 | `InvoiceHistoryCard` | `@glaze/invoice-history-card` | T | commerce | 账单发票 — 账期 · 金额 · 支付状态胶囊 · 下载发票 |
| L1 | `HeroMetricCard` | `@glaze/hero-metric-card` | L | metrics | 主指标 — 深色底 · 趋势线 · 3 副指标 |
| L2 | `DonutChartCard` | `@glaze/donut-chart-card` | L | charts | 环形图 — 多段圆环 · 中心汇总 · 图例 |
| L3 | `ItemListCard` | `@glaze/item-list-card` | L | workspace | 明细列表 — 图标 · 标题 · 状态胶囊列表 |
| L4 | `CalendarCard` | `@glaze/calendar-card` | L | workspace | 日历 — 月份切换 · 事件圆点 · 日期选择 |
| L5 | `GroupedBarChartCard` | `@glaze/grouped-bar-chart-card` | L | charts | 分组柱状图 — 双色并排分组柱状图 |
| L6 | `KanbanMiniCard` | `@glaze/kanban-mini-card` | L | workspace | 迷你看板 — 泳道计数 · 任务卡片组 |
| L7 | `ActivityFeedCard` | `@glaze/activity-feed-card` | L | workspace | 动态 — 头像 · 动作目标 · 时间 |
| L8 | `ServerRackCard` | `@glaze/server-rack-card` | L | ops | 机架监控 — 深色机柜 · 状态灯 · 负载条 |
| L9 | `FloorPlanSensorCard` | `@glaze/floor-plan-sensor-card` | L | life | 房间传感器 — 4 房间温湿度与灯光状态 |
| L10 | `ChatPreviewCard` | `@glaze/chat-preview-card` | L | workspace | 会话预览 — 团队会话 · 快捷回复 |
| L11 | `GalleryShowcaseCard` | `@glaze/gallery-showcase-card` | L | social | 相册与作品集 — 2×2 相册色块或交互式设计作品画廊 |
| L12 | `IncidentLogCard` | `@glaze/incident-log-card` | L | ops | 告警日志 — 事件编号 · 影响服务 · 状态 |
| L13 | `ComposedChartCard` | `@glaze/composed-chart-card` | L | charts | 双轴组合图 — 柱状 + 面积 + 折线双 Y 轴 · 支持 L/F 尺寸 |
| L14 | `ScatterBubbleCard` | `@glaze/scatter-bubble-card` | L | charts | 散点气泡图 — 多组 X/Y 散点 · Z 轴气泡映射 |
| L15 | `MultiRadarCompareCard` | `@glaze/multi-radar-compare-card` | L | charts | 雷达对比 — 单/双序列对比 · 多边形/同心圆切换 |
| L16 | `AiAssistantCard` | `@glaze/ai-assistant-card` | L | ai | AI 对话 — 流式推理折叠 · 对话流 · 实时发送 |
| L17 | `AiTraceInspectorCard` | `@glaze/ai-trace-inspector-card` | L | ai | AI 执行过程 — 思维链步骤 · 检索胶囊 · 工具入参输出 |
| L18 | `ServiceMeshCard` | `@glaze/service-mesh-card` | L | ops | 服务依赖 — 核心指标带 · 紧凑交互拓扑预览 |
| L19 | `QuickFormCard` | `@glaze/quick-form-card` | L | controls | 快捷表单 — 轻量工单提交与实时校验 |
| L20 | `SocialAudienceTrendCard` | `@glaze/social-audience-trend-card` | L | social | 涨粉趋势 — 多平台分段切换 · 面积趋势图 · 互动率与日均净增 |
| L21 | `CandlestickChartCard` | `@glaze/candlestick-chart-card` | L | finance | K 线 — 周期分段切换 · 蜡烛图 + MA5 + 成交量条 · 悬停十字线 |
| L22 | `AssetAllocationCard` | `@glaze/asset-allocation-card` | L | finance | 资产配置 — 环形图 + 中心总资产 · 图例行（占比/市值/涨跌） |
| L23 | `WatchlistCard` | `@glaze/watchlist-card` | L | finance | 自选股 — 分组分段切换 · 走势微线 · 现价 · 涨跌幅 · 星标 |
| L24 | `TradeTicketCard` | `@glaze/trade-ticket-card` | L | finance | 快捷下单 — 买卖方向 · 委托类型 · 步进输入 · 仓位快捷 · 费用汇总 |
| L25 | `WaterfallChartCard` | `@glaze/waterfall-chart-card` | L | charts | 瀑布图 — 正负增减阶梯与汇总柱 · 财务归因分析 |
| L26 | `SankeyFlowCard` | `@glaze/sankey-flow-card` | L | charts | 桑基流向 — 多级节点与流向宽带 · 路径转化与成本分摊 |
| L27 | `TreemapCard` | `@glaze/treemap-card` | L | charts | 矩形树图 — 层级面积占比块 · 容量/市值/成本构成 |
| L28 | `AiTraceWaterfallCard` | `@glaze/ai-trace-waterfall-card` | L | ai | AI 链路瀑布 — 多阶段 Span 耗时瀑布 · 点击检视详情 |
| L29 | `JsonInspectorCard` | `@glaze/json-inspector-card` | L | ops | JSON 检视 — 结构化可折叠 JSON 树 · 一键复制载荷 |
| L30 | `LiveLogCard` | `@glaze/live-log-card` | L | ops | 实时日志流 — 深色等宽日志流 · 级别筛选 · 暂停与清空 |
| L31 | `PnlCalendarCard` | `@glaze/pnl-calendar-card` | L | finance | 收益日历 — 月历每日红绿盈亏热力 · 胜率与月度净收益 |
| L32 | `HoldingsCard` | `@glaze/holdings-card` | L | finance | 持仓明细 — 持仓数量 · 成本/现价 · 浮动盈亏 · 仓位权重条 |
| L33 | `OnboardingChecklistCard` | `@glaze/onboarding-checklist-card` | L | workspace | 入门引导 — 总体激活进度条 · 交互式步骤清单与快捷动作 |
| L34 | `GeoRegionCard` | `@glaze/geo-region-card` | L | charts | 区域分布 — 区域代码徽章 · 比例进度条 · 数值与同比变化 |
| F1 | `DataTableCard` | `@glaze/data-table-card` | F | workspace | 数据表格 — 排序、搜索、筛选与列显隐通栏表 |
| F2 | `HierarchyCard` | `@glaze/hierarchy-card` | F | ops | 层级结构 — 根节点 · 多分支节点树 |
| F3 | `PhaseTimelineCard` | `@glaze/phase-timeline-card` | F | workspace | 阶段时间轴 — 横向里程碑节点连线 |
| F4 | `KpiStripCard` | `@glaze/kpi-strip-card` | F | metrics | 指标带 — 4 列通栏大数字与环比 |
| F5 | `PricingPlansCard` | `@glaze/pricing-plans-card` | F | commerce | 定价方案 — 3 栏方案对比 · 推荐高亮 |
| F6 | `ServiceStatusMatrixCard` | `@glaze/service-status-matrix-card` | F | ops | 服务状态 — 多服务可用性条与状态胶囊 |
| F7 | `GanttScheduleCard` | `@glaze/gantt-schedule-card` | F | workspace | 甘特图 — 多泳道时间条 · 负责人 |
| F8 | `ReleaseChangelogCard` | `@glaze/release-changelog-card` | F | ops | 版本记录 — 3 列版本卡片 · 亮点列表 |
| F9 | `ResourceAllocationCard` | `@glaze/resource-allocation-card` | F | metrics | 资源分配 — 堆叠占比条 · 4 部门配额与头像 |
| F10 | `CommandPaletteBarCard` | `@glaze/command-palette-bar-card` | F | controls | 命令栏 — 深色命令输入 · ⌘K 弹窗 |
| F11 | `MetricComparisonTableCard` | `@glaze/metric-comparison-table-card` | F | metrics | 指标对比表 — 横向指标矩阵 · 最优值高亮 |
| F12 | `InteractiveAnalyticsCard` | `@glaze/interactive-analytics-card` | F | charts | 多视图趋势 — 面积/折线/柱状即时切换 · 3 KPI 摘要带 |
| F13 | `AiWorkspaceConsoleCard` | `@glaze/ai-workspace-console-card` | F | ai | AI 代码工作区 — 变更文件树 · 代码/Diff 审查 · 终端输出 |
| F14 | `AiModelEvalCard` | `@glaze/ai-model-eval-card` | F | ai | 模型评测 — 延迟/吞吐/推理得分对比 · 一键切换主路由 |
| F15 | `TopologyMapCard` | `@glaze/topology-map-card` | F | ops | 网络拓扑 — 实时流量连线 · 上下游路径追踪 · 缩放工具栏 |
| F16 | `SplitCompareCard` | `@glaze/split-compare-card` | F | ops | 分栏对比 — 双版本灰度配置与指标拖拽对照 |
| F17 | `SocialHubBannerCard` | `@glaze/social-hub-banner-card` | F | social | 社交主页 — 创作者名片 · 全网粉丝汇总 · 4 列平台矩阵 · 精选条 |
| F18 | `StockScreenerCard` | `@glaze/stock-screener-card` | F | finance | 行情筛选 — 搜索 + 板块筛选 · 多维行情指标 · 近 7 日走势 · 分页 |
| F19 | `TickerTapeCard` | `@glaze/ticker-tape-card` | F | finance | 行情跑马灯 — 实时标签胶囊 + 状态点 · 无缝循环行情带 |
| F20 | `CohortRetentionCard` | `@glaze/cohort-retention-card` | F | charts | 留存矩阵 — 按周/月群组色阶留存热力表 |
| F21 | `PipelineRunCard` | `@glaze/pipeline-run-card` | F | ops | CI/CD 流水线 — 多阶段构建部署链条 · 耗时状态与重试按钮 |
