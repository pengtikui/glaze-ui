# Glaze Component Selection Guide & Keyboard Contract

> Top-down asset routing (Pages -> Blocks -> Cards -> UI), anti-reinvention checklist, decision tables for similar components, and runtime keyboard/reduced-motion contracts.

## Top-Down Lookup Protocol (Check Before Coding)

Glaze ships **31 Pages**, **70 Blocks**, **210 Cards**, and **144 UI Components**. Always check [/llms/catalog-compact.md](/llms/catalog-compact.md) in this order before writing custom markup:

1. **Full Page?** Check the 31 Pages first for reference layouts, navigation shells, and palette recipes.
2. **Business Section / Workflow?** Check the 70 Blocks (auth, KPI overview, CRUD table + drawer, billing, RBAC, audit log, approvals, Kanban, AI workbench, trading desk, checkout, etc.).
3. **Bento Card / Widget?** Check the 210 Cards (S/W/T/L/F). Install the matching card with `npx shadcn@latest add @glaze/<slug>` instead of rebuilding `<Tile>` interiors from scratch.
4. **Custom Composition?** Only when no Block or Card fits, compose `<Tile>` + atomic UI components from the 144 UI primitives.

## Intent-to-Asset Routing (Start Here)

| User Requirement / Intent | Check Block First | Check Card Next | Atomic UI Fallback |
| --- | --- | --- | --- |
| Sign-in, OTP, Passkey, onboarding | `auth-login-block`, `auth-onboarding-wizard-block`, `auth-security-recovery-block` | `otp-verify-card` | `form`, `input`, `password-field`, `otp-field`, `questionnaire`, `stepper` |
| Dashboard KPIs & metrics | `dashboard-kpi-overview-block`, `analytics-growth-block` | `metric-card`, `spark-metric-card`, `multi-metric-card`, `hero-metric-card`, `compare-card`, `globe-visitors-card` | `tile`, `rolling-number`, `spark-chart`, `date-picker`, `globe` |
| CRUD admin table + drawer | `data-management-block`, `audit-log-block`, `csv-import-block` | `data-table-card` | `data-table`, `drawer`, `dialog`, `action-bar` |
| Billing, pricing, subscription, checkout | `pricing-comparison-block`, `billing-usage-block`, `commerce-checkout-flow-block` | `subscription-plan-card`, `budget-meter-card`, `forecast-alert-card`, `invoice-summary-card` | `credit-card-field`, `phone-field`, `qr-code`, `meter`, `progress`, `tabs`, `table` |
| Order fulfillment & catalog | `commerce-order-fulfillment-block`, `commerce-product-catalog-block` | `order-tracking-card`, `member-code-card` | `stepper`, `data-table`, `barcode`, `matrix-code`, `inline-edit`, `drawer`, `carousel`, `lightbox` |
| Approvals, polls, onboarding, reviews | `workspace-approval-center-block`, `workspace-onboarding-hub-block`, `workspace-review-comments-block` | `approval-request-card`, `poll-card`, `nps-score-card`, `checklist-card` | `drawer`, `checkbox`, `questionnaire`, `trigger-menu`, `action-bar`, `status-pill`, `confetti` |
| Project Kanban, Gantt chart, backlog, roadmap, schedule | `gantt-block`, `kanban-board-block`, `sortable-list-block`, `workspace-roadmap-block`, `schedule-assign-block`, `calendar-booking-block` | `kanban-mini-card`, `gantt-schedule-card`, `phase-timeline-card`, `schedule-agenda-card`, `calendar-card` | `sortable-list`, `calendar`, `date-picker`, `week-picker`, `month-picker`, `time-field`, `timeline`, `stepper` |
| Settings, team RBAC, API keys, integrations | `settings-account-block`, `team-members-block`, `roles-permissions-block`, `settings-api-webhooks-block`, `settings-integrations-block` | `api-key-card`, `webhook-retry-card`, `members-card`, `quick-settings-card`, `brand-color-card` | `switch`, `phone-field`, `color-picker`, `qr-code`, `key-value-list`, `copy-button`, `action-bar` |
| AI chat, agent ops, RAG, eval, playground | `ai-chat-workbench-block`, `ai-agent-ops-block`, `ai-knowledge-rag-block`, `ai-eval-guardrail-block`, `ai-prompt-playground-block` | `ai-prompt-bar-card`, `ai-approval-card`, `ai-token-budget-card`, `ai-agent-status-card`, `ai-voice-card`, `ai-guardrail-card`, `ai-clarify-card`, `ai-plan-queue-card`, `ai-sources-card` | `ai-conversation`, `ai-prompt-input`, `ai-reasoning`, `ai-chain-of-thought`, `ai-tool-call`, `ai-trace-waterfall`, `ai-diff-review`, `ai-artifact`, `scrub-slider` |
| DevOps, CI/CD, on-call, logs, topology | `devops-release-gate-block`, `ops-incident-command-block`, `ops-cicd-console-block`, `topology-health-panel-block` | `status-card`, `uptime-strip-card`, `code-deploy-card`, `pipeline-run-card`, `live-log-stream-card`, `on-call-card`, `ssl-cert-expiry-card`, `server-resource-card` | `topology-canvas`, `topology-node`, `topology-edge`, `topology-inspector`, `json-viewer`, `hold-button` |
| Finance, trading, portfolio, FX | `stock-trading-block`, `market-overview-block`, `portfolio-overview-block`, `finance-transfer-fx-block`, `finance-pnl-journal-block` | `quote-card`, `portfolio-summary-card`, `sector-heatmap-card`, `order-book-card`, `market-movers-card`, `currency-converter-card`, `bank-card-card`, `swipe-transfer-card`, `savings-goal-card` | `iban-field`, `swipe-to-confirm`, `waterfall-chart`, `sankey-chart`, `treemap-chart`, `composed-chart`, `heatmap-chart` |
| Social, creator profile, landing showcase | `social-creator-hub-block`, `social-feed-composer-block`, `social-landing-showcase-block` | `profile-card`, `social-follower-card`, `social-platform-row-card`, `social-qr-card`, `social-github-contrib-card`, `rating-card` | `avatar`, `emoji-picker`, `qr-code`, `hue-tag`, `rating`, `feature-icon`, `carousel`, `lightbox`, `aspect-ratio` |
| Smart home, personal OS, life tracking | `dashboard-arrange-block`, `dashboard-command-search-block` | `weather-card`, `weather-forecast-card`, `temperature-card`, `power-flow-card`, `floor-plan-sensor-card`, `media-player-card`, `pomodoro-card`, `habit-tracker-card`, `streak-card`, `countdown-card`, `flight-route-card`, `event-ticket-card`, `photo-adjust-card` | `slider`, `scrub-slider`, `switch`, `segmented-control`, `command` |
| Inbox, notifications, file browser | `split-inbox-block`, `notifications-inbox-block`, `file-browser-block` | `notification-digest-card`, `file-list-card`, `file-dropzone-card`, `chat-preview-card` | `resizable`, `tree-view`, `breadcrumb`, `overflow-list`, `file-upload`, `scroll-area` |

