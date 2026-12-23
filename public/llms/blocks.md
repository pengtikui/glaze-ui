# Glaze 50 Reusable Business Blocks

Blocks are multi-component composite business sections built on top of Glaze UI primitives and Cards (inspired by shadcn Blocks). View standalone at `/view/blocks/<slug>` or install via `npx shadcn@latest add @glaze/<slug>`.

| Block | Export | Category | Registry CLI | Description |
| --- | --- | --- | --- | --- |
| Auth Login Split Block | `AuthLoginBlock` | auth | `npx shadcn@latest add @glaze/auth-login-block` | Split-screen sign-in form supporting password, verification code, and Passkey. |
| Dashboard KPI Overview | `DashboardKpiOverviewBlock` | dashboard | `npx shadcn@latest add @glaze/dashboard-kpi-overview-block` | Top-of-dashboard KPI card row with synchronized date range switching. |
| CRUD Data Management Block | `DataManagementBlock` | dashboard | `npx shadcn@latest add @glaze/data-management-block` | Full CRUD interface with KPI summary, data table, detail drawer, create modal, and delete confirmation. |
| Pricing & Billing Comparison | `PricingComparisonBlock` | commerce | `npx shadcn@latest add @glaze/pricing-comparison-block` | Three-tier pricing comparison with billing cycle toggle, seat calculator, and FAQ. |
| Account & Security Settings | `SettingsAccountBlock` | settings | `npx shadcn@latest add @glaze/settings-account-block` | Account profile, two-factor authentication, and notification preferences. |
| Calendar Slot Booking Block | `CalendarBookingBlock` | workspace | `npx shadcn@latest add @glaze/calendar-booking-block` | End-to-end scheduling flow to pick a date, select a time slot, and confirm details. |
| AI Chat & Artifact Workbench | `AiChatWorkbenchBlock` | ai | `npx shadcn@latest add @glaze/ai-chat-workbench-block` | Split AI chat and artifact preview workbench with a draggable divider. |
| Team Members & RBAC Block | `TeamMembersBlock` | settings | `npx shadcn@latest add @glaze/team-members-block` | Workspace member directory with inline role updates and member invitations. |
| Resizable Split Inbox Block | `SplitInboxBlock` | workspace | `npx shadcn@latest add @glaze/split-inbox-block` | Resizable split inbox with thread list on the left and message viewer/reply on the right. |
| Topology & Health Panel Block | `TopologyHealthPanelBlock` | ops | `npx shadcn@latest add @glaze/topology-health-panel-block` | Service topology map paired with health metrics and fault simulation. |
| Drag-and-Drop Kanban Board | `KanbanBoardBlock` | workspace | `npx shadcn@latest add @glaze/kanban-board-block` | Drag-and-drop multi-column task board. |
| Gantt Chart | `GanttBlock` | workspace | `npx shadcn@latest add @glaze/gantt-block` | Project schedule with a task tree, dependency lines and milestones. |
| Sortable Priority List | `SortableListBlock` | workspace | `npx shadcn@latest add @glaze/sortable-list-block` | Drag-to-prioritize backlog list with automatic capacity cutoff line. |
| Arrangeable Dashboard Grid | `DashboardArrangeBlock` | dashboard | `npx shadcn@latest add @glaze/dashboard-arrange-block` | Editable dashboard grid supporting card drag-reordering and width resizing. |
| Drag-to-Assign Shift Schedule | `ScheduleAssignBlock` | workspace | `npx shadcn@latest add @glaze/schedule-assign-block` | Drag-to-assign shift roster mapping team members to time slots. |
| Stock Trading Desk | `StockTradingBlock` | finance | `npx shadcn@latest add @glaze/stock-trading-block` | Linked trading workspace combining watchlist, candlestick chart, order book, and order ticket. |
| Market Overview | `MarketOverviewBlock` | finance | `npx shadcn@latest add @glaze/market-overview-block` | Indices, sector heatmap, top movers, and capital flow with market switching. |
| Portfolio Overview | `PortfolioOverviewBlock` | finance | `npx shadcn@latest add @glaze/portfolio-overview-block` | Multi-account equity trend, allocation breakdown, holdings, and transaction history. |
| AI Agent Ops | `AiAgentOpsBlock` | ai | `npx shadcn@latest add @glaze/ai-agent-ops-block` | Operations console for active agents, approval queue, trace waterfall, and cache metrics. |
| Roles & Permissions | `RolesPermissionsBlock` | settings | `npx shadcn@latest add @glaze/roles-permissions-block` | Role switcher, grouped permission toggles, and floating container save bar. |
| Audit Log | `AuditLogBlock` | settings | `npx shadcn@latest add @glaze/audit-log-block` | Searchable security audit table with row-click payload inspection drawer. |
| Billing & Usage | `BillingUsageBlock` | commerce | `npx shadcn@latest add @glaze/billing-usage-block` | Active plan card, quota forecast alert, resource bullet charts, and invoice history. |
| File Browser | `FileBrowserBlock` | workspace | `npx shadcn@latest add @glaze/file-browser-block` | Directory tree, breadcrumb path, grid/list toggle, drag upload, and bulk actions. |
| CSV Import | `CsvImportBlock` | dashboard | `npx shadcn@latest add @glaze/csv-import-block` | Three-step CSV import wizard covering upload, column mapping, and row validation. |
| Notifications Inbox | `NotificationsInboxBlock` | workspace | `npx shadcn@latest add @glaze/notifications-inbox-block` | All, mentions, and unread inbox filter with inline approvals and do-not-disturb toggle. |
| DevOps Release Gate | `DevOpsReleaseGateBlock` | ops | `npx shadcn@latest add @glaze/devops-release-gate-block` | DORA metrics, SLO error budget, canary rollout, hold-to-rollback, and webhook retries. |
| Auth & Workspace Onboarding Wizard | `AuthOnboardingWizardBlock` | auth | `npx shadcn@latest add @glaze/auth-onboarding-wizard-block` | Four-step workspace setup wizard: account, team size, member invites, and activation pass. |
| Security Recovery & Sessions | `AuthSecurityRecoveryBlock` | auth | `npx shadcn@latest add @glaze/auth-security-recovery-block` | OTP verification, Passkey credentials, and active device session revocation. |
| Growth & Cohort Analytics | `AnalyticsGrowthBlock` | dashboard | `npx shadcn@latest add @glaze/analytics-growth-block` | Time-window switcher driving cohort retention, A/B experiments, funnel, and regional breakdown. |
| Financial P&L & Flow Report | `AnalyticsFinancialReportBlock` | dashboard | `npx shadcn@latest add @glaze/analytics-financial-report-block` | Quarterly P&L waterfall, revenue Sankey flow, and cost treemap breakdown. |
| AI Knowledge Base & RAG Debugger | `AiKnowledgeRagBlock` | ai | `npx shadcn@latest add @glaze/ai-knowledge-rag-block` | Drag-and-drop document ingestion, index toggles, semantic recall, and retrieval latency trace. |
| Model Evaluation & Guardrails | `AiEvalGuardrailBlock` | ai | `npx shadcn@latest add @glaze/ai-eval-guardrail-block` | Primary route benchmarks, PII/injection guardrails, clarifying prompts, and voice interaction. |
| Incident Command & On-Call Hub | `OpsIncidentCommandBlock` | ops | `npx shadcn@latest add @glaze/ops-incident-command-block` | On-call paging, incident log, live filtered log stream, and SSL expiry monitoring. |
| CI/CD Pipeline Console | `OpsCicdConsoleBlock` | ops | `npx shadcn@latest add @glaze/ops-cicd-console-block` | Multi-stage build and deploy pipeline synced with a JSON payload inspector and rerun trigger. |
| Checkout & Payment Flow | `CommerceCheckoutFlowBlock` | commerce | `npx shadcn@latest add @glaze/commerce-checkout-flow-block` | Cart quantity steppers, promo code redemption, invoicing, and multi-method payment. |
| Order & Shipment Fulfillment | `CommerceOrderFulfillmentBlock` | commerce | `npx shadcn@latest add @glaze/commerce-order-fulfillment-block` | Multi-status order list synced with horizontal shipment tracking and a refund detail drawer. |
| Creator Bio & Social Hub | `SocialCreatorHubBlock` | social | `npx shadcn@latest add @glaze/social-creator-hub-block` | Creator bio card, multi-platform follower grid, portfolio gallery, audience trend, and tipping. |
| Approval Request Center | `WorkspaceApprovalCenterBlock` | workspace | `npx shadcn@latest add @glaze/workspace-approval-center-block` | Pending approval queue with category filters, detail drawer, and batch approval. |
| Team Onboarding & NPS Hub | `WorkspaceOnboardingHubBlock` | workspace | `npx shadcn@latest add @glaze/workspace-onboarding-hub-block` | Activation checklist, quick team poll, NPS sentiment score, and key workspace links. |
| Project Roadmap & Milestones | `WorkspaceRoadmapBlock` | workspace | `npx shadcn@latest add @glaze/workspace-roadmap-block` | Quarter-filtered phase timeline, Gantt schedule, milestone banner, and activity feed. |
| Document Review & Comments | `WorkspaceReviewCommentsBlock` | workspace | `npx shadcn@latest add @glaze/workspace-review-comments-block` | Threaded document review comments with open/resolved filter, likes, and inline replies. |
| Integrations Marketplace | `SettingsIntegrationsBlock` | settings | `npx shadcn@latest add @glaze/settings-integrations-block` | Searchable third-party integrations directory with enable toggles and config modal. |
| Developer API Keys & Webhooks | `SettingsApiWebhooksBlock` | settings | `npx shadcn@latest add @glaze/settings-api-webhooks-block` | API key reveal and rotation, key creation modal, backoff retry track, and delivery payloads. |
| Cross-Border Transfer & FX Desk | `FinanceTransferFxBlock` | finance | `npx shadcn@latest add @glaze/finance-transfer-fx-block` | Source bank card, live FX converter, recipient selector, fee breakdown, and receipt. |
| Trading Review & PnL Journal | `FinancePnlJournalBlock` | finance | `npx shadcn@latest add @glaze/finance-pnl-journal-block` | Monthly profit/loss calendar, holdings breakdown, savings goal, and win-rate summary. |
| Product & Inventory Catalog | `CommerceProductCatalogBlock` | commerce | `npx shadcn@latest add @glaze/commerce-product-catalog-block` | Dual grid/table product catalog with inline price editing, publish toggles, and bulk actions. |
| Community Feed & Post Composer | `SocialFeedComposerBlock` | social | `npx shadcn@latest add @glaze/social-feed-composer-block` | Post composer with topic tags and visibility selector synced to a live community feed. |
| Product Bento Showcase & Reviews | `SocialLandingShowcaseBlock` | social | `npx shadcn@latest add @glaze/social-landing-showcase-block` | Bento hero header, four feature tiles, customer review wall, and bottom CTA banner. |
| Dual-Model Prompt Playground | `AiPromptPlaygroundBlock` | ai | `npx shadcn@latest add @glaze/ai-prompt-playground-block` | Side-by-side dual-model prompt runner with system prompt, temperature, latency, and cost comparison. |
| Global Search & Faceted Filter | `DashboardCommandSearchBlock` | dashboard | `npx shadcn@latest add @glaze/dashboard-command-search-block` | Dark command bar, resource type filters, grouped results, and live right-side preview. |
