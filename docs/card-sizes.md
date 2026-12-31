# 卡片尺寸分析

逐张判断每张卡片能放进哪几种格子。日期 2026-12-31。

- 可用尺寸：内容不溢出、没有大片空白，已登记在各卡片 `.meta.json` 的 `sizes` 里，以那里为准。
- 没写的尺寸不建议支持。

测法：把每张卡的示例数据放进五种格子（宽 288、592、1200px，最小高度 200、416px），量自然高度、溢出、截断和空白，再看截图判断。T 和 L 的内容比 416px 高出不到三成的也算可用，那两行会一起变高。结论取决于示例数据，条目数差很多时要重看。

## 默认 S（1×1）

| 编号 | 卡片 | 可用尺寸 |
| --- | --- | --- |
| S1 | 状态 `status-card` | S W |
| S2 | 指标 `metric-card` | S |
| S3 | 进度与配额 `progress-card` | S W |
| S4 | 环形进度与评分 `ring-card` | S W T |
| S5 | 微图指标 `spark-metric-card` | S W |
| S6 | 点阵占比 `dot-matrix-card` | S W |
| S7 | 仪表盘 `gauge-card` | S |
| S8 | 快捷入口 `quick-entry-card` | S W |
| S9 | 两项对比 `compare-card` | S W |
| S10 | 倒计时 `countdown-card` | S W |
| S11 | 开关 `switch-card` | S |
| S12 | 成员 `members-card` | S W |
| S13 | 时钟 `clock-card` | S |
| S14 | 天气 `weather-card` | S |
| S15 | 电量 `battery-card` | S W |
| S16 | 温度调节 `temperature-card` | S |
| S17 | 连续打卡 `streak-card` | S W |
| S18 | 评分 `rating-card` | S |
| S19 | 滑块 `slider-control-card` | S W |
| S20 | 今日日期 `mini-calendar-day-card` | S |
| S21 | 心率 `health-pulse-card` | S W |
| S22 | 饮水记录 `water-intake-card` | S |
| S23 | 信号强度 `signal-strength-card` | S |
| S24 | 硬件温度 `disk-temp-card` | S |
| S25 | 标签云 `tag-cloud-card` | S W |
| S26 | 快捷操作 `quick-action-grid-card` | S W T |
| S27 | Token 用量 `ai-token-budget-card` | S W |
| S28 | AI 运行状态 `ai-agent-status-card` | S |
| S29 | 粉丝数 `social-follower-card` | S |
| S30 | 社交状态 `social-status-card` | S |
| S31 | 二维码名片 `social-qr-card` | S T |
| S32 | 赞赏 `social-support-card` | S W |
| S33 | 社区邀请 `social-community-invite-card` | S W |
| S34 | 行情报价 `quote-card` | S W |
| S35 | 市场情绪 `market-sentiment-card` | S |
| S36 | 长按确认 `hold-action-card` | S W |
| S37 | 证书到期 `ssl-cert-expiry-card` | S W |
| S38 | 储蓄目标 `savings-goal-card` | S W |
| S39 | 快速投票 `poll-card` | S W |
| S40 | 品牌色 `brand-color-card` | S W T |
| S41 | 空气质量 `air-quality-card` | S W |
| S42 | 服药提醒 `medication-card` | S W |
| S43 | 血压 `blood-pressure-card` | S W |
| S44 | 在读书籍 `reading-progress-card` | S W |
| S45 | 单词卡 `flashcard-card` | S W |
| S46 | 停车缴费 `parking-card` | S W |
| S47 | 假期余额 `leave-balance-card` | S W |
| S48 | 黑胶唱片 `vinyl-card` | S W T |
| S49 | 月相 `moon-phase-card` | S W T L |
| S50 | 风向 `wind-compass-card` | S T |
| S51 | 心情 `mood-card` | S W |
| S52 | 字体样张 `type-specimen-card` | S W T L |

## 默认 W（2×1）

