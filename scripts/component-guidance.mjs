/**
 * Single source of truth for component selection guidance, alternatives,
 * keyboard shortcuts, and reduced-motion contracts.
 *
 * Consumed by scripts/build-registry.mjs to emit:
 * - src/docs/generated/components-api.json (rendered statically on /docs/components/[slug])
 * - public/llms/components/<slug>.md
 * - public/llms/selection-guide.md
 * - public/llms-full.txt
 */

const CHART_KEY_NAV = [
  { key: '← / ↑', desc: '读取并播报上一个数据点' },
  { key: '→ / ↓', desc: '读取并播报下一个数据点' },
  { key: 'Home / End', desc: '跳到首尾数据点' },
  { key: 'Esc', desc: '清除当前读取的数据点，焦点留在图表上' },
]

const TOPOLOGY_SEARCH_KEYS = [
  { key: 'Enter', desc: '在搜索框中跳到下一个匹配节点' },
  { key: 'Shift + Enter', desc: '在搜索框中跳到上一个匹配节点' },
  { key: 'Esc', desc: '取消选中。焦点在有内容的搜索框内时，先清空搜索词' },
]

const CHART_REDUCED_MOTION = 'useChartAnimate 在系统减动效时关闭 Recharts 过渡动画'
const CSS_REDUCED_MOTION = '系统开启减动效时自动取消过渡与脉冲动画'

/**
 * Per-component guidance keyed by component slug.
 * Every `alternatives[].slug` is validated against COMPONENTS_CATALOG during build.
 */
