# Glaze Component Selection Guide & Keyboard Contract

> Quick decision tables for choosing between similar Glaze components, plus runtime keyboard and reduced-motion guarantees.

## Selection & Menus (选择与菜单)

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Select (下拉选择)](/llms/components/select.md) | 5–15 个固定表单单选项，无需搜索 | 选项超 15 个需要过滤，或需要多选标签（用 Combobox） |
| [Combobox (可搜索下拉)](/llms/components/combobox.md) | 大列表搜索单选，或芯片多选标签（ComboboxTagInput） | 允许用户输入列表外的任意自由文本（用 Autocomplete） |
| [Autocomplete (自动补全)](/llms/components/autocomplete.md) | 自由文本输入 + 联想建议 | 必须限定在固定候选项内（用 Combobox / Select） |
| [Menu (下拉菜单)](/llms/components/menu.md) | 点击按钮展开操作命令与子菜单 | 作为表单取值字段回显当前选中值（用 Select） |
| [ContextMenu (右键菜单)](/llms/components/context-menu.md) | 表格行、节点、画布的右键操作 | 需要页面可见按钮方便触屏点击（用 Menu） |
| [Command (命令面板)](/llms/components/command.md) | ⌘K 全局搜索、跳转与命令执行面板 | 表单里单个字段的下拉筛选（用 Combobox） |
| [Menubar (菜单栏)](/llms/components/menubar.md) | 桌面工作台顶部的多组水平命令菜单栏 | 营销/文档站的多列站点导航（用 NavigationMenu） |
| [NavigationMenu (导航菜单)](/llms/components/navigation-menu.md) | 站点顶部横向导航与多列下拉面板 | 应用左侧持久展开目录（用 Sidebar） |

## Overlays & Popups (浮层与遮罩)

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Dialog (对话框)](/llms/components/dialog.md) | 居中专注表单或短任务，允许点遮罩/Esc 取消 | 高风险不可逆删除确认（用 AlertDialog） |
| [AlertDialog (确认对话框)](/llms/components/alert-dialog.md) | 破坏性确认，禁止点遮罩关闭 | 普通可取消表单弹窗（用 Dialog） |
| [Drawer (抽屉)](/llms/components/drawer.md) | 详情侧栏、长筛选器或移动端底部面板 | 常驻左侧不遮挡主画布的导航（用 Sidebar） |
| [Popover (气泡卡片)](/llms/components/popover.md) | 就近弹出含表单、滑块或按钮的交互卡片 | 只有一行只读文字说明（用 Tooltip） |
| [PreviewCard (悬停预览)](/llms/components/preview-card.md) | 悬停链接/用户名预览只读摘要卡片 | 弹层内有按钮或输入框（用 Popover） |
| [Tooltip (文字提示)](/llms/components/tooltip.md) | 图标按钮或截断文本的一行纯文字解释 | 包含链接、按钮或多段内容（用 Popover / PreviewCard） |

## Feedback, Status & Bulk Actions (提示、状态与批量反馈)

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Alert (提示横幅)](/llms/components/alert.md) | 页面或区块内持久展示的系统通知、告警与校验摘要 | 几秒自动消失的操作成功反馈（用 Toast） |
| [Toast (通知)](/llms/components/toast.md) | 操作完成后的轻量浮层通知与撤回动作 | 必须停留在页面里持续提醒（用 Alert） |
| [ActionBar (批量操作栏)](/llms/components/action-bar.md) | 多选表格/列表后的底部悬浮批量操作条（支持页面/容器级） | 顶部常驻工具栏（用 Toolbar） |
| [EmptyState (空状态)](/llms/components/empty-state.md) | 列表、搜索、对话无数据时的统一占位与引导动作 | 数据尚未加载完成（用 Skeleton） |
| [Skeleton (骨架屏)](/llms/components/skeleton.md) | 异步加载期间按真实布局占位 | 可显示具体百分比的任务进度（用 Progress） |
| [Progress (进度条)](/llms/components/progress.md) | 有起止点的进行中任务进度（上传、构建、同步） | 静态配额、容量占用或评分（用 Meter） |
| [Meter (计量条)](/llms/components/meter.md) | 静态区间占用比例与水位（磁盘、配额、CPU） | 动态推进直到 100% 的任务（用 Progress） |
| [StatusPill (状态标签)](/llms/components/status-pill.md) | 5 种语义状态胶囊（正常/注意/异常/信息/停用） | 无状态语义的分类标签（用 HueTag） |
| [HueTag (彩色标签)](/llms/components/hue-tag.md) | 9 色系分类、部门或内容标签 | 表达告警/成功/失败状态（用 StatusPill） |