| 编号 | 卡片 | 可用尺寸 |
| --- | --- | --- |
| W1 | 面积趋势 `area-trend-card` | S W L |
| W2 | 折线对比与目标线 `line-trend-card` | S W L |
| W3 | 应用入口 `app-launcher-card` | S W F |
| W4 | 步骤流程 `steps-card` | W T F |
| W5 | 对象详情 `object-detail-card` | S W F |
| W6 | 多指标 `multi-metric-card` | W T F |
| W7 | 热力图 `heatmap-card` | W L F |
| W8 | 告警横幅 `alert-banner-card` | W F |
| W9 | 分布条 `distribution-bar-card` | S W T L F |
| W10 | 媒体播放器 `media-player-card` | S W T |
| W11 | 30 天可用性 `uptime-strip-card` | S W F |
| W12 | 个人名片 `profile-card` | W T F |
| W13 | 命令搜索 `command-launcher-card` | W T L |
| W14 | 航班行程 `flight-route-card` | S W F |
| W15 | 天气预报 `weather-forecast-card` | W T F |
| W16 | 服务器资源 `server-resource-card` | W T F |
| W17 | 预算 `budget-meter-card` | S W F |
| W18 | 番茄钟 `pomodoro-card` | S W |
| W19 | 便签 `quick-note-card` | S W T L |
| W20 | 设备开关 `device-control-strip-card` | W T F |
| W21 | 里程碑 `milestone-banner-card` | S W F |
| W22 | 部署状态 `code-deploy-card` | S W F |
| W23 | 消息摘要 `notification-digest-card` | S W |
| W24 | 条形排行 `horizontal-bar-rank-card` | S W L F |
| W25 | AI 提问栏 `ai-prompt-bar-card` | W F |
| W26 | 操作审批 `ai-approval-card` | W F |
| W27 | 日期区间 `date-range-card` | S W F |
| W28 | 两步验证 `otp-verify-card` | S W F |
| W29 | 服务链路 `node-health-chain-card` | W T F |
| W30 | 多平台粉丝 `social-platform-row-card` | W T F |
| W31 | 置顶动态 `social-post-highlight-card` | W T F |
| W32 | 邮件订阅 `social-newsletter-card` | S W F |
| W33 | 最新视频 `social-video-drop-card` | W T F |
| W34 | GitHub 提交记录 `social-github-contrib-card` | W L F |
| W35 | App 下载 `social-app-download-card` | S W F |
| W36 | 投资组合 `portfolio-summary-card` | W L F |
| W37 | 板块热力 `sector-heatmap-card` | W T L F |
| W38 | 汇率换算 `currency-converter-card` | W T F |
| W39 | 银行卡 `bank-card-card` | S W |
| W40 | 能源流向 `power-flow-card` | W L F |
| W41 | 上次访问至今 `since-last-visit-card` | W L F |
| W42 | 配额预测告警 `forecast-alert-card` | W L F |
| W43 | Webhook 重试 `webhook-retry-card` | W F |
| W44 | 文件上传 `file-dropzone-card` | W L F |
| W45 | 目标子弹图 `bullet-target-card` | W T F |
| W46 | AI 语音对话 `ai-voice-card` | W T F |
| W47 | AI 安全护栏 `ai-guardrail-card` | W T F |
| W48 | AI 澄清追问 `ai-clarify-card` | W T L F |
| W49 | 当前套餐 `subscription-plan-card` | S W F |
| W50 | 订单物流 `order-tracking-card` | W T F |
| W51 | A/B 实验对照 `experiment-card` | W F |
| W52 | API 密钥 `api-key-card` | W F |
| W53 | 值班排班 `on-call-card` | W F |
| W54 | 审批请求 `approval-request-card` | W F |
| W55 | NPS 净推荐值 `nps-score-card` | S W F |
| W56 | 会员码 `member-code-card` | S W |
| W57 | 转账确认 `swipe-transfer-card` | S W |
| W58 | 睡眠分期 `sleep-stages-card` | S W L F |
| W59 | 课程进度 `course-progress-card` | S W F |
| W60 | 酒店入住 `hotel-stay-card` | W F |
| W61 | 打车行程 `ride-trip-card` | S W F |
| W62 | 充电进度 `ev-charging-card` | S W F |
| W63 | 优惠券 `coupon-card` | S W |
| W64 | 客服工单 `support-ticket-card` | S W F |
| W65 | 会议室 `meeting-room-card` | S W F |
| W66 | 功能开关 `feature-flag-card` | S W F |
| W67 | 贷款还款 `loan-repayment-card` | S W F |
| W68 | 直播数据 `live-stream-card` | S W L F |
| W69 | 书摘 `book-quote-card` | W T F |
| W70 | 语音备忘 `voice-memo-card` | S W F |
| W71 | 集章卡 `stamp-reward-card` | S W |
| W72 | 比分 `scoreboard-card` | S W F |
| W73 | 明信片 `postcard-card` | W L |
| W74 | 日出日落 `sun-path-card` | S W |
| W75 | 装车图 `truck-load-card` | W F |
| W76 | 物料标签 `asset-label-card` | S W |
| W77 | 配色方案 `palette-strip-card` | S W T L |
| W78 | 坐席状态 `support-queue-card` | W T F |
| W79 | 商机 `deal-card` | W L F |
| W80 | 应收账龄 `receivables-aging-card` | W L F |
| W81 | 设备综合效率 `equipment-effectiveness-card` | W T F |
| W82 | 质量控制图 `control-chart-card` | W L F |
| W83 | 发音评测 `pronunciation-card` | W T F |
| W84 | 阶梯用量 `utility-tiers-card` | W L F |
| W85 | 耗时分布 `latency-histogram-card` | W T L F |