export const COMPONENT_GUIDANCE = {
  // ── Layout ─────────────────────────────────────────────────────────────────
  tile: {
    whenToUse: [
      '作为仪表盘或业务页面的卡片容器，靠底色与页面背景区分层级',
      '需要随底色自动适配内部文字与玻璃层对比度（useTileTheme）',
    ],
    alternatives: [
      { slug: 'grid', when: '需要 4 列自适应密排栅格来摆放多张 Tile' },
      { slug: 'dialog', when: '需要中断当前流程的居中浮层' },
      { slug: 'popover', when: '需要贴着触发按钮弹出的局部浮层' },
    ],
  },
  'aspect-ratio': {
    whenToUse: [
      '封面图、视频、地图或嵌入页面，宽度随布局变化而比例不变',
      '图片尺寸不一或还在加载时，保持卡片对齐、页面不跳动',
    ],
    alternatives: [
      { slug: 'avatar', when: '展示用户或组织头像' },
      { slug: 'skeleton', when: '只需要加载占位，高度由内容决定' },
    ],
  },
  resizable: {
    whenToUse: [
      '工作台、IDE、邮件双栏或日志查看器，需要用户拖动分隔手柄调节面板比例',
    ],
    alternatives: [
      { slug: 'grid', when: '响应式 Bento 卡片网格，无需手动拖拽改宽' },
    ],
    accessibility: {
      keys: [
        { key: '← / →', desc: '聚焦分隔手柄后调整左右面板的宽度' },
        { key: '↑ / ↓', desc: '聚焦分隔手柄后调整上下两块面板的高度' },
        { key: 'Home / End', desc: '将分隔手柄移到允许范围的两端' },
        { key: 'Enter', desc: '手柄前的面板可折叠时，折叠或恢复该面板' },
      ],
    },
  },
  'overflow-list': {
    whenToUse: [
      '标签、筛选条件、协作者等数量不定，要保持在一行内',
      '路径或操作按钮随容器变窄，放不下的收进 +N 里查看',
    ],
    alternatives: [
      { slug: 'scroll-area', when: '不折叠，让用户滚动查看全部内容' },
      { slug: 'carousel', when: '逐张滑动浏览卡片或图片' },
      { slug: 'tooltip', when: '只有一段文字放不下，悬停看全文' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab / Shift + Tab', desc: '在显示的项和 +N 按钮间移动焦点，跳过折叠的项' },
        { key: 'Enter / Space', desc: '聚焦 +N 按钮时打开折叠的项' },
        { key: 'Esc', desc: '关闭弹层并把焦点还给 +N 按钮' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  // ── Buttons & Actions ──────────────────────────────────────────────────────
  button: {
    whenToUse: [
      '触发页面动作、表单提交或打开浮层',
      '相邻一组关联操作用 ButtonGroup 拼接',
    ],
    alternatives: [
      { slug: 'hold-button', when: '高风险不可逆操作（删除生产库、重置密钥），需长按防误触' },
      { slug: 'copy-button', when: '一键复制文本并带已复制反馈' },
      { slug: 'toggle', when: '按钮需要保持按下/抬起两种切换状态' },
    ],
    accessibility: {
      keys: [{ key: 'Enter / Space', desc: '触发按钮点击' }],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  'copy-button': {
    whenToUse: [
      '复制代码、Token、邀请链接或单条 ID，自动切换已复制或复制失败状态',
      '要复制的内容需要点击时再向服务端请求（value 传异步函数）',
    ],
    alternatives: [
      { slug: 'button', when: '非复制类动作' },
      { slug: 'key-value-list', when: '多组属性都需要展示并复制' },
    ],
  },
  toggle: {
    whenToUse: [
      '工具栏或卡片内的独立二态切换按钮（收藏、静音、筛选启用）',
    ],
    alternatives: [
      { slug: 'switch', when: '设置页里的开启/关闭滑块' },
      { slug: 'toggle-group', when: '多个切换按钮组成一组（如对齐方式、格式开关）' },
      { slug: 'button', when: '一次性触发动作，不需要持久按下态' },
    ],
    accessibility: {
      keys: [{ key: 'Space / Enter', desc: '切换按下 / 抬起状态' }],
    },
  },
  'toggle-group': {
    whenToUse: [
      '工具栏里一组紧密排列的图标或短文字切换（左/中/右对齐、粗体/斜体/下划线）',
    ],
    alternatives: [
      { slug: 'segmented-control', when: '带胶囊滑块的单选视图切换' },
      { slug: 'checkbox-group', when: '表单里的文字多选列表' },
    ],
    accessibility: {
      keys: [
        { key: '← / →', desc: '横排时在按钮间移动焦点' },
        { key: '↑ / ↓', desc: '竖排时在按钮间移动焦点' },
        { key: 'Space / Enter', desc: '切换当前项状态' },
      ],
    },
  },
  'action-bar': {
    whenToUse: [
      '表格、文件列表或卡片墙多选后的底部悬浮批量操作栏（支持页面底部和容器内底部两种定位）',
    ],
    alternatives: [
      { slug: 'toolbar', when: '固定在区域顶部常驻的工具栏' },
      { slug: 'context-menu', when: '针对单条记录的右键快捷操作' },
    ],
    accessibility: {
      keys: [{ key: 'Esc', desc: '由业务绑定清空已选并收起操作栏' }],
      reducedMotion: 'useReducedMotion 开启时直接显隐，关闭位移动效',
    },
  },
  'hold-button': {
    whenToUse: [
      '高风险或不可逆操作（清空环境、回滚生产、撤销密钥），用按住进度防误触',
      '无需额外弹窗打断时替代二次确认',
    ],
    alternatives: [
      { slug: 'alert-dialog', when: '需要详细说明后果或让用户输入确认词' },
      { slug: 'swipe-to-confirm', when: '手机上的付款、转账等操作' },
      { slug: 'button', when: '普通可撤销操作' },
    ],
    accessibility: {
      keys: [{ key: 'Space / Enter', desc: '按住直至确认，提前松开取消' }],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  'swipe-to-confirm': {
    whenToUse: [
      '手机上的付款、转账、下单等要避免误触的操作',
      '操作要等服务器返回，需要在原地显示进行中、成功或失败',
    ],
    alternatives: [
      { slug: 'hold-button', when: '桌面端，或空间只够放一个按钮' },
      { slug: 'alert-dialog', when: '要先说明后果再确认' },
      { slug: 'button', when: '可以撤销的普通操作' },
    ],
    accessibility: {
      keys: [
        { key: 'Enter / Space', desc: '直接确认' },
      ],
      reducedMotion: '滑块直接到位，不播放滑动过程',
    },
  },
  // ── Labels & Icons ─────────────────────────────────────────────────────────
  'hue-tag': {
    whenToUse: [
      '按 9 种柔彩色区分分类、部门、环境或内容标签',
      '展示非状态语义的只读元信息',
    ],
    alternatives: [
      { slug: 'status-pill', when: '表达正常/警告/错误/信息/停用语义' },
      { slug: 'toggle', when: '标签需要点击切换筛选选中态' },
      { slug: 'combobox', when: '需要输入并增删多个标签（ComboboxTagInput）' },
      { slug: 'overflow-list', when: '标签太多，一行放不下' },
    ],
  },
  'status-pill': {
    whenToUse: [
      '表达 5 种固定业务状态：正常、注意、异常、信息、停用',
      '列表行、表格状态列或卡片标题旁的语义状态标记',
    ],
    alternatives: [
      { slug: 'hue-tag', when: '分类、标签或品牌主题，不带告警/成功语义' },
      { slug: 'status-dot', when: '空间紧凑，仅用圆点表示在线或告警状态' },
      { slug: 'count-badge', when: '只需展示数字角标或未读数' },
    ],
  },
  'status-dot': {
    whenToUse: [
      '头像、节点或设备名旁紧凑表示在线、告警、离线状态',
      '需要轻量呼吸动画提示实时运行中',
    ],
    alternatives: [
      { slug: 'status-pill', when: '需要文字直接说明状态含义' },
      { slug: 'count-badge', when: '需要表达具体数量' },
    ],
    accessibility: {
      reducedMotion: '开启减动效时停止呼吸脉冲动画',
    },
  },
  'count-badge': {
    whenToUse: [
      '菜单项、标签页或消息入口旁展示未读数与条目数',
    ],
    alternatives: [
      { slug: 'status-pill', when: '表达状态文字而非纯数字' },
      { slug: 'rolling-number', when: '大号 KPI 数字变化时需要平滑滚动过渡' },
    ],
  },
  'item-icon': {
    whenToUse: [
      '列表行、设置项或卡片次级标题旁的 14–20px 小图标容器（配 Phosphor 图标）',
    ],
    alternatives: [
      { slug: 'feature-icon', when: '24px 以上卡片主图标、功能入口或空状态（配 Kubai 图标）' },
      { slug: 'avatar', when: '展示人物头像或团队徽标' },
    ],
  },
  'feature-icon': {
    whenToUse: [
      '卡片主视觉、功能入口、应用图标或空状态 / 结果页（24px 以上）',
      '配 Kubai 图标，有立体、双色、线性三种样式，颜色跟随 9 种柔彩色，悬停时播放动效',
    ],
    alternatives: [
      { slug: 'item-icon', when: '控件内或列表行的 14–20px 小图标' },
      { slug: 'avatar', when: '展示真实用户或组织头像' },
    ],
  },
  // ── Inputs & Forms ─────────────────────────────────────────────────────────
  input: {
    whenToUse: [
      '单行文本、邮箱、搜索词或带前后缀的输入（InputGroup）',
    ],
    alternatives: [
      { slug: 'textarea', when: '多行备注、长描述或需要换行' },
      { slug: 'number-field', when: '带上下限、步长或加减步进的数值输入' },
      { slug: 'inline-edit', when: '阅读态展示文本，点击后原地进入编辑' },
      { slug: 'autocomplete', when: '允许自由输入同时给出联想建议' },
      { slug: 'password-field', when: '密码或令牌需要带显示、隐藏按钮' },
      { slug: 'time-field', when: '填写几点几分' },
      { slug: 'phone-field', when: '手机号，需要选国家或地区' },
      { slug: 'credit-card-field', when: '信用卡号、有效期和安全码' },
      { slug: 'iban-field', when: '国际银行账号' },
    ],
  },
  textarea: {
    whenToUse: [
      '多行说明、评论、原因填写或长文本表单字段',
    ],
    alternatives: [
      { slug: 'input', when: '单行文本输入' },
      { slug: 'ai-prompt-input', when: 'AI 对话底部带附件、模式和发送键的复合输入框' },
      { slug: 'trigger-menu', when: '输入 @、# 或 / 时要弹出建议' },
    ],
  },
  form: {
    whenToUse: [
      '配合 Field / FieldSet 统一处理表单提交、字段级错误汇总与校验状态',
    ],
    alternatives: [
      { slug: 'field', when: '只需单个带标签与错误提示的控件包装' },
      { slug: 'questionnaire', when: '一次只显示一题，答完再到下一题' },
    ],
  },
  'number-field': {
    whenToUse: [
      '数量、配额、阈值或金额等有步长与边界约束的数值输入',
      '需要键盘上下键微调、加减按钮或指针拖动调值（ScrubArea）',
    ],
    alternatives: [
      { slug: 'slider', when: '关注相对区间拖动，不要求逐位精确输入' },
      { slug: 'input', when: '邮编、编号等只是数字字符的文本' },
      { slug: 'phone-field', when: '手机号' },
      { slug: 'credit-card-field', when: '信用卡号、有效期和安全码' },
      { slug: 'time-field', when: '填写几点几分，而不是数量' },
    ],
    accessibility: {
      keys: [
        { key: '↑ / ↓', desc: '按步长增减数值' },
        { key: 'Shift + ↑ / Shift + ↓', desc: '按大步长增减数值' },
        { key: 'Home / End', desc: '分别跳到 min 或 max，需先设置对应的边界' },
      ],
    },
  },
  'password-field': {
    whenToUse: [
      '登录、注册、修改密码，或填写 API 令牌等需要遮住内容的字段',
      '注册和修改密码时设 autoComplete="new-password"，令牌设 autoComplete="off"',
    ],
    alternatives: [
      { slug: 'otp-field', when: '固定位数的短信验证码或动态口令' },
      { slug: 'input', when: '内容不需要遮住的单行文本' },
      { slug: 'key-value-list', when: '只展示已有密钥，不需要输入' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab', desc: '从输入框移到显示密码按钮' },
        { key: 'Space / Enter', desc: '焦点在按钮上时显示或隐藏密码' },
      ],
    },
  },
  'otp-field': {
    whenToUse: [
      '短信验证码、TOTP 动态口令、邀请码等固定位数的分格输入',
    ],
    alternatives: [
      { slug: 'password-field', when: '登录密码等长度不固定的保密内容' },
      { slug: 'input', when: '长度不固定的普通文本' },
    ],
    accessibility: {
      keys: [
        { key: '← / →', desc: '在输入格间移动光标' },
        { key: 'Backspace', desc: '删除当前位并退一格，当前格为空时删除前一位。后续数字前移' },
        { key: '⌘V / Ctrl+V', desc: '粘贴整段验证码，自动分填到各格' },
      ],
    },
  },
  'phone-field': {
    whenToUse: [
      '注册、收货、联系人等要填电话的表单',
      '用户来自多个国家，需要统一存成 +86… 的格式',
    ],
    alternatives: [
      { slug: 'otp-field', when: '填写短信验证码' },
      { slug: 'input', when: '分机号等不按国家规则写的号码' },
    ],
    accessibility: {
      keys: [
        { key: 'Enter / ↓', desc: '焦点在国家按钮上时打开列表' },
        { key: '↑ / ↓', desc: '在国家列表里移动' },
        { key: 'Enter', desc: '选中国家并回到输入框' },
        { key: 'Esc', desc: '关闭列表' },
      ],
    },
  },
  'credit-card-field': {
    whenToUse: [
      '付款、绑卡时填写信用卡',
      '卡号、有效期、安全码各占一格，配上自己的标签',
    ],
    alternatives: [
      { slug: 'iban-field', when: '填写收款的银行账户，而不是付款的卡' },
      { slug: 'otp-field', when: '填写验证码或支付密码' },
    ],
    accessibility: {
      keys: [
        { key: 'Backspace', desc: '当前项为空时退回上一项' },
      ],
    },
  },
  'iban-field': {
    whenToUse: [
      '向欧洲、中东等地区的银行账户付款',
      '录入供应商或员工的海外收款账户',
    ],
    alternatives: [
      { slug: 'credit-card-field', when: '填写付款用的信用卡' },
      { slug: 'input', when: '不使用 IBAN 的账号' },
    ],
  },
  slider: {
    whenToUse: [
      '在连续范围或刻度点（SliderMarks）内直观调节音量、预算、温度、阈值',
      '支持单点或双滑块区间选择',
    ],
    alternatives: [
      { slug: 'number-field', when: '需要精确输入具体数值或大范围数值' },
      { slug: 'scrub-slider', when: '参数面板里成排的数值，标签和数值都放在滑块里' },
      { slug: 'rating', when: '离散的 1–5 星评分' },
    ],
    accessibility: {
      keys: [
        { key: '← / → / ↑ / ↓', desc: '按步长调节滑块值' },
        { key: 'PageUp / PageDown', desc: '按大步长调节' },
        { key: 'Home / End', desc: '跳到当前滑块可达的最小值或最大值' },
      ],
    },
  },
  'scrub-slider': {
    whenToUse: [
      '参数面板里成排的数值，名称、数值和滑块要挤在一行',
      '需要边拖边看结果，偶尔也要输入精确数字',
    ],
    alternatives: [
      { slug: 'slider', when: '需要刻度文字、区间两端，或标签单独占一行' },
      { slug: 'number-field', when: '以输入精确数字为主' },
    ],
    accessibility: {
      keys: [
        { key: '← / →', desc: '减少或增加一步' },
        { key: 'Shift + ← / →', desc: '每次十步' },
        { key: 'Home / End', desc: '到最小值或最大值' },
        { key: 'Enter', desc: '用 ScrubSliderInput 时开始输入；再按一次保存，Esc 取消' },
      ],
      reducedMotion: '拖过两端时不再拉伸',
    },
  },
  'file-upload': {
    whenToUse: [
      '表单或导入流程中的文件拖拽上传、类型大小校验与队列展示',
    ],
    alternatives: [
      { slug: 'ai-prompt-input', when: 'AI 对话里随消息附带上下文附件' },
    ],
    accessibility: {
      keys: [{ key: 'Enter / Space', desc: '打开系统文件选择器' }],
    },
  },
  'inline-edit': {
    whenToUse: [
      '标题、标签、备注等以阅读为主、偶尔就地修改的字段',
    ],
    alternatives: [
      { slug: 'input', when: '始终处于表单填写态，直接展示输入框' },
    ],
    accessibility: {
      keys: [
        { key: 'Enter', desc: '进入编辑或提交当前修改' },
        { key: 'Esc', desc: '放弃修改并恢复原值' },
      ],
    },
  },
  questionnaire: {
    whenToUse: [
      '注册引导、需求收集、满意度调查等一次问一题的流程',
      '单选、多选和自由填写混排，选答题可以跳过，最后一起提交',
    ],
    alternatives: [
      { slug: 'form', when: '所有字段要同时看到，或需要逐个字段异步校验' },
      { slug: 'radio-group', when: '只有一道单选题' },
      { slug: 'stepper', when: '只展示流程走到哪一步，不收集答案' },
      { slug: 'ai-clarifying-question', when: '在 AI 对话里追问一个问题，答完收起成一行' },
    ],
    accessibility: {
      keys: [
        { key: '↑ / ↓', desc: '移到上一个或下一个答案，单选题同时选中' },
        { key: 'Space', desc: '选中单选项，或切换复选项' },
        { key: 'Enter', desc: '焦点在已选的答案或已填的输入框上时进入下一题，最后一题则提交' },
        { key: '⌘Enter / Ctrl+Enter', desc: '在任意位置进入下一题，最后一题则提交' },
        { key: '← / →', desc: '焦点不在单选项或输入框里时，回到上一题，或在作答后进入下一题' },
        { key: 'A–Z / 1–9', desc: '设置 shortcuts 后选择对应的答案，输入框中不触发' },
      ],
      reducedMotion: '开启减动效时进度条直接到位',
    },
  },
  // ── Selection ──────────────────────────────────────────────────────────────
  checkbox: {
    whenToUse: [
      '表单里的单条勾选（同意条款）或表格/列表的多选行',
      '父子级联需要半选（indeterminate）状态',
    ],
    alternatives: [
      { slug: 'switch', when: '拨动后立即生效的系统设置开关' },
      { slug: 'checkbox-group', when: '一组关联多选项需要统一状态与全选联动' },
      { slug: 'radio-group', when: '只能从多个选项里选一个' },
    ],
    accessibility: {
      keys: [{ key: 'Space', desc: '切换选中 / 未选中状态' }],
    },
  },
  'checkbox-group': {
    whenToUse: [
      '多个可同时勾选的偏好、权限或筛选项，含父级全选/半选联动',
    ],
    alternatives: [
      { slug: 'radio-group', when: '选项之间互斥，仅能选一项' },
      { slug: 'combobox', when: '多选项超过 8 个，需要搜索过滤或标签收纳' },
    ],
  },
  'radio-group': {
    whenToUse: [
      '2–6 个互斥表单选项，希望全部平铺可见并可附带说明',
    ],
    alternatives: [
      { slug: 'select', when: '选项超过 6 个，需要收进下拉列表节省空间' },
      { slug: 'segmented-control', when: '工具栏或卡片头部的紧凑即时切换' },
      { slug: 'checkbox-group', when: '允许同时勾选多项' },
      { slug: 'questionnaire', when: '连续问几道题，一次只显示一题' },
    ],
    accessibility: {
      keys: [
        { key: '↑ / ↓ / ← / →', desc: '在组内切换单选项' },
        { key: 'Space', desc: '选中当前聚焦项' },
      ],
    },
  },
  switch: {
    whenToUse: [
      '即时生效的二态设置（通知开关、暗色模式、功能启用）',
    ],
    alternatives: [
      { slug: 'checkbox', when: '需点击「保存/提交」才生效，或用于列表多选' },
      { slug: 'toggle', when: '工具栏里的图标/文字状态按钮（加粗、置顶）' },
    ],
    accessibility: {
      keys: [{ key: 'Space / Enter', desc: '切换开关状态' }],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  'segmented-control': {
    whenToUse: [
      '2–5 个互斥视图、周期或筛选条件的即时切换（如 日 / 周 / 月）',
      '作为工具栏或卡片头部的紧凑状态切换器',
    ],
    alternatives: [
      { slug: 'tabs', when: '每个选项对应一块独立的内容面板（TabPanel）' },
      { slug: 'radio-group', when: '表单内提交单选值，且选项带多行说明' },
      { slug: 'select', when: '选项超过 5 个或文字较长，放不下横排胶囊' },
    ],
    accessibility: {
      keys: [
        { key: '← / →', desc: '将焦点移到相邻分段，保留当前选择' },
        { key: 'Home / End', desc: '将焦点移到第一个或最后一个分段' },
        { key: 'Enter / Space', desc: '选中聚焦的分段' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  select: {
    whenToUse: [
      '从固定选项中单选或多选，选完收起，触发按钮上显示结果',
      '表单提交字段（状态、国家、角色、排序方式）',
      '选项较多时套一层 SelectFilterProvider，在下拉列表顶部加搜索框',
    ],
    alternatives: [
      { slug: 'combobox', when: '希望直接在输入框里打字查找，或需要多选标签（ComboboxTagInput）' },
      { slug: 'listbox', when: '选项要一直展开在页面里，且不随表单提交' },
      { slug: 'autocomplete', when: '允许用户输入列表里不存在的自由值，仅提供联想' },
      { slug: 'segmented-control', when: '只有 2–4 个短选项，直接平铺点击更高效' },
      { slug: 'menu', when: '点击列表项执行的是动作/命令，而不是选中并保留一个表单值' },
    ],
    accessibility: {
      keys: [
        { key: 'Space / Enter / ↓', desc: '展开选项列表' },
        { key: '↑ / ↓', desc: '高亮上一项或下一项' },
        { key: 'Enter', desc: '单选时选中高亮项并关闭列表。多选时切换该项的选中状态，列表保持打开' },
        { key: 'Esc', desc: '关闭列表，保留已做的选择' },
        { key: 'A–Z', desc: '在 SelectFilterProvider 内打开列表后筛选选项' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  combobox: {
    whenToUse: [
      '主要靠打字查找，输入框本身就是入口，结果仍受限于候选项',
      '需要芯片式多选标签输入（ComboboxTagInput）',
    ],
    alternatives: [
      { slug: 'select', when: '先点开再选，搜索只是辅助（SelectFilterProvider）' },
      { slug: 'autocomplete', when: '允许自由文本输入，候选仅作补全提示' },
      { slug: 'command', when: '全局搜索、跳转页面或执行命令' },
    ],
    accessibility: {
      keys: [
        { key: '↑ / ↓', desc: '在过滤结果中移动高亮项' },
        { key: 'Enter', desc: '选中高亮项，多选时切换选中状态。ComboboxTagInput 将输入内容添加为标签' },
        { key: 'Backspace', desc: '输入为空时删除最后一个标签。ComboboxTagInput 第一次按下标记标签，第二次删除' },
        { key: 'Esc', desc: '关闭下拉列表' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  autocomplete: {
    whenToUse: [
      '搜索框、邮箱地址或自定义标签，允许用户保留自己输入的任意文本',
      '下拉建议只是输入辅助，不强制限制在列表范围内',
    ],
    alternatives: [
      { slug: 'combobox', when: '必须从给定集合里选值，不允许任意文本' },
      { slug: 'select', when: '选项少且不需要键盘打字过滤' },
      { slug: 'trigger-menu', when: '只针对文本里 @、/ 后面的那一段给建议' },
    ],
    accessibility: {
      keys: [
        { key: '↑ / ↓', desc: '在建议项间移动高亮' },
        { key: 'Enter', desc: '将高亮的建议填入输入框' },
        { key: 'Esc', desc: '收起建议列表' },
      ],
    },
  },
  listbox: {
    whenToUse: [
      '选项始终展开在卡片、侧栏或设置页里，点一下就选中',
      '需要连选、按住修饰键多选，或像文件列表那样用方向键切换',
    ],
    alternatives: [
      { slug: 'select', when: '值要随表单提交，或需要收起列表节省空间' },
      { slug: 'radio-group', when: '表单里 2–6 个互斥选项' },
      { slug: 'checkbox-group', when: '表单里可同时勾选的选项' },
      { slug: 'menu', when: '点击后执行操作，而不是选中一个值' },
      { slug: 'sortable-list', when: '要调整各项的顺序' },
    ],
    accessibility: {
      keys: [
        { key: '↑ / ↓', desc: '移动焦点。横排时用 ← / →' },
        { key: 'Home / End', desc: '跳到第一项或最后一项' },
        { key: 'Space / Enter', desc: '选中当前项，多选时切换选中状态' },
        { key: 'Shift + ↑ / Shift + ↓', desc: '多选时扩大或缩小连选范围' },
        { key: 'A–Z', desc: '跳到以输入文字开头的选项' },
      ],
    },
  },
  rating: {
    whenToUse: [
      '评价、满意度或优先级打分（支持半星与只读展示）',
    ],
    alternatives: [
      { slug: 'slider', when: '连续数值或大刻度打分（如 0–100）' },
      { slug: 'radio-group', when: '每个档位需要独立文字标签' },
    ],
    accessibility: {
      keys: [
        { key: '← / ↓', desc: '降低评分' },
        { key: '→ / ↑', desc: '提高评分' },
        { key: 'Home / End', desc: '跳到最低分或最高分' },
      ],
    },
  },
  'color-swatch': {
    whenToUse: [
      '从预设色板（默认 Glaze 9 色系或自定义色值）中选择主题色或标签色',
    ],
    alternatives: [
      { slug: 'color-picker', when: '可以选任意颜色' },
      { slug: 'radio-group', when: '选项以文字说明为主而非直观色块' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab', desc: '移到当前选中的颜色' },
        { key: '← / → / ↑ / ↓', desc: '选中上一个或下一个颜色' },
        { key: 'Space', desc: '选中聚焦的颜色' },
      ],
    },
  },
  'color-picker': {
    whenToUse: [
      '主题色、品牌色、标注颜色等要选任意颜色的地方',
      '需要粘贴色值，或从屏幕上吸取颜色',
    ],
    alternatives: [
      { slug: 'color-swatch', when: '只能从固定几种颜色里选' },
    ],
    accessibility: {
      keys: [
        { key: '← / →', desc: '在色板上调饱和度，在滑杆上调色相或不透明度' },
        { key: '↑ / ↓', desc: '在色板上调亮度' },
        { key: 'Shift + ← → ↑ ↓', desc: '每次十步' },
        { key: 'Enter', desc: '应用输入的颜色' },
      ],
    },
  },
  'emoji-picker': {
    whenToUse: [
      '聊天、评论里插入表情或回应消息',
      '给页面、分组、状态选一个图标',
    ],
    alternatives: [
      { slug: 'trigger-menu', when: '输入 : 后在光标处提示表情' },
      { slug: 'toggle-group', when: '只有几个固定的回应' },
    ],
    accessibility: {
      keys: [
        { key: '← → ↑ ↓', desc: '在表情间移动' },
        { key: 'Enter', desc: '选中' },
        { key: 'Space', desc: '有肤色可选时打开肤色' },
        { key: 'A–Z', desc: '回到搜索框并筛选' },
      ],
    },
  },
  // ── Date & Time ────────────────────────────────────────────────────────────
  calendar: {
    whenToUse: [
      '预约页、日程面板或侧栏里需要直接展示月历网格',
    ],
    alternatives: [
      { slug: 'date-picker', when: '作为表单字段，点击输入框再弹出日历' },
    ],
    accessibility: {
      keys: [
        { key: '← / →', desc: '按天移动日期焦点' },
        { key: '↑ / ↓', desc: '按周移动日期焦点' },
        { key: 'PageUp / PageDown', desc: '切换上一月或下一月' },
      ],
    },
  },
  'date-picker': {
    whenToUse: [
      '表单里点开日历，选一天或一段日期',
      '日历旁要有「今天」「近 7 天」这类快捷选项',
    ],
    alternatives: [
      { slug: 'week-picker', when: '按整周选择' },
      { slug: 'month-picker', when: '按整月选择' },
      { slug: 'quarter-picker', when: '按季度选择' },
      { slug: 'year-picker', when: '按年选择' },
      { slug: 'calendar', when: '只要一张日历，不需要弹出、清除和快捷选项' },
      { slug: 'select', when: '只在几个固定区间里挑（近 7 天、近 30 天）' },
      { slug: 'time-field', when: '填写几点几分' },
    ],
    accessibility: {
      keys: [
        { key: '↑ / ↓ / ← / →', desc: '在日期间移动' },
        { key: 'Enter / Space', desc: '选中' },
        { key: 'Esc', desc: '关闭弹层' },
      ],
    },
  },
  'week-picker': {
    whenToUse: [
      '周报、排班、考勤按整周选择',
    ],
    alternatives: [
      { slug: 'date-picker', when: '选具体某一天，或任意起止日期' },
      { slug: 'month-picker', when: '按整月选择' },
    ],
    accessibility: {
      keys: [
        { key: '↑ / ↓', desc: '移到上一周或下一周' },
        { key: 'Enter / Space', desc: '选中这一周' },
        { key: 'Esc', desc: '关闭弹层' },
      ],
    },
  },
  'month-picker': {
    whenToUse: [
      '账单、预算、工资条按月份查看',
      '入职月份、保质期等只精确到月的日期',
    ],
    alternatives: [
      { slug: 'date-picker', when: '选具体某一天' },
      { slug: 'quarter-picker', when: '按季度选择' },
      { slug: 'credit-card-field', when: '填写信用卡有效期' },
    ],
    accessibility: {
      keys: [
        { key: '← → ↑ ↓', desc: '移到相邻的一项' },
        { key: 'Home / End', desc: '到这一行的开头或结尾' },
        { key: 'PageUp / PageDown', desc: '往前或往后翻一页' },
        { key: 'Enter / Space', desc: '选中' },
        { key: 'Esc', desc: '关闭弹层' },
      ],
    },
  },
  'quarter-picker': {
    whenToUse: [
      '财报、OKR 按季度查看',
    ],
    alternatives: [
      { slug: 'month-picker', when: '按整月选择' },
      { slug: 'year-picker', when: '按年选择' },
    ],
    accessibility: {
      keys: [
        { key: '← → ↑ ↓', desc: '移到相邻的一项' },
        { key: 'Home / End', desc: '到这一行的开头或结尾' },
        { key: 'PageUp / PageDown', desc: '往前或往后翻一页' },
        { key: 'Enter / Space', desc: '选中' },
        { key: 'Esc', desc: '关闭弹层' },
      ],
    },
  },
  'year-picker': {
    whenToUse: [
      '年报、年度目标按年查看',
      '毕业年份、出厂年份等只填年份的字段',
    ],
    alternatives: [
      { slug: 'quarter-picker', when: '按季度选择' },
      { slug: 'number-field', when: '年份跨度很大，直接输入更快' },
    ],
    accessibility: {
      keys: [
        { key: '← → ↑ ↓', desc: '移到相邻的一项' },
        { key: 'Home / End', desc: '到这一行的开头或结尾' },
        { key: 'PageUp / PageDown', desc: '往前或往后翻一页' },
        { key: 'Enter / Space', desc: '选中' },
        { key: 'Esc', desc: '关闭弹层' },
      ],
    },
  },
  'time-field': {
    whenToUse: [
      '营业时间、提醒、排班等用键盘直接输入的具体时刻',
      '值是 24 小时制的 HH:mm 字符串，没填完整时为 null',
    ],
    alternatives: [
      { slug: 'date-picker', when: '选择日期或日期区间' },
      { slug: 'select', when: '只能从固定时段里选一个' },
      { slug: 'number-field', when: '填写时长，而不是几点几分' },
    ],
    accessibility: {
      keys: [
        { key: '0–9', desc: '填写当前段，填满后跳到下一段' },
        { key: '← / →', desc: '移到上一段或下一段' },
        { key: '↑ / ↓', desc: '当前段加一或减一' },
        { key: 'PageUp / PageDown', desc: '小时加减 2，分钟和秒加减 15' },
        { key: 'Home / End', desc: '设为当前段的最小值或最大值' },
        { key: 'A / P', desc: '焦点在上午、下午段时直接切换' },
        { key: 'Backspace', desc: '清空当前段，已为空时退回上一段' },
      ],
    },
  },
  // ── Navigation & Menus ─────────────────────────────────────────────────────
  tabs: {
    whenToUse: [
      '同一页面内切换多块互斥的内容面板（TabPanel）',
    ],
    alternatives: [
      { slug: 'segmented-control', when: '只需切换筛选条件或图表周期，没有独立 TabPanel' },
      { slug: 'accordion', when: '内容块需要垂直依次展开对比，不互斥隐藏' },
      { slug: 'sidebar', when: '应用级多页面路由导航' },
      { slug: 'carousel', when: '左右滑动浏览一组同类内容' },
    ],
    accessibility: {
      keys: [
        { key: '← / →', desc: '水平标签页间移动焦点' },
        { key: 'Home / End', desc: '跳到首尾标签页' },
        { key: 'Enter / Space', desc: '激活标签页（手动激活模式下）' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  breadcrumb: {
    whenToUse: [
      '3 层及以上的深层目录、文件浏览器或设置子页，标明当前位置并支持快速回溯',
    ],
    alternatives: [
      { slug: 'tabs', when: '同层级视图切换，而非父子层级路径' },
      { slug: 'stepper', when: '有先后顺序的线性流程步骤' },
      { slug: 'overflow-list', when: '路径太长，要把中间几层收起来' },
    ],
  },
  pagination: {
    whenToUse: [
      '后端分页的列表、搜索结果或商品卡片墙，明确展示页码与跳转',
    ],
    alternatives: [
      { slug: 'data-table', when: '内置排序、筛选、分页和批量操作的完整数据表格' },
    ],
  },
  stepper: {
    whenToUse: [
      '多步骤向导、审批节点或导入流程，明确当前所处步骤与完成状态',
    ],
    alternatives: [
      { slug: 'timeline', when: '展示已发生的日志事件流而非流程进度' },
      { slug: 'tabs', when: '各个面板无先后依赖，可任意自由跳转' },
      { slug: 'questionnaire', when: '每一步是一道题，要收集答案' },
    ],
  },
  'navigation-menu': {
    whenToUse: [
      '站点顶部导航栏，悬停或点击展开多列分组链接与产品入口',
    ],
    alternatives: [
      { slug: 'sidebar', when: '应用左侧持久展开的多级导航目录' },
      { slug: 'tabs', when: '同一页面内的内容视图切换' },
      { slug: 'menubar', when: '应用内命令式下拉菜单栏' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab / ← / →', desc: '在顶级导航项间移动' },
        { key: 'Enter / Space', desc: '聚焦触发按钮时展开导航面板' },
        { key: 'Enter', desc: '打开聚焦的链接' },
        { key: 'Esc', desc: '收起导航面板' },
      ],
    },
  },
  sidebar: {
    whenToUse: [
      '应用级持久左侧导航栏，支持折叠收起与移动端自动切换为抽屉',
    ],
    alternatives: [
      { slug: 'drawer', when: '临时打开、用完即关的详情或筛选侧栏' },
      { slug: 'navigation-menu', when: '页面顶部的横向站点导航' },
    ],
    accessibility: {
      keys: [
        { key: 'Enter / Space', desc: '聚焦切换按钮后展开或收起侧边栏' },
        { key: '⌘B / Ctrl+B', desc: '默认切换侧边栏。用 shortcut 更换按键，设为 false 或启用 contained 时停用' },
      ],
    },
  },
  menu: {
    whenToUse: [
      '点击按钮展开一组操作命令（编辑、复制、导出、删除）或子菜单',
      '菜单项触发动作或勾选设置，不充当表单取值控件',
      '菜单项较多时套一层 MenuFilterProvider，在菜单顶部加搜索框',
      'MenuShortcut 只显示按键，快捷键由应用绑定',
    ],
    alternatives: [
      { slug: 'select', when: '需要选定一个值并回显在触发按钮上' },
      { slug: 'context-menu', when: '在画布、行或卡片上右键唤起操作菜单' },
      { slug: 'command', when: '在整个应用里搜索页面和命令' },
      { slug: 'popover', when: '弹层内放表单、滑块或自定义图文内容而非纯命令列表' },
    ],
    accessibility: {
      keys: [
        { key: 'Enter / Space / ↓', desc: '打开菜单' },
        { key: '↑ / ↓', desc: '在菜单项间移动' },
        { key: '→ / ←', desc: '展开或收起子菜单' },
        { key: 'Esc', desc: '关闭菜单并归还焦点' },
        { key: 'A–Z', desc: '在 MenuFilterProvider 内打开菜单后筛选菜单项' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  'context-menu': {
    whenToUse: [
      '表格行、文件树节点、画布元素或聊天消息的右键快捷操作',
      '把高频次级操作藏进右键，避免每个节点堆满图标按钮',
      '子菜单选项较多时，在 ContextMenuSub 外套一层 MenuFilterProvider 加搜索框。右键菜单本身不支持搜索',
      'ContextMenuShortcut 只显示按键，快捷键由应用绑定',
    ],
    alternatives: [
      { slug: 'menu', when: '需要页面上可见的「更多」触发按钮（对触屏用户更友好）' },
      { slug: 'action-bar', when: '同时勾选多条记录进行批量操作' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab', desc: '聚焦触发区。默认的 div 需设置 tabIndex={0}' },
        { key: 'Menu / Shift + F10', desc: '打开聚焦区域的右键菜单。可用按键取决于系统和浏览器' },
        { key: '↑ / ↓', desc: '在菜单项间移动' },
        { key: 'Enter', desc: '执行当前菜单项' },
        { key: 'Esc', desc: '关闭右键菜单' },
      ],
    },
  },
  menubar: {
    whenToUse: [
      '桌面端编辑器、IDE 或工作台顶部的多组水平菜单栏（文件 / 编辑 / 视图）',
      '某个菜单选项较多时，在 MenubarMenu 或 MenubarSub 外套一层 MenuFilterProvider 加搜索框',
      'MenubarShortcut 只显示按键，快捷键由应用绑定',
    ],
    alternatives: [
      { slug: 'navigation-menu', when: '营销站或文档站顶部带富内容下拉的站点导航' },
      { slug: 'toolbar', when: '以单点图标按钮、切换键为主的操作工具条' },
    ],
    accessibility: {
      keys: [
        { key: '← / →', desc: '在顶层菜单组间切换' },
        { key: '↑ / ↓', desc: '在展开菜单项间移动' },
        { key: 'Esc', desc: '关闭当前菜单' },
      ],
    },
  },
  command: {
    whenToUse: [
      '在一个面板中搜索页面、跳转或执行命令',
      'CommandShortcut 只显示按键，快捷键由应用绑定',
    ],
    alternatives: [
      { slug: 'combobox', when: '表单内针对单一字段的下拉搜索选择' },
      { slug: 'menu', when: '一个按钮下的一组操作，不跨页面搜索' },
      { slug: 'trigger-menu', when: '在输入框里输入 / 就地选择命令' },
    ],
    accessibility: {
      keys: [
        { key: '⌘K / Ctrl+K', desc: '需由应用绑定才能打开 CommandDialog' },
        { key: '↑ / ↓', desc: '在匹配命令间移动' },
        { key: 'Enter', desc: '执行当前高亮命令' },
        { key: 'Esc', desc: '关闭 CommandDialog 弹窗' },
      ],
    },
  },
  'trigger-menu': {
    whenToUse: [
      '评论、聊天等多行文本里用 @ 提到人、用 # 引用条目、用 / 选择命令',
      '一个输入框里有多种触发字符，各自对应不同的建议',
    ],
    alternatives: [
      { slug: 'autocomplete', when: '建议针对整个输入框的内容，而不是其中一段' },
      { slug: 'command', when: '全局搜索、跳转页面或执行命令' },
      { slug: 'menu', when: '点按钮打开操作列表' },
    ],
    accessibility: {
      keys: [
        { key: '↑ / ↓', desc: '在建议间移动高亮，焦点留在输入框' },
        { key: 'Enter / Tab', desc: '用高亮的建议替换触发字符和后面的文字' },
        { key: 'Esc', desc: '关闭建议，保留已输入的文字' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  // ── Overlays ───────────────────────────────────────────────────────────────
  tooltip: {
    whenToUse: [
      '为纯图标按钮、截断文本或快捷键补充一行简短说明',
      '内容只读，绝不在内部放链接或按钮',
    ],
    alternatives: [
      { slug: 'popover', when: '需要包含按钮、链接或表单控件' },
      { slug: 'preview-card', when: '悬停展示富媒体预览卡片' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab', desc: '聚焦触发器时自动显示提示' },
        { key: 'Esc', desc: '立即隐藏提示' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  popover: {
    whenToUse: [
      '点击触发器后在就近位置展开表单、筛选器、快捷设置或复杂交互内容',
    ],
    alternatives: [
      { slug: 'tooltip', when: '仅展示简短纯文字提示，里面没有任何可点击控件' },
      { slug: 'preview-card', when: '鼠标悬停在链接/用户名上预览卡片信息' },
      { slug: 'menu', when: '弹层里只是垂直排列的命令项' },
      { slug: 'floating-panel', when: '要一直开着，还能拖到别处' },
    ],
    accessibility: {
      keys: [
        { key: 'Enter / Space', desc: '聚焦触发按钮时打开或关闭气泡卡片' },
        { key: 'Tab / Shift + Tab', desc: '按顺序移动焦点。默认情况下，焦点移出时关闭气泡卡片' },
        { key: 'Esc', desc: '关闭并将焦点归还触发器' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  'preview-card': {
    whenToUse: [
      '悬停或聚焦链接、用户名、工单号时展示只读摘要卡片',
    ],
    alternatives: [
      { slug: 'popover', when: '需要点击打开并在内部操作按钮或表单' },
      { slug: 'tooltip', when: '只需一行简短文字说明' },
      { slug: 'lightbox', when: '点击后全屏看大图' },
    ],
    accessibility: {
      keys: [{ key: 'Esc', desc: '收起悬停预览卡片' }],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  dialog: {
    whenToUse: [
      '需要用户专注完成一个独立任务（新建项目、编辑表单、查看详情）',
      '允许点击遮罩或按 Esc 随时取消退出',
    ],
    alternatives: [
      { slug: 'alert-dialog', when: '不可逆删除或关键确认，禁止点遮罩误关' },
      { slug: 'drawer', when: '内容较长（日志、审批详情、筛选器）或希望保留主页面上下文' },
      { slug: 'popover', when: '轻量设置或就地编辑，不需要整页遮罩打断' },
      { slug: 'floating-panel', when: '打开后还要继续操作页面，窗口能拖动和缩放' },
      { slug: 'lightbox', when: '只是点开看大图' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab / Shift + Tab', desc: '焦点限制在对话框内循环' },
        { key: 'Esc', desc: '关闭对话框并将焦点归还触发器' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  'alert-dialog': {
    whenToUse: [
      '删除数据、停用账号或放弃未保存的改动前的二次确认',
      '点击遮罩不会关闭对话框，按 Esc 可以关闭',
    ],
    alternatives: [
      { slug: 'dialog', when: '常规表单或信息展示弹窗' },
      { slug: 'hold-button', when: '希望原地长按防误触，避免弹窗打断节奏' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab / Shift + Tab', desc: '在对话框内的可聚焦控件间循环' },
        { key: 'Esc', desc: '关闭对话框，不触发取消按钮的点击事件' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  drawer: {
    whenToUse: [
      '承载详情侧栏、多条件筛选面板、配置表单或移动端底部操作面板',
      '通过 side（right / left / bottom / top）和 DrawerContent 的 className 控制尺寸',
    ],
    alternatives: [
      { slug: 'dialog', when: '短平快的居中焦点任务' },
      { slug: 'sidebar', when: '需要常驻页面一侧、不遮挡主画布的导航栏' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab / Shift + Tab', desc: '焦点保持在抽屉内部' },
        { key: 'Esc', desc: '关闭抽屉并归还焦点' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  lightbox: {
    whenToUse: [
      '相册、商品图、聊天图片、签收照片等，点开看大图',
    ],
    alternatives: [
      { slug: 'dialog', when: '大图旁边还有表单或较长的说明' },
      { slug: 'preview-card', when: '悬停时看一眼小图即可' },
    ],
    accessibility: {
      keys: [
        { key: 'Enter', desc: '聚焦缩略图时打开大图' },
        { key: '← / →', desc: '上一张、下一张' },
        { key: 'Esc', desc: '关闭图片并把焦点还给触发器' },
        { key: 'Tab / Shift + Tab', desc: '在关闭、切换和附加按钮之间循环' },
      ],
      reducedMotion: '系统开启减动效时直接显示和关闭，不播放展开动画',
    },
  },
  'floating-panel': {
    whenToUse: [
      '便签、通话、助手、属性面板等要边看页面边用的内容',
      '用户需要自己决定窗口放在哪里、多大',
    ],
    alternatives: [
      { slug: 'dialog', when: '需要先处理完才能继续' },
      { slug: 'drawer', when: '固定停在屏幕一侧' },
      { slug: 'popover', when: '跟着某个按钮出现，用完就关' },
    ],
    accessibility: {
      keys: [
        { key: '← → ↑ ↓', desc: '焦点在移动按钮上时移动面板，按住 Shift 移动更多' },
        { key: 'Home / End', desc: '贴到左边或右边' },
        { key: 'PageUp / PageDown', desc: '贴到顶部或底部' },
        { key: 'Esc', desc: '关闭面板' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  // ── Feedback ───────────────────────────────────────────────────────────────
  alert: {
    whenToUse: [
      '页面顶部或区块内持久展示的系统通知、配额告警、校验摘要或升级提示',
    ],
    alternatives: [
      { slug: 'toast', when: '操作结果的短暂浮层提示，无需占页面版面' },
      { slug: 'status-pill', when: '行内紧凑的单词级状态标记' },
      { slug: 'empty-state', when: '整个区域没有数据时的大面积占位提示' },
    ],
  },
  toast: {
    whenToUse: [
      '操作完成后的轻量异步反馈（已保存、已发送、已复制、撤回动作），几秒后自动消失',
    ],
    alternatives: [
      { slug: 'alert', when: '需要持续停留在页面内容中让用户阅读或处理' },
      { slug: 'alert-dialog', when: '必须阻断流程并等待用户确认' },
    ],
    accessibility: {
      keys: [{ key: 'Esc', desc: '关闭当前聚焦的通知' }],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  progress: {
    whenToUse: [
      '展示有明确起点和终点的任务进度（上传、构建、同步、导出），支持不确定加载态',
    ],
    alternatives: [
      { slug: 'meter', when: '展示静态配额、容量占用或健康评分而非进行中任务' },
      { slug: 'radial-chart', when: '需要环形进度或仪表盘视觉表现' },
      { slug: 'skeleton', when: '页面内容首次加载占位，不强调百分比' },
    ],
    accessibility: {
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  meter: {
    whenToUse: [
      '表达静态区间内的占用比例或读数（存储空间、CPU 水位、Token 配额、风险分）',
    ],
    alternatives: [
      { slug: 'progress', when: '表达正在推进并最终完成的异步任务进度' },
      { slug: 'bullet-chart', when: '需要同时对比目标线与多段阈值背景' },
      { slug: 'ai-context-meter', when: 'AI 对话里带模型切换和分项明细的上下文窗口仪表' },
    ],
  },
  skeleton: {
    whenToUse: [
      '已知目标布局结构的异步加载占位，减少内容到达后的抖动',
      '放在任意柔彩或深色 Tile 内自动适配占位底色',
    ],
    alternatives: [
      { slug: 'progress', when: '可量化完成百分比的任务（上传、导入、导出）' },
      { slug: 'empty-state', when: '加载已完成但结果为空' },
      { slug: 'aspect-ratio', when: '图片或视频只需按固定比例留出位置' },
    ],
    accessibility: {
      reducedMotion: '开启减动效时关闭 shimmer / pulse 闪烁，保持静态占位块',
    },
  },
  'empty-state': {
    whenToUse: [
      '列表、表格、搜索结果或对话无内容时的占位提示与下一步操作',
      '统一替代手写的居中空态块',
    ],
    alternatives: [
      { slug: 'alert', when: '页面已有主内容，只需顶部提示警告或错误信息' },
      { slug: 'skeleton', when: '数据仍在加载中，尚未确定为空' },
    ],
  },
  'confetti': {
    whenToUse: [
      '完成引导、达成目标、付款成功等值得庆祝的时刻',
    ],
    alternatives: [
      { slug: 'toast', when: '只需告诉用户操作成功了' },
    ],
    accessibility: {
      reducedMotion: '不播放',
    },
  },
  // ── Data Display ───────────────────────────────────────────────────────────
  table: {
    whenToUse: [
      '轻量静态数据展示、键值对比或已由外部控制好数据的简单表格',
    ],
    alternatives: [
      { slug: 'data-table', when: '需要列排序、搜索过滤、列显隐、分页或勾选批量操作' },
      { slug: 'key-value-list', when: '只展示单条对象的属性名与值' },
    ],
  },
  'data-table': {
    whenToUse: [
      '中后台管理列表：内置 TanStack Table 排序、搜索过滤、列显示切换、分页与多选 ActionBar',
    ],
    alternatives: [
      { slug: 'table', when: '无交互的简单静态表格，不需要引入 TanStack Table' },
      { slug: 'tree-view', when: '数据为不规则深度的父子层级树' },
    ],
  },
  'key-value-list': {
    whenToUse: [
      '展示对象详情、工单属性、环境配置或含密钥的只读键值对',
      '内置复制与脱敏密钥显隐（KeyValueSecret），明文可在点开时再向服务端请求',
    ],
    alternatives: [
      { slug: 'table', when: '展示多行同构记录的二维对比' },
      { slug: 'json-viewer', when: '展示嵌套层级未知的原始 JSON 载荷' },
    ],
  },
  'tree-view': {
    whenToUse: [
      '文件目录、组织架构、多级分类或代码仓库结构的展开与选中',
    ],
    alternatives: [
      { slug: 'sidebar', when: '一级或两级固定的应用侧栏导航' },
      { slug: 'json-viewer', when: '展示带数据类型着色的只读 JSON 对象' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab / Shift + Tab', desc: '在可见控件间移动焦点' },
        { key: '→ / ←', desc: '→ 展开当前目录，← 收起当前目录' },
        { key: 'Enter / Space', desc: '展开或收起目录，或选中叶节点' },
      ],
    },
  },
  'sortable-list': {
    whenToUse: [
      '调整优先级、步骤、图片或表格列的顺序',
    ],
    alternatives: [
      { slug: 'data-table', when: '按某一列自动排序' },
      { slug: 'listbox', when: '只选择，不调整顺序' },
    ],
    accessibility: {
      keys: [
        { key: 'Space / Enter', desc: '拿起或放下' },
        { key: '← → ↑ ↓', desc: '移动拿起的项' },
        { key: 'Esc', desc: '放回原来的位置' },
      ],
    },
  },
  timeline: {
    whenToUse: [
      '按时间顺序记录已发生的事件流：物流轨迹、发布记录、工单动态、审计流',
    ],
    alternatives: [
      { slug: 'stepper', when: '引导用户按顺序完成待办步骤（向导、结账、导入流程）' },
      { slug: 'ai-trace-waterfall', when: '需要按毫秒级时间轴和耗时条展示嵌套 Span 调用链' },
    ],
  },
  accordion: {
    whenToUse: [
      '一组结构相同的 FAQ、配置分类或详情分段，支持单项或多项同时展开',
    ],
    alternatives: [
      { slug: 'collapsible', when: '只有一个独立的展开/收起区域' },
      { slug: 'tabs', when: '各区块地位平等且每次只看其中一个' },
    ],
    accessibility: {
      keys: [
        { key: 'Enter / Space', desc: '展开或收起当前面板' },
        { key: 'Tab / Shift + Tab', desc: '按页面顺序移动焦点，包括展开内容中的可聚焦控件' },
      ],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  collapsible: {
    whenToUse: [
      '单个「高级设置」「更多筛选」「展开详情」的局部显隐控制',
    ],
    alternatives: [
      { slug: 'accordion', when: '多组平级折叠项需要统一编排或手风琴互斥' },
    ],
    accessibility: {
      keys: [{ key: 'Enter / Space', desc: '切换展开 / 收起状态' }],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  carousel: {
    whenToUse: [
      '空间有限，要横向或纵向滑动浏览一组同类内容：推荐商品、活动、评价、新手引导',
    ],
    alternatives: [
      { slug: 'grid', when: '空间足够，所有卡片应该一眼看全' },
      { slug: 'tabs', when: '面板各有名称，用户要直接跳到其中一个' },
      { slug: 'scroll-area', when: '内容自由滚动，不需要逐张对齐和翻页按钮' },
      { slug: 'stepper', when: '有先后顺序的流程，需要显示每一步的完成状态' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab / Shift + Tab', desc: '在按钮、指示点和内容间移动焦点，焦点进入屏外的内容时自动滚到那一张' },
        { key: '← / →', desc: '焦点在轮播内时切换到上一张、下一张；从右到左排版时方向相反' },
        { key: '↑ / ↓', desc: '纵向轮播中切换到上一张、下一张' },
      ],
      reducedMotion: '系统开启减动效时，翻页直接跳到目标位置，不再滑动',
    },
  },
  'rolling-number': {
    whenToUse: [
      '实时看板、价格、计数器或 KPI 数值变化时的平滑数字过渡',
      '自动按当前值推断小数位数并保持等宽不抖动',
    ],
    alternatives: [
      { slug: 'count-badge', when: '导航或标签旁的小号静态角标数' },
    ],
    accessibility: {
      reducedMotion: 'useReducedMotion 开启时直接跳到目标数值，不做中间帧插值',
    },
  },
  'json-viewer': {
    whenToUse: [
      '调试面板、Webhook 载荷、API 响应或工具调用原始参数查看',
      '需要按节点折叠与复制 JSONPath',
    ],
    alternatives: [
      { slug: 'key-value-list', when: '扁平、面向业务用户的属性列表' },
      { slug: 'ai-code-block', when: '展示整段源码或命令行输出' },
    ],
  },
  'qr-code': {
    whenToUse: [
      '扫码登录、加群、付款、连接 Wi-Fi',
      '要打印或下载的码，用 downloadCodeImage 存成图片',
    ],
    alternatives: [
      { slug: 'barcode', when: '扫码枪读取的运单、商品编号' },
      { slug: 'matrix-code', when: '零件、药品、车票等指定了其他码制' },
      { slug: 'copy-button', when: '用户就在这台设备上打开链接' },
    ],
  },
  'barcode': {
    whenToUse: [
      '运单、库存标签、会员卡等给扫码枪读取的编号',
      '商品包装上的 EAN、UPC 条码',
    ],
    alternatives: [
      { slug: 'qr-code', when: '给手机扫，或内容是链接' },
      { slug: 'matrix-code', when: '空间很小但内容较长' },
    ],
  },
  'matrix-code': {
    whenToUse: [
      '零件、药品标识（Data Matrix）',
      '车票（Aztec）、登机牌和证件（PDF417）',
    ],
    alternatives: [
      { slug: 'qr-code', when: '没有指定码制，给手机扫' },
      { slug: 'barcode', when: '扫码枪读取的短编号' },
    ],
  },
  // ── Charts & DataViz ───────────────────────────────────────────────────────
  chart: {
    whenToUse: [
      '所有 Recharts 图表的统一容器（ChartContainer）、色板映射、图例与浮层 Tooltip',
      '给 ChartContainer 传入非空的 a11ySummary 数组后，可聚焦图表并用方向键逐点读取',
    ],
    alternatives: [
      { slug: 'line-chart', when: '直接绘制时间序列折线图，无需手写 Recharts 容器' },
      { slug: 'bar-chart', when: '直接绘制分类对比柱状图' },
    ],
    accessibility: {
      keys: CHART_KEY_NAV,
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'line-chart': {
    whenToUse: [
      '展示连续时间序列的趋势走向、多条指标曲线对比，以及关键事件标注（annotations）',
    ],
    alternatives: [
      { slug: 'area-chart', when: '强调总量规模或需要堆叠面积展示占比构成' },
      { slug: 'bar-chart', when: '横轴是离散分类而非连续时间' },
      { slug: 'spark-chart', when: 'KPI 卡片内无坐标轴的极简趋势缩略线' },
    ],
    accessibility: {
      keys: CHART_KEY_NAV,
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'area-chart': {
    whenToUse: [
      '展示随时间变化的累计量、流量规模或堆叠构成趋势，支持事件标注线（annotations）',
    ],
    alternatives: [
      { slug: 'line-chart', when: '多条指标线交叉频繁，填充面积会造成遮挡' },
      { slug: 'bar-chart', when: '强调每个离散周期的独立数值高低' },
    ],
    accessibility: {
      keys: CHART_KEY_NAV,
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'bar-chart': {
    whenToUse: [
      '离散分类对比、分组/堆叠对比或横向排行榜（layout="vertical"）',
    ],
    alternatives: [
      { slug: 'line-chart', when: '时间点密集（> 20）且重点看连续趋势斜率' },
      { slug: 'waterfall-chart', when: '展示从期初到期末的正负增减拆解' },
      { slug: 'bullet-chart', when: '单指标对比实际值、目标线与区间阈值' },
    ],
    accessibility: {
      keys: CHART_KEY_NAV,
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'composed-chart': {
    whenToUse: [
      '同图展示量级或类型不同的混合指标（如柱状营收 + 折线毛利率双轴）',
    ],
    alternatives: [
      { slug: 'bar-chart', when: '所有系列量纲一致，纯柱状更清晰' },
      { slug: 'line-chart', when: '所有系列均为同量纲趋势线' },
    ],
    accessibility: {
      keys: CHART_KEY_NAV,
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'pie-chart': {
    whenToUse: [
      '2–6 个部分占整体的比例构成（推荐使用环形 Donut + 中心总数）',
    ],
    alternatives: [
      { slug: 'bar-chart', when: '分类超过 6 个或需要精确比较相近数值大小' },
      { slug: 'treemap-chart', when: '分类数量多或存在分层占比结构' },
      { slug: 'radial-chart', when: '表达单一目标的完成百分比而非多分类拆分' },
    ],
    accessibility: {
      keys: CHART_KEY_NAV,
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'radial-chart': {
    whenToUse: [
      '单个或多个目标的完成度环形条、半圆仪表盘（GaugeChart）',
    ],
    alternatives: [
      { slug: 'pie-chart', when: '展示各分类加总为 100% 的占比拆分' },
      { slug: 'progress', when: '列表或表单内简洁的线性进度条' },
      { slug: 'bullet-chart', when: '空间紧凑且需要标出目标线与优/良/差区间' },
    ],
    accessibility: {
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'radar-chart': {
    whenToUse: [
      '3–8 个固定维度的综合能力画像或多对象能力对比（模型评测、岗位画像）',
    ],
    alternatives: [
      { slug: 'bar-chart', when: '维度超过 8 个或需要精确读取每个维度数值' },
    ],
    accessibility: {
      keys: CHART_KEY_NAV,
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'scatter-chart': {
    whenToUse: [
      '分析两个连续变量之间的相关性、聚类分布或气泡大小（第三维 zKey）',
    ],
    alternatives: [
      { slug: 'heatmap-chart', when: '两个维度是离散网格（星期 × 小时）且重点看密度热点' },
      { slug: 'line-chart', when: '数据按时间严格递增并需要连线表达变化过程' },
    ],
    accessibility: {
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'spark-chart': {
    whenToUse: [
      '指标卡片、表格行或列表里无坐标轴的极简趋势缩略图',
    ],
    alternatives: [
      { slug: 'line-chart', when: '需要坐标轴刻度、图例与逐点交互 Tooltip' },
    ],
    accessibility: {
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'bullet-chart': {
    whenToUse: [
      'KPI 达成监控：在一行紧凑空间内同时呈现实际值、目标基准线与多段区间阈值',
    ],
    alternatives: [
      { slug: 'meter', when: '只需展示单一占用率，无目标线和多段背景区间' },
      { slug: 'radial-chart', when: '需要占据独立小卡的大号仪表盘视觉' },
    ],
    accessibility: {
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  'waterfall-chart': {
    whenToUse: [
      '财务利润桥、ARR 变动或预算拆解：清晰展示期初、各项正负增减与期末合计',
    ],
    alternatives: [
      { slug: 'bar-chart', when: '各项独立并行，不存在累计桥接关系' },
    ],
    accessibility: {
      keys: CHART_KEY_NAV,
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'candlestick-chart': {
    whenToUse: [
      '股票、基金、外汇等有开高低收四个价格的行情',
    ],
    alternatives: [
      { slug: 'line-chart', when: '只有收盘价，或只看走势' },
      { slug: 'bar-chart', when: '只有起止两个值，用 [起, 止] 画浮动条形' },
    ],
  },
  'funnel-chart': {
    whenToUse: [
      '严格单向递减的阶段转化分析（访问 → 注册 → 试用 → 付费），自动计算步进转化率',
    ],
    alternatives: [
      { slug: 'sankey-chart', when: '路径存在多分支分流、回流或多来源汇聚' },
      { slug: 'bar-chart', when: '各阶段无先后转化关系，只是普通分类对比' },
    ],
    accessibility: {
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  'heatmap-chart': {
    whenToUse: [
      '活跃日历、时段负载矩阵或相关性矩阵，用颜色深浅直观暴露高峰与低谷',
    ],
    alternatives: [
      { slug: 'scatter-chart', when: '横纵轴为连续实数坐标而非离散格子' },
      { slug: 'bar-chart', when: '只需对比一维分类大小' },
    ],
    accessibility: {
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  'treemap-chart': {
    whenToUse: [
      '在有限矩形区域内展示大量分类的体量占比（磁盘占用、预算分布、品类营收）',
    ],
    alternatives: [
      { slug: 'pie-chart', when: '分类不超过 6 个，环形图更易读' },
      { slug: 'bar-chart', when: '需要按精确排名和数值长度对比' },
    ],
    accessibility: {
      reducedMotion: CHART_REDUCED_MOTION,
    },
  },
  'sunburst-chart': {
    whenToUse: [
      '两到三层的分类占比，需要同时看整体和每一层的拆分（支出、组织、品类）',
    ],
    alternatives: [
      { slug: 'pie-chart', when: '只有一层，或只需要内外两圈' },
      { slug: 'treemap-chart', when: '分类很多，或要点进下一级细看' },
    ],
  },
  'sankey-chart': {
    whenToUse: [
      '多阶段、多分支的流量来源去向、资金流转或能耗分配（节点流向守恒）',
    ],
    alternatives: [
      { slug: 'funnel-chart', when: '单链条线性转化，无需展示分流去向' },
      { slug: 'topology-canvas', when: '表达可缩放拖拽的系统架构拓扑而非流量占比' },
    ],
    accessibility: {
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  'globe': {
    whenToUse: [
      '展示办公室、机房、用户分布等全球性的地点',
      '用航线表示两地之间的往来',
    ],
    alternatives: [
      { slug: 'bar-chart', when: '比较各地区的具体数值' },
      { slug: 'topology-canvas', when: '表达系统之间的连接关系' },
    ],
    accessibility: {
      reducedMotion: '不自动旋转，切换地点时直接转到',
    },
  },
  // ── AI Elements ────────────────────────────────────────────────────────────
  'ai-conversation': {
    whenToUse: [
      'AI 问答或 Agent 工作台的主消息流，内置自动贴底滚动、回到底部按钮与分支切换',
    ],
    alternatives: [
      { slug: 'ai-trace-waterfall', when: '排查多 Agent / 工具调用的毫秒级耗时瀑布流' },
    ],
  },
  'ai-prompt-input': {
    whenToUse: [
      'AI 对话底部的复合输入区，集合多行输入、附件、模式切换和发送/停止按钮',
    ],
    alternatives: [
      { slug: 'textarea', when: '普通表单里的纯多行文本输入框' },
    ],
    accessibility: {
      keys: [
        { key: 'Enter', desc: '默认提交所在表单，输入法组字时不提交。submitOnEnter 为 false 时换行' },
        { key: 'Shift + Enter', desc: '换行' },
      ],
    },
  },
  'ai-suggestions': {
    whenToUse: [
      '空对话开场引导、回答后的下一步快捷追问，或排队中的待执行任务条',
    ],
    alternatives: [
      { slug: 'ai-clarifying-question', when: '需要用户在多个明确约束项里做出选择后才能继续' },
    ],
  },
  'ai-voice': {
    whenToUse: [
      '语音输入/实时语音对话的录音波形条、状态徽章与麦克风控制',
    ],
    alternatives: [
      { slug: 'ai-prompt-input', when: '以键盘文字与附件输入为主的对话框' },
    ],
    accessibility: {
      reducedMotion: 'useReducedMotion 开启时停止波形跳动与脉冲环，保持静态电平条',
    },
  },
  'ai-reasoning': {
    whenToUse: [
      '展示模型单段流式思考过程（如 DeepSeek / Claude Thinking），完成后自动折叠并显示耗时',
    ],
    alternatives: [
      { slug: 'ai-chain-of-thought', when: '思考过程是结构化的多步阶段（搜索、分析、结论）' },
      { slug: 'ai-trace-waterfall', when: '需要精确时间轴与父子 Span 耗时对比' },
    ],
    accessibility: {
      keys: [{ key: 'Enter / Space', desc: '展开或折叠推理详情' }],
      reducedMotion: CSS_REDUCED_MOTION,
    },
  },
  'ai-chain-of-thought': {
    whenToUse: [
      '以有序步骤清单展示 Agent 的检索、工具与总结阶段及每步状态',
    ],
    alternatives: [
      { slug: 'ai-reasoning', when: '模型输出的是单段连续思考文本' },
      { slug: 'ai-plan', when: '执行前先向用户展示待办计划清单并逐项勾选完成' },
      { slug: 'ai-trace-waterfall', when: '面向工程调试的完整 Span 耗时瀑布流' },
    ],
  },
  'ai-plan': {
    whenToUse: [
      'Agent 动手前先给出分步执行计划，并在执行中实时更新每项完成进度',
    ],
    alternatives: [
      { slug: 'stepper', when: '普通业务表单或向导页面的固定流程条' },
      { slug: 'ai-chain-of-thought', when: '事后或实时回放模型的思考检索轨迹' },
    ],
  },
  'ai-tool-call': {
    whenToUse: [
      '在对话气泡内展示单次工具/MCP 调用的状态、入参 JSON 与返回输出',
    ],
    alternatives: [
      { slug: 'ai-trace-waterfall', when: '同时审视一整条嵌套调用链的时间轴与耗时分布' },
      { slug: 'ai-confirmation', when: '高风险工具执行前需要先暂停并请用户批准' },
    ],
  },
  'ai-confirmation': {
    whenToUse: [
      'Human-in-the-loop 审批卡：Agent 执行写操作、命令或外发前在对话流内请求批准或拒绝',
    ],
    alternatives: [
      { slug: 'ai-diff-review', when: '审批对象是代码/文件补丁，需要逐行 diff 与按文件接受/拒绝' },
      { slug: 'ai-clarifying-question', when: '信息不足需要向用户收集选项或补充说明，而非批不批准' },
      { slug: 'alert-dialog', when: '非对话流里的常规页面删除确认弹窗' },
    ],
  },
  'ai-clarifying-question': {
    whenToUse: [
      'Agent 执行前需求不明确时，在对话中给出结构化单选/多选/补充输入卡片让用户澄清',
    ],
    alternatives: [
      { slug: 'ai-confirmation', when: '方案已确定，只需用户点击批准或拒绝' },
      { slug: 'ai-suggestions', when: '非阻塞的快捷追问气泡，点一下直接发消息' },
      { slug: 'questionnaire', when: '一次要问好几题，逐题作答后一起提交' },
    ],
    accessibility: {
      keys: [
        { key: 'Enter / Space', desc: '选择聚焦的选项' },
        { key: '1 / 2 / 3', desc: '问题展开时，按选项配置的数字键选择。焦点需在组件内，输入框中不触发' },
        { key: 'Enter', desc: '在输入框中提交非空回答' },
      ],
    },
  },
  'ai-sources': {
    whenToUse: [
      'RAG 或联网搜索回答中的行内角标引用与底部来源列表',
    ],
    alternatives: [
      { slug: 'preview-card', when: '通用页面链接的悬停预览卡片' },
    ],
  },
  'ai-code-block': {
    whenToUse: [
      '带语言标签、一键复制和终端输出样式的代码与命令行展示',
    ],
    alternatives: [
      { slug: 'ai-diff-review', when: '需要展示增删行 diff 并审批代码改动' },
      { slug: 'json-viewer', when: '需要树形折叠节点和复制 JSONPath' },
    ],
  },
  'ai-artifact': {
    whenToUse: [
      '在对话旁或卡片内承载可独立预览、复制与切换源码/渲染态的生成产物（文档、组件、HTML）',
    ],
    alternatives: [
      { slug: 'ai-code-block', when: '对话流里内联展示单段代码，无需独立产物头部和预览切换' },
    ],
  },
  'ai-diff-review': {
    whenToUse: [
      'AI 编程助手生成多文件修改时，展示行级增删差异并支持按文件或全局接受/拒绝',
    ],
    alternatives: [
      { slug: 'ai-code-block', when: '展示完整代码片段或终端日志，不涉及前后对比审批' },
      { slug: 'ai-confirmation', when: '审批命令行或 API 调用而非代码文件补丁' },
    ],
  },
  'ai-context-meter': {
    whenToUse: [
      '展示当前对话的上下文 Token 占用明细、费用估算与模型切换器',
    ],
    alternatives: [
      { slug: 'meter', when: '普通存储或资源占用条，不涉及 Token 分项与模型选择' },
    ],
    accessibility: {
      keys: [
        { key: '↑ / ↓', desc: '打开模型列表，或在模型间移动' },
        { key: 'Enter', desc: '选中当前高亮的模型' },
      ],
    },
  },
  'ai-trace-waterfall': {
    whenToUse: [
      'Agent 可观测性与调试面板：按父子层级、时间偏移条和 Token/状态展示完整执行链路',
    ],
    alternatives: [
      { slug: 'ai-chain-of-thought', when: '面向终端用户的简化思考步骤展示' },
      { slug: 'ai-tool-call', when: '对话流中展示单次工具调用的入参和返回结果' },
    ],
    accessibility: {
      keys: [{ key: 'Enter / Space', desc: '选中当前聚焦的 Span' }],
      reducedMotion: '开启减动效时，新行直接显示，示例默认展示完整链路',
    },
  },
  'ai-guardrail': {
    whenToUse: [
      '标记输入/输出触发的内容安全、PII 脱敏、越权拦截或合规审查结果',
    ],
    alternatives: [
      { slug: 'alert', when: '普通业务提示或系统告警横幅' },
    ],
  },
  // ── Topology & Architecture ────────────────────────────────────────────────
  'topology-canvas': {
    whenToUse: [
      '微服务依赖、云架构、数据管道等可平移缩放的交互式节点拓扑画布（配合 elkjs 自动布局）',
    ],
    alternatives: [
      { slug: 'sankey-chart', when: '重点表达阶段之间的流量大小占比而非节点拓扑结构' },
      { slug: 'tree-view', when: '纯树状层级列表，无需二维连线画布' },
    ],
    accessibility: {
      keys: [
        { key: 'Tab / Shift + Tab', desc: '在节点、连线和工具栏控件间移动焦点' },
        { key: 'Enter / Space', desc: '选中或取消选中聚焦的节点或连线' },
        ...TOPOLOGY_SEARCH_KEYS,
      ],
    },
  },
  'topology-controls': {
    whenToUse: [
      '在拓扑图中搜索节点、筛选状态或调整视图',
      '将同一个搜索词传给 TopologyToolbarSearch 的 value 和 TopologyCanvas 的 searchQuery',
    ],
    accessibility: {
      keys: TOPOLOGY_SEARCH_KEYS,
    },
  },

}

/**
 * High-level decision matrices emitted into public/llms/selection-guide.md
 * so AI agents can pick the exact right Glaze component on the first try.
 */
export const SELECTION_GROUPS = [
  {
    id: 'selection-menus',
    title: '选择与菜单',
    enTitle: 'Selection & Menus',
    items: [
      { slug: 'select', bestFor: '表单里的固定选项，选项多时可在下拉里搜索（SelectFilterProvider）', avoidWhen: '以打字查找为主，或需要多选标签（用 Combobox）' },
      { slug: 'listbox', bestFor: '一直展开在页面里的单选、多选列表，支持连选', avoidWhen: '值要随表单提交（用 Select、RadioGroup 或 CheckboxGroup）' },
      { slug: 'combobox', bestFor: '大列表搜索单选，或芯片多选标签（ComboboxTagInput）', avoidWhen: '允许用户输入列表外的任意自由文本（用 Autocomplete）' },
      { slug: 'autocomplete', bestFor: '自由文本输入 + 联想建议', avoidWhen: '必须限定在固定候选项内（用 Combobox / Select）' },
      { slug: 'trigger-menu', bestFor: '在多行文本里用 @、#、/ 就地提到人、引用条目或选择命令', avoidWhen: '建议针对整个输入框的内容（用 Autocomplete）' },
      { slug: 'emoji-picker', bestFor: '聊天、评论里插入表情或回应消息', avoidWhen: '只有几个固定的回应（用 ToggleGroup）' },
      { slug: 'menu', bestFor: '点击按钮展开操作命令与子菜单，菜单项多时可搜索（MenuFilterProvider）', avoidWhen: '作为表单取值字段回显当前选中值（用 Select）' },
      { slug: 'context-menu', bestFor: '表格行、节点、画布的右键操作', avoidWhen: '需要页面可见按钮方便触屏点击（用 Menu）' },
      { slug: 'command', bestFor: '全局搜索、跳转与命令执行面板', avoidWhen: '表单里单个字段的下拉筛选（用 Combobox）' },
      { slug: 'menubar', bestFor: '桌面工作台顶部的多组水平命令菜单栏', avoidWhen: '营销/文档站的多列站点导航（用 NavigationMenu）' },
      { slug: 'navigation-menu', bestFor: '站点顶部横向导航与多列下拉面板', avoidWhen: '应用左侧持久展开目录（用 Sidebar）' },
    ],
  },
  {
    id: 'overlays-popups',
    title: '浮层与遮罩',
    enTitle: 'Overlays & Popups',
    items: [
      { slug: 'dialog', bestFor: '居中专注表单或短任务，允许点遮罩/Esc 取消', avoidWhen: '高风险不可逆删除确认（用 AlertDialog）' },
      { slug: 'alert-dialog', bestFor: '破坏性确认，禁止点遮罩关闭', avoidWhen: '普通可取消表单弹窗（用 Dialog）' },
      { slug: 'drawer', bestFor: '详情侧栏、长筛选器或移动端底部面板', avoidWhen: '常驻左侧不遮挡主画布的导航（用 Sidebar）' },
      { slug: 'popover', bestFor: '就近弹出含表单、滑块或按钮的交互卡片', avoidWhen: '只有一行只读文字说明（用 Tooltip）' },
      { slug: 'floating-panel', bestFor: '能拖动、缩放的小窗，边看页面边用', avoidWhen: '需要先处理完才能继续（用 Dialog）' },
      { slug: 'preview-card', bestFor: '悬停链接/用户名预览只读摘要卡片', avoidWhen: '弹层内有按钮或输入框（用 Popover）' },
      { slug: 'lightbox', bestFor: '点缩略图全屏看大图，可缩放、左右切换', avoidWhen: '图片旁边还有表单或操作流程（用 Dialog）' },
      { slug: 'tooltip', bestFor: '图标按钮或截断文本的一行纯文字解释', avoidWhen: '包含链接、按钮或多段内容（用 Popover / PreviewCard）' },
    ],
  },
  {
    id: 'feedback-status',
    title: '提示、状态与批量反馈',
    enTitle: 'Feedback, Status & Bulk Actions',
    items: [
      { slug: 'alert', bestFor: '页面或区块内持久展示的系统通知、告警与校验摘要', avoidWhen: '几秒自动消失的操作成功反馈（用 Toast）' },
      { slug: 'toast', bestFor: '操作完成后的轻量浮层通知与撤回动作', avoidWhen: '必须停留在页面里持续提醒（用 Alert）' },
      { slug: 'action-bar', bestFor: '多选表格/列表后的底部悬浮批量操作条（支持页面/容器级）', avoidWhen: '顶部常驻工具栏（用 Toolbar）' },
      { slug: 'empty-state', bestFor: '列表、搜索、对话无数据时的统一占位与引导动作', avoidWhen: '数据尚未加载完成（用 Skeleton）' },
      { slug: 'skeleton', bestFor: '异步加载期间按真实布局占位', avoidWhen: '可显示具体百分比的任务进度（用 Progress）' },
      { slug: 'progress', bestFor: '有起止点的进行中任务进度（上传、构建、同步）', avoidWhen: '静态配额、容量占用或评分（用 Meter）' },
      { slug: 'meter', bestFor: '静态区间占用比例与水位（磁盘、配额、CPU）', avoidWhen: '动态推进直到 100% 的任务（用 Progress）' },
      { slug: 'status-pill', bestFor: '5 种语义状态胶囊（正常/注意/异常/信息/停用）', avoidWhen: '无状态语义的分类标签（用 HueTag）' },
      { slug: 'hue-tag', bestFor: '9 色系分类、部门或内容标签', avoidWhen: '表达告警/成功/失败状态（用 StatusPill）' },
    ],
  },
  {
    id: 'buttons-pickers',
    title: '按钮、开关与选项切换',
    enTitle: 'Buttons, Booleans & Pickers',
    items: [
      { slug: 'button', bestFor: '常规触发动作与 ButtonGroup 拼接组', avoidWhen: '高风险防误触操作（用 HoldButton）或纯复制（用 CopyButton）' },
      { slug: 'hold-button', bestFor: '高危不可逆操作的原地长按确认', avoidWhen: '需要展示详细风险说明或输入确认词（用 AlertDialog）' },
      { slug: 'swipe-to-confirm', bestFor: '手机上付款、转账等要滑到底才执行的操作', avoidWhen: '桌面端，或只放得下一个按钮（用 HoldButton）' },
      { slug: 'copy-button', bestFor: '一键复制文本并带已复制状态反馈', avoidWhen: '普通提交或跳转操作（用 Button）' },
      { slug: 'switch', bestFor: '拨动即生效的二态设置项', avoidWhen: '需提交表单生效或列表多选（用 Checkbox）' },
      { slug: 'checkbox', bestFor: '表单单项勾选、表格多选行与父子半选态', avoidWhen: '即时生效的系统设置开关（用 Switch）' },
      { slug: 'radio-group', bestFor: '2–6 个平铺可见的表单互斥单选项', avoidWhen: '卡片头部紧凑切换（用 SegmentedControl）或选项过多（用 Select）' },
      { slug: 'segmented-control', bestFor: '2–5 个短标签的胶囊式即时视图/周期切换', avoidWhen: '每个选项对应独立内容面板（用 Tabs）' },
      { slug: 'toggle-group', bestFor: '工具栏内一组紧凑图标/文字状态切换', avoidWhen: '表单文字多选列表（用 CheckboxGroup）' },
    ],
  },
  {
    id: 'inputs-forms',
    title: '输入与表单控件',
    enTitle: 'Inputs & Form Controls',
    items: [
      { slug: 'input', bestFor: '单行文本、搜索框与前后缀组合（InputGroup）', avoidWhen: '多行文本（用 Textarea）或有步长边界的数值（用 NumberField）' },
      { slug: 'textarea', bestFor: '多行备注与长文本表单字段', avoidWhen: 'AI 聊天底部复合输入区（用 AiPromptInput）' },
      { slug: 'number-field', bestFor: '带步长、范围限制和微调按钮的精确数值', avoidWhen: '区间直觉拖动（用 Slider）或纯数字字符串如手机号（用 Input）' },
      { slug: 'otp-field', bestFor: '固定位数的验证码 / 动态口令分格输入', avoidWhen: '非定长文本（用 Input）或密码（用 PasswordField）' },
      { slug: 'password-field', bestFor: '密码与令牌输入，可切换显示', avoidWhen: '固定位数的验证码（用 OTPField）' },
      { slug: 'phone-field', bestFor: '各国电话号码，统一存成 +86… 的格式', avoidWhen: '填写短信验证码（用 OTPField）' },
      { slug: 'credit-card-field', bestFor: '付款用的卡号、有效期和安全码', avoidWhen: '填写收款的银行账户（用 IbanField）' },
      { slug: 'iban-field', bestFor: '欧洲、中东等地区的收款账户', avoidWhen: '填写付款用的信用卡（用 CreditCardField）' },
      { slug: 'inline-edit', bestFor: '阅读为主、点击原地修改的标题或备注', avoidWhen: '常规始终可编辑的表单页（用 Input）' },
      { slug: 'slider', bestFor: '连续范围或刻度（SliderMarks）的单点/区间拖动', avoidWhen: '需精确逐位输入大跨度数字（用 NumberField）' },
      { slug: 'scrub-slider', bestFor: '参数面板里成排的数值，拖动或直接输入', avoidWhen: '需要刻度文字或区间两端（用 Slider）' },
      { slug: 'time-field', bestFor: '用键盘分段输入几点几分，可限制范围', avoidWhen: '只能从固定时段里选（用 Select）' },
      { slug: 'date-picker', bestFor: '选一天或一段日期，带清除和快捷选项', avoidWhen: '只能按周、月、季度或年选（用 WeekPicker 等）' },
      { slug: 'week-picker', bestFor: '按整周选择，如周报和排班', avoidWhen: '起止日期不在周的边界上（用 DateRangePicker）' },
      { slug: 'month-picker', bestFor: '按整月选择，如账单和预算', avoidWhen: '要选具体某一天（用 DatePicker）' },
      { slug: 'quarter-picker', bestFor: '按季度选择，如财报和 OKR', avoidWhen: '要选具体某一天（用 DatePicker）' },
      { slug: 'year-picker', bestFor: '只选年份，如年报和毕业年份', avoidWhen: '年份跨度很大（用 NumberField 输入）' },
      { slug: 'calendar', bestFor: '预约页或日程侧栏直接展示月历网格', avoidWhen: '表单字段，或要清除和快捷选项（用 DatePicker）' },
      { slug: 'questionnaire', bestFor: '一次问一题的注册引导、需求收集与调查', avoidWhen: '所有字段要同时看到（用 Form）或对话里只追问一题（用 AiClarifyingQuestion）' },
      { slug: 'file-upload', bestFor: '拖拽上传、类型大小校验与文件队列管理', avoidWhen: 'AI 聊天框内随消息附加文件（用 AiPromptInput）' },
      { slug: 'color-picker', bestFor: '选任意颜色，可输入色值或从屏幕吸取', avoidWhen: '只能从固定几种颜色里选（用 ColorSwatch）' },
    ],
  },
  {
    id: 'navigation-data',
    title: '导航、层级与结构化数据',
    enTitle: 'Navigation, Flows & Structured Data',
    items: [
      { slug: 'tabs', bestFor: '同页面内切换互斥的独立内容面板', avoidWhen: '父子路径导航（用 Breadcrumb）或可同时展开多项（用 Accordion）' },
      { slug: 'accordion', bestFor: '多组平级可展开/收起的分段内容', avoidWhen: '单个独立折叠区（用 Collapsible）' },
      { slug: 'collapsible', bestFor: '单个「高级选项 / 展开更多」控制', avoidWhen: '多组手风琴联动（用 Accordion）' },
      { slug: 'carousel', bestFor: '有限空间内滑动浏览推荐、活动、评价等同类内容', avoidWhen: '所有卡片需要同时看到（用 Grid）或面板有各自名称（用 Tabs）' },
      { slug: 'overflow-list', bestFor: '标签、路径或操作保持一行，放不下的收进 +N', avoidWhen: '需要滚动查看全部内容（用 ScrollArea）' },
      { slug: 'stepper', bestFor: '有先后顺序的向导、导入或审批进度步骤', avoidWhen: '记录已发生的动态日志（用 Timeline）' },
      { slug: 'timeline', bestFor: '按时间排列的发布记录、物流轨迹或审计流', avoidWhen: '引导用户逐步完成的线性流程（用 Stepper）' },
      { slug: 'table', bestFor: '轻量静态二维表格展示', avoidWhen: '需排序、筛选、分页与多选批量操作（用 DataTable）' },
      { slug: 'data-table', bestFor: '中后台完整列表（排序/过滤/分页/列开关/ActionBar）', avoidWhen: '简单无交互展示表（用 Table）' },
      { slug: 'sortable-list', bestFor: '拖动或用键盘调整顺序', avoidWhen: '按某一列自动排序（用 DataTable）' },
      { slug: 'key-value-list', bestFor: '单对象属性列表，内置复制与脱敏密钥显隐', avoidWhen: '嵌套未知结构的原始 JSON 调试（用 JsonViewer）' },
      { slug: 'json-viewer', bestFor: '带类型着色、折叠计数与 JSONPath 复制的载荷调试', avoidWhen: '面向业务用户的扁平属性展示（用 KeyValueList）' },
      { slug: 'tree-view', bestFor: '文件树、组织树等多级不规则层级浏览', avoidWhen: '固定一两级应用导航（用 Sidebar）' },
    ],
  },
  {
    id: 'charts-dataviz',
    title: '图表选型',
    enTitle: 'Charts & DataViz',
    items: [
      { slug: 'line-chart', bestFor: '连续时间趋势、多线对比与事件标注（annotations）', avoidWhen: '离散分类对比（用 BarChart）或极简卡片缩略线（用 SparkChart）' },
      { slug: 'area-chart', bestFor: '累计规模、流量体量或堆叠面积趋势', avoidWhen: '多条线频繁交叉导致视觉遮挡（用 LineChart）' },
      { slug: 'bar-chart', bestFor: '离散分类、分组/堆叠与横向排行榜', avoidWhen: '展示期初到期末的正负增减桥（用 WaterfallChart）' },
      { slug: 'composed-chart', bestFor: '柱状 + 折线等混合类型或双轴指标同图对比', avoidWhen: '所有指标同类型同量纲（用 BarChart / LineChart）' },
      { slug: 'pie-chart', bestFor: '2–6 个分类占整体的比例构成（推荐 Donut）', avoidWhen: '分类超 6 个（用 BarChart / TreemapChart）' },
      { slug: 'radial-chart', bestFor: '单/多目标完成百分比环形进度或半圆仪表盘', avoidWhen: '紧凑一行对比目标线与多段区间（用 BulletChart）' },
      { slug: 'bullet-chart', bestFor: '紧凑一行内同时对比实际值、目标线与优/良/差阈值', avoidWhen: '无目标线的简单进度（用 Meter / Progress）' },
      { slug: 'waterfall-chart', bestFor: '利润桥、ARR 变动或预算正负增减拆解', avoidWhen: '无累计关系的普通并列分类（用 BarChart）' },
      { slug: 'funnel-chart', bestFor: '单链条严格递减的阶段转化与步进转化率', avoidWhen: '多来源汇聚与多分支分流（用 SankeyChart）' },
      { slug: 'sankey-chart', bestFor: '多阶段多分支的流量、资金或能耗流向占比', avoidWhen: '交互式系统架构节点拓扑（用 TopologyCanvas）' },
      { slug: 'treemap-chart', bestFor: '在矩形内展示大量分类或层级占比体量', avoidWhen: '分类很少（用 PieChart）或强调精确排名（用 BarChart）' },
      { slug: 'sunburst-chart', bestFor: '两到三层分类占比，同时看整体和每层拆分', avoidWhen: '只有一层（用 PieChart）或分类很多（用 TreemapChart）' },
      { slug: 'candlestick-chart', bestFor: '带开高低收的行情，配成交量和均线', avoidWhen: '只有收盘价（用 LineChart）' },
      { slug: 'heatmap-chart', bestFor: '日历活跃度、星期×时段负载或相关性矩阵', avoidWhen: '横纵轴为连续实数散点（用 ScatterChart）' },
      { slug: 'scatter-chart', bestFor: '双连续变量相关性、聚类与三维气泡大小', avoidWhen: '离散网格密度热点（用 HeatmapChart）' },
      { slug: 'radar-chart', bestFor: '3–8 维综合能力画像与多对象对比', avoidWhen: '维度超过 8 个（用 BarChart）' },
      { slug: 'spark-chart', bestFor: 'KPI 卡片或表格行内的极简无轴趋势线', avoidWhen: '需要坐标轴与交互 Tooltip（用 LineChart / AreaChart）' },
    ],
  },
  {
    id: 'ai-conversation',
    title: 'AI 对话、推理与可观测性',
    enTitle: 'AI Conversation, Reasoning & Observability',
    items: [
      { slug: 'ai-conversation', bestFor: 'AI 对话消息流、自动贴底滚动与多分支切换', avoidWhen: '工程视角的嵌套调用耗时分析（用 AiTraceWaterfall）' },
      { slug: 'ai-prompt-input', bestFor: '对话底部复合输入（多行/附件/模式/发送停止）', avoidWhen: '普通表单多行文本（用 Textarea）' },
      { slug: 'ai-reasoning', bestFor: '单段流式思考文本，结束后自动折叠', avoidWhen: '结构化多阶段步骤（用 AiChainOfThought）' },
      { slug: 'ai-chain-of-thought', bestFor: '面向用户的有序思考与检索步骤清单', avoidWhen: '精确到毫秒的父子 Span 耗时瀑布流（用 AiTraceWaterfall）' },
      { slug: 'ai-trace-waterfall', bestFor: 'Agent 调试瀑布流：嵌套层级、偏移耗时条与状态', avoidWhen: '对话里单次工具入参/出参展示（用 AiToolCall）' },
      { slug: 'ai-tool-call', bestFor: '对话流中单次工具调用的状态、入参与返回结果', avoidWhen: '执行前需等待人类审批（用 AiConfirmation）' },
      { slug: 'ai-plan', bestFor: 'Agent 执行前给出可勾选进度的分步计划', avoidWhen: '事后回放思考轨迹（用 AiChainOfThought）' },
      { slug: 'ai-sources', bestFor: 'RAG 与搜索回答的行内角标与来源引用列表', avoidWhen: '普通外链悬停卡片（用 PreviewCard）' },
      { slug: 'ai-suggestions', bestFor: '开场引导词、快捷追问与任务队列条', avoidWhen: '阻塞式多选需求澄清（用 AiClarifyingQuestion）' },
      { slug: 'ai-context-meter', bestFor: '上下文 Token 占用明细与模型选择器', avoidWhen: '普通数值占比条（用 Meter）' },
      { slug: 'ai-voice', bestFor: '实时语音录音波形、状态与麦克风控制', avoidWhen: '纯文本对话输入（用 AiPromptInput）' },
    ],
  },
  {
    id: 'ai-approval-artifacts',
    title: 'AI 审批、产物与安全护栏',
    enTitle: 'AI Approval, Artifacts & Guardrails',
    items: [
      { slug: 'ai-confirmation', bestFor: '对话内高风险命令或外发操作的批准/拒绝审批', avoidWhen: '多文件代码补丁逐行审查（用 AiDiffReview）' },
      { slug: 'ai-clarifying-question', bestFor: '信息不足时结构化追问用户单选/多选/补充偏好', avoidWhen: '方案已定只需批准或拒绝（用 AiConfirmation）' },
      { slug: 'ai-diff-review', bestFor: 'AI 编程补丁的逐行增删 diff 与按文件接受/拒绝', avoidWhen: '展示单段只读代码或终端输出（用 AiCodeBlock）' },
      { slug: 'ai-artifact', bestFor: '带独立头部、预览/源码切换与复制的生成产物面板', avoidWhen: '消息内嵌的一小段代码（用 AiCodeBlock）' },
      { slug: 'ai-code-block', bestFor: '代码片段与命令行终端输出块', avoidWhen: '需要折叠检索的 JSON 载荷（用 JsonViewer）' },
      { slug: 'ai-guardrail', bestFor: '内容安全、PII 脱敏、越权拦截与合规审查标记', avoidWhen: '普通系统通知横幅（用 Alert）' },
    ],
  },
]

/**
 * Runtime accessibility & reduced-motion contracts shared between
 * /docs/selection-guide and public/llms/selection-guide.md.
 */
export const RUNTIME_CONTRACTS = [
  {
    id: 'base-ui-overlays',
    surface: 'Base UI 浮层与选择控件',
    enSurface: 'Base UI Overlays (`Dialog`, `AlertDialog`, `Drawer`, `Popover`, `Menu`, `Select`, `Combobox`)',
    components: ['dialog', 'alert-dialog', 'drawer', 'popover', 'menu', 'select', 'combobox'],
    keys: ['Tab / Shift + Tab', '↑ / ↓', 'Enter', 'Esc'],
    keyboard: '默认情况下，Tab 和 Shift + Tab 在 Dialog、AlertDialog 或 Drawer 内循环。Popover 默认在焦点移出时关闭。Menu、Select、Combobox 用 ↑ / ↓ 移动高亮，Enter 确认。Esc 关闭浮层',
    enKeyboard: 'Tab and Shift + Tab cycle within modal dialogs and drawers, including AlertDialog. Popover closes by default when focus leaves. In Menu, Select, and Combobox, ↑ / ↓ highlight an item and Enter activates it. Esc dismisses the popup',
    reducedMotion: 'prefers-reduced-motion: reduce 时自动关闭过渡动画',
    enReducedMotion: 'CSS transitions disabled under `prefers-reduced-motion: reduce`',
  },
  {
    id: 'recharts-charts',
    surface: 'Recharts 图表',
    enSurface: 'Recharts Charts (`LineChart`, `AreaChart`, `BarChart`, `PieChart`, `RadarChart`, `ComposedChart`, `WaterfallChart`)',
    components: ['line-chart', 'area-chart', 'bar-chart', 'pie-chart', 'radar-chart', 'composed-chart', 'waterfall-chart'],
    keys: ['← / ↑', '→ / ↓', 'Home / End', 'Esc'],
    keyboard: '聚焦图表后，← / ↑ 读取上一个数据点，→ / ↓ 读取下一个。Home / End 跳到首尾。Esc 清除当前数据点，焦点留在图表上',
    enKeyboard: 'Focus the chart. Use ← / ↑ for the previous point and → / ↓ for the next. Home and End jump to the first and last points. Esc clears the active point and keeps focus on the chart',
    reducedMotion: 'useChartAnimate 自动关闭 Recharts 动画；aria-live="polite" 播报当前数据点',
    enReducedMotion: '`useChartAnimate` turns off Recharts animation; `aria-live="polite"` narrates focused point',
  },
  {
    id: 'dnd-blocks',
    surface: '拖拽排序、看板与甘特图',
    enSurface: 'Drag & Drop (`SortableList`, `KanbanBoardBlock`, `GanttBlock`)',
    components: ['sortable-list'],
    blockSlugs: ['sortable-list-block', 'kanban-board-block', 'gantt-block'],
    keys: ['Space / Enter', '↑ / ↓', '← / →', 'Esc', 'Tab'],
    keyboard: '聚焦列表手柄或看板任务，按 Space 或 Enter 抓起，再按一次放下。↑ / ↓ 调整顺序，← / → 跨列移动任务。Esc 撤销移动，Tab 放下并聚焦下一个控件。甘特图里聚焦任务条后，← / → 移动日期，Shift + ← / → 改结束日期，↑ / ↓ 切换任务',
    enKeyboard: 'Focus a list handle or a Kanban task. Press Space or Enter to pick it up and again to drop it. Use ↑ / ↓ to reorder and ← / → to move tasks between columns. Esc cancels the move. Tab drops the item and moves focus to the next control. In the Gantt chart, focus a bar and use ← / → to move it, Shift + ← / → to change its end date, and ↑ / ↓ to go to another task',
    reducedMotion: 'aria-live="polite" 播报抓起、移动、放下和取消。用键盘跨列移动时，焦点跟随任务',
    enReducedMotion: 'An aria-live="polite" region announces pickup, movement, drop, and cancellation. Keyboard focus follows the task across columns',
  },
  {
    id: 'motion-components',
    surface: 'Motion 动效组件',
    enSurface: 'Motion Components (`ActionBar`, `RollingNumber`, `AiTraceWaterfall`, `AiVoice`, `PowerFlowCard`)',
    components: ['action-bar', 'rolling-number', 'ai-trace-waterfall', 'ai-voice'],
    keys: ['Tab', 'Enter / Space'],
    keyboard: '用 Tab 聚焦按钮，按 Enter 或 Space 触发操作。RollingNumber 仅展示数字',
    enKeyboard: 'Use Tab to focus a button and Enter or Space to activate it. RollingNumber only displays a number',
    reducedMotion: '开启减动效时，内容直接显示或保持静止',
    enReducedMotion: 'With reduced motion, content appears immediately or stays still',
  },
]