## Do Not Reinvent (Common Hand-Rolled UI vs. Existing Glaze Assets)

| Do NOT Hand-Roll This | Install & Use Instead |
| --- | --- |
| Custom card shell (`rounded-2xl border shadow bg-white`) | `<Tile tone="..." size="s|w|t|l|f">` (`@glaze/tile`) |
| Custom KPI box with figure, unit, delta, sparkline | `MetricCard`, `SparkMetricCard`, `MultiMetricCard`, `HeroMetricCard` |
| Custom circular progress / score gauge | `RingCard`, `GaugeCard`, `RadialGoalsCard`, or `Progress` / `RadialChart` |
| Custom API key / secret mask + copy row | `KeyValueList` (`@glaze/key-value-list`), `CopyButton`, or `ApiKeyCard` |
| Custom collapsible JSON payload viewer | `JsonViewer` (`@glaze/json-viewer`) |
| Custom hold-to-confirm destructive button | `HoldButton` (`@glaze/hold-button`) or `HoldActionCard` |
| Custom slide / swipe-to-confirm control for payments or transfers | `SwipeToConfirm` (`@glaze/swipe-to-confirm`) or `SwipeTransferCard` |
| Custom Gantt chart or draggable task timeline | `GanttBlock` (`@glaze/gantt-block`) |
| Custom drag-to-reorder list wired to dnd-kit | `SortableList` (`@glaze/sortable-list`) or `SortableListBlock` |
| Custom draggable, resizable, or minimizable tool window | `FloatingPanel` (`@glaze/floating-panel`) |
| Custom floating bulk-selection bottom bar | `ActionBar` (`@glaze/action-bar`) |
| Custom empty state / loading skeleton | `EmptyState` (`@glaze/empty-state`) / `Skeleton` (`@glaze/skeleton`) |
| Custom click-to-edit inline title/cell | `InlineEdit` (`@glaze/inline-edit`) |
| Custom password input with an eye button | `PasswordField` (`@glaze/password-field`) |
| Custom search box inside a dropdown or menu | `SelectFilterProvider` (`@glaze/select`) / `MenuFilterProvider` (`@glaze/menu`) |
| Custom always-visible selectable list | `Listbox` (`@glaze/listbox`) |
| Custom hour / minute inputs or `<input type="time">` | `TimeField` (`@glaze/time-field`) |
| Custom week, month, quarter, or year picker | `WeekPicker` (`@glaze/week-picker`), `MonthPicker` (`@glaze/month-picker`), `QuarterPicker` (`@glaze/quarter-picker`), `YearPicker` (`@glaze/year-picker`), each with an `XxxRangePicker`; put the calendar in the content part for a popup, or straight in the root to keep it on the page |
| Custom phone input with a country or dial-code select | `PhoneField` (`@glaze/phone-field`) |
| Custom card number, expiry, and CVC fields | `CreditCardField` (`@glaze/credit-card-field`) |
| Custom grouped IBAN or bank account input | `IbanField` (`@glaze/iban-field`) |
| Custom numeric parameter row that you drag to change | `ScrubSlider` (`@glaze/scrub-slider`) |
| Custom color picker or `<input type="color">` | `ColorPicker` (`@glaze/color-picker`), or `ColorSwatch` for a fixed palette |
| Custom emoji grid or search popup | `EmojiPicker` (`@glaze/emoji-picker`) |
| Custom QR code, barcode, or Data Matrix image, or a remote QR API | `QrCode` (`@glaze/qr-code`), `Barcode` (`@glaze/barcode`), `MatrixCode` (`@glaze/matrix-code`) |
| Custom 6-digit verification code inputs | `OTPField` (`@glaze/otp-field`) or `OtpVerifyCard` |
| Custom @ mention, # reference, or / command popup in a textarea | `TriggerMenu` (`@glaze/trigger-menu`) |
| Custom one-question-at-a-time survey or onboarding form | `Questionnaire` (`@glaze/questionnaire`) |
| Custom drag-and-drop file uploader | `FileUpload` (`@glaze/file-upload`) or `FileDropzoneCard` |
| Custom full-screen image viewer or photo gallery overlay | `Lightbox` (`@glaze/lightbox`) |
| Custom slider with arrows and dots, or scroll-snap row | `Carousel` (`@glaze/carousel`) |
| Custom fixed-ratio media box (`padding-top: 56.25%`) | `AspectRatio` (`@glaze/aspect-ratio`) |
| Custom +N overflow for tags, filters, or paths | `OverflowList` (`@glaze/overflow-list`) |
| Custom star rating widget | `Rating` (`@glaze/rating`) or `RatingCard` |
| Custom status badge or category chip | `StatusPill` (5 statuses) / `HueTag` (9 pastel hues) |
| Custom confetti or success celebration | `Confetti`, `ConfettiButton`, or `useConfetti` (`@glaze/confetti`) |
| Custom WebGL or SVG globe with markers | `Globe` (`@glaze/globe`) or `GlobeVisitorsCard` |
| Custom animated counter / rolling digits | `RollingNumber` (`@glaze/rolling-number`) |
| Custom timeline or multi-step wizard bar | `Timeline` / `Stepper` or `EventTimelineCard` / `StepsCard` |
| Custom AI thinking, tool call, approval, diff, or trace UI | `AiReasoning`, `AiToolCall`, `AiConfirmation`, `AiDiffReview`, `AiTraceWaterfall`, `AiGuardrail` |
| Custom Markdown prose styling (`h2`/`p`/`ul`/`table`) | `<div className="typeset typeset-docs">` (`@glaze/typeset`) |
| Custom light/dark theme switcher | `ThemeToggle` (`@glaze/theme-toggle`) + `@/lib/theme` |

