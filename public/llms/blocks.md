# Glaze 25 Reusable Business Blocks

Blocks are multi-component composite business sections built on top of Glaze UI primitives and Cards (inspired by shadcn Blocks). View standalone at `/view/blocks/<slug>` or install via `npx shadcn@latest add @glaze/<slug>`.

| Block | Export | Category | Registry CLI | Description |
| --- | --- | --- | --- | --- |
| 登录 | `AuthLoginBlock` | auth | `npx shadcn@latest add @glaze/auth-login-block` | 左右分栏的登录表单，支持密码、验证码和 Passkey。 |
| 指标总览 | `DashboardKpiOverviewBlock` | dashboard | `npx shadcn@latest add @glaze/dashboard-kpi-overview-block` | 仪表盘顶部的一组指标卡，带时间范围切换。 |
| 数据管理 | `DataManagementBlock` | dashboard | `npx shadcn@latest add @glaze/data-management-block` | 带指标、表格、详情抽屉、新建和删除的增删改查界面。 |
| 定价方案 | `PricingComparisonBlock` | commerce | `npx shadcn@latest add @glaze/pricing-comparison-block` | 三档定价对比，可切换月付年付、调整席位数，附常见问题。 |
| 账户设置 | `SettingsAccountBlock` | settings | `npx shadcn@latest add @glaze/settings-account-block` | 个人资料、两步验证和通知设置。 |
| 预约 | `CalendarBookingBlock` | workspace | `npx shadcn@latest add @glaze/calendar-booking-block` | 选日期、选时段、填信息的预约流程。 |
| AI 对话工作台 | `AiChatWorkbenchBlock` | ai | `npx shadcn@latest add @glaze/ai-chat-workbench-block` | 左边对话、右边预览生成结果，中间可拖动调宽。 |
| 团队成员 | `TeamMembersBlock` | settings | `npx shadcn@latest add @glaze/team-members-block` | 成员列表、角色调整和邀请成员。 |
| 收件箱 | `SplitInboxBlock` | workspace | `npx shadcn@latest add @glaze/split-inbox-block` | 左侧邮件列表、右侧正文和回复，宽度可调。 |
| 服务拓扑与健康 | `TopologyHealthPanelBlock` | ops | `npx shadcn@latest add @glaze/topology-health-panel-block` | 拓扑图加健康指标，可模拟故障查看影响范围。 |
| 任务看板 | `KanbanBoardBlock` | dnd | `npx shadcn@latest add @glaze/kanban-board-block` | 可拖拽的多列任务看板。 |
| 排序清单 | `SortableListBlock` | dnd | `npx shadcn@latest add @glaze/sortable-list-block` | 拖拽调整优先级的清单，按容量自动划线。 |
| 可编辑仪表盘 | `DashboardArrangeBlock` | dnd | `npx shadcn@latest add @glaze/dashboard-arrange-block` | 可以拖拽调整卡片顺序和宽度的仪表盘。 |
| 排班 | `ScheduleAssignBlock` | dnd | `npx shadcn@latest add @glaze/schedule-assign-block` | 把成员拖进班次的排班表。 |
| 股票交易 | `StockTradingBlock` | finance | `npx shadcn@latest add @glaze/stock-trading-block` | 自选股、K 线、盘口和下单联动的交易界面。 |
| 市场行情 | `MarketOverviewBlock` | finance | `npx shadcn@latest add @glaze/market-overview-block` | 指数、板块热力、涨跌榜和资金流向，可切换市场。 |
| 投资组合 | `PortfolioOverviewBlock` | finance | `npx shadcn@latest add @glaze/portfolio-overview-block` | 多账户的资产走势、配置、持仓和流水。 |
| 代理运营台 | `AiAgentOpsBlock` | ai | `npx shadcn@latest add @glaze/ai-agent-ops-block` | 运行中代理、审批队列、执行瀑布流与缓存命中指标。 |
| 角色权限矩阵 | `RolesPermissionsBlock` | settings | `npx shadcn@latest add @glaze/roles-permissions-block` | 多角色切换、分组权限开关与容器底部悬浮保存条。 |
| 审计日志 | `AuditLogBlock` | settings | `npx shadcn@latest add @glaze/audit-log-block` | 可搜索筛选的安全审计表格，点击行展开载荷抽屉。 |
| 订阅与用量账单 | `BillingUsageBlock` | commerce | `npx shadcn@latest add @glaze/billing-usage-block` | 当前套餐、配额预测告警、资源子弹图与历史发票。 |
| 文件管理 | `FileBrowserBlock` | workspace | `npx shadcn@latest add @glaze/file-browser-block` | 目录树、面包屑、网格列表切换、拖拽上传与批量操作。 |
| CSV 批量导入 | `CsvImportBlock` | dashboard | `npx shadcn@latest add @glaze/csv-import-block` | 上传、字段映射与异常行校验三步导入向导。 |
| 通知中心 | `NotificationsInboxBlock` | workspace | `npx shadcn@latest add @glaze/notifications-inbox-block` | 全部、提及与未读筛选，含行内审批与免打扰开关。 |
| 发布卡点与错误预算 | `DevOpsReleaseGateBlock` | ops | `npx shadcn@latest add @glaze/devops-release-gate-block` | DORA 指标、SLO 错误预算、灰度推进、长按回滚与钩子重试。 |
