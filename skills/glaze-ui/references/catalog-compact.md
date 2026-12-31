# Glaze Compact Catalog (62 Pages · 90 Blocks · 274 Cards · 144 UI)

> Single-file top-down lookup index. Check in order: **Pages -> Blocks -> Cards -> UI**. Install any slug with `npx shadcn@latest add @glaze/<slug>`.
> Imports: `@/components/pages/<file>` | `@/components/blocks/<slug>` | `@/components/cards/<slug>` | `@/components/ui/<slug>`.
> Before using an item, read its page (example and every prop): `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/pages/<slug>.md` (the slug without `page-`) | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/blocks/<slug>.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/cards/<slug>.md` | `https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/<slug>.md`.

## 1. Pages (62)

- `page-mail-desk` (`MailDeskPage`, app, restrained/monochrome-pro): Three-pane mail interface with built-in notification center and approval queue.
- `page-calendar-planner` (`CalendarPlannerPage`, workspace, restrained/monochrome-pro): Weekly calendar, public booking page, shift roster, and project schedule.
- `page-crm-pipeline` (`CrmPipelinePage`, app, restrained/monochrome-pro): Order ledger, drag-and-drop deal Kanban, fulfillment tracking, and conversion analytics.
- `page-settings-portal` (`SettingsPortalPage`, app, restrained/monochrome-pro): Account security, roles and permissions, billing, API keys, integrations, and audit log.
- `page-auth-onboarding` (`AuthOnboardingPage`, app, restrained/monochrome-pro): Sign-in screen, four-step workspace onboarding wizard, and session recovery.
- `page-admin-shell` (`AdminShellDemoPage`, app, restrained/monochrome-pro): Application shell with collapsible sidebar, ⌘K command search, and core workspace modules.
- `page-ai-studio` (`AiStudioDemoPage`, workspace, restrained/monochrome-pro): AI chat, agent operations, RAG knowledge base, evaluation guardrails, and prompt playground.
- `page-network-topology` (`NetworkTopologyDemoPage`, ops, restrained/monochrome-pro): Cloud architecture and datacenter topology paired with health diagnostics and live logs.
- `page-home-network` (`HomeNetworkDemoPage`, ops, restrained/monochrome-pro): Home network wiring topology paired with solar energy flow and device diagnostics.
- `page-homelab` (`HomelabDemoPage`, dashboard, restrained/monochrome-pro): Self-hosted servers, NAS storage, container logs, certificates, and app launcher.
- `page-workspace` (`WorkspaceDemoPage`, workspace, harmonious/glaze-studio): Three-view engineering workspace for project overview, approvals, onboarding, and file reviews.
- `page-smart-home` (`SmartHomeDemoPage`, dashboard, expressive/botanical): Room sensors, climate and lighting controls, solar power flow, and home scenes.
- `page-analytics` (`AnalyticsDemoPage`, dashboard, restrained/monochrome-pro): Revenue overview, growth cohorts, P&L flow reports, and product billing analytics.
- `page-personal-os` (`PersonalOsDemoPage`, workspace, expressive/pastel-bento): Daily focus dashboard, multi-platform creator profile, and community feed.
- `page-cloud-ops` (`CloudOpsDemoPage`, ops, restrained/monochrome-pro): Cluster observability, incident on-call command, release pipelines, and service topology.
- `page-project-kanban` (`ProjectKanbanPage`, workspace, restrained/monochrome-pro): Kanban board, priority backlog, shift roster, roadmap, document reviews, and approvals.
- `page-dashboard-builder` (`DashboardBuilderPage`, dashboard, restrained/monochrome-pro): Card assembler, drag-and-drop grid editor, and global command search console.
- `page-stock-terminal` (`StockTerminalPage`, finance, restrained/monochrome-pro): Linked trading desk, market overview, stock screener, and PnL journal.
- `page-wealth-dashboard` (`WealthDashboardPage`, finance, restrained/monochrome-pro): Multi-account net worth, savings goals, PnL calendar, and cross-border FX transfers.
- `page-landing` (`LandingPage`, site, restrained/monochrome-pro): Single-page product site with hero, features, pricing, and FAQ.
- `page-article-reader` (`ArticleReaderPage`, site, restrained/monochrome-pro): Long-form article with table of contents and reading progress.
- `page-product-detail` (`ProductDetailPage`, commerce, restrained/monochrome-pro): Product pictures, variants, reviews, and related items.
- `page-checkout` (`CheckoutPage`, commerce, restrained/monochrome-pro): Address, shipping, payment, and order summary.
- `page-pos-register` (`PosRegisterPage`, commerce, restrained/monochrome-pro): Ring up by tap or barcode, with member pricing and cash change.
- `page-inventory` (`InventoryPage`, commerce, restrained/monochrome-pro): Stock across warehouses, movements, and restocking.
- `page-support-inbox` (`SupportInboxPage`, app, restrained/monochrome-pro): Queue, conversation, and customer details side by side.
- `page-recruiting` (`RecruitingPage`, app, restrained/monochrome-pro): Candidates by stage with feedback and interview scores.
- `page-course-player` (`CoursePlayerPage`, life, restrained/monochrome-pro): Course outline, notes, questions, and a quiz.
- `page-trip-planner` (`TripPlannerPage`, life, restrained/monochrome-pro): Day-by-day plan with hotel, flight, and budget.
- `page-health-report` (`HealthReportPage`, life, restrained/monochrome-pro): A week of steps, sleep, heart rate, and exercise.
- `page-sql-console` (`SqlConsolePage`, ops, restrained/monochrome-pro): Schema tree, SQL editor, result table, and chart.
- `page-music-player` (`MusicPlayerPage`, life, harmonious/glaze-studio): A spinning record, synced lyrics, and an album shelf.
- `page-magazine` (`MagazinePage`, site, expressive/warm-editorial): Masthead, lead story, feature band, and an article index.
- `page-stay-booking` (`StayBookingPage`, life, expressive/botanical): Photo mosaic, rooms, a map of the area, and booking.
- `page-portfolio` (`PortfolioPage`, site, expressive/pastel-bento): Poster-size opener, stacked full-screen projects, and a contact form.
- `page-event-invite` (`EventInvitePage`, life, expressive/warm-editorial): Cover, countdown, schedule, dress colors, and RSVP.
- `page-kiosk-order` (`KioskOrderPage`, commerce, expressive/warm-editorial): Touchscreen ordering in a restaurant, from menu to pickup number.
- `page-design-editor` (`DesignEditorPage`, app, harmonious/glaze-studio): A poster artboard with floating layer and property panels.
- `page-factory-board` (`FactoryBoardPage`, ops, harmonious/mineral-cool): A wall display beside the line: output, stations, and help calls.
- `page-learning-path` (`LearningPathPage`, life, expressive/pastel-bento): A language course you follow lesson by lesson along a trail.
- `page-dispatch-map` (`DispatchMapPage`, ops, harmonious/mineral-cool): A full-screen map for tracking couriers and assigning orders.
- `page-video-meeting` (`VideoMeetingPage`, app, expressive/pastel-bento): A call with a video grid, screen sharing, and live captions.
- `page-video-editor` (`VideoEditorPage`, app, harmonious/mineral-cool): A preview window over a multi-track timeline.
- `page-weather` (`WeatherPage`, life, expressive/pastel-bento): A sky that changes through the day, with an hourly curve and a seven-day forecast.
- `page-cinema-tickets` (`CinemaTicketsPage`, commerce, expressive/warm-editorial): From showtime and seats to the ticket code.
- `page-kitchen-display` (`KitchenDisplayPage`, commerce, restrained/monochrome-pro): Open orders on a kitchen screen; late ones change color.
- `page-patient-chart` (`PatientChartPage`, app, restrained/monochrome-pro): Visits, medication, and lab results on one time axis.
- `page-warehouse-picking` (`WarehousePickingPage`, commerce, restrained/monochrome-pro): Pick an order along its route and confirm each item by scan.
- `page-year-review` (`YearReviewPage`, life, expressive/pastel-bento): A year of reading in days, books, and hours.
- `page-match-center` (`MatchCenterPage`, life, expressive/botanical): Knockout bracket, scores, and match stats.
- `page-cook-mode` (`CookModePage`, life, expressive/warm-editorial): Check off ingredients, then cook step by step with timers.
- `page-contract-sign` (`ContractSignPage`, app, restrained/monochrome-pro): The contract with the spots left to fill in and sign.
- `page-code-review` (`CodeReviewPage`, ops, restrained/monochrome-pro): File tree, diffs, and comments on the line.
- `page-presenter-view` (`PresenterViewPage`, workspace, harmonious/mineral-cool): Current slide, next slide, notes, and a timer.
- `page-exhibition` (`ExhibitionPage`, site, expressive/pastel-bento): See the works room by room, then book tickets.
- `page-diary` (`DiaryPage`, life, expressive/warm-editorial): Words, mood, photos, and voice for every day.
- `page-auction` (`AuctionPage`, commerce, harmonious/mineral-cool): Live bids and a countdown on a single lot.
- `page-store-dashboard` (`StoreDashboardPage`, dashboard, restrained/monochrome-pro): The home page of a small stationery shop.
- `page-ads-dashboard` (`AdsDashboardPage`, dashboard, restrained/monochrome-pro): Spend, hours and creatives of ad campaigns.
- `page-hotel-dashboard` (`HotelDashboardPage`, dashboard, harmonious/mineral-cool): A board of rooms by date.
- `page-gym-dashboard` (`GymDashboardPage`, dashboard, expressive/pastel-bento): Today at a gym: visitors, classes, and coaches.
- `page-morning-brief` (`MorningBriefPage`, dashboard, expressive/pastel-bento): The daily brief of a small bakery chain.

## 2. Blocks (90)

### Blocks — Auth & Onboarding
- `auth-login-block` (`AuthLoginBlock`): Split-screen sign-in form supporting password, verification code, and Passkey.
- `auth-onboarding-wizard-block` (`AuthOnboardingWizardBlock`): Four-step workspace setup wizard: account, team size, member invites, and activation pass.
- `auth-security-recovery-block` (`AuthSecurityRecoveryBlock`): OTP verification, Passkey credentials, and active device session revocation.
- `auth-profile-select-block` (`AuthProfileSelectBlock`): Choose a profile on a shared device and enter its PIN.

### Blocks — Analytics & Data
- `dashboard-kpi-overview-block` (`DashboardKpiOverviewBlock`): Top-of-dashboard KPI card row with synchronized date range switching.
- `data-management-block` (`DataManagementBlock`): Full CRUD interface with KPI summary, data table, detail drawer, create modal, and delete confirmation.
- `dashboard-arrange-block` (`DashboardArrangeBlock`): Editable dashboard grid supporting card drag-reordering and width resizing.
- `csv-import-block` (`CsvImportBlock`): Three-step CSV import wizard covering upload, column mapping, and row validation.
- `analytics-growth-block` (`AnalyticsGrowthBlock`): Time-window switcher driving cohort retention, A/B experiments, funnel, and regional breakdown.
- `analytics-financial-report-block` (`AnalyticsFinancialReportBlock`): Quarterly P&L waterfall, revenue Sankey flow, and cost treemap breakdown.
- `dashboard-command-search-block` (`DashboardCommandSearchBlock`): Dark command bar, resource type filters, grouped results, and live right-side preview.
- `dashboard-period-report-block` (`DashboardPeriodReportBlock`): A print-style revenue report by week, month, quarter or year.

### Blocks — Workspace & Projects
- `calendar-booking-block` (`CalendarBookingBlock`): End-to-end scheduling flow to pick a date, select a time slot, and confirm details.
- `split-inbox-block` (`SplitInboxBlock`): Resizable split inbox with thread list on the left and message viewer/reply on the right.
- `kanban-board-block` (`KanbanBoardBlock`): Drag-and-drop multi-column task board.
- `gantt-block` (`GanttBlock`): Project schedule with a task tree, dependency lines and milestones.
- `sortable-list-block` (`SortableListBlock`): Drag-to-prioritize backlog list with automatic capacity cutoff line.
- `schedule-assign-block` (`ScheduleAssignBlock`): Drag-to-assign shift roster mapping team members to time slots.
- `file-browser-block` (`FileBrowserBlock`): Directory tree, breadcrumb path, grid/list toggle, drag upload, and bulk actions.
- `notifications-inbox-block` (`NotificationsInboxBlock`): All, mentions, and unread inbox filter with inline approvals and do-not-disturb toggle.
- `workspace-approval-center-block` (`WorkspaceApprovalCenterBlock`): Pending approval queue with category filters, detail drawer, and batch approval.
- `workspace-onboarding-hub-block` (`WorkspaceOnboardingHubBlock`): Activation checklist, quick team poll, NPS sentiment score, and key workspace links.
- `workspace-roadmap-block` (`WorkspaceRoadmapBlock`): Quarter-filtered phase timeline, Gantt schedule, milestone banner, and activity feed.
- `workspace-review-comments-block` (`WorkspaceReviewCommentsBlock`): Threaded document review comments with open/resolved filter, likes, and inline replies.
- `workspace-customer-profile-block` (`WorkspaceCustomerProfileBlock`): Contact details, open deals, and follow-ups.
- `workspace-leave-request-block` (`WorkspaceLeaveRequestBlock`): Pick a type and dates to request leave.
- `workspace-doc-editor-block` (`WorkspaceDocEditorBlock`): A paper-style document editor with a menu bar, formatting toolbar and comments.
- `workspace-spreadsheet-block` (`WorkspaceSpreadsheetBlock`): A monthly budget sheet with working formulas and weekly spending.
- `workspace-org-chart-block` (`WorkspaceOrgChartBlock`): A company org chart laid out by reporting line.
- `workspace-locale-preview-block` (`WorkspaceLocalePreviewBlock`): Source and translation side by side on two phones.

### Blocks — AI & Agents
- `ai-chat-workbench-block` (`AiChatWorkbenchBlock`): Split AI chat and artifact preview workbench with a draggable divider.
- `ai-agent-ops-block` (`AiAgentOpsBlock`): Operations console for active agents, approval queue, trace waterfall, and cache metrics.
- `ai-knowledge-rag-block` (`AiKnowledgeRagBlock`): Drag-and-drop document ingestion, index toggles, semantic recall, and retrieval latency trace.
- `ai-eval-guardrail-block` (`AiEvalGuardrailBlock`): Primary route benchmarks, PII/injection guardrails, clarifying prompts, and voice interaction.
- `ai-prompt-playground-block` (`AiPromptPlaygroundBlock`): Side-by-side dual-model prompt runner with system prompt, temperature, latency, and cost comparison.
- `ai-meeting-notes-block` (`AiMeetingNotesBlock`): Key points, action items, and a transcript.
- `ai-code-review-block` (`AiCodeReviewBlock`): Go through AI changes one at a time, then merge.

### Blocks — Ops & Engineering
- `topology-health-panel-block` (`TopologyHealthPanelBlock`): Service topology map paired with health metrics and fault simulation.
- `devops-release-gate-block` (`DevOpsReleaseGateBlock`): DORA metrics, SLO error budget, canary rollout, hold-to-rollback, and webhook retries.
- `ops-incident-command-block` (`OpsIncidentCommandBlock`): On-call paging, incident log, live filtered log stream, and SSL expiry monitoring.
- `ops-cicd-console-block` (`OpsCicdConsoleBlock`): Multi-stage build and deploy pipeline synced with a JSON payload inspector and rerun trigger.
- `ops-status-page-block` (`OpsStatusPageBlock`): Public uptime and incident updates.
- `ops-log-search-block` (`OpsLogSearchBlock`): Log search with a volume histogram.
- `ops-feature-flags-block` (`OpsFeatureFlagsBlock`): Flags and rollout by environment.
- `ops-workflow-builder-block` (`OpsWorkflowBuilderBlock`): Build an automated workflow on a canvas and test it.

### Blocks — Settings & Admin
- `settings-account-block` (`SettingsAccountBlock`): Account profile, two-factor authentication, and notification preferences.
- `team-members-block` (`TeamMembersBlock`): Workspace member directory with inline role updates and member invitations.
- `roles-permissions-block` (`RolesPermissionsBlock`): Role switcher, grouped permission toggles, and floating container save bar.
- `audit-log-block` (`AuditLogBlock`): Searchable security audit table with row-click payload inspection drawer.
- `settings-integrations-block` (`SettingsIntegrationsBlock`): Searchable third-party integrations directory with enable toggles and config modal.
- `settings-api-webhooks-block` (`SettingsApiWebhooksBlock`): API key reveal and rotation, key creation modal, backoff retry track, and delivery payloads.
- `settings-notification-preferences-block` (`SettingsNotificationPreferencesBlock`): Choose which notifications arrive through which channel.
- `settings-appearance-block` (`SettingsAppearanceBlock`): Theme, accent color, density, and font size.

### Blocks — Commerce & Billing
- `pricing-comparison-block` (`PricingComparisonBlock`): Three-tier pricing comparison with billing cycle toggle, seat calculator, and FAQ.
- `billing-usage-block` (`BillingUsageBlock`): Active plan card, quota forecast alert, resource bullet charts, and invoice history.
- `commerce-checkout-flow-block` (`CommerceCheckoutFlowBlock`): Cart quantity steppers, promo code redemption, invoicing, and multi-method payment.
- `commerce-order-fulfillment-block` (`CommerceOrderFulfillmentBlock`): Multi-status order list synced with horizontal shipment tracking and a refund detail drawer.
- `commerce-product-catalog-block` (`CommerceProductCatalogBlock`): Dual grid/table product catalog with inline price editing, publish toggles, and bulk actions.
- `commerce-product-detail-block` (`CommerceProductDetailBlock`): Gallery, color and size pickers, and add to cart.
- `commerce-product-reviews-block` (`CommerceProductReviewsBlock`): Rating distribution and a list of reviews.
- `commerce-food-menu-block` (`CommerceFoodMenuBlock`): Dishes by category with a running order.

### Blocks — Finance & Markets
- `stock-trading-block` (`StockTradingBlock`): Linked trading workspace combining watchlist, candlestick chart, order book, and order ticket.
- `market-overview-block` (`MarketOverviewBlock`): Indices, sector heatmap, top movers, and capital flow with market switching.
- `portfolio-overview-block` (`PortfolioOverviewBlock`): Multi-account equity trend, allocation breakdown, holdings, and transaction history.
- `finance-transfer-fx-block` (`FinanceTransferFxBlock`): Source bank card, live FX converter, recipient selector, fee breakdown, and receipt.
- `finance-pnl-journal-block` (`FinancePnlJournalBlock`): Monthly profit/loss calendar, holdings breakdown, savings goal, and win-rate summary.
- `finance-transaction-list-block` (`FinanceTransactionListBlock`): Income and spending by day with a category breakdown.
- `finance-invoice-block` (`FinanceInvoiceBlock`): An invoice with its payment actions.
- `finance-expense-claim-block` (`FinanceExpenseClaimBlock`): Enter expenses line by line and submit them for approval.
- `finance-chart-analysis-block` (`FinanceChartAnalysisBlock`): A dark candlestick chart with averages, volume and price alerts.

### Blocks — Social & Marketing
- `social-creator-hub-block` (`SocialCreatorHubBlock`): Creator bio card, multi-platform follower grid, portfolio gallery, audience trend, and tipping.
- `social-feed-composer-block` (`SocialFeedComposerBlock`): Post composer with topic tags and visibility selector synced to a live community feed.
- `social-landing-showcase-block` (`SocialLandingShowcaseBlock`): Bento hero header, four feature tiles, customer review wall, and bottom CTA banner.
- `social-help-center-block` (`SocialHelpCenterBlock`): Searchable frequently asked questions.
- `social-changelog-block` (`SocialChangelogBlock`): Product updates by version.
- `social-live-room-block` (`SocialLiveRoomBlock`): A live stream with chat, gifts and a featured product.

### Blocks — Life & Travel
- `life-course-outline-block` (`LifeCourseOutlineBlock`): Chapters beside the current lesson.
- `life-workout-session-block` (`LifeWorkoutSessionBlock`): Log weight and reps set by set.
- `life-flight-search-block` (`LifeFlightSearchBlock`): Route search with a list of flights.
- `life-event-registration-block` (`LifeEventRegistrationBlock`): Event details, agenda, and tickets.
- `life-stay-search-block` (`LifeStaySearchBlock`): Search by place, dates, and guests, with results on a map.
- `life-clinic-booking-block` (`LifeClinicBookingBlock`): Book a doctor by department, day, and time.
- `life-intake-form-block` (`LifeIntakeFormBlock`): A three-part check-in form for clinic visits.

### Blocks — Media & Reading
- `media-photo-wall-block` (`MediaPhotoWallBlock`): Photos of mixed heights that open full size.
- `media-magazine-block` (`MediaMagazineBlock`): Lead story, ranking, and articles in newspaper columns.
- `media-stream-shelf-block` (`MediaStreamShelfBlock`): A large still above rows of posters that scroll sideways.

### Blocks — Websites & Marketing
- `site-header-block` (`SiteHeaderBlock`): Navigation with dropdown panels above a large headline.
- `site-testimonials-block` (`SiteTestimonialsBlock`): Customer quotes in large type, one at a time.
- `site-footer-block` (`SiteFooterBlock`): Dark footer with the brand name across the bottom.
- `site-survey-block` (`SiteSurveyBlock`): A satisfaction survey with one question per screen.

## 3. Cards (274)

### Cards — Metrics & KPI
- `metric-card` (S2 S, `MetricCard`): KPI Metric — Label · primary figure · unit · icon
- `progress-card` (S3 S/W, `ProgressCard`): Progress & Quota — Label · percentage or used/total · linear progress bar · caption
- `ring-card` (S4 S/W/T, `RingCard`): Ring Progress & Score — Single or multi-ring radial progress · center metric · legend
- `spark-metric-card` (S5 S/W, `SparkMetricCard`): Sparkline Metric — KPI · delta pill · area, bar, or line sparkline
- `dot-matrix-card` (S6 S/W, `DotMatrixCard`): Dot Matrix — Label · 24-dot matrix · summary stat
- `gauge-card` (S7 S, `GaugeCard`): Arc Gauge — Label · arc gauge · percentage
- `compare-card` (S9 S/W, `CompareCard`): Two-Item Compare — Paired comparison bars · delta
- `rating-card` (S18 S, `RatingCard`): Star Rating — Large score · 5-star display · review count
- `multi-metric-card` (W6 W/T/F, `MultiMetricCard`): Multi-Metric — 3-column metrics · optional deltas and mini bars
- `distribution-bar-card` (W9 S/W/T/L/F, `DistributionBarCard`): Distribution Bar — Stacked proportional color bar · horizontal legend or vertical breakdown
- `nps-score-card` (W55 S/W/F, `NpsScoreCard`): NPS Score — NPS figure · promoter/passive/detractor 3-segment distribution bar
- `bar-list-card` (T1 W/T/L, `BarListCard`): Ranked Bar List — Total metric · ranked horizontal progress rows
- `hero-metric-card` (L1 W/T/L/F, `HeroMetricCard`): Hero Metric — Dark surface · trend line · 3 secondary metrics
- `kpi-strip-card` (F4 T/L/F, `KpiStripCard`): KPI Strip — 4-column full-width headline numbers and period deltas
- `resource-allocation-card` (F9 L/F, `ResourceAllocationCard`): Resource Allocation — Stacked share bar · 4 department quotas and avatars
- `metric-comparison-table-card` (F11 L/F, `MetricComparisonTableCard`): Metric Comparison Table — Horizontal metric matrix · best-value highlights

### Cards — Charts & Analytics
- `area-trend-card` (W1 S/W/L, `AreaTrendCard`): Area Trend — Single or stacked area chart · current value · legend
- `line-trend-card` (W2 S/W/L, `LineTrendCard`): Line Trend & Target — Dual-line comparison or target reference line · status pill
- `heatmap-card` (W7 W/L/F, `HeatmapCard`): Activity Heatmap — 7×24 intensity matrix grid
- `horizontal-bar-rank-card` (W24 S/W/L/F, `HorizontalBarRankCard`): Horizontal Bar Rank — Rounded horizontal bar chart · hover tooltips
- `since-last-visit-card` (W41 W/L/F, `SinceLastVisitCard`): Since Last Visit — Delta event pill · trend area chart with last-visit reference line
- `bullet-target-card` (W45 W/T/F, `BulletTargetCard`): Target Bullet Chart — Actual vs target markers across multiple metrics with range bands
- `experiment-card` (W51 W/F, `ExperimentCard`): A/B Experiment — Variant vs control conversion rates · confidence · rollout button
- `latency-histogram-card` (W85 W/T/L/F, `LatencyHistogramCard`): Latency Histogram — Latency histogram · P50, P95 and P99 markers
- `bar-trend-card` (T3 W/T/L, `BarTrendCard`): Bar Trend — Headline number · single or stacked vertical bar chart
- `funnel-card` (T12 T/L, `FunnelCard`): Conversion Funnel — 4 tapered stage bars · conversion percentages
- `radial-goals-card` (T13 T/L, `RadialGoalsCard`): Radial Goals — 3-ring radial progress · goal breakdown rows
- `donut-chart-card` (L2 W/T/L, `DonutChartCard`): Donut Chart — Multi-segment donut · center total · legend
- `grouped-bar-chart-card` (L5 W/T/L/F, `GroupedBarChartCard`): Grouped Bar Chart — Two-tone side-by-side grouped bars
- `composed-chart-card` (L13 T/L/F, `ComposedChartCard`): Dual-Axis Composed Chart — Bar, area, and line series with dual Y-axes · supports L/F sizes
- `scatter-bubble-card` (L14 T/L/F, `ScatterBubbleCard`): Scatter & Bubble Chart — Multi-series X/Y points · Z-axis bubble sizing
- `multi-radar-compare-card` (L15 T/L, `MultiRadarCompareCard`): Radar Compare — Single/dual series radar · polygon or circular grid toggle
- `waterfall-chart-card` (L25 L/F, `WaterfallChartCard`): Waterfall Chart — Positive/negative step bars and total columns for financial attribution
- `sankey-flow-card` (L26 L/F, `SankeyFlowCard`): Sankey Flow — Multi-level nodes and proportional flow bands for funnels and cost allocation
- `treemap-card` (L27 T/L/F, `TreemapCard`): Treemap — Proportional area blocks for storage, market cap, or cost share
- `geo-region-card` (L34 L/F, `GeoRegionCard`): Regional Distribution — Region code badges · proportional bars · values and YoY change
- `globe-visitors-card` (L35 T/L/F, `GlobeVisitorsCard`): Live Visitors — People online · list of cities · draggable globe
- `sunburst-card` (L44 T/L, `SunburstCard`): Sunburst — Two rings of shares · items per group
- `rank-changes-card` (L59 L/F, `RankChangesCard`): Rank Changes — Rank per period as lines · highlight one series
- `interactive-analytics-card` (F12 L/F, `InteractiveAnalyticsCard`): Multi-View Analytics — Instant area/line/bar switcher · 3-KPI summary strip
- `cohort-retention-card` (F20 L/F, `CohortRetentionCard`): Cohort Retention — Weekly/monthly cohort retention heatmap table

### Cards — Workspace & Projects
- `members-card` (S12 S/W, `MembersCard`): Team Members — Headcount · avatar group · activity note
- `tag-cloud-card` (S25 S/W, `TagCloudCard`): Tag Cloud — Title · multi-hue HueTag cluster
- `poll-card` (S39 S/W, `PollCard`): Quick Poll — Question · votable option bars · live percentages and vote counts
- `leave-balance-card` (S47 S/W, `LeaveBalanceCard`): Leave Balance — Kinds of leave · days left and granted · progress bars
- `steps-card` (W4 W/T/F, `StepsCard`): Step Flow — Numbered progress steps · active step indicator
- `milestone-banner-card` (W21 S/W/F, `MilestoneBannerCard`): Milestone — Version tag · progress bar · owner avatars
- `notification-digest-card` (W23 S/W, `NotificationDigestCard`): Notification Digest — Unread count · category tags · latest preview
- `date-range-card` (W27 S/W/F, `DateRangeCard`): Date Range — Cross-month range selection and quick preset switcher
- `approval-request-card` (W54 W/F, `ApprovalRequestCard`): Approval Request — Requester avatar · summary · amount/scope · approve/reject actions
- `meeting-room-card` (W65 S/W/F, `MeetingRoomCard`): Meeting Room — Room and capacity · current status · bookings of the day · book button
- `event-timeline-card` (T2 T, `EventTimelineCard`): Event Timeline — Timestamps · status dots · event descriptions
- `checklist-card` (T4 W/T, `ChecklistCard`): Checklist — Checkboxes · completion count · category tags
- `leaderboard-card` (T5 W/T, `LeaderboardCard`): Leaderboard — Rank badges · avatars · scores
- `file-list-card` (T6 W/T/L, `FileListCard`): Recent Files — File type icons · file sizes and timestamps
- `schedule-agenda-card` (T7 W/T, `ScheduleAgendaCard`): Daily Agenda — Color markers · time slots · meeting locations
- `contact-list-card` (T9 W/T, `ContactListCard`): Contacts — Avatars · roles · online status dots
- `candidate-card` (T32 T/L, `CandidateCard`): Candidate — Name and position · hiring stage · key facts · skills · advance or reject
- `payslip-card` (T44 T/L, `PayslipCard`): Payslip — Net pay with a hide button · earnings and deductions · pay date
- `item-list-card` (L3 T/L/F, `ItemListCard`): Item List — Icons · titles · status pill rows
- `calendar-card` (L4 T/L, `CalendarCard`): Calendar — Month switcher · event dots · date selection
- `kanban-mini-card` (L6 L/F, `KanbanMiniCard`): Mini Kanban — Column counters · stacked task cards
- `activity-feed-card` (L7 T/L, `ActivityFeedCard`): Activity Feed — Avatars · action targets · timestamps
- `chat-preview-card` (L10 T/L, `ChatPreviewCard`): Chat Preview — Team message thread · quick reply input
- `onboarding-checklist-card` (L33 T/L/F, `OnboardingChecklistCard`): Onboarding Checklist — Activation progress bar · interactive step checklist and quick actions
- `timesheet-card` (L49 L/F, `TimesheetCard`): Timesheet — Hours per project and day · daily totals and overtime · submit
- `find-time-card` (L50 L/F, `FindTimeCard`): Find a Time — Everyone’s free time overlaid · pick a slot · who is busy
- `workload-card` (L51 L/F, `WorkloadCard`): Workload — Load per person and week · full-capacity line · overload marker
- `nine-box-card` (L52 T/L, `NineBoxCard`): Nine-Box Grid — Performance and potential grid · move people by drag or arrow keys
- `data-table-card` (F1 L/F, `DataTableCard`): Data Table — Full-width table with sorting, search, filters, and column visibility
- `phase-timeline-card` (F3 S/W/F, `PhaseTimelineCard`): Phase Timeline — Horizontal milestone nodes with connecting track
- `gantt-schedule-card` (F7 L/F, `GanttScheduleCard`): Gantt Schedule — Multi-lane timeline bars · assignees
- `shift-roster-card` (F22 F, `ShiftRosterCard`): Shift Roster — Staff · shifts of the week · color and hours per shift

### Cards — Sales & Support
- `support-ticket-card` (W64 S/W/F, `SupportTicketCard`): Support Ticket — Number and subject · priority · response deadline · customer · accept button
- `support-queue-card` (W78 W/T/F, `SupportQueueCard`): Support Queue — People waiting · longest wait · status and time per agent
- `deal-card` (W79 W/L/F, `DealCard`): Deal — Amount and weighted amount · clickable stages and win rate · days in stage
- `account-health-card` (T42 T/L, `AccountHealthCard`): Account Health — Health score · radar chart of the factors · renewal date and amount
- `unit-availability-card` (T43 T/L, `UnitAvailabilityCard`): Unit Availability — Floors and units · for sale, reserved, sold · area and price
- `sales-forecast-card` (L47 T/L/F, `SalesForecastCard`): Sales Forecast — Quota line · closed, committed and possible deals stacked · gap
- `call-analysis-card` (L48 T/L/F, `CallAnalysisCard`): Call Analysis — Talk track and share per speaker · playhead · key moments

### Cards — Controls & Forms
- `quick-entry-card` (S8 S/W, `QuickEntryCard`): Quick Entry — Icon or platform badge · title · count badge · arrow
- `switch-card` (S11 S, `SwitchCard`): Quick Switch — Icon · live Switch toggle
- `slider-control-card` (S19 S/W, `SliderControlCard`): Slider Control — Live value · embedded Slider
- `quick-action-grid-card` (S26 S/W/T, `QuickActionGridCard`): Quick Actions — 4 high-density shortcut buttons
- `hold-action-card` (S36 S/W, `HoldActionCard`): Hold to Confirm — Risky action note · press-and-hold confirmation button
- `brand-color-card` (S40 S/W/T, `BrandColorCard`): Brand Color — Color sample · contrast ratio · color picker
- `app-launcher-card` (W3 S/W/F, `AppLauncherCard`): App Launcher — 8-tile colorful app shortcut grid
- `command-launcher-card` (W13 W/T/L, `CommandLauncherCard`): Command Search — Inline fuzzy command filtering and execution
- `otp-verify-card` (W28 S/W/F, `OtpVerifyCard`): Two-Factor Verify — 6-digit verification code input with live validation
- `file-dropzone-card` (W44 W/L/F, `FileDropzoneCard`): File Dropzone — Drag-and-drop area · format limit note · queued file list
- `palette-strip-card` (W77 S/W/T/L, `PaletteStripCard`): Color Palette — Five color strips · lock and shuffle · click to copy
- `quick-settings-card` (T11 W/T, `QuickSettingsCard`): Quick Settings — Multiple live Switch preference rows
- `photo-adjust-card` (T24 T/L, `PhotoAdjustCard`): Photo Adjustments — Photo preview · exposure, contrast, and saturation · reset
- `keypad-card` (T39 T, `KeypadCard`): Door Keypad — Code dots · number keys · opened and wrong states
- `quick-form-card` (L19 T/L/F, `QuickFormCard`): Quick Form — Lightweight ticket submission with live validation
- `command-palette-bar-card` (F10 F, `CommandPaletteBarCard`): Command Bar — Dark command trigger bar · ⌘K palette dialog

### Cards — AI & Agents
- `ai-token-budget-card` (S27 S/W, `AiTokenBudgetCard`): Token Budget — Radial token usage · cache hit rate · cost
- `ai-agent-status-card` (S28 S, `AiAgentStatusCard`): Agent Status — Model badge · status dot · active subagent count
- `ai-prompt-bar-card` (W25 W/F, `AiPromptBarCard`): AI Prompt Bar — Model selector · reasoning and web-search toggles · quick suggestions
- `ai-approval-card` (W26 W/F, `AiApprovalCard`): Agent Approval — Risk level · command preview · approve/reject buttons
- `ai-voice-card` (W46 W/T/F, `AiVoiceCard`): AI Voice — Animated voice orb and audio bars · state switcher · live captions
- `ai-guardrail-card` (W47 W/T/F, `AiGuardrailCard`): AI Guardrail — Matched policy type · redacted excerpt · allow/block controls
- `ai-clarify-card` (W48 W/T/L/F, `AiClarifyCard`): AI Clarify — Shortcut-enabled option picker · custom follow-up input
- `ai-plan-queue-card` (T14 T/L, `AiPlanQueueCard`): AI Plan & Queue — Stage progress bar · execution steps · pending task queue
- `ai-sources-card` (T15 T/L/F, `AiSourcesCard`): Reference Sources — Matched documents · relevance scores · snippet links
- `ai-memory-card` (T33 T/L, `AiMemoryCard`): AI Memory — Remembered facts with dates · main switch · delete each one
- `ai-assistant-card` (L16 T/L/F, `AiAssistantCard`): AI Assistant — Collapsible streaming reasoning · message stream · live composer
- `ai-trace-inspector-card` (L17 T/L/F, `AiTraceInspectorCard`): AI Trace Inspector — Chain-of-thought steps · retrieval chips · tool inputs and outputs
- `ai-trace-waterfall-card` (L28 L/F, `AiTraceWaterfallCard`): AI Trace Waterfall — Multi-stage span latency waterfall · click to inspect details
- `ai-image-variations-card` (L60 T/L, `AiImageVariationsCard`): Image Variations — Prompt · candidates · refine the one you pick
- `ai-workspace-console-card` (F13 F, `AiWorkspaceConsoleCard`): AI Code Workspace — Changed file tree · code/diff review · terminal output
- `ai-model-eval-card` (F14 F, `AiModelEvalCard`): Model Evaluation — Latency, throughput, and reasoning score table · one-click primary route switch

### Cards — Ops & Topology
- `status-card` (S1 S/W, `StatusCard`): System Status — Label · large status text · status dot
- `signal-strength-card` (S23 S, `SignalStrengthCard`): Signal Strength — SSID · 4-bar signal indicator · latency
- `disk-temp-card` (S24 S, `DiskTempCard`): Hardware Temp — Temperature · vertical thermometer bar · device name
- `ssl-cert-expiry-card` (S37 S/W, `SslCertExpiryCard`): SSL Certificate — Domain · days left · auto-renew status · expiry bar
- `object-detail-card` (W5 S/W/F, `ObjectDetailCard`): Object Details — Icon · title · key-value attributes
- `alert-banner-card` (W8 W/F, `AlertBannerCard`): Alert Banner — Title · description · action button
- `uptime-strip-card` (W11 S/W/F, `UptimeStripCard`): 30-Day Uptime — 30 daily availability bars · hover tooltip
- `server-resource-card` (W16 W/T/F, `ServerResourceCard`): Server Resources — Node name · status · resource usage rings
- `code-deploy-card` (W22 S/W/F, `CodeDeployCard`): Deployment Status — Repository · branch · commit SHA · build duration
- `node-health-chain-card` (W29 W/T/F, `NodeHealthChainCard`): Service Chain — Upstream dependency chain with hop latency
- `webhook-retry-card` (W43 W/F, `WebhookRetryCard`): Webhook Retry — Endpoint URL · backoff retry timeline · error code and retry button
- `api-key-card` (W52 W/F, `ApiKeyCard`): API Key — Masked key reveal · one-click copy · scopes · rotate button
- `on-call-card` (W53 W/F, `OnCallCard`): On-Call Rotation — Primary/backup responder avatars · handoff countdown · page button
- `feature-flag-card` (W66 S/W/F, `FeatureFlagCard`): Feature Flag — Key and environment · on or off · rollout percentage · segments always on
- `disk-partitions-card` (T8 T/L, `DiskPartitionsCard`): Disk Partitions — Per-volume Meters · mount paths
- `server-rack-card` (L8 T/L/F, `ServerRackCard`): Server Rack — Dark rack bay · status LEDs · load bars
- `incident-log-card` (L12 T/L/F, `IncidentLogCard`): Incident Log — Incident IDs · affected services · status badges
- `service-mesh-card` (L18 L/F, `ServiceMeshCard`): Service Mesh — Core KPI strip · compact interactive topology preview
- `json-inspector-card` (L29 L/F, `JsonInspectorCard`): JSON Inspector — Collapsible structured JSON tree · one-click payload copy
- `live-log-card` (L30 L/F, `LiveLogCard`): Live Log Stream — Dark monospace log stream · level filter · pause and clear controls
- `error-group-card` (L40 L/F, `ErrorGroupCard`): Error Groups — Error and source · trend of events · affected users · mark as resolved
- `hierarchy-card` (F2 L/F, `HierarchyCard`): Hierarchy Tree — Root node · branching child node tree
- `service-status-matrix-card` (F6 W/L/F, `ServiceStatusMatrixCard`): Service Status Matrix — Per-service uptime strips and status pills
- `release-changelog-card` (F8 W/T/F, `ReleaseChangelogCard`): Release Changelog — 3-column release cards · highlight lists
- `topology-map-card` (F15 F, `TopologyMapCard`): Network Topology — Live traffic edges · upstream/downstream path trace · zoom toolbar
- `split-compare-card` (F16 F, `SplitCompareCard`): Split Compare — Side-by-side canary configuration and metric comparison with draggable divider
- `pipeline-run-card` (F21 L/F, `PipelineRunCard`): CI/CD Pipeline — Multi-stage build and deploy chain · durations, statuses, and retry action

### Cards — Finance & Markets
- `quote-card` (S34 S/W, `QuoteCard`): Market Quote — Ticker/pair · change pill · last price · intraday sparkline · high/low
- `market-sentiment-card` (S35 S, `MarketSentimentCard`): Market Sentiment — Sentiment pill · 4-segment arc gauge with needle · prior day/week delta
- `savings-goal-card` (S38 S/W, `SavingsGoalCard`): Savings Goal — Saved amount · target percentage · progress bar · monthly contribution
- `portfolio-summary-card` (W36 W/L/F, `PortfolioSummaryCard`): Portfolio Summary — Total equity · PnL pill and return rate · timeframe switcher · NAV area chart
- `sector-heatmap-card` (W37 W/T/L/F, `SectorHeatmapCard`): Sector Heatmap — Trend legend bar · sector grid tiles · name and percentage change
- `currency-converter-card` (W38 W/T/F, `CurrencyConverterCard`): Currency Converter — Amount input · source/target currency selects · swap button · converted output
- `bank-card-card` (W39 S/W, `BankCardCard`): Bank Card — Bank and network · chip · masked number with reveal toggle · available balance
- `swipe-transfer-card` (W57 S/W, `SwipeTransferCard`): Transfer Confirmation — Recipient and account · amount · slide to confirm
- `loan-repayment-card` (W67 S/W/F, `LoanRepaymentCard`): Loan Repayment — Principal left · installments paid · next payment · repay early
- `receivables-aging-card` (W80 W/L/F, `ReceivablesAgingCard`): Receivables Aging — Amount per age band · customers who owe · reminder button
- `market-movers-card` (T19 T/L, `MarketMoversCard`): Market Movers — List switcher · ranked rows with ticker, price, and percent change
- `order-book-card` (T20 T/L, `OrderBookCard`): Order Book — 5 ask depth levels · last price and spread · 5 bid depth levels
- `transaction-list-card` (T21 T/L, `TransactionListCard`): Transactions — Type icon · title/memo · signed amount · timestamp
- `split-bill-card` (T31 T/L, `SplitBillCard`): Split Bill — Total and received · amount per person · payment status · remind button
- `candlestick-chart-card` (L21 T/L/F, `CandlestickChartCard`): Candlestick Chart — Timeframe switcher · OHLC candles + MA5 + volume bars · hover crosshair
- `asset-allocation-card` (L22 T/L, `AssetAllocationCard`): Asset Allocation — Donut chart with center total · legend rows with weight, value, and delta
- `watchlist-card` (L23 T/L/F, `WatchlistCard`): Watchlist — Group switcher · sparklines · last price · percent change · star toggle
- `trade-ticket-card` (L24 T/L, `TradeTicketCard`): Trade Ticket — Buy/sell toggle · order type · stepped quantity · position presets · fee summary
- `pnl-calendar-card` (L31 T/L, `PnlCalendarCard`): PnL Calendar — Monthly daily profit/loss heatmap · win rate and net monthly return
- `holdings-card` (L32 T/L/F, `HoldingsCard`): Holdings — Share quantity · cost vs market price · unrealized PnL · weight bars
- `invoice-match-card` (L53 L/F, `InvoiceMatchCard`): Invoice Match — Order, receipt and invoice line by line · mismatches · amount to pay
- `receipt-scan-card` (L54 L/F, `ReceiptScanCard`): Receipt Scan — Document and fields linked both ways · fields to check · editable
- `mortgage-calculator-card` (L55 T/L/F, `MortgageCalculatorCard`): Mortgage Calculator — Amount, term and rate sliders · monthly payment · principal and interest per year
- `stock-screener-card` (F18 F, `StockScreenerCard`): Stock Screener — Search + sector filter · multi-metric columns · 7-day sparklines · pagination
- `ticker-tape-card` (F19 F, `TickerTapeCard`): Ticker Tape — Live label pill + status dot · continuous marquee quote strip

### Cards — Social & Creator
- `social-follower-card` (S29 S, `SocialFollowerCard`): Followers — Platform preset · follower count · growth pill · follow button
- `social-status-card` (S30 S, `SocialStatusCard`): Social Status — Platform badge · status dot · current activity
- `social-qr-card` (S31 S/T, `SocialQrCard`): QR Contact — Brand badge · adaptive dot QR code · one-click handle copy
- `social-support-card` (S32 S/W, `SocialSupportCard`): Creator Support — Supporter avatars · goal progress bar · tiered tip options
- `social-community-invite-card` (S33 S/W, `SocialCommunityInviteCard`): Community Invite — Online status dot · member avatars · one-click join button
- `profile-card` (W12 W/T/F, `ProfileCard`): Profile Bio — Verified avatar · bio/role · follow/share actions or 3-column stats
- `social-platform-row-card` (W30 W/T/F, `SocialPlatformRowCard`): Platform Followers — Total audience · 4-platform follower counts and growth rates
- `social-post-highlight-card` (W31 W/T/F, `SocialPostHighlightCard`): Pinned Post — Account handle · pinned post body · interactive like and engagement counts
- `social-newsletter-card` (W32 S/W/F, `SocialNewsletterCard`): Newsletter Signup — Reader avatars · latest issue · pill email input and subscribe button
- `social-video-drop-card` (W33 W/T/F, `SocialVideoDropCard`): Latest Video — Pastel thumbnail · subscribe and watch-later controls · view metrics
- `social-github-contrib-card` (W34 W/L/F, `SocialGithubContribCard`): GitHub Contributions — 7×18 contribution heatmap · streak · language bar and follow button
- `social-app-download-card` (W35 S/W/F, `SocialAppDownloadCard`): App Download — App icon · star rating · interactive install/download button
- `live-stream-card` (W68 S/W/L/F, `LiveStreamCard`): Live Stream — Time on air · current viewers · viewer trend · likes and sales
- `social-links-stack-card` (T16 T/L, `SocialLinksStackCard`): Link Stack — Avatar header · stacked pill links · social icon footer
- `social-presence-list-card` (T17 T/L, `SocialPresenceListCard`): Multi-Platform Presence — Overall availability status · live platform activity and follower rows
- `social-milestone-feed-card` (T18 T/L, `SocialMilestoneFeedCard`): Follower Milestones — Cross-platform achievement timeline · platform icons and stat pills
- `story-card` (T35 T/L, `StoryCard`): Story — Full-bleed picture · segmented progress · moves on by itself
- `gallery-showcase-card` (L11 T/L/F, `GalleryShowcaseCard`): Gallery Showcase — 2×2 media tiles or interactive portfolio gallery
- `social-audience-trend-card` (L20 T/L/F, `SocialAudienceTrendCard`): Audience Trend — Platform segmented switcher · area trend · engagement rate and daily net gain
- `social-hub-banner-card` (F17 F, `SocialHubBannerCard`): Social Hub Banner — Creator profile · total followers · 4-column platform grid · featured bar

### Cards — Life & Smart Home
- `countdown-card` (S10 S/W, `CountdownCard`): Countdown — Event name · days remaining · progress blocks
- `clock-card` (S13 S, `ClockCard`): World Clock — City · live time · date
- `weather-card` (S14 S, `WeatherCard`): Weather — City · temperature · feels-like and humidity
- `battery-card` (S15 S/W, `BatteryCard`): Battery Level — Device · 5-cell charge bar · remaining runtime
- `temperature-card` (S16 S, `TemperatureCard`): Thermostat — Room · interactive +/- temperature controls
- `streak-card` (S17 S/W, `StreakCard`): Daily Streak — Day count · 7-day completion dots
- `mini-calendar-day-card` (S20 S, `MiniCalendarDayCard`): Today Date — Month pill · oversized day number · event count
- `air-quality-card` (S41 S/W, `AirQualityCard`): Air Quality — Location · AQI and level · six-level scale · pollutant readings
- `moon-phase-card` (S49 S/W/T/L, `MoonPhaseCard`): Moon Phase — Moon shape · phase name · moonrise and moonset
- `wind-compass-card` (S50 S/T, `WindCompassCard`): Wind Compass — Compass · wind direction and speed · gusts
- `media-player-card` (W10 S/W/T, `MediaPlayerCard`): Media Player — Cover art · play/pause/skip · scrubber bar · compact S mode
- `weather-forecast-card` (W15 W/T/F, `WeatherForecastCard`): 5-Day Forecast — 5-day high/low temperatures and precipitation chance
- `pomodoro-card` (W18 S/W, `PomodoroCard`): Pomodoro Timer — Live countdown timer · start/reset controls
- `quick-note-card` (W19 S/W/T/L, `QuickNoteCard`): Quick Note — Editable note area · character count
- `device-control-strip-card` (W20 W/T/F, `DeviceControlStripCard`): Device Switches — 3 toggleable smart device switches
- `power-flow-card` (W40 W/L/F, `PowerFlowCard`): Energy Flow — Solar, battery, grid, and load nodes with animated power flow dots
- `sun-path-card` (W74 S/W, `SunPathCard`): Sunrise and Sunset — Day length · path of the sun · sunrise and sunset times
- `utility-tiers-card` (W84 W/L/F, `UtilityTiersCard`): Utility Tiers — Usage this year · stepped price chart · left until next tier · cost
- `habit-tracker-card` (T10 T/L, `HabitTrackerCard`): Habit Tracker — Multiple habits × 7-day pill completion grid
- `event-ticket-card` (T23 W/T, `EventTicketCard`): Event Ticket — Event and venue · date and seat · entry QR code
- `recipe-card` (T38 T/L, `RecipeCard`): Recipe — Picture · servings that scale amounts · ingredients
- `floor-plan-sensor-card` (L9 T/L/F, `FloorPlanSensorCard`): Room Sensors — 4-room temperature, humidity, and lighting status
- `camera-feed-card` (L42 W/T/L, `CameraFeedCard`): Camera Feed — Live picture · pan and tilt pad · zoom

### Cards — Health & Fitness
- `health-pulse-card` (S21 S/W, `HealthPulseCard`): Heart Rate — Large BPM value · ECG sparkline
- `water-intake-card` (S22 S, `WaterIntakeCard`): Water Intake — Cup count · interactive +1 increment
- `medication-card` (S42 S/W, `MedicationCard`): Medication Reminder — Medicine and dosage · doses of the day · take button
- `blood-pressure-card` (S43 S/W, `BloodPressureCard`): Blood Pressure — Systolic and diastolic · normal range scale · pulse and time
- `mood-card` (S51 S/W, `MoodCard`): Mood — Face · mood slider · color that follows the mood
- `sleep-stages-card` (W58 S/W/L/F, `SleepStagesCard`): Sleep Stages — Time asleep · awake, REM, light, and deep stages over the night
- `scoreboard-card` (W72 S/W/F, `ScoreboardCard`): Scoreboard — Score of both teams · match clock · goals
- `nutrition-card` (T25 T/L, `NutritionCard`): Nutrition — Calories left · protein, carbs, and fat · meals of the day
- `lab-results-card` (T48 T/L, `LabResultsCard`): Lab Results — Tests and values · position in the reference range · high and low
- `pain-map-card` (T49 T/L, `PainMapCard`): Pain Map — Front and back body figure · tap an area · pain level
- `run-splits-card` (L36 T/L, `RunSplitsCard`): Run Splits — Distance, time, pace, and heart rate · pace bar per kilometer
- `year-pixels-card` (L45 L/F, `YearPixelsCard`): Year in Pixels — One pixel per day · year picker · filter by level
- `tournament-bracket-card` (F24 F, `TournamentBracketCard`): Tournament Bracket — Matches and scores by round · lines to the next round · champion

### Cards — Learning
- `reading-progress-card` (S44 S/W, `ReadingProgressCard`): Reading Progress — Cover · title and author · page progress · time left
- `flashcard-card` (S45 S/W, `FlashcardCard`): Flashcard — Word and pronunciation · reveal meaning · known or not
- `course-progress-card` (W59 S/W/F, `CourseProgressCard`): Course Progress — Course and current chapter · progress per chapter · continue button
- `pronunciation-card` (W83 W/T/F, `PronunciationCard`): Pronunciation — Score per word · phonetics and tip · listen and retry
- `quiz-card` (T26 T/L, `QuizCard`): Quiz — Question progress · options with right or wrong · score
- `grading-rubric-card` (T50 T/L, `GradingRubricCard`): Grading Rubric — Student and assignment · points per criterion · total

### Cards — Travel & Transport
- `parking-card` (S46 S/W, `ParkingCard`): Parking — Space and car park · time parked · fee · pay button
- `flight-route-card` (W14 S/W/F, `FlightRouteCard`): Flight Route — Airport codes · dashed flight path · gate info
- `hotel-stay-card` (W60 W/F, `HotelStayCard`): Hotel Stay — Hotel and address · check-in and check-out · room type · directions and call
- `ride-trip-card` (W61 S/W/F, `RideTripCard`): Ride Trip — Status and arrival · car position · driver and plate · contact buttons
- `ev-charging-card` (W62 S/W/F, `EvChargingCard`): EV Charging — Battery level and time left · target level · power, energy, and cost · stop button
- `postcard-card` (W73 W/L, `PostcardCard`): Postcard — Picture · stamp and postmark · message · address
- `transit-board-card` (T27 T/L, `TransitBoardCard`): Transit Board — Stop · lines and directions · minutes to arrival · next departure
- `destination-card` (T34 S/W/T/L, `DestinationCard`): Destination — Full-bleed picture · place and region · price · save
- `route-options-card` (T51 T/L, `RouteOptionsCard`): Route Options — Start and end · legs of each option · fare · go
- `trip-itinerary-card` (L37 T/L, `TripItineraryCard`): Trip Itinerary — Trip and dates · one tab per day · times, places, and transport
- `seat-map-card` (L39 L, `SeatMapCard`): Seat Map — Show and time · seat map · selected seats · confirm with price
- `vehicle-status-card` (L58 T/L, `VehicleStatusCard`): Vehicle Status — Top view with tire pressure · doors · range · lock
- `departure-board-card` (F23 F, `DepartureBoardCard`): Departure Board — Time and flight · destination · gate · remark

### Cards — Commerce & Billing
- `budget-meter-card` (W17 S/W/F, `BudgetMeterCard`): Budget Meter — Threshold-aware semantic Meter · category tags
- `forecast-alert-card` (W42 W/L/F, `ForecastAlertCard`): Quota Forecast Alert — Usage summary · alert pill · dashed forecast curve and quota threshold line
- `subscription-plan-card` (W49 S/W/F, `SubscriptionPlanCard`): Current Plan — Plan tier · renewal date · seat usage bar · upgrade action
- `order-tracking-card` (W50 W/T/F, `OrderTrackingCard`): Order Tracking — Order ID · carrier · horizontal milestone track · ETA
- `member-code-card` (W56 S/W, `MemberCodeCard`): Membership Barcode — Brand and level · points · barcode
- `coupon-card` (W63 S/W, `CouponCard`): Coupon — Amount and condition · scope · expiry date · claim button
- `stamp-reward-card` (W71 S/W, `StampRewardCard`): Stamp Card — Shop · stamps · how many are left for the reward
- `invoice-history-card` (T22 T/L/F, `InvoiceHistoryCard`): Invoice History — Billing period · amount · payment status pill · invoice download
- `product-card` (T28 W/T/L, `ProductCard`): Product — Picture · color options · price and rating · favorite · add to cart
- `cart-summary-card` (T29 T/L, `CartSummaryCard`): Cart Summary — Products and quantities · shipping · total · checkout button
- `review-summary-card` (T30 W/T/L, `ReviewSummaryCard`): Review Summary — Average score · distribution of five ratings · frequent keywords
- `receipt-card` (T37 T, `ReceiptCard`): Receipt — Store · items · total and payment · barcode
- `floor-directory-card` (T41 T/L, `FloorDirectoryCard`): Floor Directory — Building section · shops · lift position
- `queue-number-card` (T45 W/T, `QueueNumberCard`): Queue Number — Your number · now serving · people ahead · expected wait
- `delivery-slots-card` (T46 T/L, `DeliverySlotsCard`): Delivery Slots — Days · time slots and fees · full slots · confirm
- `stock-level-card` (L38 T/L/F, `StockLevelCard`): Stock Levels — Products and stock · safety stock marker · days of cover · reorder button
- `prize-wheel-card` (L43 T/L, `PrizeWheelCard`): Prize Wheel — Wheel of prizes · spins left · result
- `return-request-card` (L56 T/L, `ReturnRequestCard`): Return Request — Pick items and quantity · reason · refund amount
- `table-map-card` (L57 T/L, `TableMapCard`): Table Map — Tables and seats · time seated · tables to clear
- `pricing-plans-card` (F5 L/F, `PricingPlansCard`): Pricing Plans — 3-column plan comparison · highlighted recommended tier
- `menu-board-card` (F26 F, `MenuBoardCard`): Menu Board — Restaurant · dishes by section · prices · spicy and vegetarian marks

### Cards — Media & Reading
- `vinyl-card` (S48 S/W/T, `VinylCard`): Vinyl Record — Record label cover · track and artist · spins while playing
- `type-specimen-card` (S52 S/W/T/L, `TypeSpecimenCard`): Type Specimen — Large letters · typeface name · weights
- `book-quote-card` (W69 W/T/F, `BookQuoteCard`): Book Quote — Quote with a highlight · book and author · copy and like
- `voice-memo-card` (W70 S/W/F, `VoiceMemoCard`): Voice Memo — Draggable waveform · playback position · length
- `lyrics-card` (T36 W/T/L, `LyricsCard`): Lyrics — Lyrics lit line by line · track · play button
- `reading-stack-card` (T40 T/L, `ReadingStackCard`): Reading Stack — Pile of articles · swipe to keep or skip · progress
- `photo-carousel-card` (L41 S/W/T/L, `PhotoCarouselCard`): Photo Carousel — Edge-to-edge pictures · album name · click to enlarge
- `step-sequencer-card` (F25 F, `StepSequencerCard`): Step Sequencer — Tracks · 16 steps · tempo · playback

### Cards — Warehousing & Manufacturing
- `truck-load-card` (W75 W/F, `TruckLoadCard`): Truck Load — Plate and dock · pallet spaces · pallets per stop
- `asset-label-card` (W76 S/W, `AssetLabelCard`): Asset Label — Part number · Data Matrix code · fields · warning stripe
- `equipment-effectiveness-card` (W81 W/T/F, `EquipmentEffectivenessCard`): Equipment Effectiveness — OEE · losses in availability, performance and quality · target
- `control-chart-card` (W82 W/L/F, `ControlChartCard`): Control Chart — Measurements · control limits · points out of limits
- `receiving-scan-card` (T47 T/L, `ReceivingScanCard`): Receiving Scan — Scan field · expected and received · over and short
- `warehouse-map-card` (L46 L/F, `WarehouseMapCard`): Warehouse Map — Shelves from above · how full each bin is · docks

## 4. UI Components (144)

### UI — Layout
- `tile` (`Tile`): Container for all cards with 15 tones and 5 grid sizes and a hairline border.
- `grid` (`Grid`): 4-column card grid (2 columns on tablet, 1 on mobile) with automatic dense packing.
- `separator` (`Separator`): Horizontal or vertical dividing line.
- `aspect-ratio` (`AspectRatio`): Container with a fixed width-to-height ratio for images, video, or maps.
- `scroll-area` (`ScrollArea`): Scrollable container with custom-styled scrollbars.
- `resizable` (`Resizable`): Split-pane layout with draggable resize handles.
- `overflow-list` (`OverflowList`): Single row that folds the items that do not fit into a +N button.
- `direction-provider` (`DirectionProvider`): Sets left-to-right (LTR) or right-to-left (RTL) reading direction.

### UI — Buttons & Actions
- `button` (`Button`): Pill-shaped button in 7 variants with ButtonGroup composition.
- `copy-button` (`CopyButton`): Button that copies text and shows whether the copy worked.
- `theme-toggle` (`ThemeToggle`): Control for switching between light, dark, and system themes.
- `toggle` (`Toggle`): Two-state pressable button for actions like bold, favorite, or pin.
- `toggle-group` (`ToggleGroup`): Group of toggle buttons supporting single or multiple selection.
- `toolbar` (`Toolbar`): Horizontal bar of buttons, groups, and separators.
- `action-bar` (`ActionBar`): Floating or inline bulk-action bar shown on multi-selection.
- `hold-button` (`HoldButton`): Press-and-hold confirmation button to guard destructive actions.
- `swipe-to-confirm` (`SwipeToConfirm`): Track whose thumb must be dragged to the end to run an action.

### UI — Labels & Icons
- `avatar` (`Avatar`): User avatar and avatar group with text fallback on image load failure.
- `hue-tag` (`HueTag`): Compact tag in 9 pastel hues.
- `status-pill` (`StatusPill`): Pill badge for 5 semantic states: normal, warning, error, info, and disabled.
- `status-dot` (`StatusDot`): Indicator dot for online or alert states, with optional pulse animation.
- `count-badge` (`CountBadge`): Compact badge for displaying numeric counts.
- `kbd` (`Kbd`): A label for keys and key combinations. Bind shortcuts in your app.
- `item-icon` (`ItemIcon`): Tinted icon badge for list rows and inline headings.
- `feature-icon` (`FeatureIcon`): Glaze icon container for primary card visuals and feature entries.

### UI — Inputs & Forms
- `input` (`Input`): Single-line text input with optional leading and trailing addons.
- `textarea` (`Textarea`): Multi-line text input field.
- `field` (`Field`): Composes a label, control, description, and validation message.
- `fieldset` (`FieldSet`): Grouped form fields with a shared legend.
- `form` (`Form`): Form wrapper built on TanStack Form with validation and error feedback.
- `number-field` (`NumberField`): Numeric input with increment/decrement controls, bounds, and unit labels.
- `password-field` (`PasswordField`): Password input with a show / hide button.
- `otp-field` (`OTPField`): Segmented verification code input with paste support.
- `phone-field` (`PhoneField`): Phone number with a searchable country picker, grouped as you type.
- `credit-card-field` (`CreditCardField`): Card number, expiry, and security code, with the network detected.
- `iban-field` (`IbanField`): International bank account number in groups of four, checked for typos.
- `slider` (`Slider`): Single-value or range slider control.
- `scrub-slider` (`ScrubSlider`): Row that is a slider end to end, with a number you can also type.
- `file-upload` (`FileUpload`): File uploader with drag-and-drop, type/size validation, and progress list.
- `inline-edit` (`InlineEdit`): Click or press Enter to edit text in place without layout shift.
- `questionnaire` (`Questionnaire`): Form that asks one question at a time, with single choice, multiple choice, and free text answers.

### UI — Selection
- `checkbox` (`Checkbox`): Checkbox control with indeterminate state support.
- `checkbox-group` (`CheckboxGroup`): Group of checkboxes with select-all support.
- `radio` (`Radio`): Radio option used inside a RadioGroup.
- `radio-group` (`RadioGroup`): Group of mutually exclusive radio options.
- `switch` (`Switch`): Toggle switch with customizable accent hues.
- `segmented-control` (`SegmentedControl`): Pill-shaped switcher for selecting one option from a small set.
- `select` (`Select`): Dropdown select control with option groups and search.
- `combobox` (`Combobox`): Searchable dropdown select supporting single and multiple values.
- `autocomplete` (`Autocomplete`): Text input that shows matching suggestions as you type.
- `listbox` (`Listbox`): Always-visible option list for single or multiple selection.
- `rating` (`Rating`): Star rating control supporting full stars, half stars, read-only mode, and keyboard navigation.
- `color-swatch` (`ColorSwatch`): Compact circular color picker preconfigured with 9 pastel hues.
- `color-picker` (`ColorPicker`): Picks any color by eye or by typing HEX, RGB, HSL, or OKLCH.
- `emoji-picker` (`EmojiPicker`): Emoji panel with search, categories, and skin tones.

### UI — Date & Time
- `calendar` (`Calendar`): Date calendar supporting single, multiple, and range selection.
- `date-picker` (`DatePicker`): Picks a day or a range of days, in a popup or on the page.
- `week-picker` (`WeekPicker`): Picks a whole week or several in a row.
- `month-picker` (`MonthPicker`): Picks a month or a range of months.
- `quarter-picker` (`QuarterPicker`): Picks a quarter or a range of quarters.
- `year-picker` (`YearPicker`): Picks a year or a range of years.
- `time-field` (`TimeField`): Time of day typed one part at a time: hour, minute, and optional seconds.

### UI — Navigation & Menus
- `tabs` (`Tabs`): Tabbed interface for switching between content views.
- `breadcrumb` (`Breadcrumb`): Navigation trail showing the current page hierarchy.
- `pagination` (`Pagination`): Standalone pill pagination with first, last, and ellipsis truncation.
- `stepper` (`Stepper`): Horizontal or vertical step flow with summaries for completed steps.
- `navigation-menu` (`NavigationMenu`): Site navigation bar with expandable dropdown panels.
- `sidebar` (`Sidebar`): Application sidebar that collapses to an icon rail on desktop and a drawer on mobile.
- `menu` (`Menu`): Dropdown menu triggered by a button, with optional search.
- `context-menu` (`ContextMenu`): Menu opened by right-clicking a target area.
- `menubar` (`Menubar`): Desktop-style top menu bar.
- `command` (`Command`): A palette for finding pages and running commands.
- `trigger-menu` (`TriggerMenu`): Suggestions at the caret, opened by typing a character such as @ or /.

### UI — Overlays
- `tooltip` (`Tooltip`): Brief label displayed on hover or focus.
- `popover` (`Popover`): Floating panel triggered on click for forms and quick actions.
- `preview-card` (`PreviewCard`): Hover-triggered preview card for links.
- `dialog` (`Dialog`): Centered modal dialog.
- `alert-dialog` (`AlertDialog`): Confirmation dialog for irreversible actions; backdrop clicks do not dismiss it.
- `drawer` (`Drawer`): Slide-out panel anchored to a viewport edge.
- `lightbox` (`Lightbox`): Full-screen image viewer opened from thumbnails, with zoom and gallery navigation.
- `floating-panel` (`FloatingPanel`): Window that can be dragged, resized, and folded while the page stays usable.

### UI — Feedback
- `alert` (`Alert`): Inline status banner supporting 5 semantic states and action buttons.
- `toast` (`Toast`): Corner notification overlay with automatic stacking.
- `progress` (`Progress`): Linear, circular, and segmented progress indicators.
- `meter` (`Meter`): Usage and quota gauge that shifts color automatically at thresholds.
- `skeleton` (`Skeleton`): Loading placeholder block that adapts to the surrounding card tone.
- `empty-state` (`EmptyState`): Placeholder view with prompt and actions for empty lists, tables, or chats.
- `confetti` (`Confetti`): Throws confetti when something is worth celebrating.

### UI — Data Display
- `table` (`Table`): Base table with three row densities and optional sticky header.
- `data-table` (`DataTable`): Data table built on TanStack Table with sorting, search, filters, selection, and pagination.
- `key-value-list` (`KeyValueList`): Key-value property list with copy and masked secrets that can load on demand.
- `tree-view` (`TreeView`): Hierarchical tree with expand/collapse, indent guides, and checkboxes.
- `sortable-list` (`SortableList`): Reorder a list by dragging, choosing a position or using the keyboard.
- `timeline` (`Timeline`): Vertical chronological event list.
- `accordion` (`Accordion`): Stack of collapsible content panels.
- `collapsible` (`Collapsible`): Single expandable and collapsible content section.
- `carousel` (`Carousel`): Horizontal or vertical set of slides to swipe through, built on Embla.
- `rolling-number` (`RollingNumber`): Tabular numeric display that smoothly animates value transitions.
- `json-viewer` (`JsonViewer`): Structured JSON viewer with syntax coloring, collapse counts, and JSONPath copy.
- `qr-code` (`QrCode`): Vector QR code with a choice of shape, color, and logo.
- `barcode` (`Barcode`): One-dimensional barcode in Code 128, EAN-13, and other formats.
- `matrix-code` (`MatrixCode`): Data Matrix, Aztec, and PDF417 codes.

### UI — Charts & DataViz
- `chart` (`Chart`): Building blocks for your own Recharts charts: container, tooltip, legend, bands and markers, range slider, drag to zoom, and pattern fills.
- `line-chart` (`LineChart`): Line chart with forecast dashes, bands and markers, error bars, a range slider, drag to zoom, and synced charts.
- `area-chart` (`AreaChart`): Area chart with stacking, streams, value ranges, colors by sign, a range slider, drag to zoom, and synced charts.
- `bar-chart` (`BarChart`): Vertical and horizontal bars with grouping, stacking, negative values, floating bars, error bars, a range slider, and drag to zoom.
- `composed-chart` (`ComposedChart`): Bars, lines, areas, and points in one chart, with dual Y axes, forecast ranges, a range slider, and drag to zoom.
- `pie-chart` (`PieChart`): Pie and donut chart with two rings, half circles, slice labels, and click to select.
- `radial-chart` (`RadialChart`): Multi-ring radial progress chart and semi-circular gauge.
- `radar-chart` (`RadarChart`): Radar chart for comparing multi-dimensional series.
- `scatter-chart` (`ScatterChart`): Scatter plot and bubble chart with fitted lines, point names, error bars, quadrants, and log axes.
- `spark-chart` (`SparkChart`): Axis-free sparkline chart designed to sit inside cards.
- `bullet-chart` (`BulletChart`): Bullet chart with three qualitative ranges and a target marker for SLOs and quotas.
- `waterfall-chart` (`WaterfallChart`): Waterfall bridge chart with cumulative totals colored by trend direction.
- `candlestick-chart` (`CandlestickChart`): Open-high-low-close candles with optional volume, moving averages, price lines, and a range slider.
- `funnel-chart` (`FunnelChart`): Stage conversion funnel with step-to-step conversion rates.
- `heatmap-chart` (`HeatmapChart`): 2D grid density and activity heatmap with cell tooltips.
- `treemap-chart` (`TreemapChart`): Proportional area treemap for cost, storage, and sector breakdown.
- `sunburst-chart` (`SunburstChart`): Rings of nested categories; each ring outward splits the segments of the ring before it.
- `sankey-chart` (`SankeyChart`): Sankey diagram visualizing node flows and proportional band widths.
- `globe` (`Globe`): Dotted globe to spin, with places and routes marked on it.

### UI — AI Elements
- `ai-conversation` (`AiConversation`): Chat message list, bubbles, citations, and queued follow-up prompts.
- `ai-prompt-input` (`AiPromptInput`): AI prompt composer with attachments, connector bar, send, and stop controls.
- `ai-suggestions` (`AiSuggestions`): Quick prompt suggestion chips and pending task queue.
- `ai-voice` (`AiVoice`): Five-state voice orb, live audio level bars, and speech captions.
- `ai-reasoning` (`AiReasoning`): Collapsible AI reasoning panel with live timer and skip-to-answer action.
- `ai-chain-of-thought` (`AiChainOfThought`): Timeline view for multi-step AI retrieval and analysis.
- `ai-plan` (`AiPlan`): Task breakdown and execution progress generated by an AI agent.
- `ai-tool-call` (`AiToolCall`): Displays a tool invocation’s status, structured arguments, and output.
- `ai-confirmation` (`AiConfirmation`): Human-in-the-loop approval prompt before an agent runs sensitive actions.
- `ai-clarifying-question` (`AiClarifyingQuestion`): Follow-up prompt with quick options and custom input that collapses to a summary after answering.
- `ai-sources` (`AiSources`): Reference source list and inline citation badges for AI answers.
- `ai-code-block` (`AiCodeBlock`): Code block with diff highlighting and terminal output for AI responses.
- `ai-artifact` (`AiArtifact`): Preview pane and checkpoints for AI-generated artifacts.
- `ai-diff-review` (`AiDiffReview`): Review and accept or reject AI-generated code patches hunk by hunk.
- `ai-context-meter` (`AiContextMeter`): Context window token meter and model selector.
- `ai-trace-waterfall` (`AiTraceWaterfall`): Waterfall timeline showing multi-agent and tool span durations and costs.
- `ai-guardrail` (`AiGuardrail`): Policy block alert, prompt injection warning, and monospace PII redaction.

### UI — Topology & Architecture
- `topology-canvas` (`TopologyCanvas`): Zoomable, pannable topology canvas with automatic layout and upstream/downstream highlighting.
- `topology-node` (`TopologyNode`): Architecture node for servers, databases, and network devices.
- `topology-group` (`TopologyGroup`): Grouping container for nodes such as VPCs, availability zones, and racks.
- `topology-edge` (`TopologyEdge`): Connection line between nodes with directional arrows, status styling, and animated traffic flow.
- `topology-controls` (`TopologyControls`): Toolbar, legend, and minimap controls for the topology canvas.
- `topology-inspector` (`TopologyInspector`): Detail panel opened when inspecting a selected node, group, or edge.
