# Glaze 49 Reusable Business Blocks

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
| 任务看板 | `KanbanBoardBlock` | workspace | `npx shadcn@latest add @glaze/kanban-board-block` | 可拖拽的多列任务看板。 |
| 排序清单 | `SortableListBlock` | workspace | `npx shadcn@latest add @glaze/sortable-list-block` | 拖拽调整优先级的清单，按容量自动划线。 |
| 可编辑仪表盘 | `DashboardArrangeBlock` | dashboard | `npx shadcn@latest add @glaze/dashboard-arrange-block` | 可以拖拽调整卡片顺序和宽度的仪表盘。 |
| 排班 | `ScheduleAssignBlock` | workspace | `npx shadcn@latest add @glaze/schedule-assign-block` | 把成员拖进班次的排班表。 |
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
| 注册与引导向导 | `AuthOnboardingWizardBlock` | auth | `npx shadcn@latest add @glaze/auth-onboarding-wizard-block` | 四步注册建空间向导：账号、团队规模、邀请成员与激活凭证。 |
| 安全验证与会话 | `AuthSecurityRecoveryBlock` | auth | `npx shadcn@latest add @glaze/auth-security-recovery-block` | 验证码校验、Passkey 凭证与活跃设备会话下线管理。 |
| 增长与留存分析 | `AnalyticsGrowthBlock` | dashboard | `npx shadcn@latest add @glaze/analytics-growth-block` | 时间窗口切换联动留存矩阵、A/B 实验、漏斗与区域分布。 |
| 经营利润与流向报表 | `AnalyticsFinancialReportBlock` | dashboard | `npx shadcn@latest add @glaze/analytics-financial-report-block` | 按季度切换的利润瀑布图、收入桑基流向与成本矩形树图。 |
| AI 知识库与检索台 | `AiKnowledgeRagBlock` | ai | `npx shadcn@latest add @glaze/ai-knowledge-rag-block` | 拖拽文档入库、索引状态开关、语义召回与链路耗时调试。 |
| 模型评测与安全护栏 | `AiEvalGuardrailBlock` | ai | `npx shadcn@latest add @glaze/ai-eval-guardrail-block` | 主路由评测对比、安全护栏脱敏处置、澄清追问与语音交互。 |
| 故障响应与值班中心 | `OpsIncidentCommandBlock` | ops | `npx shadcn@latest add @glaze/ops-incident-command-block` | 主备值班呼出、告警记录、实时过滤日志流与证书到期监控。 |
| CI/CD 流水线控制台 | `OpsCicdConsoleBlock` | ops | `npx shadcn@latest add @glaze/ops-cicd-console-block` | 多阶段构建部署链条联动 JSON 载荷检视与一键重跑。 |
| 结账与支付流程 | `CommerceCheckoutFlowBlock` | commerce | `npx shadcn@latest add @glaze/commerce-checkout-flow-block` | 购物车数量步进、优惠码核销、开票信息与多方式支付结算。 |
| 订单与物流履约 | `CommerceOrderFulfillmentBlock` | commerce | `npx shadcn@latest add @glaze/commerce-order-fulfillment-block` | 多状态订单列表联动横向物流进度与右侧售后详情抽屉。 |
| 创作者主页与聚合 | `SocialCreatorHubBlock` | social | `npx shadcn@latest add @glaze/social-creator-hub-block` | 创作者名片、多平台粉丝矩阵、作品画廊、涨粉趋势与赞赏。 |
| 审批工作中心 | `WorkspaceApprovalCenterBlock` | workspace | `npx shadcn@latest add @glaze/workspace-approval-center-block` | 待我审批队列、分类筛选、右侧详情抽屉与批量同意处理。 |
| 团队入门与满意度 | `WorkspaceOnboardingHubBlock` | workspace | `npx shadcn@latest add @glaze/workspace-onboarding-hub-block` | 新手激活任务清单、快速投票、NPS 满意度与常用入口。 |
| 项目路线图与动态 | `WorkspaceRoadmapBlock` | workspace | `npx shadcn@latest add @glaze/workspace-roadmap-block` | 按季度筛选的阶段时间轴、甘特排期、里程碑与最新动态。 |
| 文档评审与讨论 | `WorkspaceReviewCommentsBlock` | workspace | `npx shadcn@latest add @glaze/workspace-review-comments-block` | 多级评审评论线程、待解决筛选、点赞与行内快捷回复。 |
| 第三方集成市场 | `SettingsIntegrationsBlock` | settings | `npx shadcn@latest add @glaze/settings-integrations-block` | 按分类检索的第三方应用集成列表，支持开关与参数配置弹窗。 |
| API 密钥与 Webhook | `SettingsApiWebhooksBlock` | settings | `npx shadcn@latest add @glaze/settings-api-webhooks-block` | 密钥显隐轮换、新建密钥弹窗、退避重试轴与投递载荷检视。 |
| 转账与跨境汇兑 | `FinanceTransferFxBlock` | finance | `npx shadcn@latest add @glaze/finance-transfer-fx-block` | 付款银行卡、实时汇率换算、收款人选择、手续费试算与回执。 |
| 交易复盘与收益日历 | `FinancePnlJournalBlock` | finance | `npx shadcn@latest add @glaze/finance-pnl-journal-block` | 月度红绿收益日历、持仓明细、储蓄目标与胜率回撤摘要。 |
| 商品与库存管理 | `CommerceProductCatalogBlock` | commerce | `npx shadcn@latest add @glaze/commerce-product-catalog-block` | 网格/表格双视图商品管理，支持行内改价、上下架与批量操作。 |
| 动态发布与社区流 | `SocialFeedComposerBlock` | social | `npx shadcn@latest add @glaze/social-feed-composer-block` | 带话题标签与可见范围的发布器，实时同步互动动态流与榜单。 |
| 产品特性与用户评价 | `SocialLandingShowcaseBlock` | social | `npx shadcn@latest add @glaze/social-landing-showcase-block` | Bento 风格 Hero、四项特性卡、评分证言墙与底部转化横幅。 |
| 多模型提示词操场 | `AiPromptPlaygroundBlock` | ai | `npx shadcn@latest add @glaze/ai-prompt-playground-block` | 双模型并行运行对比、系统提示词与温度调节、延迟与费用对照。 |
| 全局检索与筛选台 | `DashboardCommandSearchBlock` | dashboard | `npx shadcn@latest add @glaze/dashboard-command-search-block` | 深色命令栏、资源类型分段过滤、分组结果列表与右侧实时预览。 |
