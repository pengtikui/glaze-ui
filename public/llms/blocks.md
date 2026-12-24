# Glaze 90 Reusable Business Blocks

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
| Product Detail | `CommerceProductDetailBlock` | commerce | `npx shadcn@latest add @glaze/commerce-product-detail-block` | Gallery, color and size pickers, and add to cart. |
| Product Reviews | `CommerceProductReviewsBlock` | commerce | `npx shadcn@latest add @glaze/commerce-product-reviews-block` | Rating distribution and a list of reviews. |
| Food Menu | `CommerceFoodMenuBlock` | commerce | `npx shadcn@latest add @glaze/commerce-food-menu-block` | Dishes by category with a running order. |
| Transaction List | `FinanceTransactionListBlock` | finance | `npx shadcn@latest add @glaze/finance-transaction-list-block` | Income and spending by day with a category breakdown. |
| Invoice | `FinanceInvoiceBlock` | finance | `npx shadcn@latest add @glaze/finance-invoice-block` | An invoice with its payment actions. |
| Expense Claim | `FinanceExpenseClaimBlock` | finance | `npx shadcn@latest add @glaze/finance-expense-claim-block` | Enter expenses line by line and submit them for approval. |
| Customer Profile | `WorkspaceCustomerProfileBlock` | workspace | `npx shadcn@latest add @glaze/workspace-customer-profile-block` | Contact details, open deals, and follow-ups. |
| Leave Request | `WorkspaceLeaveRequestBlock` | workspace | `npx shadcn@latest add @glaze/workspace-leave-request-block` | Pick a type and dates to request leave. |
| Status Page | `OpsStatusPageBlock` | ops | `npx shadcn@latest add @glaze/ops-status-page-block` | Public uptime and incident updates. |
| Log Search | `OpsLogSearchBlock` | ops | `npx shadcn@latest add @glaze/ops-log-search-block` | Log search with a volume histogram. |
| Feature Flags | `OpsFeatureFlagsBlock` | ops | `npx shadcn@latest add @glaze/ops-feature-flags-block` | Flags and rollout by environment. |
| AI Meeting Notes | `AiMeetingNotesBlock` | ai | `npx shadcn@latest add @glaze/ai-meeting-notes-block` | Key points, action items, and a transcript. |
| Notification Preferences | `SettingsNotificationPreferencesBlock` | settings | `npx shadcn@latest add @glaze/settings-notification-preferences-block` | Choose which notifications arrive through which channel. |
| Appearance Settings | `SettingsAppearanceBlock` | settings | `npx shadcn@latest add @glaze/settings-appearance-block` | Theme, accent color, density, and font size. |
| Help Center | `SocialHelpCenterBlock` | social | `npx shadcn@latest add @glaze/social-help-center-block` | Searchable frequently asked questions. |
| Changelog | `SocialChangelogBlock` | social | `npx shadcn@latest add @glaze/social-changelog-block` | Product updates by version. |
| Course Outline | `LifeCourseOutlineBlock` | life | `npx shadcn@latest add @glaze/life-course-outline-block` | Chapters beside the current lesson. |
| Workout Session | `LifeWorkoutSessionBlock` | life | `npx shadcn@latest add @glaze/life-workout-session-block` | Log weight and reps set by set. |
| Flight Search | `LifeFlightSearchBlock` | life | `npx shadcn@latest add @glaze/life-flight-search-block` | Route search with a list of flights. |
| Event Registration | `LifeEventRegistrationBlock` | life | `npx shadcn@latest add @glaze/life-event-registration-block` | Event details, agenda, and tickets. |
| Site Header & Hero | `SiteHeaderBlock` | site | `npx shadcn@latest add @glaze/site-header-block` | Navigation with dropdown panels above a large headline. |
| Testimonials | `SiteTestimonialsBlock` | site | `npx shadcn@latest add @glaze/site-testimonials-block` | Customer quotes in large type, one at a time. |
| Site Footer | `SiteFooterBlock` | site | `npx shadcn@latest add @glaze/site-footer-block` | Dark footer with the brand name across the bottom. |
| Photo Wall | `MediaPhotoWallBlock` | media | `npx shadcn@latest add @glaze/media-photo-wall-block` | Photos of mixed heights that open full size. |
| Magazine Front Page | `MediaMagazineBlock` | media | `npx shadcn@latest add @glaze/media-magazine-block` | Lead story, ranking, and articles in newspaper columns. |
| Streaming Shelves | `MediaStreamShelfBlock` | media | `npx shadcn@latest add @glaze/media-stream-shelf-block` | A large still above rows of posters that scroll sideways. |
| Survey | `SiteSurveyBlock` | site | `npx shadcn@latest add @glaze/site-survey-block` | A satisfaction survey with one question per screen. |
| Stay Search | `LifeStaySearchBlock` | life | `npx shadcn@latest add @glaze/life-stay-search-block` | Search by place, dates, and guests, with results on a map. |
| Clinic Booking | `LifeClinicBookingBlock` | life | `npx shadcn@latest add @glaze/life-clinic-booking-block` | Book a doctor by department, day, and time. |
| Profile Picker | `AuthProfileSelectBlock` | auth | `npx shadcn@latest add @glaze/auth-profile-select-block` | Choose a profile on a shared device and enter its PIN. |
| Document Editor | `WorkspaceDocEditorBlock` | workspace | `npx shadcn@latest add @glaze/workspace-doc-editor-block` | A paper-style document editor with a menu bar, formatting toolbar and comments. |
| Budget Spreadsheet | `WorkspaceSpreadsheetBlock` | workspace | `npx shadcn@latest add @glaze/workspace-spreadsheet-block` | A monthly budget sheet with working formulas and weekly spending. |
| Org Chart | `WorkspaceOrgChartBlock` | workspace | `npx shadcn@latest add @glaze/workspace-org-chart-block` | A company org chart laid out by reporting line. |
| Code Review | `AiCodeReviewBlock` | ai | `npx shadcn@latest add @glaze/ai-code-review-block` | Go through AI changes one at a time, then merge. |
| Translation Preview | `WorkspaceLocalePreviewBlock` | workspace | `npx shadcn@latest add @glaze/workspace-locale-preview-block` | Source and translation side by side on two phones. |
| Period Report | `DashboardPeriodReportBlock` | dashboard | `npx shadcn@latest add @glaze/dashboard-period-report-block` | A print-style revenue report by week, month, quarter or year. |
| Patient Intake Form | `LifeIntakeFormBlock` | life | `npx shadcn@latest add @glaze/life-intake-form-block` | A three-part check-in form for clinic visits. |
| Candlestick Analysis | `FinanceChartAnalysisBlock` | finance | `npx shadcn@latest add @glaze/finance-chart-analysis-block` | A dark candlestick chart with averages, volume and price alerts. |
| Workflow Builder | `OpsWorkflowBuilderBlock` | ops | `npx shadcn@latest add @glaze/ops-workflow-builder-block` | Build an automated workflow on a canvas and test it. |
| Live Room | `SocialLiveRoomBlock` | social | `npx shadcn@latest add @glaze/social-live-room-block` | A live stream with chat, gifts and a featured product. |