## Selection & Menus

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Select](/llms/components/select.md) | Fixed form options, with optional search inside the dropdown (SelectFilterProvider) | Typing is the main way to find an option, or multi-select tags (use Combobox) |
| [Listbox](/llms/components/listbox.md) | Single- or multi-select lists that stay visible on the page, with range selection | The value is submitted with a form (use Select, RadioGroup, or CheckboxGroup) |
| [Combobox](/llms/components/combobox.md) | Searchable single-select on large lists, or chip multi-select (ComboboxTagInput) | Users can keep arbitrary text outside the list (use Autocomplete) |
| [Autocomplete](/llms/components/autocomplete.md) | Free-text input with live dropdown suggestions | Value must be constrained to predefined options (use Combobox / Select) |
| [TriggerMenu](/llms/components/trigger-menu.md) | Mentions, item links, and commands typed inside longer text with @, #, or / | Suggestions are for the whole input (use Autocomplete) |
| [EmojiPicker](/llms/components/emoji-picker.md) | Adding emoji to chat and comments, or reacting to messages | Only a few fixed reactions are offered (use ToggleGroup) |
| [Menu](/llms/components/menu.md) | Button-triggered action commands and nested submenus, searchable when long (MenuFilterProvider) | Selecting a form value displayed on the trigger (use Select) |
| [ContextMenu](/llms/components/context-menu.md) | Right-click actions on table rows, nodes, or canvas items | Needs an always-visible button for touch devices (use Menu) |
| [Command](/llms/components/command.md) | Global search, navigation, and command execution palette | Dropdown filter for a single form field (use Combobox) |
| [Menubar](/llms/components/menubar.md) | Horizontal desktop command bar with multiple menus | Multi-column marketing or docs site navigation (use NavigationMenu) |
| [NavigationMenu](/llms/components/navigation-menu.md) | Top horizontal site navigation with multi-column dropdown panels | Persistent left-side app directory (use Sidebar) |