## Buttons, Booleans & Pickers (按钮、开关与选项切换)

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Button (按钮)](/llms/components/button.md) | 常规触发动作与 ButtonGroup 拼接组 | 高风险防误触操作（用 HoldButton）或纯复制（用 CopyButton） |
| [HoldButton (长按确认按钮)](/llms/components/hold-button.md) | 高危不可逆操作的原地长按确认 | 需要展示详细风险说明或输入确认词（用 AlertDialog） |
| [CopyButton (复制按钮)](/llms/components/copy-button.md) | 一键复制文本并带已复制状态反馈 | 普通提交或跳转操作（用 Button） |
| [Switch (开关)](/llms/components/switch.md) | 拨动即生效的二态设置项 | 需提交表单生效或列表多选（用 Checkbox） |
| [Checkbox (复选框)](/llms/components/checkbox.md) | 表单单项勾选、表格多选行与父子半选态 | 即时生效的系统设置开关（用 Switch） |
| [RadioGroup (单选框组)](/llms/components/radio-group.md) | 2–6 个平铺可见的表单互斥单选项 | 卡片头部紧凑切换（用 SegmentedControl）或选项过多（用 Select） |
| [SegmentedControl (分段选择)](/llms/components/segmented-control.md) | 2–5 个短标签的胶囊式即时视图/周期切换 | 每个选项对应独立内容面板（用 Tabs） |
| [ToggleGroup (切换按钮组)](/llms/components/toggle-group.md) | 工具栏内一组紧凑图标/文字状态切换 | 表单文字多选列表（用 CheckboxGroup） |

## Inputs & Form Controls (输入与表单控件)

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Input (输入框)](/llms/components/input.md) | 单行文本、搜索框与前后缀组合（InputGroup） | 多行文本（用 Textarea）或有步长边界的数值（用 NumberField） |
| [Textarea (多行输入框)](/llms/components/textarea.md) | 多行备注与长文本表单字段 | AI 聊天底部复合输入区（用 AiPromptInput） |
| [NumberField (数字输入框)](/llms/components/number-field.md) | 带步长、范围限制和微调按钮的精确数值 | 区间直觉拖动（用 Slider）或纯数字字符串如手机号（用 Input） |
| [OTPField (验证码输入框)](/llms/components/otp-field.md) | 固定位数的验证码 / 动态口令分格输入 | 非定长文本或密码（用 Input） |
| [InlineEdit (行内编辑)](/llms/components/inline-edit.md) | 阅读为主、点击原地修改的标题或备注 | 常规始终可编辑的表单页（用 Input） |
| [Slider (滑块)](/llms/components/slider.md) | 连续范围或刻度（SliderMarks）的单点/区间拖动 | 需精确逐位输入大跨度数字（用 NumberField） |
| [DatePicker (日期选择)](/llms/components/date-picker.md) | 表单里点击弹出的单日或日期区间选择 | 日历需常驻平铺在页面内（用 Calendar） |
| [Calendar (日历)](/llms/components/calendar.md) | 预约页或日程侧栏直接展示月历网格 | 普通表单字段输入日期（用 DatePicker） |
| [FileUpload (文件上传)](/llms/components/file-upload.md) | 拖拽上传、类型大小校验与文件队列管理 | AI 聊天框内随消息附加文件（用 AiPromptInput） |

## Navigation, Flows & Structured Data (导航、层级与结构化数据)

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [Tabs (标签页)](/llms/components/tabs.md) | 同页面内切换互斥的独立内容面板 | 父子路径导航（用 Breadcrumb）或可同时展开多项（用 Accordion） |
| [Accordion (折叠面板)](/llms/components/accordion.md) | 多组平级可展开/收起的分段内容 | 单个独立折叠区（用 Collapsible） |
| [Collapsible (折叠区)](/llms/components/collapsible.md) | 单个「高级选项 / 展开更多」控制 | 多组手风琴联动（用 Accordion） |
| [Stepper (步骤条)](/llms/components/stepper.md) | 有先后顺序的向导、导入或审批进度步骤 | 记录已发生的动态日志（用 Timeline） |
| [Timeline (时间轴)](/llms/components/timeline.md) | 按时间排列的发布记录、物流轨迹或审计流 | 引导用户逐步完成的线性流程（用 Stepper） |
| [Table (表格)](/llms/components/table.md) | 轻量静态二维表格展示 | 需排序、筛选、分页与多选批量操作（用 DataTable） |
| [DataTable (数据表格)](/llms/components/data-table.md) | 中后台完整列表（排序/过滤/分页/列开关/ActionBar） | 简单无交互展示表（用 Table） |
| [KeyValueList (属性列表)](/llms/components/key-value-list.md) | 单对象属性列表，内置复制与脱敏密钥显隐 | 嵌套未知结构的原始 JSON 调试（用 JsonViewer） |
| [JsonViewer (JSON 查看器)](/llms/components/json-viewer.md) | 带类型着色、折叠计数与 JSONPath 复制的载荷调试 | 面向业务用户的扁平属性展示（用 KeyValueList） |
| [TreeView (树形视图)](/llms/components/tree-view.md) | 文件树、组织树等多级不规则层级浏览 | 固定一两级应用导航（用 Sidebar） |