## 默认 T（1×2）

| 编号 | 卡片 | 可用尺寸 |
| --- | --- | --- |
| T1 | 排行列表 `bar-list-card` | W T L |
| T2 | 事件时间线 `event-timeline-card` | T |
| T3 | 柱状趋势 `bar-trend-card` | W T L |
| T4 | 待办清单 `checklist-card` | W T |
| T5 | 排行榜 `leaderboard-card` | W T |
| T6 | 最近文件 `file-list-card` | W T L |
| T7 | 今日日程 `schedule-agenda-card` | W T |
| T8 | 磁盘分区 `disk-partitions-card` | T L |
| T9 | 联系人 `contact-list-card` | W T |
| T10 | 习惯打卡 `habit-tracker-card` | T L |
| T11 | 设置开关 `quick-settings-card` | W T |
| T12 | 转化漏斗 `funnel-card` | T L |
| T13 | 多环目标 `radial-goals-card` | T L |
| T14 | AI 计划与队列 `ai-plan-queue-card` | T L |
| T15 | 参考来源 `ai-sources-card` | T L F |
| T16 | 链接列表 `social-links-stack-card` | T L |
| T17 | 多平台状态 `social-presence-list-card` | T L |
| T18 | 涨粉里程碑 `social-milestone-feed-card` | T L |
| T19 | 涨跌幅榜 `market-movers-card` | T L |
| T20 | 买卖盘口 `order-book-card` | T L |
| T21 | 交易流水 `transaction-list-card` | T L |
| T22 | 账单发票 `invoice-history-card` | T L F |
| T23 | 活动票 `event-ticket-card` | W T |
| T24 | 照片调整 `photo-adjust-card` | T L |
| T25 | 营养摄入 `nutrition-card` | T L |
| T26 | 随堂测验 `quiz-card` | T L |
| T27 | 公交到站 `transit-board-card` | T L |
| T28 | 商品 `product-card` | W T L |
| T29 | 购物车 `cart-summary-card` | T L |
| T30 | 评价汇总 `review-summary-card` | W T L |
| T31 | 分摊账单 `split-bill-card` | T L |
| T32 | 候选人 `candidate-card` | T L |
| T33 | AI 记忆 `ai-memory-card` | T L |
| T34 | 目的地 `destination-card` | S W T L |
| T35 | 快拍 `story-card` | T L |
| T36 | 滚动歌词 `lyrics-card` | W T L |
| T37 | 购物小票 `receipt-card` | T |
| T38 | 菜谱 `recipe-card` | T L |
| T39 | 门禁键盘 `keypad-card` | T |
| T40 | 待读卡堆 `reading-stack-card` | T L |
| T41 | 楼层导览 `floor-directory-card` | T L |
| T42 | 客户健康度 `account-health-card` | T L |
| T43 | 楼栋销控 `unit-availability-card` | T L |
| T44 | 工资条 `payslip-card` | T L |
| T45 | 排队叫号 `queue-number-card` | W T |
| T46 | 配送时段 `delivery-slots-card` | T L |
| T47 | 扫码收货 `receiving-scan-card` | T L |
| T48 | 化验单 `lab-results-card` | T L |
| T49 | 疼痛部位 `pain-map-card` | T L |
| T50 | 作业评分 `grading-rubric-card` | T L |
| T51 | 路线对比 `route-options-card` | T L |

## 默认 L（2×2）