## Overlays & Popups

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Dialog](/llms/components/dialog.md) | Centered form or focused task dismissible via backdrop or Esc | High-risk irreversible delete confirmation (use AlertDialog) |
| [AlertDialog](/llms/components/alert-dialog.md) | Destructive confirmation that cannot be dismissed via backdrop click | Regular dismissible form modal (use Dialog) |
| [Drawer](/llms/components/drawer.md) | Detail side panels, long filter panels, or mobile bottom sheets | Persistent left navigation that does not overlay the canvas (use Sidebar) |
| [Popover](/llms/components/popover.md) | Anchored floating card with forms, sliders, or interactive buttons | Single-line read-only text hint (use Tooltip) |
| [FloatingPanel](/llms/components/floating-panel.md) | Window people move and resize while using the page | It must be dealt with before going on (use Dialog) |
| [PreviewCard](/llms/components/preview-card.md) | Read-only summary card on hovering links or usernames | Overlay contains interactive buttons or inputs (use Popover) |
| [Lightbox](/llms/components/lightbox.md) | Full-screen viewing of an image from its thumbnail, with zoom and gallery navigation | The image comes with a form or a task flow (use Dialog) |
| [Tooltip](/llms/components/tooltip.md) | One-line plain text hint for icon buttons or truncated text | Contains links, buttons, or multi-line rich content (use Popover / PreviewCard) |