## Charts & DataViz (图表选型)

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [LineChart (折线图)](/llms/components/line-chart.md) | 连续时间趋势、多线对比与事件标注（annotations） | 离散分类对比（用 BarChart）或极简卡片缩略线（用 SparkChart） |
| [AreaChart (面积图)](/llms/components/area-chart.md) | 累计规模、流量体量或堆叠面积趋势 | 多条线频繁交叉导致视觉遮挡（用 LineChart） |
| [BarChart (柱状图)](/llms/components/bar-chart.md) | 离散分类、分组/堆叠与横向排行榜 | 展示期初到期末的正负增减桥（用 WaterfallChart） |
| [ComposedChart (组合图)](/llms/components/composed-chart.md) | 柱状 + 折线等混合类型或双轴指标同图对比 | 所有指标同类型同量纲（用 BarChart / LineChart） |
| [PieChart (饼图)](/llms/components/pie-chart.md) | 2–6 个分类占整体的比例构成（推荐 Donut） | 分类超 6 个（用 BarChart / TreemapChart） |
| [RadialChart (环形进度与仪表盘)](/llms/components/radial-chart.md) | 单/多目标完成百分比环形进度或半圆仪表盘 | 紧凑一行对比目标线与多段区间（用 BulletChart） |
| [BulletChart (子弹图)](/llms/components/bullet-chart.md) | 紧凑一行内同时对比实际值、目标线与优/良/差阈值 | 无目标线的简单进度（用 Meter / Progress） |
| [WaterfallChart (瀑布图)](/llms/components/waterfall-chart.md) | 利润桥、ARR 变动或预算正负增减拆解 | 无累计关系的普通并列分类（用 BarChart） |
| [FunnelChart (漏斗图)](/llms/components/funnel-chart.md) | 单链条严格递减的阶段转化与步进转化率 | 多来源汇聚与多分支分流（用 SankeyChart） |
| [SankeyChart (桑基图)](/llms/components/sankey-chart.md) | 多阶段多分支的流量、资金或能耗流向占比 | 交互式系统架构节点拓扑（用 TopologyCanvas） |
| [TreemapChart (矩形树图)](/llms/components/treemap-chart.md) | 在矩形内展示大量分类或层级占比体量 | 分类很少（用 PieChart）或强调精确排名（用 BarChart） |
| [HeatmapChart (热力图)](/llms/components/heatmap-chart.md) | 日历活跃度、星期×时段负载或相关性矩阵 | 横纵轴为连续实数散点（用 ScatterChart） |
| [ScatterChart (散点图)](/llms/components/scatter-chart.md) | 双连续变量相关性、聚类与三维气泡大小 | 离散网格密度热点（用 HeatmapChart） |
| [RadarChart (雷达图)](/llms/components/radar-chart.md) | 3–8 维综合能力画像与多对象对比 | 维度超过 8 个（用 BarChart） |
| [SparkChart (迷你图)](/llms/components/spark-chart.md) | KPI 卡片或表格行内的极简无轴趋势线 | 需要坐标轴与交互 Tooltip（用 LineChart / AreaChart） |

