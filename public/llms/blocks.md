# Glaze 17 Reusable Business Blocks

Blocks are multi-component composite business sections built on top of Glaze UI primitives and Cards (inspired by shadcn Blocks). View standalone at `/view/blocks/<slug>` or install via `npx shadcn@latest add @glaze/<slug>`.

| Block | Export | Category | Registry CLI | Description |
| --- | --- | --- | --- | --- |
| 认证登录区块 | `AuthLoginBlock` | auth | `npx shadcn@latest add @glaze/auth-login-block` | 基于 TanStack Form 与 OTPField 构建的双栏认证区块，支持密码登录、6 位动态验证码切换、实时校验与 Passkey 入口。 |
| 核心指标总览区 | `DashboardKpiOverviewBlock` | dashboard | `npx shadcn@latest add @glaze/dashboard-kpi-overview-block` | 组合 StatusCard、SparkAreaCard、AreaTrendCard、MetricCard 与 Calendar 区间选择器的可复用仪表盘顶区模块。 |
| 数据管理工作区 | `DataManagementBlock` | dashboard | `npx shadcn@latest add @glaze/data-management-block` | 集成 KpiStripCard、TanStack DataTable、侧边详情 Drawer、新建表单 Dialog 与高危删除 AlertDialog 的完整 CRUD 业务块。 |
| 定价方案与账单切换区 | `PricingComparisonBlock` | commerce | `npx shadcn@latest add @glaze/pricing-comparison-block` | 支持月付/年付 8 折动态折算、NumberField 团队席位实时计价、三档方案高亮对比与 Accordion 常见计费 FAQ。 |
| 账户与偏好设置区 | `SettingsAccountBlock` | settings | `npx shadcn@latest add @glaze/settings-account-block` | 通过 Tabs 聚合个人档案表单、TOTP 2FA 验证器绑定、QuickSettingsCard 通知开关与危险区会话吊销确认。 |
| 日程预约与时段选择器 | `CalendarBookingBlock` | workspace | `npx shadcn@latest add @glaze/calendar-booking-block` | 三栏式预约业务块：左侧 Calendar 选日、中间 ScrollArea 选可用时段、右侧 TanStack Form 确认参会信息。 |
| AI 对话与产物审查区 | `AiChatWorkbenchBlock` | ai | `npx shadcn@latest add @glaze/ai-chat-workbench-block` | 结合 ResizablePanelGroup 可拖拽分栏、Conversation、Reasoning、PromptInput 与 AiArtifact 双态预览的可嵌入 AI 协作区块。 |
| 团队成员与权限管理区 | `TeamMembersBlock` | settings | `npx shadcn@latest add @glaze/team-members-block` | 组合 MembersCard、QuotaCard、语义 Table 原语、行内 Select 角色切换与邀请成员表单 Dialog 的组织管理区块。 |
| 可调分栏收件箱与工单流 | `SplitInboxBlock` | workspace | `npx shadcn@latest add @glaze/split-inbox-block` | 基于 ResizablePanelGroup 打造的轻量主从收件箱区块，支持全部/未读/星标筛选、关键字检索、标星归档与底部快捷回复。 |
| 服务拓扑与告警联查区 | `TopologyHealthPanelBlock` | ops | `npx shadcn@latest add @glaze/topology-health-panel-block` | 将 TopologyCanvas、NodeHealthChainCard、StatusCard 与 UptimeStripCard 联动封装，一键注入缓存抖动故障并观测全链路变化。 |
| 拖拽任务看板区 | `KanbanBoardBlock` | dnd | `npx shadcn@latest add @glaze/kanban-board-block` | 基于 @dnd-kit/react 的多列任务看板，支持卡片列内排序、跨列流转与列头手柄重排泳道，内置 WIP 上限、搜索高亮与快速新建。 |
| 优先级拖拽排序清单 | `SortableListBlock` | dnd | `npx shadcn@latest add @glaze/sortable-list-block` | 带拖拽手柄的路线图优先级清单，排序时实时按研发容量自上而下划分「本季承诺」与「候补」，支持一键按影响力排序与恢复默认。 |
| 仪表盘组件编排区 | `DashboardArrangeBlock` | dnd | `npx shadcn@latest add @glaze/dashboard-arrange-block` | 在 Glaze 4 列栅格中拖拽重排指标组件的可编辑仪表盘，编辑模式下可切换组件宽度、隐藏到组件库并随时恢复。 |
| 拖拽排班分配区 | `ScheduleAssignBlock` | dnd | `npx shadcn@latest add @glaze/schedule-assign-block` | 基于 useDraggable / useDroppable 与 DragOverlay 的值班排班表：从成员池拖入班次完成分配，班次间可互相调换，拖回成员池即撤销。 |
| 股票交易台 | `StockTradingBlock` | finance | `npx shadcn@latest add @glaze/stock-trading-block` | 自选列表、K 线、五档盘口、下单面板与当日委托联动的交易工作区：切换标的即同步刷新行情，提交委托后实时扣减资金与持仓并写入委托流水。 |
| 市场行情总览 | `MarketOverviewBlock` | finance | `npx shadcn@latest add @glaze/market-overview-block` | 沪深 / 港股 / 美股一键切换的大盘总览：行情跑马灯、三大指数、情绪仪表、板块热力、涨跌榜、资金流向与涨跌家数分布同屏呈现。 |
| 投资组合总览 | `PortfolioOverviewBlock` | finance | `npx shadcn@latest add @glaze/portfolio-overview-block` | 多账户资产总览：净值走势与盈亏、资产配置环形图、持仓明细（市值 / 浮盈 / 仓位）、资金流水、结算银行卡与基准指数对照。 |