## Feedback, Status & Bulk Actions

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Alert](/llms/components/alert.md) | Persistent in-page system notices, warnings, and validation summaries | Transient action feedback that auto-dismisses (use Toast) |
| [Toast](/llms/components/toast.md) | Lightweight post-action notification with optional undo | Must remain visible in page layout until addressed (use Alert) |
| [ActionBar](/llms/components/action-bar.md) | Floating bottom bulk-action bar after multi-selecting rows (page- or container-scoped) | Persistent top-anchored toolbar (use Toolbar) |
| [EmptyState](/llms/components/empty-state.md) | Consistent empty placeholder and next action for lists, searches, or chats | Data is still loading (use Skeleton) |
| [Skeleton](/llms/components/skeleton.md) | Layout-matched placeholder during async loading | Measurable percentage task progress (use Progress) |
| [Progress](/llms/components/progress.md) | In-flight task progress with a clear start and end (upload, build, sync) | Static quota, capacity usage, or score (use Meter) |
| [Meter](/llms/components/meter.md) | Static utilization ratio or level within a range (disk, quota, CPU) | Active task advancing toward 100% (use Progress) |
| [StatusPill](/llms/components/status-pill.md) | 5 semantic status pills (normal / warning / error / info / inactive) | Non-status category tags (use HueTag) |
| [HueTag](/llms/components/hue-tag.md) | 9-hue category, department, or content labels | Warning, success, or error state (use StatusPill) |

## Buttons, Booleans & Pickers

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Button](/llms/components/button.md) | Standard action triggers and ButtonGroup compositions | High-risk accidental-click guard (use HoldButton) or pure copy (use CopyButton) |
| [HoldButton](/llms/components/hold-button.md) | In-place press-and-hold confirmation for destructive actions | Needs detailed consequence copy or typed confirmation (use AlertDialog) |
| [SwipeToConfirm](/llms/components/swipe-to-confirm.md) | Payments and transfers on phones that run only after a full swipe | On desktop, or where only a button fits (use HoldButton) |
| [CopyButton](/llms/components/copy-button.md) | One-click text copy with automatic copied feedback | Standard submit or navigation actions (use Button) |
| [Switch](/llms/components/switch.md) | Immediate two-state settings that apply on toggle | Requires form submit or table multi-select (use Checkbox) |
| [Checkbox](/llms/components/checkbox.md) | Form opt-ins, multi-row selection, and parent-child indeterminate states | Immediate system setting toggle (use Switch) |
| [RadioGroup](/llms/components/radio-group.md) | 2–6 visible mutually exclusive form options | Compact card-header switch (use SegmentedControl) or many options (use Select) |
| [SegmentedControl](/llms/components/segmented-control.md) | 2–5 short pill options for instant view or timeframe switching | Each option owns a separate content panel (use Tabs) |
| [ToggleGroup](/llms/components/toggle-group.md) | Compact toolbar group of icon or short-text toggles | Multi-select text list in a form (use CheckboxGroup) |

