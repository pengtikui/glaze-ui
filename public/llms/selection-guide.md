# Glaze Component Selection Guide & Keyboard Contract

> Quick decision tables for choosing between similar Glaze components, plus runtime keyboard and reduced-motion guarantees.

## Selection & Menus

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Select](/llms/components/select.md) | 5–15 fixed single-select form options without search | More than 15 options needing filtering, or multi-select tags (use Combobox) |
| [Combobox](/llms/components/combobox.md) | Searchable single-select on large lists, or chip multi-select (ComboboxTagInput) | Users can keep arbitrary text outside the list (use Autocomplete) |
| [Autocomplete](/llms/components/autocomplete.md) | Free-text input with live dropdown suggestions | Value must be constrained to predefined options (use Combobox / Select) |
| [Menu](/llms/components/menu.md) | Button-triggered action commands and nested submenus | Selecting a form value displayed on the trigger (use Select) |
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
| [PreviewCard](/llms/components/preview-card.md) | Read-only summary card on hovering links or usernames | Overlay contains interactive buttons or inputs (use Popover) |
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
| [OTPField](/llms/components/otp-field.md) | Fixed-length segmented entry for verification or TOTP codes | Variable-length text or passwords (use Input) |
| [InlineEdit](/llms/components/inline-edit.md) | Read-first titles or notes edited in place on click | Always-editable standard form fields (use Input) |
| [Slider](/llms/components/slider.md) | Single or range dragging along a continuous or marked scale (SliderMarks) | Exact digit entry over a wide span (use NumberField) |
| [DatePicker](/llms/components/date-picker.md) | Form field opening a popover for single date or date-range picking | Calendar must stay visible inline on the page (use Calendar) |
| [Calendar](/llms/components/calendar.md) | Inline month grid for booking pages or schedule sidebars | Standard form date input (use DatePicker) |
| [FileUpload](/llms/components/file-upload.md) | Drag-and-drop uploads with type/size validation and file queue | Attaching files inside an AI chat composer (use AiPromptInput) |

## Navigation, Flows & Structured Data

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Tabs](/llms/components/tabs.md) | Switch mutually exclusive content panels within one page | Parent-child path trail (use Breadcrumb) or multi-expand sections (use Accordion) |
| [Accordion](/llms/components/accordion.md) | Multiple peer expandable/collapsible sections | Single standalone disclosure area (use Collapsible) |
| [Collapsible](/llms/components/collapsible.md) | Single "Advanced options / Show more" disclosure | Multiple coordinated collapsible sections (use Accordion) |
| [Stepper](/llms/components/stepper.md) | Ordered steps in wizards, imports, or approval workflows | Chronological log of past events (use Timeline) |
| [Timeline](/llms/components/timeline.md) | Chronological release history, shipment tracking, or audit feeds | Guided sequential workflow steps (use Stepper) |
| [Table](/llms/components/table.md) | Lightweight static 2D tabular data | Needs sorting, filtering, pagination, and bulk actions (use DataTable) |
| [DataTable](/llms/components/data-table.md) | Full admin tables (sort / filter / paginate / column toggle / ActionBar) | Simple non-interactive table (use Table) |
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
| Drag & Drop Blocks | Focus a list handle or a Kanban task. Press Space or Enter to pick it up and again to drop it. Use ↑ / ↓ to reorder and ← / → to move tasks between columns. Esc cancels the move. Tab drops the item and moves focus to the next control | An aria-live="polite" region announces pickup, movement, drop, and cancellation. Keyboard focus follows the task across columns |
| Motion Components | Use Tab to focus a button and Enter or Space to activate it. RollingNumber only displays a number | With reduced motion, content appears immediately or stays still |