| 编号 | 卡片 | 可用尺寸 |
| --- | --- | --- |
| L1 | 主指标 `hero-metric-card` | W T L F |
| L2 | 环形图 `donut-chart-card` | W T L |
| L3 | 明细列表 `item-list-card` | T L F |
| L4 | 日历 `calendar-card` | T L |
| L5 | 分组柱状图 `grouped-bar-chart-card` | W T L F |
| L6 | 迷你看板 `kanban-mini-card` | L F |
| L7 | 动态 `activity-feed-card` | T L |
| L8 | 机架监控 `server-rack-card` | T L F |
| L9 | 房间传感器 `floor-plan-sensor-card` | T L F |
| L10 | 会话预览 `chat-preview-card` | T L |
| L11 | 相册与作品集 `gallery-showcase-card` | T L F |
| L12 | 告警日志 `incident-log-card` | T L F |
| L13 | 双轴组合图 `composed-chart-card` | T L F |
| L14 | 散点气泡图 `scatter-bubble-card` | T L F |
| L15 | 雷达对比 `multi-radar-compare-card` | T L |
| L16 | AI 对话 `ai-assistant-card` | T L F |
| L17 | AI 执行过程 `ai-trace-inspector-card` | T L F |
| L18 | 服务依赖 `service-mesh-card` | L F |
| L19 | 快捷表单 `quick-form-card` | T L F |
| L20 | 涨粉趋势 `social-audience-trend-card` | T L F |
| L21 | K 线 `candlestick-chart-card` | T L F |
| L22 | 资产配置 `asset-allocation-card` | T L |
| L23 | 自选股 `watchlist-card` | T L F |
| L24 | 快捷下单 `trade-ticket-card` | T L |
| L25 | 瀑布图 `waterfall-chart-card` | L F |
| L26 | 桑基流向 `sankey-flow-card` | L F |
| L27 | 矩形树图 `treemap-card` | T L F |
| L28 | AI 链路瀑布 `ai-trace-waterfall-card` | L F |
| L29 | JSON 检视 `json-inspector-card` | L F |
| L30 | 实时日志流 `live-log-card` | L F |
| L31 | 收益日历 `pnl-calendar-card` | T L |
| L32 | 持仓明细 `holdings-card` | T L F |
| L33 | 入门引导 `onboarding-checklist-card` | T L F |
| L34 | 区域分布 `geo-region-card` | L F |
| L35 | 实时访客 `globe-visitors-card` | T L F |
| L36 | 跑步分段 `run-splits-card` | T L |
| L37 | 旅行行程 `trip-itinerary-card` | T L |
| L38 | 库存预警 `stock-level-card` | T L F |
| L39 | 选座 `seat-map-card` | L |
| L40 | 错误聚合 `error-group-card` | L F |
| L41 | 相册轮播 `photo-carousel-card` | S W T L |
| L42 | 摄像头画面 `camera-feed-card` | W T L |
| L43 | 抽奖转盘 `prize-wheel-card` | T L |
| L44 | 旭日图 `sunburst-card` | T L |
| L45 | 年度像素 `year-pixels-card` | L F |
| L46 | 库位图 `warehouse-map-card` | L F |
| L47 | 业绩预测 `sales-forecast-card` | T L F |
| L48 | 通话分析 `call-analysis-card` | T L F |
| L49 | 工时表 `timesheet-card` | L F |
| L50 | 约时间 `find-time-card` | L F |
| L51 | 人员负荷 `workload-card` | L F |
| L52 | 绩效九宫格 `nine-box-card` | T L |
| L53 | 三单核对 `invoice-match-card` | L F |
| L54 | 票据识别 `receipt-scan-card` | L F |
| L55 | 房贷试算 `mortgage-calculator-card` | T L F |
| L56 | 退货申请 `return-request-card` | T L |
| L57 | 桌台图 `table-map-card` | T L |
| L58 | 车况 `vehicle-status-card` | T L |
| L59 | 名次变化 `rank-changes-card` | L F |
| L60 | 图片生成 `ai-image-variations-card` | T L |

## 默认 F（通栏）

| 编号 | 卡片 | 可用尺寸 |
| --- | --- | --- |
| F1 | 数据表格 `data-table-card` | L F |
| F2 | 层级结构 `hierarchy-card` | L F |
| F3 | 阶段时间轴 `phase-timeline-card` | S W F |
| F4 | 指标带 `kpi-strip-card` | T L F |
| F5 | 定价方案 `pricing-plans-card` | L F |
| F6 | 服务状态 `service-status-matrix-card` | W L F |
| F7 | 甘特图 `gantt-schedule-card` | L F |
| F8 | 版本记录 `release-changelog-card` | W T F |
| F9 | 资源分配 `resource-allocation-card` | L F |
| F10 | 命令栏 `command-palette-bar-card` | F |
| F11 | 指标对比表 `metric-comparison-table-card` | L F |
| F12 | 多视图趋势 `interactive-analytics-card` | L F |
| F13 | AI 代码工作区 `ai-workspace-console-card` | F |
| F14 | 模型评测 `ai-model-eval-card` | F |
| F15 | 网络拓扑 `topology-map-card` | F |
| F16 | 分栏对比 `split-compare-card` | F |
| F17 | 社交主页 `social-hub-banner-card` | F |
| F18 | 行情筛选 `stock-screener-card` | F |
| F19 | 行情跑马灯 `ticker-tape-card` | F |
| F20 | 留存矩阵 `cohort-retention-card` | L F |
| F21 | CI/CD 流水线 `pipeline-run-card` | L F |
| F22 | 排班表 `shift-roster-card` | F |
| F23 | 航班翻牌屏 `departure-board-card` | F |
| F24 | 淘汰赛对阵 `tournament-bracket-card` | F |
| F25 | 节拍机 `step-sequencer-card` | F |
| F26 | 菜单板 `menu-board-card` | F |