## Inputs & Form Controls

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Input](/llms/components/input.md) | Single-line text, search inputs, and prefix/suffix groups (InputGroup) | Multi-line text (use Textarea) or bounded stepped numbers (use NumberField) |
| [Textarea](/llms/components/textarea.md) | Multi-line notes and long-text form fields | Composite AI chat composer (use AiPromptInput) |
| [NumberField](/llms/components/number-field.md) | Exact numbers with step, min/max bounds, and stepper buttons | Visual range dragging (use Slider) or digit strings like phone numbers (use Input) |
| [OTPField](/llms/components/otp-field.md) | Fixed-length segmented entry for verification or TOTP codes | Variable-length text (use Input) or passwords (use PasswordField) |
| [PasswordField](/llms/components/password-field.md) | Password and token entry with a show / hide button | Fixed-length verification codes (use OTPField) |
| [PhoneField](/llms/components/phone-field.md) | Phone numbers from any country, stored as +86… | Entering the code from a text message (use OTPField) |
| [CreditCardField](/llms/components/credit-card-field.md) | Number, expiry, and security code of the card that pays | Entering the bank account that receives money (use IbanField) |
| [IbanField](/llms/components/iban-field.md) | Accounts that receive money in Europe, the Middle East, and other IBAN regions | Entering the credit card that pays (use CreditCardField) |
| [InlineEdit](/llms/components/inline-edit.md) | Read-first titles or notes edited in place on click | Always-editable standard form fields (use Input) |
| [Slider](/llms/components/slider.md) | Single or range dragging along a continuous or marked scale (SliderMarks) | Exact digit entry over a wide span (use NumberField) |
| [ScrubSlider](/llms/components/scrub-slider.md) | Rows of numbers in a settings panel, dragged or typed | You need tick labels or a two-ended range (use Slider) |
| [TimeField](/llms/components/time-field.md) | Typing a time of day part by part, with optional limits | Only fixed time slots are allowed (use Select) |
| [DatePicker](/llms/components/date-picker.md) | A day or a range of days, with clearing and shortcuts | Only whole weeks, months, quarters, or years count (use WeekPicker and the like) |
| [WeekPicker](/llms/components/week-picker.md) | Whole weeks, such as weekly reports and shift plans | The range starts or ends mid-week (use DateRangePicker) |
| [MonthPicker](/llms/components/month-picker.md) | Whole months, such as bills and budgets | A specific day matters (use DatePicker) |
| [QuarterPicker](/llms/components/quarter-picker.md) | Quarters, such as financial reports and OKRs | A specific day matters (use DatePicker) |
| [YearPicker](/llms/components/year-picker.md) | Years alone, such as annual reports and graduation years | The span of years is very wide (type it in a NumberField) |
| [Calendar](/llms/components/calendar.md) | Inline month grid for booking pages or schedule sidebars | It is a form field, or needs clearing and shortcuts (use DatePicker) |
| [Questionnaire](/llms/components/questionnaire.md) | Onboarding, requirement gathering, and surveys that ask one question at a time | All fields should be visible at once (use Form) or a chat needs one follow-up (use AiClarifyingQuestion) |
| [FileUpload](/llms/components/file-upload.md) | Drag-and-drop uploads with type/size validation and file queue | Attaching files inside an AI chat composer (use AiPromptInput) |
| [ColorPicker](/llms/components/color-picker.md) | Any color, by eye, by value, or from the screen | Only a few fixed colors are allowed (use ColorSwatch) |

## Navigation, Flows & Structured Data

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Tabs](/llms/components/tabs.md) | Switch mutually exclusive content panels within one page | Parent-child path trail (use Breadcrumb) or multi-expand sections (use Accordion) |
| [Accordion](/llms/components/accordion.md) | Multiple peer expandable/collapsible sections | Single standalone disclosure area (use Collapsible) |
| [Collapsible](/llms/components/collapsible.md) | Single "Advanced options / Show more" disclosure | Multiple coordinated collapsible sections (use Accordion) |
| [Carousel](/llms/components/carousel.md) | Swiping through similar items such as recommendations, promotions, or reviews in limited space | Every card should be visible at once (use Grid) or panels have their own names (use Tabs) |
| [OverflowList](/llms/components/overflow-list.md) | Keeping tags, paths, or actions on one row, with the rest folded under +N | Users should scroll through everything (use ScrollArea) |
| [Stepper](/llms/components/stepper.md) | Ordered steps in wizards, imports, or approval workflows | Chronological log of past events (use Timeline) |
| [Timeline](/llms/components/timeline.md) | Chronological release history, shipment tracking, or audit feeds | Guided sequential workflow steps (use Stepper) |
| [Table](/llms/components/table.md) | Lightweight static 2D tabular data | Needs sorting, filtering, pagination, and bulk actions (use DataTable) |
| [DataTable](/llms/components/data-table.md) | Full admin tables (sort / filter / paginate / column toggle / ActionBar) | Simple non-interactive table (use Table) |
| [SortableList](/llms/components/sortable-list.md) | Reordering items by dragging or from the keyboard | Rows are sorted by a column (use DataTable) |
| [KeyValueList](/llms/components/key-value-list.md) | Single-object property list with copy and secret masking | Debugging nested arbitrary JSON payloads (use JsonViewer) |
| [JsonViewer](/llms/components/json-viewer.md) | Payload debugging with type coloring, fold counts, and JSONPath copy | Flat user-facing object properties (use KeyValueList) |
| [TreeView](/llms/components/tree-view.md) | Irregular multi-level hierarchies like file trees or org charts | Fixed 1–2 level app navigation (use Sidebar) |