## AI Conversation, Reasoning & Observability (AI 对话、推理与可观测性)

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [AiConversation (AI 对话)](/llms/components/ai-conversation.md) | AI 对话消息流、自动贴底滚动与多分支切换 | 工程视角的嵌套调用耗时分析（用 AiTraceWaterfall） |
| [AiPromptInput (AI 输入框)](/llms/components/ai-prompt-input.md) | 对话底部复合输入（多行/附件/模式/发送停止） | 普通表单多行文本（用 Textarea） |
| [AiReasoning (AI 推理过程)](/llms/components/ai-reasoning.md) | 单段流式思考文本，结束后自动折叠 | 结构化多阶段步骤（用 AiChainOfThought） |
| [AiChainOfThought (AI 思考步骤)](/llms/components/ai-chain-of-thought.md) | 面向用户的有序思考与检索步骤清单 | 精确到毫秒的父子 Span 耗时瀑布流（用 AiTraceWaterfall） |
| [AiTraceWaterfall (AI 执行瀑布流)](/llms/components/ai-trace-waterfall.md) | Agent 调试瀑布流：嵌套层级、偏移耗时条与状态 | 对话里单次工具入参/出参展示（用 AiToolCall） |
| [AiToolCall (AI 工具调用)](/llms/components/ai-tool-call.md) | 对话流中单次工具调用的状态、入参与返回结果 | 执行前需等待人类审批（用 AiConfirmation） |
| [AiPlan (执行计划)](/llms/components/ai-plan.md) | Agent 执行前给出可勾选进度的分步计划 | 事后回放思考轨迹（用 AiChainOfThought） |
| [AiSources (引用来源)](/llms/components/ai-sources.md) | RAG 与搜索回答的行内角标与来源引用列表 | 普通外链悬停卡片（用 PreviewCard） |
| [AiSuggestions (建议与任务队列)](/llms/components/ai-suggestions.md) | 开场引导词、快捷追问与任务队列条 | 阻塞式多选需求澄清（用 AiClarifyingQuestion） |
| [AiContextMeter (上下文用量与模型选择)](/llms/components/ai-context-meter.md) | 上下文 Token 占用明细与模型选择器 | 普通数值占比条（用 Meter） |
| [AiVoice (AI 语音交互)](/llms/components/ai-voice.md) | 实时语音录音波形、状态与麦克风控制 | 纯文本对话输入（用 AiPromptInput） |

## AI Approval, Artifacts & Guardrails (AI 审批、产物与安全护栏)

| Component | Best For | Avoid / Pick Instead |
| --- | --- | --- |
| [AiConfirmation (操作确认)](/llms/components/ai-confirmation.md) | 对话内高风险命令或外发操作的批准/拒绝审批 | 多文件代码补丁逐行审查（用 AiDiffReview） |
| [AiClarifyingQuestion (AI 澄清提问)](/llms/components/ai-clarifying-question.md) | 信息不足时结构化追问用户单选/多选/补充偏好 | 方案已定只需批准或拒绝（用 AiConfirmation） |
| [AiDiffReview (AI 补丁审查)](/llms/components/ai-diff-review.md) | AI 编程补丁的逐行增删 diff 与按文件接受/拒绝 | 展示单段只读代码或终端输出（用 AiCodeBlock） |
| [AiArtifact (产物预览)](/llms/components/ai-artifact.md) | 带独立头部、预览/源码切换与复制的生成产物面板 | 消息内嵌的一小段代码（用 AiCodeBlock） |
| [AiCodeBlock (代码块与终端)](/llms/components/ai-code-block.md) | 代码片段与命令行终端输出块 | 需要折叠检索的 JSON 载荷（用 JsonViewer） |
| [AiGuardrail (AI 安全护栏)](/llms/components/ai-guardrail.md) | 内容安全、PII 脱敏、越权拦截与合规审查标记 | 普通系统通知横幅（用 Alert） |

## Keyboard & Reduced-Motion Runtime Contract

| Surface | Keyboard Interaction | Reduced Motion & Live Region |
| --- | --- | --- |
| Base UI Overlays (`Dialog`, `AlertDialog`, `Drawer`, `Popover`, `Menu`, `Select`, `Combobox`) | Focus trap, arrow navigation, `Esc` dismiss & focus restore | CSS transitions disabled under `prefers-reduced-motion: reduce` |
| Recharts Charts (`LineChart`, `AreaChart`, `BarChart`, `PieChart`, `RadarChart`, `ComposedChart`, `WaterfallChart`) | Focus chart → `←` / `→` step points, `Home` / `End` jump, `Esc` clear | `useChartAnimate` turns off Recharts animation; `aria-live="polite"` narrates focused point |
| Drag & Drop Blocks (`SortableListBlock`, `KanbanBoardBlock`) | `Space` pick up / drop, `↑` / `↓` reorder, `←` / `→` cross-column (Kanban), `Esc` cancel | `aria-live="polite"` announces pick-up, move, drop, and cancel |
| Motion Components (`ActionBar`, `RollingNumber`, `AiTraceWaterfall`, `AiVoice`, `PowerFlowCard`) | Standard focus & button/key activation | `useReducedMotion()` switches to instant transitions or static frames |