## Charts & DataViz

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [LineChart](/llms/components/line-chart.md) | Continuous time trends, multi-line comparison, and event annotations | Discrete category comparison (use BarChart) or minimal card sparkline (use SparkChart) |
| [AreaChart](/llms/components/area-chart.md) | Cumulative scale, traffic volume, or stacked area trends | Multiple frequently crossing lines that obscure each other (use LineChart) |
| [BarChart](/llms/components/bar-chart.md) | Discrete categories, grouped/stacked bars, and horizontal rankings | Positive/negative bridge from opening to closing total (use WaterfallChart) |
| [ComposedChart](/llms/components/composed-chart.md) | Mixed series types (bar + line) or dual-axis metrics in one chart | All series share the same type and unit (use BarChart / LineChart) |
| [PieChart](/llms/components/pie-chart.md) | Part-to-whole proportions across 2–6 categories (donut recommended) | More than 6 categories (use BarChart / TreemapChart) |
| [RadialChart](/llms/components/radial-chart.md) | Circular goal completion rings or semi-circular gauges | Compact single-row target marker with threshold bands (use BulletChart) |
| [BulletChart](/llms/components/bullet-chart.md) | Compact single-row actual vs. target line and threshold bands | Simple utilization without a target line (use Meter / Progress) |
| [WaterfallChart](/llms/components/waterfall-chart.md) | Profit bridges, ARR movements, and positive/negative budget breakdowns | Independent categories without cumulative bridging (use BarChart) |
| [FunnelChart](/llms/components/funnel-chart.md) | Single-path monotonic stage conversion and step rates | Multiple converging sources and branching paths (use SankeyChart) |
| [SankeyChart](/llms/components/sankey-chart.md) | Multi-stage, multi-branch proportional traffic, funds, or energy flows | Interactive system architecture node graph (use TopologyCanvas) |
| [TreemapChart](/llms/components/treemap-chart.md) | Many categories or hierarchical proportions packed into a rectangle | Very few categories (use PieChart) or exact rankings (use BarChart) |
| [SunburstChart](/llms/components/sunburst-chart.md) | Two or three levels of categories, showing the whole and each breakdown | A single level (use PieChart) or many categories (use TreemapChart) |
| [CandlestickChart](/llms/components/candlestick-chart.md) | Open-high-low-close market data with volume and moving averages | Closing prices only (use LineChart) |
| [HeatmapChart](/llms/components/heatmap-chart.md) | Activity calendars, day × hour load matrices, or correlation grids | Continuous numeric X/Y scatter plots (use ScatterChart) |
| [ScatterChart](/llms/components/scatter-chart.md) | Correlation, clustering, and 3D bubble sizing for two continuous variables | Discrete grid density hotspots (use HeatmapChart) |
| [RadarChart](/llms/components/radar-chart.md) | 3–8 dimensional capability profiles and multi-entity comparisons | More than 8 dimensions (use BarChart) |
| [SparkChart](/llms/components/spark-chart.md) | Minimal axis-free trend sparkline in KPI cards or table rows | Needs axes and interactive tooltips (use LineChart / AreaChart) |

## AI Conversation, Reasoning & Observability

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [AiConversation](/llms/components/ai-conversation.md) | AI chat stream with auto-stick scrolling and response branch switching | Engineering latency analysis of nested calls (use AiTraceWaterfall) |
| [AiPromptInput](/llms/components/ai-prompt-input.md) | Composite chat input (multi-line, attachments, mode, send/stop) | Regular multi-line form input (use Textarea) |
| [AiReasoning](/llms/components/ai-reasoning.md) | Single streaming thought block that auto-collapses when complete | Structured multi-stage reasoning steps (use AiChainOfThought) |
| [AiChainOfThought](/llms/components/ai-chain-of-thought.md) | User-facing ordered checklist of thinking and retrieval steps | Millisecond parent-child span latency waterfall (use AiTraceWaterfall) |
| [AiTraceWaterfall](/llms/components/ai-trace-waterfall.md) | Agent debug waterfall with nested spans, offset timing bars, and statuses | Single tool call input/output inside chat (use AiToolCall) |
| [AiToolCall](/llms/components/ai-tool-call.md) | Status, arguments, and output for a single tool call in chat | Requires human approval before execution (use AiConfirmation) |
| [AiPlan](/llms/components/ai-plan.md) | Upfront step-by-step plan updated as the agent checks off tasks | Post-hoc replay of reasoning trail (use AiChainOfThought) |
| [AiSources](/llms/components/ai-sources.md) | Inline citation badges and source lists for RAG or search answers | General external link hover card (use PreviewCard) |
| [AiSuggestions](/llms/components/ai-suggestions.md) | Starter prompts, quick follow-up chips, and queued task strips | Blocking multi-choice clarification form (use AiClarifyingQuestion) |
| [AiContextMeter](/llms/components/ai-context-meter.md) | Context-window token breakdown and model selector | Generic utilization bar (use Meter) |
| [AiVoice](/llms/components/ai-voice.md) | Real-time voice waveform, recording status, and microphone controls | Text-only chat input (use AiPromptInput) |

## AI Approval, Artifacts & Guardrails

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [AiConfirmation](/llms/components/ai-confirmation.md) | In-chat approve/reject gate for high-risk commands or external actions | Line-by-line review of multi-file code patches (use AiDiffReview) |
| [AiClarifyingQuestion](/llms/components/ai-clarifying-question.md) | Structured single-select, multi-select, or text prompts to resolve ambiguity | Action is fixed and only needs approve or reject (use AiConfirmation) |
| [AiDiffReview](/llms/components/ai-diff-review.md) | Line-level additions/deletions with per-file accept/reject for code patches | Single read-only code snippet or terminal output (use AiCodeBlock) |
| [AiArtifact](/llms/components/ai-artifact.md) | Deliverable panel with dedicated header, preview/source toggle, and copy | Short inline code snippet inside a message (use AiCodeBlock) |
| [AiCodeBlock](/llms/components/ai-code-block.md) | Code snippets and CLI terminal output blocks | Inspecting folded JSON payloads (use JsonViewer) |
| [AiGuardrail](/llms/components/ai-guardrail.md) | Content safety, PII redaction, permission blocks, and compliance badges | Standard system notice banner (use Alert) |

## Keyboard & Reduced-Motion Runtime Contract

| Surface | Keyboard Interaction | Reduced Motion & Live Region |
| --- | --- | --- |
| Base UI Overlays & Selection | Tab and Shift + Tab cycle within modal dialogs and drawers, including AlertDialog. Popover closes by default when focus leaves. In Menu, Select, and Combobox, ↑ / ↓ highlight an item and Enter activates it. Esc dismisses the popup | Automatically disables CSS transitions under prefers-reduced-motion: reduce |
| Recharts Charts | Focus the chart. Use ← / ↑ for the previous point and → / ↓ for the next. Home and End jump to the first and last points. Esc clears the active point and keeps focus on the chart | useChartAnimate disables Recharts animation; aria-live="polite" announces the active data point |
| Drag & Drop, Kanban & Gantt | Focus a list handle or a Kanban task. Press Space or Enter to pick it up and again to drop it. Use ↑ / ↓ to reorder and ← / → to move tasks between columns. Esc cancels the move. Tab drops the item and moves focus to the next control. In the Gantt chart, focus a bar and use ← / → to move it, Shift + ← / → to change its end date, and ↑ / ↓ to go to another task | An aria-live="polite" region announces pickup, movement, drop, and cancellation. Keyboard focus follows the task across columns |
| Motion Components | Use Tab to focus a button and Enter or Space to activate it. RollingNumber only displays a number | With reduced motion, content appears immediately or stays still |
