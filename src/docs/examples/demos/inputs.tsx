import * as React from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  At,
  BookmarkSimple,
  CaretDown,
  Clock,
  Lock,
  LockOpen,
  MagnifyingGlass,
  Plus,
  SpeakerHigh,
  SpeakerSlash,
  TextAlignCenter,
  TextAlignLeft,
  TextAlignRight,
  TextB,
  TextItalic,
  TextUnderline,
  Trash,
  X,
} from '@phosphor-icons/react'
import { addDays } from 'date-fns'
import { Button, ButtonGroup } from '@/components/ui/button'
import { Checkbox, CheckboxIndicator } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'
import { ColorSwatch, ColorSwatchGroup } from '@/components/ui/color-swatch'
import { CopyButton, useCopyToClipboard } from '@/components/ui/copy-button'
import { useToast } from '@/components/ui/toast'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
  DatePickerValue,
  DateRangePicker,
  type DateRange,
} from '@/components/ui/date-picker'
import {
  Field,
  FieldContent,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from '@/components/ui/field'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadList,
  FileUploadTrigger,
  formatFileSize,
  type FileRejection,
} from '@/components/ui/file-upload'
import {
  Form,
  FormControl,
  FormDescription,
  FormErrors,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  FormSubscribe,
  formOptions,
  revalidateLogic,
  useForm,
  useFormContext,
  useFormField,
} from '@/components/ui/form'
import { HoldButton } from '@/components/ui/hold-button'
import { HueTag } from '@/components/ui/hue-tag'
import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
} from '@/components/ui/inline-edit'
import {
  Input,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
  NumberFieldScrubArea,
  NumberFieldUnit,
} from '@/components/ui/number-field'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'
import {
  PasswordField,
  PasswordFieldCapsLock,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'
import { Radio, RadioIndicator } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'
import { Rating } from '@/components/ui/rating'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderMark,
  SliderMarks,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@/components/ui/slider'
import { StatusPill } from '@/components/ui/status-pill'
import { Switch, SwitchThumb } from '@/components/ui/switch'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  TimeField,
  TimeFieldClear,
  TimeFieldSegments,
} from '@/components/ui/time-field'
import type { ComponentDemoGroup } from '@/docs/examples/types'
import { useTheme } from '@/lib/theme'

const ALL_HUES = [
  'accent',
  'sky',
  'mint',
  'peach',
  'lilac',
  'rose',
  'lemon',
  'aqua',
  'periwinkle',
  'coral',
] as const

function ButtonLoadingDemo() {
  const [loading, setLoading] = React.useState(false)
  const trigger = () => {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1200)
  }
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button loading={loading} onClick={trigger}>
        部署
      </Button>
      <Button variant="secondary" disabled>
        回滚
      </Button>
      <Button
        variant="soft"
        render={<a href="#examples" className="no-underline" />}
        nativeButton={false}
      >
        <span>查看文档</span>
        <ArrowRight size={15} weight="bold" />
      </Button>
    </div>
  )
}

function ButtonGroupDemo() {
  const [action, setAction] = React.useState('立即发布')
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup>
        <Button>{action}</Button>
        <Menu>
          <MenuTrigger
            render={
              <Button size="icon" aria-label="更多发布方式">
                <CaretDown size={15} weight="bold" />
              </Button>
            }
          />
          <MenuContent align="end">
            <MenuItem onClick={() => setAction('立即发布')}>立即发布</MenuItem>
            <MenuItem onClick={() => setAction('灰度 10%')}>灰度 10%</MenuItem>
            <MenuItem onClick={() => setAction('定时 02:00')}>定时 02:00</MenuItem>
          </MenuContent>
        </Menu>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="secondary" size="sm">日</Button>
        <Button variant="secondary" size="sm">周</Button>
        <Button variant="secondary" size="sm">月</Button>
      </ButtonGroup>
      <ButtonGroup orientation="vertical">
        <Button variant="secondary" size="sm">置顶</Button>
        <Button variant="secondary" size="sm">归档</Button>
      </ButtonGroup>
    </div>
  )
}

const EFFORT_MARKS = [
  { value: 0, label: '快速' },
  { value: 1, label: '均衡' },
  { value: 2, label: '深度' },
  { value: 3, label: '极限' },
] as const

function SliderMarksDemo() {
  const [level, setLevel] = React.useState(1)
  return (
    <div className="w-full max-w-sm">
      <Slider
        value={level}
        onValueChange={(v) => setLevel(typeof v === 'number' ? v : (v[0] ?? 1))}
        min={0}
        max={3}
        step={1}
      >
        <div className="flex items-center justify-between">
          <SliderLabel>推理强度</SliderLabel>
          <span className="font-glaze-mono text-sm font-medium text-glaze-n900">
            {EFFORT_MARKS[level]?.label}
          </span>
        </div>
        <SliderControl>
          <SliderTrack>
            <SliderIndicator />
            <SliderThumb />
          </SliderTrack>
        </SliderControl>
        <SliderMarks>
          {EFFORT_MARKS.map((mark) => (
            <SliderMark
              key={mark.value}
              active={level === mark.value}
              onClick={() => setLevel(mark.value)}
            >
              {mark.label}
            </SliderMark>
          ))}
        </SliderMarks>
      </Slider>
    </div>
  )
}

const DEPLOY_REGIONS = [
  { value: 'cn-sh', label: '华东 · 上海' },
  { value: 'ap-sg', label: '亚太 · 新加坡' },
  { value: 'us-w', label: '美西 · 硅谷' },
]

const COMPUTE_PRESET_ITEMS = [
  { value: 'starter', label: '入门版 · 1 副本 / 关闭伸缩' },
  { value: 'pro', label: '专业版 · 3 副本 / 开启伸缩' },
  { value: 'enterprise', label: '企业版 · 8 副本 / 开启伸缩' },
]

function InputDecoratorsDemo() {
  const [keyword, setKeyword] = React.useState('季度报表')
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlass size={16} />
        </InputGroupAddon>
        <InputGroupInput
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="搜索"
        />
        {keyword && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton onClick={() => setKeyword('')} aria-label="清空">
              <X size={13} weight="bold" />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <At size={15} />
        </InputGroupAddon>
        <InputGroupInput defaultValue="ops-team" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.example.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}

function NumberFieldControlledDemo() {
  const [replicas, setReplicas] = React.useState<number | null>(3)
  return (
    <div className="flex w-full max-w-xs flex-col gap-3">
      <NumberField
        value={replicas}
        onValueChange={setReplicas}
        min={1}
        max={16}
        step={1}
      >
        <NumberFieldScrubArea>
          <NumberFieldLabel>副本数</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup>
          <NumberFieldDecrement />
          <NumberFieldInput />
          <NumberFieldUnit>台</NumberFieldUnit>
          <NumberFieldIncrement />
        </NumberFieldGroup>
      </NumberField>
      <div className="flex items-center justify-between text-xs text-glaze-n600">
        <span>预估并发：{(replicas ?? 0) * 2500} req/s</span>
        <Button size="sm" variant="ghost" onClick={() => setReplicas(3)}>
          重置
        </Button>
      </div>
    </div>
  )
}

function PasswordFieldSharedDemo() {
  const [revealed, setRevealed] = React.useState(false)
  return (
    <FieldGroup className="max-w-xs">
      <Field>
        <FieldLabel>新密码</FieldLabel>
        <PasswordField revealed={revealed} onRevealedChange={setRevealed}>
          <PasswordFieldGroup>
            <PasswordFieldInput autoComplete="new-password" defaultValue="Harbor-7421" />
            <PasswordFieldToggle />
          </PasswordFieldGroup>
        </PasswordField>
      </Field>
      <Field>
        <FieldLabel>确认密码</FieldLabel>
        <PasswordField revealed={revealed} onRevealedChange={setRevealed}>
          <PasswordFieldGroup>
            <PasswordFieldInput autoComplete="new-password" defaultValue="Harbor-7421" />
          </PasswordFieldGroup>
        </PasswordField>
      </Field>
    </FieldGroup>
  )
}

function OTPVerifyDemo() {
  const [code, setCode] = React.useState('')
  const isComplete = code.length === 6
  const isValid = code === '123456'
  return (
    <div className="flex flex-col items-center gap-3">
      <OTPField length={6} value={code} onValueChange={setCode}>
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldSeparator />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
      </OTPField>
      <div className="flex items-center gap-2 text-xs">
        {isComplete ? (
          isValid ? (
            <HueTag hue="mint" size="sm">验证通过</HueTag>
          ) : (
            <HueTag hue="coral" size="sm">验证码不正确</HueTag>
          )
        ) : (
          <span className="text-glaze-n600">测试码 123456</span>
        )}
        {code && (
          <Button size="sm" variant="ghost" onClick={() => setCode('')}>
            清空
          </Button>
        )}
      </div>
    </div>
  )
}

function CheckboxHeroDemo() {
  const [checked, setChecked] = React.useState(true)
  return (
    <div className="flex flex-col gap-3">
      <label className="flex cursor-pointer items-start gap-2.5 select-none">
        <Checkbox checked={checked} onCheckedChange={setChecked} />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-glaze-n900">开启自动快照备份</span>
          <span className="text-xs text-glaze-n600">每日凌晨 03:00 自动归档至 NAS</span>
        </span>
      </label>
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none">
        <Checkbox indeterminate />
        全部节点
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none">
        <Checkbox disabled />
        异地备份
      </label>
    </div>
  )
}

function CheckboxControlledDemo() {
  const [agreed, setAgreed] = React.useState(false)
  return (
    <div className="flex flex-col items-start gap-3">
      <label className="flex cursor-pointer items-start gap-2.5 select-none">
        <Checkbox checked={agreed} onCheckedChange={setAgreed} />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-glaze-n900">我已阅读并同意服务协议</span>
          <span className="text-xs text-glaze-n600">自动扩容按实际用量计费</span>
        </span>
      </label>
      <Button size="sm" variant="primary" disabled={!agreed}>
        部署
      </Button>
    </div>
  )
}

function CheckboxGroupHeroDemo() {
  const [list, setList] = React.useState<string[]>(['auto', 'alerts'])
  return (
    <div className="flex flex-col gap-3">
      <CheckboxGroup value={list} onValueChange={setList}>
        {[
          { value: 'auto', label: '自动安全更新' },
          { value: 'alerts', label: '异常指标告警推送' },
          { value: 'digest', label: '每周运营摘要邮件' },
        ].map((item) => (
          <label
            key={item.value}
            className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none"
          >
            <Checkbox value={item.value} />
            {item.label}
          </label>
        ))}
      </CheckboxGroup>
    </div>
  )
}

function CheckboxGroupParentDemo() {
  const allPermissions = ['read', 'write', 'deploy', 'audit']
  const [selected, setSelected] = React.useState<string[]>(['read', 'write'])
  const labels: Record<string, string> = {
    read: '只读查看',
    write: '配置编辑',
    deploy: '生产发布',
    audit: '安全审计日志',
  }
  return (
    <div className="w-full max-w-xs rounded-inner bg-glaze-n25 p-4">
      <CheckboxGroup
        value={selected}
        onValueChange={setSelected}
        allValues={allPermissions}
      >
        <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none">
          <Checkbox parent />
          全部权限
        </label>
        <div className="ml-6 flex flex-col gap-2.5 border-l border-glaze-n100 pl-3.5">
          {allPermissions.map((value) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none"
            >
              <Checkbox value={value} />
              {labels[value]}
            </label>
          ))}
        </div>
      </CheckboxGroup>
    </div>
  )
}

function RadioHeroDemo() {
  const [val, setVal] = React.useState('balanced')
  return (
    <RadioGroup value={val} onValueChange={(v) => setVal(String(v))}>
      {[
        { value: 'eco', label: '节能模式', description: '夜间自动降低后台同步频率' },
        { value: 'balanced', label: '均衡模式', description: '性能与能耗自动平衡（推荐）' },
        { value: 'turbo', label: '极速模式', description: '满载算力，响应延迟最低' },
      ].map((item) => (
        <label key={item.value} className="flex cursor-pointer items-start gap-2.5 select-none">
          <Radio value={item.value} />
          <span className="flex flex-col gap-0.5">
            <span className="text-sm font-medium text-glaze-n900">{item.label}</span>
            <span className="text-xs text-glaze-n600">{item.description}</span>
          </span>
        </label>
      ))}
    </RadioGroup>
  )
}

function RadioCardDemo() {
  const [plan, setPlan] = React.useState('pro')
  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <RadioGroup value={plan} onValueChange={(v) => setPlan(String(v))}>
        {[
          { value: 'starter', label: '入门版 · 免费', description: '3 个边缘节点' },
          { value: 'pro', label: '专业版 · ¥99 / 月', description: '不限节点，自动异地备份' },
          { value: 'enterprise', label: '企业版 · 私有化部署', description: '专属集群，7×24 小时支持' },
        ].map((item) => (
          <label
            key={item.value}
            className="flex w-full cursor-pointer items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 select-none transition-colors duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-glaze-n150 has-data-checked:bg-glaze-accent-100/65 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500 has-data-checked:ring-inset"
          >
            <Radio value={item.value} />
            <span className="flex flex-col gap-0.5">
              <span className="text-sm font-medium text-glaze-n900">{item.label}</span>
              <span className="text-xs text-glaze-n600">{item.description}</span>
            </span>
          </label>
        ))}
      </RadioGroup>
    </div>
  )
}

function ThemeHookDemo() {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()
  return (
    <div className="flex flex-col items-center gap-3">
      <StatusPill status="info">{`偏好 ${theme} · 当前 ${resolvedTheme}`}</StatusPill>
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={toggleTheme}>
          切换明暗
        </Button>
        <Button size="sm" variant="secondary" onClick={() => setTheme('system')}>
          跟随系统
        </Button>
      </div>
    </div>
  )
}

function SwitchHeroDemo() {
  const [a, setA] = React.useState(true)
  const [b, setB] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-6">
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
        <Switch checked={a} onCheckedChange={setA} hue="mint" />
        <span>广告拦截</span>
      </label>
      <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
        <Switch checked={b} onCheckedChange={setB} hue="accent" />
        <span>专注模式</span>
      </label>
      <label className="flex items-center gap-2.5 text-sm text-glaze-n500">
        <Switch checked disabled />
        <span>系统锁定</span>
      </label>
    </div>
  )
}

function SwitchSettingsListDemo() {
  const [state, setState] = React.useState({
    autoBackup: true,
    edgeCache: true,
    maintenance: false,
  })
  return (
    <div className="flex w-full max-w-md flex-col gap-2.5">
      {[
        { key: 'autoBackup' as const, title: '每日快照备份', desc: '凌晨 03:00 自动上传对象存储', hue: 'accent' as const },
        { key: 'edgeCache' as const, title: '边缘智能缓存', desc: '静态资源自动分发至全球 CDN', hue: 'accent' as const },
        { key: 'maintenance' as const, title: '维护模式', desc: '开启后仅允许白名单 IP 访问', hue: 'coral' as const },
      ].map((item) => (
        <label
          key={item.key}
          className="flex cursor-pointer items-center justify-between gap-4 rounded-inner bg-glaze-n25 px-4 py-3"
        >
          <div className="flex flex-col">
            <span className="text-sm font-semibold text-glaze-n900">{item.title}</span>
            <span className="text-xs text-glaze-n600">{item.desc}</span>
          </div>
          <Switch
            hue={item.hue}
            checked={state[item.key]}
            onCheckedChange={(checked) => setState((prev) => ({ ...prev, [item.key]: checked }))}
          />
        </label>
      ))}
    </div>
  )
}

function SliderHeroDemo() {
  const [val, setVal] = React.useState(68)
  const [range, setRange] = React.useState<[number, number]>([25, 78])
  return (
    <div className="flex w-full max-w-sm flex-col gap-5">
      <Slider value={val} onValueChange={(v) => setVal(Number(v))}>
        <div className="flex items-center justify-between">
          <SliderLabel>亮度</SliderLabel>
          <SliderValue>{([value]) => `${value}%`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
      <Slider
        value={range}
        onValueChange={(v) => Array.isArray(v) && setRange([v[0], v[1]])}
      >
        <div className="flex items-center justify-between">
          <SliderLabel>告警阈值</SliderLabel>
          <SliderValue>{(values) => values.map((v) => `${v}%`).join(' – ')}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}

function SliderInteractiveRadiusDemo() {
  const [radius, setRadius] = React.useState(24)
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-5">
      <div
        className="flex h-20 w-full items-center justify-center bg-glaze-accent-100 font-glaze-display text-base font-semibold text-glaze-accent-900 transition-[border-radius] duration-150"
        style={{ borderRadius: radius }}
      >
        {radius}px
      </div>
      <Slider
        value={radius}
        onValueChange={(v) => setRadius(Number(v))}
        min={4}
        max={36}
        step={2}
      >
        <div className="flex items-center justify-between">
          <SliderLabel>圆角</SliderLabel>
          <SliderValue>{([value]) => `${value}px`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}

function ToggleHeroDemo() {
  const [pressed, setPressed] = React.useState(true)
  return (
    <div className="flex items-center gap-2.5">
      <Toggle pressed={pressed} onPressedChange={setPressed} aria-label="加粗">
        <TextB size={16} weight="bold" />
        <span>加粗</span>
      </Toggle>
      <Toggle aria-label="斜体">
        <TextItalic size={16} weight="bold" />
        <span>斜体</span>
      </Toggle>
    </div>
  )
}

function ToggleControlledDemo() {
  const [saved, setSaved] = React.useState(false)
  const [muted, setMuted] = React.useState(true)
  const [locked, setLocked] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Toggle pressed={saved} onPressedChange={setSaved} aria-label="收藏">
        <BookmarkSimple size={16} weight={saved ? 'fill' : 'regular'} />
        <span>{saved ? '已收藏' : '收藏'}</span>
      </Toggle>
      <Toggle pressed={muted} onPressedChange={setMuted} aria-label="静音">
        {muted ? <SpeakerSlash size={16} weight="bold" /> : <SpeakerHigh size={16} weight="bold" />}
        <span>{muted ? '已静音' : '声音开启'}</span>
      </Toggle>
      <Toggle size="sm" pressed={locked} onPressedChange={setLocked} aria-label="锁定">
        {locked ? <Lock size={14} weight="bold" /> : <LockOpen size={14} weight="bold" />}
        <span>{locked ? '已锁定' : '未锁定'}</span>
      </Toggle>
    </div>
  )
}

function ToggleGroupHeroDemo() {
  const [align, setAlign] = React.useState<string[]>(['left'])
  return (
    <ToggleGroup value={align} onValueChange={setAlign}>
      <ToggleGroupItem value="left" aria-label="左对齐"><TextAlignLeft size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="居中"><TextAlignCenter size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="右对齐"><TextAlignRight size={16} /></ToggleGroupItem>
    </ToggleGroup>
  )
}

function ToggleGroupMultipleDemo() {
  const [styles, setStyles] = React.useState<string[]>(['bold', 'underline'])
  return (
    <div className="flex flex-col items-center gap-3">
      <ToggleGroup multiple value={styles} onValueChange={setStyles}>
        <ToggleGroupItem value="bold" aria-label="加粗">
          <TextB size={16} weight="bold" />
        </ToggleGroupItem>
        <ToggleGroupItem value="italic" aria-label="斜体">
          <TextItalic size={16} weight="bold" />
        </ToggleGroupItem>
        <ToggleGroupItem value="underline" aria-label="下划线">
          <TextUnderline size={16} weight="bold" />
        </ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}

function FieldValidationDemo() {
  return (
    <form
      className="flex w-full max-w-sm flex-col gap-4"
      onSubmit={(e) => e.preventDefault()}
    >
      <Field name="slug" validationMode="onBlur">
        <FieldLabel>仓库名称</FieldLabel>
        <Input
          required
          pattern="^[a-z0-9-]+$"
          placeholder="例如 order-service"
        />
        <FieldDescription>仅小写字母、数字和连字符</FieldDescription>
        <FieldError match="valueMissing">仓库名称不能为空</FieldError>
        <FieldError match="patternMismatch">只能包含小写字母、数字和连字符 (-)</FieldError>
      </Field>
      <Button type="submit" size="sm" className="w-fit">
        提交
      </Button>
    </form>
  )
}

function FormHeroDemo() {
  const [msg, setMsg] = React.useState('')
  const form = useForm({
    defaultValues: {
      project: '',
    },
    onSubmit: ({ value }) => {
      setMsg(`已创建项目「${value.project}」`)
    },
  })

  return (
    <Form form={form} className="w-full max-w-sm">
      <form.Field
        name="project"
        validators={{
          onBlur: ({ value }) => {
            if (!value.trim()) return '请输入项目标识'
            if (!/^[a-z0-9-]+$/.test(value)) return '只能用小写字母、数字和连字符'
            return undefined
          },
          onSubmit: ({ value }) => {
            if (!value.trim()) return '请输入项目标识'
            if (!/^[a-z0-9-]+$/.test(value)) return '只能用小写字母、数字和连字符'
            return undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>项目标识</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => {
                  setMsg('')
                  field.handleChange(e.target.value)
                }}
                placeholder="例如 order-console"
              />
            </FormControl>
            <FormDescription>小写字母、数字和连字符</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-3">
        <FormSubmit>创建</FormSubmit>
        {msg && <span className="text-xs font-medium text-glaze-mint-700">{msg}</span>}
      </div>
    </Form>
  )
}

function FormServerErrorsDemo() {
  const [ok, setOk] = React.useState(false)

  const form = useForm({
    defaultValues: {
      username: 'admin',
    },
    validators: {
      onSubmitAsync: async ({ value }) => {
        await new Promise((resolve) => window.setTimeout(resolve, 450))
        if (!value.username.trim()) {
          return {
            fields: {
              username: '请输入管理员账号',
            },
          }
        }
        if (value.username.trim().toLowerCase() === 'admin') {
          return {
            form: '提交失败，请修改用户名后重试',
            fields: {
              username: '「admin」已被占用，请换一个',
            },
          }
        }
        return undefined
      },
    },
    onSubmit: () => {
      setOk(true)
    },
  })

  return (
    <Form form={form} className="w-full max-w-sm">
      <FormErrors />
      <form.Field name="username">
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>管理员账号</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => {
                  setOk(false)
                  field.handleChange(e.target.value)
                }}
                placeholder="用户名"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-3">
        <FormSubmit>提交</FormSubmit>
        {ok && <HueTag hue="mint" size="sm">提交成功</HueTag>}
      </div>
    </Form>
  )
}

function FormCompleteDemo() {
  const [submitted, setSubmitted] = React.useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      service: 'edge-gateway',
      region: 'cn-sh',
      notes: '',
      tls: true,
    },
    onSubmit: ({ value }) => {
      setSubmitted(JSON.stringify(value, null, 0))
    },
  })

  return (
    <Form form={form} className="w-full max-w-md">
      <form.Field
        name="service"
        validators={{
          onChange: ({ value }) => (!value.trim() ? '请填写服务名称' : undefined),
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>服务名称</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="服务名"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <form.Field name="region">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>部署区域</FormLabel>
            <Select
              items={DEPLOY_REGIONS}
              value={field.state.value}
              onValueChange={(val) => val && field.handleChange(val)}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {DEPLOY_REGIONS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormItem>
        )}
      </form.Field>

      <form.Field name="notes">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>备注</FormLabel>
            <FormControl>
              <Textarea
                name={field.name}
                rows={2}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="选填"
              />
            </FormControl>
          </FormItem>
        )}
      </form.Field>

      <form.Field name="tls">
        {(field) => (
          <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none">
            <Checkbox
              name={field.name}
              checked={field.state.value}
              onCheckedChange={(checked) => field.handleChange(Boolean(checked))}
            />
            强制使用 HTTPS
          </label>
        )}
      </form.Field>

      <div className="flex items-center gap-2">
        <FormSubmit>创建服务</FormSubmit>
        <FormReset onClick={() => setSubmitted(null)}>重置</FormReset>
        <FormSubscribe selector={(state) => state.isDirty}>
          {(isDirty) =>
            isDirty ? <HueTag hue="sky" size="xs">有未保存更改</HueTag> : null
          }
        </FormSubscribe>
      </div>

      {submitted && (
        <code className="rounded-control bg-glaze-n25 px-3 py-2 font-glaze-mono text-2xs text-glaze-n900">
          {submitted}
        </code>
      )}
    </Form>
  )
}

const RESERVED_SUBDOMAINS = new Set(['api', 'app', 'admin', 'www', 'docs', 'status'])

function FormAsyncDebounceDemo() {
  const [claimed, setClaimed] = React.useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      subdomain: '',
    },
    onSubmit: ({ value }) => {
      setClaimed(`${value.subdomain}.example.com`)
    },
  })

  return (
    <Form form={form} className="w-full max-w-sm">
      <form.Field
        name="subdomain"
        validators={{
          onChange: ({ value }) => {
            if (!value.trim()) return '请输入子域名'
            if (value.length < 3) return '至少需要 3 个字符'
            if (!/^[a-z0-9-]+$/.test(value)) return '只能用小写字母、数字和连字符'
            return undefined
          },
          onChangeAsyncDebounceMs: 400,
          onChangeAsync: async ({ value, signal }) => {
            if (!value || value.length < 3 || !/^[a-z0-9-]+$/.test(value)) return undefined
            await new Promise<void>((resolve, reject) => {
              const timer = window.setTimeout(resolve, 450)
              signal.addEventListener(
                'abort',
                () => {
                  window.clearTimeout(timer)
                  reject(new DOMException('Aborted', 'AbortError'))
                },
                { once: true },
              )
            })
            if (RESERVED_SUBDOMAINS.has(value.toLowerCase())) {
              return `「${value}」已被占用`
            }
            return undefined
          },
        }}
      >
        {(field) => {
          const isAvailable =
            field.state.value.length >= 3 &&
            field.state.meta.isTouched &&
            !field.state.meta.isValidating &&
            field.state.meta.errors.length === 0

          return (
            <FormItem field={field}>
              <FormLabel required>子域名</FormLabel>
              <InputGroup>
                <FormControl>
                  <InputGroupInput
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => {
                      setClaimed(null)
                      field.handleChange(e.target.value)
                    }}
                    placeholder="例如 acme"
                  />
                </FormControl>
                <InputGroupAddon align="inline-end">
                  <InputGroupText className="font-glaze-mono font-normal text-glaze-n500">
                    .example.com
                  </InputGroupText>
                </InputGroupAddon>
              </InputGroup>
              <FormMessage validatingText="检查中..." />
              {isAvailable && (
                <span className="text-xs font-medium text-glaze-mint-700">
                  {field.state.value}.example.com 可用
                </span>
              )}
            </FormItem>
          )
        }}
      </form.Field>
      <div className="flex items-center gap-3">
        <FormSubmit disableWhenInvalid>绑定</FormSubmit>
        {claimed && <HueTag hue="mint" size="sm">已绑定 {claimed}</HueTag>}
      </div>
    </Form>
  )
}

function FormLinkedFieldsDemo() {
  const [saved, setSaved] = React.useState(false)

  const form = useForm({
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
    onSubmit: () => {
      setSaved(true)
    },
  })

  return (
    <Form form={form} className="w-full max-w-sm">
      <form.Field
        name="password"
        validators={{
          onChange: ({ value }) => {
            if (!value) return '请输入新密码'
            if (value.length < 8) return '密码长度至少 8 位'
            return undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>新密码</FormLabel>
            <PasswordField>
              <PasswordFieldGroup>
                <FormControl>
                  <PasswordFieldInput
                    autoComplete="new-password"
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => {
                      setSaved(false)
                      field.handleChange(e.target.value)
                    }}
                    placeholder="至少 8 位"
                  />
                </FormControl>
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <form.Field
        name="confirmPassword"
        validators={{
          onChangeListenTo: ['password'],
          onChange: ({ value, fieldApi }) => {
            if (!value) return '请再次输入密码'
            if (value !== fieldApi.form.getFieldValue('password')) {
              return '两次输入的密码不一致'
            }
            return undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>确认密码</FormLabel>
            <PasswordField>
              <PasswordFieldGroup>
                <FormControl>
                  <PasswordFieldInput
                    autoComplete="new-password"
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => {
                      setSaved(false)
                      field.handleChange(e.target.value)
                    }}
                    placeholder="再次输入新密码"
                  />
                </FormControl>
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <div className="flex items-center gap-3">
        <FormSubmit disableWhenInvalid>更新密码</FormSubmit>
        {saved && <HueTag hue="mint" size="sm">密码已更新</HueTag>}
      </div>
    </Form>
  )
}

function FormDynamicArrayDemo() {
  const [output, setOutput] = React.useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      env: [
        { key: 'NODE_ENV', value: 'production' },
        { key: 'LOG_LEVEL', value: 'info' },
      ],
    },
    onSubmit: ({ value }) => {
      setOutput(JSON.stringify(value.env, null, 0))
    },
  })

  return (
    <Form form={form} className="w-full max-w-lg">
      <form.Field name="env" mode="array">
        {(arrayField) => (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-glaze-n900">环境变量</span>
                <HueTag size="xs">
                  {arrayField.state.value.length} 项
                </HueTag>
              </div>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => arrayField.pushValue({ key: '', value: '' })}
              >
                <Plus size={14} weight="bold" />
                新增变量
              </Button>
            </div>

            {arrayField.state.value.length === 0 ? (
              <div className="rounded-inner bg-glaze-n25 px-4 py-5 text-center text-sm text-glaze-n600">
                暂无环境变量
              </div>
            ) : (
              <div className="flex flex-col gap-2.5">
                {arrayField.state.value.map((_, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-1 items-start gap-2 rounded-inner bg-glaze-n25 p-3 sm:grid-cols-[1fr_1fr_auto]"
                  >
                    <form.Field
                      name={`env[${index}].key`}
                      validators={{
                        onBlur: ({ value }) =>
                          !value.trim()
                            ? '变量名不能为空'
                            : !/^[A-Z_][A-Z0-9_]*$/.test(value)
                              ? '只能用大写字母、数字和下划线'
                              : undefined,
                        onSubmit: ({ value }) =>
                          !value.trim()
                            ? '变量名不能为空'
                            : !/^[A-Z_][A-Z0-9_]*$/.test(value)
                              ? '只能用大写字母、数字和下划线'
                              : undefined,
                      }}
                    >
                      {(subField) => (
                        <FormItem field={subField}>
                          <FormControl>
                            <Input
                              surface="white"
                              size="sm"
                              name={subField.name}
                              value={subField.state.value}
                              onBlur={subField.handleBlur}
                              onChange={(e) => subField.handleChange(e.target.value)}
                              placeholder="KEY_NAME"
                              className="font-glaze-mono"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    </form.Field>

                    <form.Field
                      name={`env[${index}].value`}
                      validators={{
                        onSubmit: ({ value }) => (!value.trim() ? '变量值不能为空' : undefined),
                      }}
                    >
                      {(subField) => (
                        <FormItem field={subField}>
                          <FormControl>
                            <Input
                              surface="white"
                              size="sm"
                              name={subField.name}
                              value={subField.state.value}
                              onBlur={subField.handleBlur}
                              onChange={(e) => subField.handleChange(e.target.value)}
                              placeholder="value"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    </form.Field>

                    <div className="flex items-center gap-1 pt-0.5">
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        disabled={index === 0}
                        aria-label="上移"
                        onClick={() => arrayField.swapValues(index, index - 1)}
                      >
                        <ArrowUp size={14} weight="bold" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        disabled={index === arrayField.state.value.length - 1}
                        aria-label="下移"
                        onClick={() => arrayField.swapValues(index, index + 1)}
                      >
                        <ArrowDown size={14} weight="bold" />
                      </Button>
                      <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        className="h-8 w-8 p-0"
                        aria-label="删除"
                        onClick={() => arrayField.removeValue(index)}
                      >
                        <Trash size={14} weight="bold" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </form.Field>

      <div className="flex items-center gap-2">
        <FormSubmit>保存</FormSubmit>
        <FormReset onClick={() => setOutput(null)}>重置</FormReset>
      </div>

      {output && (
        <code className="rounded-control bg-glaze-n25 px-3 py-2 font-glaze-mono text-2xs text-glaze-n900 break-all">
          {output}
        </code>
      )}
    </Form>
  )
}

const COMPUTE_PRESETS: Record<string, { replicas: number; autoScale: boolean }> = {
  starter: { replicas: 1, autoScale: false },
  pro: { replicas: 3, autoScale: true },
  enterprise: { replicas: 8, autoScale: true },
}

function FormNestedListenersDemo() {
  const [result, setResult] = React.useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      compute: {
        preset: 'starter',
        replicas: 1,
        autoScale: false,
      },
      network: {
        host: 'api.example.com',
        port: 8443,
      },
    },
    onSubmit: ({ value }) => {
      setResult(JSON.stringify(value, null, 0))
    },
  })

  return (
    <Form form={form} className="w-full max-w-md">
      <FieldSet>
        <FieldLegend>计算规格</FieldLegend>
        <form.Field
          name="compute.preset"
          listeners={{
            onChange: ({ value, fieldApi }) => {
              const preset = COMPUTE_PRESETS[value]
              if (!preset) return
              fieldApi.form.setFieldValue('compute.replicas', preset.replicas)
              fieldApi.form.setFieldValue('compute.autoScale', preset.autoScale)
            },
          }}
        >
          {(field) => (
            <FormItem field={field}>
              <FormLabel>规格模板</FormLabel>
              <Select
                items={COMPUTE_PRESET_ITEMS}
                value={field.state.value}
                onValueChange={(val) => val && field.handleChange(val)}
              >
                <FormControl>
                  <SelectTrigger surface="white">
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {COMPUTE_PRESET_ITEMS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )}
        </form.Field>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <form.Field name="compute.replicas">
            {(field) => (
              <NumberField
                min={1}
                max={32}
                value={field.state.value}
                onValueChange={(val) => {
                  if (val !== null) field.handleChange(val)
                }}
              >
                <NumberFieldScrubArea>
                  <NumberFieldLabel>副本数</NumberFieldLabel>
                </NumberFieldScrubArea>
                <NumberFieldGroup surface="white">
                  <NumberFieldDecrement />
                  <NumberFieldInput />
                  <NumberFieldUnit>个</NumberFieldUnit>
                  <NumberFieldIncrement />
                </NumberFieldGroup>
              </NumberField>
            )}
          </form.Field>

          <form.Field name="compute.autoScale">
            {(field) => (
              <label className="flex h-10 cursor-pointer items-center gap-3 text-sm font-medium text-glaze-n900">
                <span>弹性伸缩</span>
                <Switch
                  hue="mint"
                  checked={field.state.value}
                  onCheckedChange={(checked) => field.handleChange(checked)}
                />
              </label>
            )}
          </form.Field>
        </div>
      </FieldSet>

      <FieldSet>
        <FieldLegend>网络</FieldLegend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_120px]">
          <form.Field
            name="network.host"
            validators={{
              onBlur: ({ value }) => (!value.trim() ? '请输入绑定域名' : undefined),
            }}
          >
            {(field) => (
              <FormItem field={field}>
                <FormLabel required>绑定域名</FormLabel>
                <FormControl>
                  <Input
                    surface="white"
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          </form.Field>

          <form.Field
            name="network.port"
            validators={{
              onChange: ({ value }) =>
                value < 1 || value > 65535 ? '端口需在 1-65535' : undefined,
            }}
          >
            {(field) => (
              <FormItem field={field}>
                <FormLabel required>端口</FormLabel>
                <FormControl>
                  <Input
                    surface="white"
                    type="number"
                    name={field.name}
                    value={String(field.state.value)}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(Number(e.target.value))}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          </form.Field>
        </div>
      </FieldSet>

      <div className="flex items-center gap-2">
        <FormSubmit>应用配置</FormSubmit>
        <FormReset onClick={() => setResult(null)}>恢复默认</FormReset>
      </div>

      {result && (
        <code className="rounded-control bg-glaze-n25 px-3 py-2 font-glaze-mono text-2xs text-glaze-n900 break-all">
          {result}
        </code>
      )}
    </Form>
  )
}

function FormRevalidateLogicDemo() {
  const [saved, setSaved] = React.useState<string | null>(null)

  const form = useForm({
    defaultValues: {
      channel: 'webhook' as 'webhook' | 'email',
      webhookUrl: '',
      email: '',
    },
    validationLogic: revalidateLogic({
      mode: 'submit',
      modeAfterSubmission: 'change',
    }),
    validators: {
      onDynamic: ({ value }) => {
        if (value.channel === 'webhook' && !/^https:\/\/.+/.test(value.webhookUrl.trim())) {
          return {
            fields: {
              webhookUrl: '地址需以 https:// 开头',
            },
          }
        }
        if (value.channel === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.email.trim())) {
          return {
            fields: {
              email: '邮箱格式不正确',
            },
          }
        }
        return undefined
      },
    },
    onSubmit: ({ value }) => {
      const target = value.channel === 'webhook' ? value.webhookUrl : value.email
      setSaved(`告警将发送到 ${target}`)
    },
  })

  return (
    <Form form={form} className="w-full max-w-md">
      <form.Field name="channel">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>告警通道</FormLabel>
            <RadioGroup
              value={field.state.value}
              onValueChange={(val) => {
                setSaved(null)
                field.handleChange(val as 'webhook' | 'email')
              }}
              className="grid grid-cols-1 gap-2 sm:grid-cols-2"
            >
              {[
                { value: 'webhook', label: 'Webhook', description: '推送至飞书 / Slack' },
                { value: 'email', label: '电子邮件', description: '发送至值班邮箱' },
              ].map((item) => (
                <label
                  key={item.value}
                  className="flex cursor-pointer items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 select-none transition-colors hover:bg-glaze-n150 has-data-checked:bg-glaze-accent-100/65 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500 has-data-checked:ring-inset"
                >
                  <Radio value={item.value} />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-glaze-n900">{item.label}</span>
                    <span className="text-xs text-glaze-n600">{item.description}</span>
                  </span>
                </label>
              ))}
            </RadioGroup>
          </FormItem>
        )}
      </form.Field>

      <FormSubscribe selector={(state) => state.values.channel as 'webhook' | 'email'}>
        {(channel) =>
          channel === 'webhook' ? (
            <form.Field name="webhookUrl">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required>Webhook 地址</FormLabel>
                  <FormControl>
                    <Input
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => {
                        setSaved(null)
                        field.handleChange(e.target.value)
                      }}
                      placeholder="https://hooks.example.com/alerts"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            </form.Field>
          ) : (
            <form.Field name="email">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required>值班邮箱</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => {
                        setSaved(null)
                        field.handleChange(e.target.value)
                      }}
                      placeholder="oncall@example.com"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            </form.Field>
          )
        }
      </FormSubscribe>

      <div className="flex flex-wrap items-center gap-3">
        <FormSubmit>保存</FormSubmit>
        <FormSubscribe selector={(state) => state.submissionAttempts}>
          {(attempts) => (
            <HueTag hue={attempts > 0 ? 'peach' : 'sky'} size="xs">
              {attempts > 0 ? '输入时校验' : '提交时校验'}
            </HueTag>
          )}
        </FormSubscribe>
      </div>

      {saved && <span className="text-xs font-medium text-glaze-mint-700">{saved}</span>}
    </Form>
  )
}

type ReleaseSubmitMeta = {
  action: 'draft' | 'publish'
}

const releaseFormOpts = formOptions({
  defaultValues: {
    version: 'v2.4.0',
    changelog: '',
  },
  onSubmitMeta: {
    action: 'publish',
  } as ReleaseSubmitMeta,
})

function FormSubmitMetaDemo() {
  const [notice, setNotice] = React.useState<{ hue: 'sky' | 'mint'; text: string } | null>(null)

  const form = useForm({
    ...releaseFormOpts,
    onSubmit: ({ value, meta }) => {
      if (meta.action === 'draft') {
        setNotice({
          hue: 'sky',
          text: `已保存草稿 ${value.version}`,
        })
        return
      }
      setNotice({
        hue: 'mint',
        text: `已发布 ${value.version}`,
      })
    },
  })

  return (
    <Form form={form} className="w-full max-w-md">
      <form.Field
        name="version"
        validators={{
          onSubmit: ({ value }) =>
            !/^v\d+\.\d+\.\d+$/.test(value.trim()) ? '格式应为 v2.4.0' : undefined,
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>版本号</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => {
                  setNotice(null)
                  field.handleChange(e.target.value)
                }}
                placeholder="v2.4.0"
                className="font-glaze-mono"
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <form.Field name="changelog">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>变更说明</FormLabel>
            <FormControl>
              <Textarea
                rows={2}
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => {
                  setNotice(null)
                  field.handleChange(e.target.value)
                }}
                placeholder="本次更新了什么"
              />
            </FormControl>
          </FormItem>
        )}
      </form.Field>

      <div className="flex flex-wrap items-center gap-2">
        <FormSubmit>发布</FormSubmit>
        <Button
          type="button"
          variant="secondary"
          onClick={() => void form.handleSubmit({ action: 'draft' })}
        >
          保存草稿
        </Button>
        {notice && (
          <HueTag hue={notice.hue} size="sm">
            {notice.text}
          </HueTag>
        )}
      </div>
    </Form>
  )
}

function FileUploadInteractiveDemo() {
  const [files, setFiles] = React.useState<File[]>(() => [
    new File(['quarterly-report'], 'Q4-运营报表.pdf', { type: 'application/pdf' }),
    new File(['schema'], 'orders-migration.sql', { type: 'text/plain' }),
  ])

  return (
    <FileUpload
      value={files}
      onValueChange={setFiles}
      maxFiles={5}
      className="w-full max-w-md"
    >
      <FileUploadDropzone />
      <FileUploadList>
        {files.map((file, idx) => (
          <FileUploadItem
            key={`${file.name}-${idx}`}
            value={file}
            status={idx === 0 ? 'done' : 'uploading'}
            progress={idx === 0 ? 100 : 64}
          >
            <FileUploadItemPreview />
            <div className="flex min-w-0 flex-1 flex-col">
              <FileUploadItemMetadata />
              {idx === 1 && <FileUploadItemProgress />}
            </div>
            <FileUploadItemDelete />
          </FileUploadItem>
        ))}
      </FileUploadList>
      <div className="flex items-center justify-between">
        <FileUploadTrigger>选择文件</FileUploadTrigger>
        <FileUploadClear />
      </div>
    </FileUpload>
  )
}

function DatePickerSingleDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 18))
  return (
    <DatePicker value={date} onValueChange={setDate}>
      <DatePickerTrigger className="w-56">
        <DatePickerValue placeholder="选择发布日期" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar />
        <DatePickerPresets>
          <DatePickerPreset value={new Date(2026, 10, 18)}>今天</DatePickerPreset>
          <DatePickerPreset value={addDays(new Date(2026, 10, 18), 7)}>一周后</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DatePicker>
  )
}

function DateRangePickerDemo() {
  const [range, setRange] = React.useState<DateRange | null>({
    from: new Date(2026, 10, 10),
    to: new Date(2026, 10, 24),
  })
  const anchor = new Date(2026, 10, 29)
  return (
    <DateRangePicker value={range} onValueChange={setRange}>
      <DatePickerTrigger className="w-72">
        <DatePickerValue placeholder="选择统计区间" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar />
        <DatePickerPresets>
          <DatePickerPreset value={{ from: addDays(anchor, -6), to: anchor }}>近 7 天</DatePickerPreset>
          <DatePickerPreset value={{ from: addDays(anchor, -29), to: anchor }}>近 30 天</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DateRangePicker>
  )
}

function DatePickerInlineDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 18))
  return (
    <DatePicker value={date} onValueChange={setDate}>
      <div className="flex flex-col items-center gap-3">
        <DatePickerCalendar surface="card" size="md" />
        <div className="flex h-7 items-center gap-1 text-sm">
          <DatePickerValue />
          <DatePickerClear />
        </div>
      </div>
    </DatePicker>
  )
}

function HoldButtonDemo() {
  const [count, setCount] = React.useState(0)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <HoldButton variant="danger" duration={900} onConfirm={() => setCount((c) => c + 1)}>
        长按销毁节点
      </HoldButton>
      <HoldButton variant="primary" duration={800} holdingLabel="继续按住…" onConfirm={() => setCount((c) => c + 1)}>
        长按提交发布
      </HoldButton>
      {count > 0 && <HueTag hue="mint" size="sm">已确认 {count} 次</HueTag>}
    </div>
  )
}

function InlineEditDemo() {
  const [title, setTitle] = React.useState('华东主集群 · 边缘网关')
  return (
    <div className="flex flex-col items-start gap-2">
      <InlineEdit value={title} onValueCommitted={setTitle} className="font-glaze-display text-xl font-semibold">
        <InlineEditPreview />
        <InlineEditInput />
        <InlineEditControls />
      </InlineEdit>
      <span className="text-xs text-glaze-n600">当前值：{title}</span>
    </div>
  )
}

function RatingDemo() {
  const [score, setScore] = React.useState(4.5)
  return (
    <div className="flex items-center gap-3">
      <Rating value={score} onValueChange={setScore} allowHalf size="lg" />
      <span className="font-glaze-mono text-sm font-semibold text-glaze-n700 tabular-nums">
        {score.toFixed(1)}
      </span>
    </div>
  )
}

function ColorSwatchDemo() {
  const [hue, setHue] = React.useState('periwinkle')
  return (
    <div className="flex flex-col items-center gap-3">
      <ColorSwatchGroup value={hue} onValueChange={setHue} />
      <HueTag hue={hue as Parameters<typeof HueTag>[0]['hue']} size="sm">
        {hue}
      </HueTag>
    </div>
  )
}

function CopyButtonFeedbackDemo() {
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)
  const { copied, copy } = useCopyToClipboard({ timeout: 2400 })
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center gap-3">
        <CopyButton
          value="https://docs.example.com/invite/9f2a"
          label="复制邀请链接"
          copiedLabel="链接已就绪"
          timeout={2400}
          onCopied={(v) => setLastCopied(v)}
        />
        <Button
          size="sm"
          variant="soft"
          onClick={() => void copy('cn-sh-cluster-01')}
        >
          {copied ? '已复制集群 ID' : '用 Hook 复制集群 ID'}
        </Button>
      </div>
      {lastCopied && (
        <span className="font-glaze-mono text-xs text-glaze-n600">
          最近复制：{lastCopied}
        </span>
      )}
    </div>
  )
}

function CopyButtonAsyncDemo() {
  const toast = useToast()
  const [attempt, setAttempt] = React.useState(0)
  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton
        label="复制分享链接"
        value={async () => {
          await new Promise((resolve) => setTimeout(resolve, 600))
          return 'https://share.example.com/r/7Hq2'
        }}
      />
      <CopyButton
        label="复制临时令牌"
        value={async () => {
          setAttempt((n) => n + 1)
          await new Promise((resolve) => setTimeout(resolve, 600))
          if (attempt % 2 === 0) throw new Error('令牌签发失败')
          return 'tmp_3c9e1f0a'
        }}
        onCopyError={(error) =>
          toast({
            title: '没能复制令牌',
            description: error instanceof Error ? error.message : undefined,
            status: 'error',
          })
        }
      />
    </div>
  )
}

function FileUploadValidationDemo() {
  const [files, setFiles] = React.useState<File[]>([])
  const [rejections, setRejections] = React.useState<FileRejection[]>([])

  const reasonLabel: Record<FileRejection['reason'], string> = {
    type: '格式不支持',
    size: '超过 2 MB 上限',
    'max-files': '超出最多 3 个限制',
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-2.5">
      <FileUpload
        value={files}
        onValueChange={setFiles}
        accept="image/*,.pdf"
        maxFiles={3}
        maxSize={2 * 1024 * 1024}
        onFilesAccept={() => setRejections([])}
        onFilesReject={setRejections}
      >
        <FileUploadDropzone>
          <span className="font-glaze-display text-sm font-semibold text-glaze-n900">
            仅支持图片或 PDF
          </span>
          <span className="text-xs text-glaze-n600">
            单文件不超过 {formatFileSize(2 * 1024 * 1024)}，最多 3 个
          </span>
        </FileUploadDropzone>
        <FileUploadList>
          {files.map((file, i) => (
            <FileUploadItem key={`${file.name}-${i}`} value={file} status="done">
              <FileUploadItemPreview />
              <FileUploadItemMetadata />
              <FileUploadItemDelete />
            </FileUploadItem>
          ))}
        </FileUploadList>
        <div className="flex items-center justify-between">
          <FileUploadTrigger>选择文件</FileUploadTrigger>
          <FileUploadClear />
        </div>
      </FileUpload>
      {rejections.length > 0 && (
        <div className="flex flex-col gap-1 rounded-inner bg-glaze-coral-50 px-3.5 py-2.5 text-xs text-glaze-coral-700">
          {rejections.map((r, i) => (
            <span key={i}>
              {r.file.name}：{reasonLabel[r.reason]}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

function FileUploadStatesDemo() {
  const [sampleFiles] = React.useState<File[]>(() => [
    new File(['x'.repeat(24500)], '季度对账单.pdf', { type: 'application/pdf' }),
    new File(['x'.repeat(86000)], '产品宣传片.mp4', { type: 'video/mp4' }),
    new File(['x'.repeat(12800)], 'schema.json', { type: 'application/json' }),
    new File(['x'.repeat(54000)], '损坏的归档.zip', { type: 'application/zip' }),
  ])
  const [progress, setProgress] = React.useState(58)

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <FileUpload value={sampleFiles}>
        <FileUploadList>
          <FileUploadItem value={sampleFiles[0]} status="done">
            <FileUploadItemPreview />
            <FileUploadItemMetadata />
          </FileUploadItem>
          <FileUploadItem value={sampleFiles[1]} status="uploading" progress={progress}>
            <FileUploadItemPreview />
            <div className="flex min-w-0 flex-1 flex-col">
              <FileUploadItemMetadata />
              <FileUploadItemProgress />
            </div>
          </FileUploadItem>
          <FileUploadItem value={sampleFiles[2]} status="idle">
            <FileUploadItemPreview />
            <FileUploadItemMetadata />
          </FileUploadItem>
          <FileUploadItem value={sampleFiles[3]} status="error" error="校验失败：压缩包已损坏">
            <FileUploadItemPreview />
            <FileUploadItemMetadata />
          </FileUploadItem>
        </FileUploadList>
      </FileUpload>
      <div className="flex items-center gap-2">
        <Button size="sm" variant="secondary" onClick={() => setProgress((p) => Math.min(100, p + 14))}>
          推进进度（{progress}%）
        </Button>
        <Button size="sm" variant="ghost" onClick={() => setProgress(20)}>
          重置
        </Button>
      </div>
    </div>
  )
}

function DatePickerConstraintsDemo() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 20))
  return (
    <DatePicker
      value={date}
      onValueChange={setDate}
      format="yyyy年MM月dd日"
      closeOnSelect={false}
    >
      <DatePickerTrigger className="w-60">
        <DatePickerValue placeholder="选择排期日期" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar
          numberOfMonths={2}
          showOutsideDays={false}
          disabled={{ before: new Date(2026, 10, 15) }}
        />
        <DatePickerPresets>
          <DatePickerPreset value={new Date(2026, 10, 18)}>今天</DatePickerPreset>
          <DatePickerPreset value={addDays(new Date(2026, 10, 18), 14)}>两周后</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DatePicker>
  )
}

function InlineEditControlledDemo() {
  const [name, setName] = React.useState('核心交易网关')
  const [editing, setEditing] = React.useState(false)
  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex items-center gap-2">
        <InlineEdit
          value={name}
          onValueCommitted={setName}
          editing={editing}
          onEditingChange={setEditing}
          className="text-base font-semibold"
        >
          <InlineEditPreview />
          <InlineEditInput />
          <InlineEditControls />
        </InlineEdit>
        {!editing && (
          <Button size="sm" variant="secondary" onClick={() => setEditing(true)}>
            重命名
          </Button>
        )}
      </div>
      <InlineEdit defaultValue="只读环境名称" disabled className="text-sm">
        <InlineEditPreview />
        <InlineEditInput />
      </InlineEdit>
    </div>
  )
}

function ColorSwatchCustomDemo() {
  const [selected, setSelected] = React.useState('#3B82F6')
  const presets = [
    { value: '#3B82F6', label: '品牌蓝' },
    { value: '#10B981', label: '翡翠绿' },
    { value: '#F59E0B', label: '琥珀黄' },
    { value: '#EC4899', label: '玫红' },
    { value: '#6366F1', label: '靛蓝' },
  ]
  return (
    <div className="flex flex-col items-center gap-3">
      <ColorSwatchGroup value={selected} onValueChange={setSelected} size="lg">
        {presets.map((item) => (
          <ColorSwatch key={item.value} value={item.value} color={item.value} aria-label={item.label} />
        ))}
      </ColorSwatchGroup>
      <span className="font-glaze-mono text-xs text-glaze-n600">选中色值：{selected}</span>
    </div>
  )
}

function ThemeToggleCallbackDemo() {
  const [lastPicked, setLastPicked] = React.useState<string | null>(null)
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex flex-wrap items-center gap-4">
        <ThemeToggle size="sm" onThemeChange={(t) => setLastPicked(t)} />
        <ThemeToggle variant="segmented" size="sm" onThemeChange={(t) => setLastPicked(t)} />
      </div>
      {lastPicked && (
        <span className="text-xs text-glaze-n600">
          onThemeChange 触发：{lastPicked}
        </span>
      )}
    </div>
  )
}

function FormFieldStatusBadge() {
  const { invalid } = useFormField()
  const form = useFormContext()
  return (
    <FormSubscribe selector={(s) => s.isDirty}>
      {(isDirty) => (
        <HueTag hue={invalid ? 'coral' : isDirty ? 'sky' : 'mint'} size="xs">
          {invalid ? '校验未通过' : isDirty ? `已修改（${form ? '已连接' : ''}）` : '未修改'}
        </HueTag>
      )}
    </FormSubscribe>
  )
}

function FormReusableHooksDemo() {
  const form = useForm({
    defaultValues: { apiKey: '' },
    onSubmit: ({ value }) => {
      void value
    },
  })

  return (
    <Form form={form} className="w-full max-w-md">
      <form.Field
        name="apiKey"
        validators={{
          onChange: ({ value }) => {
            const errs: string[] = []
            if (value.length < 8) errs.push('长度至少 8 位')
            if (!value.startsWith('sk_')) errs.push('必须以 sk_ 开头')
            return errs.length > 0 ? errs.join('；') : undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field} errorVisibility="always">
            <div className="flex items-center justify-between gap-2">
              <FormLabel required>API 密钥</FormLabel>
              <FormFieldStatusBadge />
            </div>
            <FormControl>
              <Input
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="sk_live_..."
              />
            </FormControl>
            <FormMessage showAll />
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-2">
        <FormSubmit disableWhenInvalid>保存密钥</FormSubmit>
        <FormReset disableWhenPristine>重置</FormReset>
      </div>
    </Form>
  )
}

function TimeFieldShiftDemo() {
  const [start, setStart] = React.useState<string | null>('09:00')
  const [end, setEnd] = React.useState<string | null>('17:30')
  const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))
  const minutes = start && end ? (toMinutes(end) - toMinutes(start) + 1440) % 1440 : null

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex gap-3">
        <Field>
          <FieldLabel>上班</FieldLabel>
          <TimeField value={start} onValueChange={setStart} />
        </Field>
        <Field>
          <FieldLabel>下班</FieldLabel>
          <TimeField value={end} onValueChange={setEnd} />
        </Field>
      </div>
      <span className="text-sm text-glaze-n600">
        {minutes === null ? '未排班' : `共 ${Math.floor(minutes / 60)} 小时 ${minutes % 60} 分钟`}
      </span>
    </div>
  )
}

export const INPUTS_DEMOS: Record<string, ComponentDemoGroup> = {
  'time-field': {
    hero: {
      render: () => (
        <Field className="max-w-56">
          <FieldLabel>提醒时间</FieldLabel>
          <TimeField defaultValue="09:30">
            <InputGroupAddon>
              <Clock size={15} />
            </InputGroupAddon>
            <TimeFieldSegments />
            <TimeFieldClear />
          </TimeField>
        </Field>
      ),
      code: `import { Clock } from '@phosphor-icons/react'
import { Field, FieldLabel } from '@/components/ui/field'
import { InputGroupAddon } from '@/components/ui/input'
import { TimeField, TimeFieldClear, TimeFieldSegments } from '@/components/ui/time-field'

export function Example() {
  return (
    <Field className="max-w-56">
      <FieldLabel>提醒时间</FieldLabel>
      <TimeField defaultValue="09:30">
        <InputGroupAddon>
          <Clock size={15} />
        </InputGroupAddon>
        <TimeFieldSegments />
        <TimeFieldClear />
      </TimeField>
    </Field>
  )
}`,
    },
    examples: [
      {
        id: 'range',
        title: '限制范围',
        description: '超出 min 或 max 时显示 FieldError，min 晚于 max 表示跨过零点。',
        minHeight: 180,
        render: () => (
          <Field validationMode="onBlur" className="max-w-56">
            <FieldLabel>到店时间</FieldLabel>
            <TimeField name="arrival" min="10:00" max="21:30" defaultValue="18:00" required />
            <FieldDescription>10:00 – 21:30</FieldDescription>
            <FieldError match="rangeUnderflow">10:00 开门</FieldError>
            <FieldError match="rangeOverflow">21:30 停止接待</FieldError>
            <FieldError match="customError" />
          </Field>
        ),
        code: `import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { TimeField } from '@/components/ui/time-field'

export function Example() {
  return (
    <Field validationMode="onBlur" className="max-w-56">
      <FieldLabel>到店时间</FieldLabel>
      <TimeField name="arrival" min="10:00" max="21:30" defaultValue="18:00" required />
      <FieldDescription>10:00 – 21:30</FieldDescription>
      <FieldError match="rangeUnderflow">10:00 开门</FieldError>
      <FieldError match="rangeOverflow">21:30 停止接待</FieldError>
      <FieldError match="customError" />
    </Field>
  )
}`,
      },
      {
        id: 'hour-cycle',
        title: '12 小时制',
        description: 'locale 决定上午、下午的写法和位置，值始终是 24 小时制。',
        render: () => (
          <div className="flex flex-wrap gap-3">
            <TimeField
              aria-label="会议时间"
              hourCycle={12}
              defaultValue="15:30"
              className="w-40"
            />
            <TimeField
              aria-label="Meeting time"
              hourCycle={12}
              locale="en-US"
              defaultValue="15:30"
              className="w-40"
            />
          </div>
        ),
        code: `import { TimeField } from '@/components/ui/time-field'

export function Example() {
  return (
    <div className="flex flex-wrap gap-3">
      <TimeField aria-label="会议时间" hourCycle={12} defaultValue="15:30" className="w-40" />
      <TimeField
        aria-label="Meeting time"
        hourCycle={12}
        locale="en-US"
        defaultValue="15:30"
        className="w-40"
      />
    </div>
  )
}`,
      },
      {
        id: 'seconds',
        title: '精确到秒',
        render: () => (
          <TimeField
            aria-label="剪辑起点"
            granularity="second"
            defaultValue="00:12:45"
            className="w-36"
          />
        ),
        code: `import { TimeField } from '@/components/ui/time-field'

export function Example() {
  return (
    <TimeField
      aria-label="剪辑起点"
      granularity="second"
      defaultValue="00:12:45"
      className="w-36"
    />
  )
}`,
      },
      {
        id: 'controlled',
        title: '计算工时',
        description: '缺少任一部分时 onValueChange 收到 null。',
        render: () => <TimeFieldShiftDemo />,
        code: `import * as React from 'react'
import { Field, FieldLabel } from '@/components/ui/field'
import { TimeField } from '@/components/ui/time-field'

const toMinutes = (time: string) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3, 5))

export function Example() {
  const [start, setStart] = React.useState<string | null>('09:00')
  const [end, setEnd] = React.useState<string | null>('17:30')
  const minutes = start && end ? (toMinutes(end) - toMinutes(start) + 1440) % 1440 : null

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex gap-3">
        <Field>
          <FieldLabel>上班</FieldLabel>
          <TimeField value={start} onValueChange={setStart} />
        </Field>
        <Field>
          <FieldLabel>下班</FieldLabel>
          <TimeField value={end} onValueChange={setEnd} />
        </Field>
      </div>
      <span className="text-sm text-glaze-n600">
        {minutes === null ? '未排班' : \`共 \${Math.floor(minutes / 60)} 小时 \${minutes % 60} 分钟\`}
      </span>
    </div>
  )
}`,
      },
    ],
  },
  button: {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="primary">保存</Button>
          <Button variant="secondary">取消</Button>
          <Button variant="soft">预览</Button>
          <Button variant="soft" hue="mint">通过</Button>
          <Button variant="danger">删除</Button>
          <Button variant="ghost">跳过</Button>
          <Button variant="primary" size="icon" aria-label="新增"><Plus size={18} weight="bold" /></Button>
        </div>
      ),
      code: `import { Plus } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button variant="primary">保存</Button>
      <Button variant="secondary">取消</Button>
      <Button variant="soft">预览</Button>
      <Button variant="danger">删除</Button>
      <Button variant="ghost">跳过</Button>
      <Button variant="primary" size="icon" aria-label="新增"><Plus size={18} weight="bold" /></Button>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'sizes',
        title: '尺寸',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">小号</Button>
            <Button size="md">默认</Button>
            <Button size="lg">大号</Button>
            <Button size="icon" aria-label="添加"><Plus size={18} weight="bold" /></Button>
          </div>
        ),
        code: `import { Plus } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Button size="sm">小号</Button>
      <Button size="md">默认</Button>
      <Button size="lg">大号</Button>
      <Button size="icon" aria-label="添加"><Plus size={18} /></Button>
    </div>
  )
}`,
      },
      {
        id: 'soft-hues',
        title: '颜色',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {ALL_HUES.map((hue) => (
              <Button key={hue} variant="soft" hue={hue} size="sm">
                {hue}
              </Button>
            ))}
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="soft" hue="accent">accent</Button>
      <Button variant="soft" hue="sky">sky</Button>
      <Button variant="soft" hue="mint">mint</Button>
      <Button variant="soft" hue="peach">peach</Button>
    </div>
  )
}`,
      },
      {
        id: 'dark-variants',
        title: '深色背景',
        description: '深色卡片上用 variant="dark-surface"，珊瑚色卡片上用 "dark-on-coral"。',
        surface: 'dark',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="dark-surface">查看详情</Button>
            <Button variant="dark-surface" size="icon" aria-label="新增">
              <Plus size={18} weight="bold" />
            </Button>
            <Button variant="dark-on-coral">立即处理</Button>
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex gap-3">
      <Button variant="dark-surface">查看详情</Button>
      <Button variant="dark-on-coral">立即处理</Button>
    </div>
  )
}`,
      },
      {
        id: 'states-and-render',
        title: '加载与链接',
        description: 'loading 期间宽度不变、焦点保留，重复点击无效；render={<a />} 把按钮渲染成链接。',
        minHeight: 150,
        render: () => <ButtonLoadingDemo />,
        code: `import * as React from 'react'
import { ArrowRight } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'

export function Example() {
  const [loading, setLoading] = React.useState(false)
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      <Button loading={loading} onClick={() => setLoading(true)}>
        部署
      </Button>
      <Button variant="soft" render={<a href="#examples" />} nativeButton={false}>
        <span>查看文档</span>
        <ArrowRight size={15} />
      </Button>
    </div>
  )
}`,
      },
      {
        id: 'button-group',
        title: '按钮组与下拉组合',
        description: 'ButtonGroup 拼接相邻按钮，搭配 MenuTrigger 构成主按钮加下拉菜单。',
        minHeight: 160,
        render: () => <ButtonGroupDemo />,
        code: `import { CaretDown } from '@phosphor-icons/react'
import { Button, ButtonGroup } from '@/components/ui/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@/components/ui/menu'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <ButtonGroup>
        <Button>立即发布</Button>
        <Menu>
          <MenuTrigger
            render={
              <Button size="icon" aria-label="更多发布方式">
                <CaretDown size={15} weight="bold" />
              </Button>
            }
          />
          <MenuContent align="end">
            <MenuItem>立即发布</MenuItem>
            <MenuItem>灰度 10%</MenuItem>
            <MenuItem>定时 02:00</MenuItem>
          </MenuContent>
        </Menu>
      </ButtonGroup>
      <ButtonGroup>
        <Button variant="secondary" size="sm">日</Button>
        <Button variant="secondary" size="sm">周</Button>
        <Button variant="secondary" size="sm">月</Button>
      </ButtonGroup>
    </div>
  )
}`,
      },
      {
        id: 'vertical-group-and-press',
        title: '纵向按钮组与禁用按压缩放',
        description: 'ButtonGroup 的 orientation="vertical" 纵向拼合按钮；pressScale={false} 关闭按压缩放。',
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            <ButtonGroup orientation="vertical">
              <Button variant="secondary" size="sm">放大</Button>
              <Button variant="secondary" size="sm">重置</Button>
              <Button variant="secondary" size="sm">缩小</Button>
            </ButtonGroup>
            <Button variant="soft" pressScale={false}>
              无按压缩放
            </Button>
          </div>
        ),
        code: `import { Button, ButtonGroup } from '@/components/ui/button'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <ButtonGroup orientation="vertical">
        <Button variant="secondary" size="sm">放大</Button>
        <Button variant="secondary" size="sm">重置</Button>
        <Button variant="secondary" size="sm">缩小</Button>
      </ButtonGroup>
      <Button variant="soft" pressScale={false}>
        无按压缩放
      </Button>
    </div>
  )
}`,
      },
    ],
  },

  input: {
    hero: {
      render: () => (
        <div className="flex w-full max-w-sm flex-col gap-3">
          <InputGroup>
            <InputGroupAddon>
              <MagnifyingGlass size={16} />
            </InputGroupAddon>
            <InputGroupInput placeholder="搜索节点" />
          </InputGroup>
          <Input defaultValue="web-prod-01" />
        </div>
      ),
      code: `import { MagnifyingGlass } from '@phosphor-icons/react'
import { Input, InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlass size={16} />
        </InputGroupAddon>
        <InputGroupInput placeholder="搜索节点" />
      </InputGroup>
      <Input defaultValue="web-prod-01" />
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'decorators',
        title: '图标与后缀',
        render: () => <InputDecoratorsDemo />,
        code: `import * as React from 'react'
import { At, MagnifyingGlass, X } from '@phosphor-icons/react'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input'

export function Example() {
  const [value, setValue] = React.useState('季度报表')
  return (
    <div className="flex flex-col gap-3">
      <InputGroup>
        <InputGroupAddon>
          <MagnifyingGlass size={16} />
        </InputGroupAddon>
        <InputGroupInput value={value} onChange={(e) => setValue(e.target.value)} />
        {value && (
          <InputGroupAddon align="inline-end">
            <InputGroupButton onClick={() => setValue('')} aria-label="清空">
              <X size={13} weight="bold" />
            </InputGroupButton>
          </InputGroupAddon>
        )}
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>
          <At size={15} />
        </InputGroupAddon>
        <InputGroupInput defaultValue="ops-team" />
        <InputGroupAddon align="inline-end">
          <InputGroupText>.example.com</InputGroupText>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}`,
      },
      {
        id: 'sizes-and-surface',
        title: '尺寸与背景',
        description: 'size 取 sm / md；放在页面背景上时用 surface="white"。',
        surface: 'canvas',
        minHeight: 160,
        render: () => (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Input size="sm" surface="white" placeholder="小号" />
            <Input size="md" surface="white" placeholder="默认" />
          </div>
        ),
        code: `import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Input size="sm" surface="white" placeholder="小号" />
      <Input size="md" surface="white" placeholder="默认" />
    </div>
  )
}`,
      },
      {
        id: 'disabled-readonly',
        title: '禁用与只读',
        minHeight: 150,
        render: () => (
          <div className="flex w-full max-w-sm flex-col gap-3">
            <Input disabled defaultValue="web-prod-01" />
            <Input readOnly defaultValue="https://example.com/invite/8f3k2a" />
          </div>
        ),
        code: `import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Input disabled defaultValue="web-prod-01" />
      <Input readOnly defaultValue="https://example.com/invite/8f3k2a" />
    </div>
  )
}`,
      },
    ],
  },

  'number-field': {
    hero: {
      render: () => (
        <div className="w-full max-w-xs">
          <NumberField defaultValue={24} min={16} max={32}>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <NumberFieldInput />
              <NumberFieldUnit>°C</NumberFieldUnit>
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        </div>
      ),
      code: `import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldUnit,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <NumberField defaultValue={24} min={16} max={32}>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldUnit>°C</NumberFieldUnit>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}`,
    },
    examples: [
      {
        id: 'scrub-and-controlled',
        title: '拖拽微调',
        description: '标签放进 NumberFieldScrubArea，按住左右拖动就能调整数值。',
        render: () => <NumberFieldControlledDemo />,
        code: `import * as React from 'react'
import {
  NumberField,
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
  NumberFieldScrubArea,
  NumberFieldUnit,
} from '@/components/ui/number-field'

export function Example() {
  const [replicas, setReplicas] = React.useState<number | null>(3)
  return (
    <NumberField
      value={replicas}
      onValueChange={setReplicas}
      min={1}
      max={16}
    >
      <NumberFieldScrubArea>
        <NumberFieldLabel>副本数</NumberFieldLabel>
      </NumberFieldScrubArea>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <NumberFieldInput />
        <NumberFieldUnit>台</NumberFieldUnit>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}`,
      },
      {
        id: 'formatting-steps',
        title: '格式与步长',
        description: 'format 接受 Intl.NumberFormatOptions；step / smallStep 设置步长。',
        render: () => (
          <div className="flex w-full max-w-md flex-wrap items-end justify-center gap-4">
            <NumberField
              defaultValue={1200}
              min={0}
              step={100}
              format={{ style: 'currency', currency: 'CNY', maximumFractionDigits: 0 }}
            >
              <NumberFieldScrubArea>
                <NumberFieldLabel>月度预算</NumberFieldLabel>
              </NumberFieldScrubArea>
              <NumberFieldGroup />
            </NumberField>
            <NumberField
              defaultValue={0.75}
              min={0}
              max={1}
              step={0.05}
              smallStep={0.01}
              format={{ style: 'percent' }}
            >
              <NumberFieldScrubArea>
                <NumberFieldLabel>缩放比例</NumberFieldLabel>
              </NumberFieldScrubArea>
              <NumberFieldGroup />
            </NumberField>
          </div>
        ),
        code: `import {
  NumberField,
  NumberFieldGroup,
  NumberFieldLabel,
  NumberFieldScrubArea,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <div className="flex flex-wrap gap-4">
      <NumberField
        defaultValue={1200}
        step={100}
        format={{ style: 'currency', currency: 'CNY', maximumFractionDigits: 0 }}
      >
        <NumberFieldScrubArea>
          <NumberFieldLabel>月度预算</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup />
      </NumberField>
      <NumberField
        defaultValue={0.75}
        min={0}
        max={1}
        step={0.05}
        format={{ style: 'percent' }}
      >
        <NumberFieldScrubArea>
          <NumberFieldLabel>缩放比例</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup />
      </NumberField>
    </div>
  )
}`,
      },
      {
        id: 'surface-disabled',
        title: '背景与禁用',
        surface: 'canvas',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-end justify-center gap-4">
            <NumberField defaultValue={128} step={16}>
              <NumberFieldScrubArea>
                <NumberFieldLabel>最大连接数</NumberFieldLabel>
              </NumberFieldScrubArea>
              <NumberFieldGroup surface="white" />
            </NumberField>
            <NumberField defaultValue={64} disabled>
              <NumberFieldScrubArea>
                <NumberFieldLabel>配额</NumberFieldLabel>
              </NumberFieldScrubArea>
              <NumberFieldGroup surface="white" />
            </NumberField>
          </div>
        ),
        code: `import {
  NumberField,
  NumberFieldGroup,
  NumberFieldLabel,
  NumberFieldScrubArea,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <div className="flex gap-4">
      <NumberField defaultValue={128} step={16}>
        <NumberFieldScrubArea>
          <NumberFieldLabel>最大连接数</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup surface="white" />
      </NumberField>
      <NumberField defaultValue={64} disabled>
        <NumberFieldScrubArea>
          <NumberFieldLabel>配额</NumberFieldLabel>
        </NumberFieldScrubArea>
        <NumberFieldGroup surface="white" />
      </NumberField>
    </div>
  )
}`,
      },
      {
        id: 'composition',
        title: '组合写法',
        description: '用 NumberField、NumberFieldScrubArea、NumberFieldGroup 等子部件自由排布标签与加减按钮。',
        render: () => (
          <NumberField defaultValue={512} min={64} max={4096} step={64} className="w-56">
            <div className="flex items-center justify-between">
              <NumberFieldScrubArea>
                <NumberFieldLabel>内存配额</NumberFieldLabel>
              </NumberFieldScrubArea>
              <span className="text-xs text-glaze-n600">拖动标签可调</span>
            </div>
            <NumberFieldGroup>
              <NumberFieldDecrement />
              <div className="flex min-w-0 flex-1 items-center justify-center gap-1 px-2">
                <NumberFieldInput />
                <NumberFieldUnit>MB</NumberFieldUnit>
              </div>
              <NumberFieldIncrement />
            </NumberFieldGroup>
          </NumberField>
        ),
        code: `import {
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
  NumberField,
  NumberFieldScrubArea,
  NumberFieldUnit,
} from '@/components/ui/number-field'

export function Example() {
  return (
    <NumberField defaultValue={512} min={64} max={4096} step={64} className="w-56">
      <div className="flex items-center justify-between">
        <NumberFieldScrubArea>
          <NumberFieldLabel>内存配额</NumberFieldLabel>
        </NumberFieldScrubArea>
        <span className="text-xs text-glaze-n600">拖动标签可调</span>
      </div>
      <NumberFieldGroup>
        <NumberFieldDecrement />
        <div className="flex min-w-0 flex-1 items-center justify-center gap-1 px-2">
          <NumberFieldInput />
          <NumberFieldUnit>MB</NumberFieldUnit>
        </div>
        <NumberFieldIncrement />
      </NumberFieldGroup>
    </NumberField>
  )
}`,
      },
    ],
  },

  'otp-field': {
    hero: {
      render: () => (
        <OTPField length={6} defaultValue="482">
          <OTPFieldInput />
          <OTPFieldInput />
          <OTPFieldInput />
          <OTPFieldSeparator />
          <OTPFieldInput />
          <OTPFieldInput />
          <OTPFieldInput />
        </OTPField>
      ),
      code: `import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  return (
    <OTPField length={6} defaultValue="482">
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldSeparator />
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
    </OTPField>
  )
}`,
    },
    examples: [
      {
        id: 'controlled-verify',
        title: '校验结果',
        render: () => <OTPVerifyDemo />,
        code: `import * as React from 'react'
import { HueTag } from '@/components/ui/hue-tag'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  const [code, setCode] = React.useState('')
  const valid = code === '123456'
  return (
    <div className="flex flex-col items-center gap-3">
      <OTPField length={6} value={code} onValueChange={setCode}>
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldSeparator />
        <OTPFieldInput />
        <OTPFieldInput />
        <OTPFieldInput />
      </OTPField>
      {code.length === 6 && (
        <HueTag hue={valid ? 'mint' : 'coral'} size="sm">
          {valid ? '验证通过' : '验证码不正确'}
        </HueTag>
      )}
    </div>
  )
}`,
      },
      {
        id: 'length-and-separator',
        title: '长度与分隔',
        description: 'length 和 OTPFieldInput 的数量一致；OTPFieldSeparator 放在哪里就在哪里分隔。',
        minHeight: 170,
        render: () => (
          <div className="flex flex-col items-center gap-4">
            <OTPField length={4} defaultValue="2026">
              {Array.from({ length: 4 }, (_, i) => (
                <OTPFieldInput key={i} />
              ))}
            </OTPField>
            <OTPField length={8} defaultValue="9481">
              {Array.from({ length: 8 }, (_, i) => (
                <React.Fragment key={i}>
                  {i === 4 && <OTPFieldSeparator />}
                  <OTPFieldInput />
                </React.Fragment>
              ))}
            </OTPField>
          </div>
        ),
        code: `import * as React from 'react'
import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <OTPField length={4}>
        {Array.from({ length: 4 }, (_, i) => (
          <OTPFieldInput key={i} />
        ))}
      </OTPField>
      <OTPField length={8}>
        {Array.from({ length: 8 }, (_, i) => (
          <React.Fragment key={i}>
            {i === 4 && <OTPFieldSeparator />}
            <OTPFieldInput />
          </React.Fragment>
        ))}
      </OTPField>
    </div>
  )
}`,
      },
      {
        id: 'mask-disabled',
        title: '密文与禁用',
        minHeight: 170,
        render: () => (
          <div className="flex flex-col items-center gap-4">
            <OTPField length={4} mask defaultValue="7391">
              {Array.from({ length: 4 }, (_, i) => (
                <OTPFieldInput key={i} />
              ))}
            </OTPField>
            <OTPField length={6} disabled defaultValue="604218">
              {Array.from({ length: 6 }, (_, i) => (
                <OTPFieldInput key={i} />
              ))}
            </OTPField>
          </div>
        ),
        code: `import { OTPField, OTPFieldInput } from '@/components/ui/otp-field'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <OTPField length={4} mask defaultValue="7391">
        {Array.from({ length: 4 }, (_, i) => (
          <OTPFieldInput key={i} />
        ))}
      </OTPField>
      <OTPField length={6} disabled defaultValue="604218">
        {Array.from({ length: 6 }, (_, i) => (
          <OTPFieldInput key={i} />
        ))}
      </OTPField>
    </div>
  )
}`,
      },
      {
        id: 'white-surface',
        title: '白色底面与自定义分隔符',
        description: '放在页面背景或彩色卡片上时给 OTPField 设 surface="white"；OTPFieldSeparator 支持自定义分隔字符。',
        surface: 'canvas',
        minHeight: 140,
        render: () => (
          <OTPField length={6} surface="white" defaultValue="518">
            <OTPFieldInput />
            <OTPFieldInput />
            <OTPFieldInput />
            <OTPFieldSeparator>-</OTPFieldSeparator>
            <OTPFieldInput />
            <OTPFieldInput />
            <OTPFieldInput />
          </OTPField>
        ),
        code: `import { OTPField, OTPFieldInput, OTPFieldSeparator } from '@/components/ui/otp-field'

export function Example() {
  return (
    <OTPField length={6} surface="white" defaultValue="518">
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldSeparator>-</OTPFieldSeparator>
      <OTPFieldInput />
      <OTPFieldInput />
      <OTPFieldInput />
    </OTPField>
  )
}`,
      },
    ],
  },

  'password-field': {
    hero: {
      render: () => (
        <Field className="max-w-xs">
          <FieldLabel>密码</FieldLabel>
          <PasswordField>
            <PasswordFieldGroup>
              <PasswordFieldInput placeholder="输入密码" />
              <PasswordFieldToggle />
            </PasswordFieldGroup>
            <PasswordFieldCapsLock />
          </PasswordField>
        </Field>
      ),
      code: `import { Field, FieldLabel } from '@/components/ui/field'
import {
  PasswordField,
  PasswordFieldCapsLock,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  return (
    <Field>
      <FieldLabel>密码</FieldLabel>
      <PasswordField>
        <PasswordFieldGroup>
          <PasswordFieldInput placeholder="输入密码" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
        <PasswordFieldCapsLock />
      </PasswordField>
    </Field>
  )
}`,
    },
    examples: [
      {
        id: 'shared-visibility',
        title: '同时显示两个密码',
        description: '两个 PasswordField 共用一个 revealed；设置新密码时加 autoComplete="new-password"。',
        render: () => <PasswordFieldSharedDemo />,
        code: `import * as React from 'react'
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  const [revealed, setRevealed] = React.useState(false)
  return (
    <FieldGroup>
      <Field>
        <FieldLabel>新密码</FieldLabel>
        <PasswordField revealed={revealed} onRevealedChange={setRevealed}>
          <PasswordFieldGroup>
            <PasswordFieldInput autoComplete="new-password" defaultValue="Harbor-7421" />
            <PasswordFieldToggle />
          </PasswordFieldGroup>
        </PasswordField>
      </Field>
      <Field>
        <FieldLabel>确认密码</FieldLabel>
        <PasswordField revealed={revealed} onRevealedChange={setRevealed}>
          <PasswordFieldGroup>
            <PasswordFieldInput autoComplete="new-password" defaultValue="Harbor-7421" />
          </PasswordFieldGroup>
        </PasswordField>
      </Field>
    </FieldGroup>
  )
}`,
      },
      {
        id: 'sizes-and-surface',
        title: '尺寸、图标与背景',
        description: 'size 和 surface 加在 PasswordFieldGroup 上，图标用 InputGroupAddon。',
        surface: 'canvas',
        minHeight: 160,
        render: () => (
          <div className="flex w-full max-w-xs flex-col gap-3">
            <PasswordField>
              <PasswordFieldGroup size="sm" surface="white">
                <PasswordFieldInput aria-label="密码" placeholder="小号" />
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <PasswordField>
              <PasswordFieldGroup surface="white">
                <InputGroupAddon>
                  <Lock size={16} />
                </InputGroupAddon>
                <PasswordFieldInput aria-label="密码" placeholder="默认" />
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
          </div>
        ),
        code: `import { Lock } from '@phosphor-icons/react'
import { InputGroupAddon } from '@/components/ui/input'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <PasswordField>
        <PasswordFieldGroup size="sm" surface="white">
          <PasswordFieldInput aria-label="密码" placeholder="小号" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
      </PasswordField>
      <PasswordField>
        <PasswordFieldGroup surface="white">
          <InputGroupAddon>
            <Lock size={16} />
          </InputGroupAddon>
          <PasswordFieldInput aria-label="密码" placeholder="默认" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
      </PasswordField>
    </div>
  )
}`,
      },
      {
        id: 'invalid-and-disabled',
        title: '报错与禁用',
        minHeight: 190,
        render: () => (
          <FieldGroup className="max-w-xs">
            <Field invalid>
              <FieldLabel>当前密码</FieldLabel>
              <PasswordField>
                <PasswordFieldGroup>
                  <PasswordFieldInput defaultValue="harbor" />
                  <PasswordFieldToggle />
                </PasswordFieldGroup>
              </PasswordField>
              <FieldError match>密码不正确</FieldError>
            </Field>
            <PasswordField disabled>
              <PasswordFieldGroup>
                <PasswordFieldInput aria-label="密码" defaultValue="Harbor-7421" />
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
          </FieldGroup>
        ),
        code: `import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  return (
    <FieldGroup>
      <Field invalid>
        <FieldLabel>当前密码</FieldLabel>
        <PasswordField>
          <PasswordFieldGroup>
            <PasswordFieldInput defaultValue="harbor" />
            <PasswordFieldToggle />
          </PasswordFieldGroup>
        </PasswordField>
        <FieldError match>密码不正确</FieldError>
      </Field>
      <PasswordField disabled>
        <PasswordFieldGroup>
          <PasswordFieldInput aria-label="密码" defaultValue="Harbor-7421" />
          <PasswordFieldToggle />
        </PasswordFieldGroup>
      </PasswordField>
    </FieldGroup>
  )
}`,
      },
    ],
  },

  checkbox: {
    hero: {
      render: () => <CheckboxHeroDemo />,
      code: `import { Checkbox } from '@/components/ui/checkbox'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-start gap-2.5">
        <Checkbox defaultChecked />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">开启自动快照备份</span>
          <span className="text-xs text-glaze-n600">每日 03:00 执行</span>
        </span>
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox indeterminate />
        全部节点
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled />
        异地备份
      </label>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'controlled',
        title: '受控模式',
        render: () => <CheckboxControlledDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'

export function Example() {
  const [agreed, setAgreed] = React.useState(false)
  return (
    <div className="flex flex-col items-start gap-3">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox checked={agreed} onCheckedChange={setAgreed} />
        我已阅读并同意服务协议
      </label>
      <Button size="sm" disabled={!agreed}>部署</Button>
    </div>
  )
}`,
      },
      {
        id: 'disabled-states',
        title: '禁用状态',
        minHeight: 160,
        render: () => (
          <div className="flex flex-col gap-2.5">
            {[
              { label: '短信通知' },
              { label: '邮件通知', defaultChecked: true },
              { label: '全部通知', indeterminate: true },
            ].map(({ label, ...state }) => (
              <label
                key={label}
                className="flex items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none"
              >
                <Checkbox disabled {...state} />
                {label}
              </label>
            ))}
          </div>
        ),
        code: `import { Checkbox } from '@/components/ui/checkbox'

export function Example() {
  return (
    <div className="flex flex-col gap-2.5">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled />
        短信通知
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled defaultChecked />
        邮件通知
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox disabled indeterminate />
        全部通知
      </label>
    </div>
  )
}`,
      },
      {
        id: 'custom-indicator',
        title: '自定义勾选图标与只读',
        description: '传入 CheckboxIndicator 自定义勾选内容；readOnly 保持可读但不可修改。',
        minHeight: 140,
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900">
              <Checkbox defaultChecked className="data-checked:bg-glaze-accent-500">
                <CheckboxIndicator>
                  <Lock size={12} weight="bold" />
                </CheckboxIndicator>
              </Checkbox>
              锁定配置
            </label>
            <label className="flex items-center gap-2.5 text-sm font-medium text-glaze-n900">
              <Checkbox defaultChecked readOnly />
              只读已选
            </label>
          </div>
        ),
        code: `import { Lock } from '@phosphor-icons/react'
import { Checkbox, CheckboxIndicator } from '@/components/ui/checkbox'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox defaultChecked className="data-checked:bg-glaze-accent-500">
          <CheckboxIndicator>
            <Lock size={12} weight="bold" />
          </CheckboxIndicator>
        </Checkbox>
        锁定配置
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox defaultChecked readOnly />
        只读已选
      </label>
    </div>
  )
}`,
      },
    ],
  },

  'checkbox-group': {
    hero: {
      render: () => <CheckboxGroupHeroDemo />,
      code: `import * as React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'

export function Example() {
  const [value, setValue] = React.useState(['auto', 'alerts'])
  return (
    <CheckboxGroup value={value} onValueChange={setValue}>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox value="auto" />
        自动安全更新
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox value="alerts" />
        异常指标告警推送
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox value="digest" />
        每周运营摘要邮件
      </label>
    </CheckboxGroup>
  )
}`,
    },
    examples: [
      {
        id: 'parent-select-all',
        title: '全选',
        description: 'CheckboxGroup 传 allValues，全选项加 parent。',
        render: () => <CheckboxGroupParentDemo />,
        code: `import * as React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'

const ALL = ['read', 'write', 'deploy', 'audit']

export function Example() {
  const [selected, setSelected] = React.useState(['read', 'write'])
  return (
    <CheckboxGroup value={selected} onValueChange={setSelected} allValues={ALL}>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Checkbox parent />
        全部权限
      </label>
      <div className="ml-6 flex flex-col gap-2">
        {[
          { value: 'read', label: '只读查看' },
          { value: 'write', label: '配置编辑' },
          { value: 'deploy', label: '生产发布' },
          { value: 'audit', label: '安全审计日志' },
        ].map((item) => (
          <label key={item.value} className="flex items-center gap-2.5 text-sm font-medium">
            <Checkbox value={item.value} />
            {item.label}
          </label>
        ))}
      </div>
    </CheckboxGroup>
  )
}`,
      },
      {
        id: 'disabled-group',
        title: '整组禁用',
        minHeight: 170,
        render: () => (
          <FieldSet className="w-full max-w-xs">
            <FieldLegend>合规策略</FieldLegend>
            <CheckboxGroup defaultValue={['tls', 'audit']} disabled>
              {[
                { value: 'tls', label: '强制 TLS 1.3 加密' },
                { value: 'audit', label: '保留 90 天审计日志' },
                { value: 'public', label: '允许匿名公网访问' },
              ].map((item) => (
                <label
                  key={item.value}
                  className="flex items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none"
                >
                  <Checkbox value={item.value} />
                  {item.label}
                </label>
              ))}
            </CheckboxGroup>
          </FieldSet>
        ),
        code: `import { Checkbox } from '@/components/ui/checkbox'
import { CheckboxGroup } from '@/components/ui/checkbox-group'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>合规策略</FieldLegend>
      <CheckboxGroup defaultValue={['tls']} disabled>
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Checkbox value="tls" />
          强制 TLS 1.3
        </label>
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Checkbox value="public" />
          允许匿名访问
        </label>
      </CheckboxGroup>
    </FieldSet>
  )
}`,
      },
    ],
  },

  radio: {
    hero: {
      render: () => <RadioHeroDemo />,
      code: `import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="balanced">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="eco" />
        节能模式
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="balanced" />
        均衡模式
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="turbo" />
        极速模式
      </label>
    </RadioGroup>
  )
}`,
    },
    examples: [
      {
        id: 'card-style',
        title: '卡片样式',
        render: () => <RadioCardDemo />,
        code: `import * as React from 'react'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  const [plan, setPlan] = React.useState('pro')
  return (
    <RadioGroup value={plan} onValueChange={(v) => setPlan(String(v))}>
      <label className="flex items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 hover:bg-glaze-n150 has-data-checked:bg-glaze-accent-100/65 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500 has-data-checked:ring-inset">
        <Radio value="starter" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">入门版 · 免费</span>
          <span className="text-xs text-glaze-n600">3 个边缘节点</span>
        </span>
      </label>
      <label className="flex items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 hover:bg-glaze-n150 has-data-checked:bg-glaze-accent-100/65 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500 has-data-checked:ring-inset">
        <Radio value="pro" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">专业版 · ¥99 / 月</span>
          <span className="text-xs text-glaze-n600">不限节点，自动异地备份</span>
        </span>
      </label>
    </RadioGroup>
  )
}`,
      },
      {
        id: 'horizontal-and-disabled',
        title: '横排与禁用',
        minHeight: 140,
        render: () => (
          <RadioGroup defaultValue="monthly" className="flex-row flex-wrap gap-5">
            {[
              { value: 'monthly', label: '按月计费' },
              { value: 'yearly', label: '按年计费（省 20%）' },
              { value: 'lifetime', label: '买断授权（已停售）', disabled: true },
            ].map((item) => (
              <label
                key={item.value}
                className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-glaze-n900 select-none has-data-disabled:cursor-default"
              >
                <Radio value={item.value} disabled={item.disabled} />
                {item.label}
              </label>
            ))}
          </RadioGroup>
        ),
        code: `import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="monthly" className="flex-row gap-5">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="monthly" />
        按月计费
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="yearly" />
        按年计费
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="lifetime" disabled />
        买断授权
      </label>
    </RadioGroup>
  )
}`,
      },
      {
        id: 'custom-indicator',
        title: '自定义选中指示器',
        description: '传入 RadioIndicator 定制选中圆点颜色或大小。',
        minHeight: 140,
        render: () => (
          <RadioGroup defaultValue="fast" className="flex-row flex-wrap gap-5">
            {[
              { value: 'fast', label: '极速模式' },
              { value: 'safe', label: '稳健模式' },
            ].map((item) => (
              <label key={item.value} className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
                <Radio value={item.value} className="data-checked:bg-glaze-accent-500">
                  <RadioIndicator className="h-2 w-2 rounded-full bg-glaze-on-accent" />
                </Radio>
                {item.label}
              </label>
            ))}
          </RadioGroup>
        ),
        code: `import { Radio, RadioIndicator } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="fast" className="flex-row gap-5">
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="fast" className="data-checked:bg-glaze-accent-500">
          <RadioIndicator className="h-2 w-2 rounded-full bg-glaze-on-accent" />
        </Radio>
        极速模式
      </label>
      <label className="flex items-center gap-2.5 text-sm font-medium">
        <Radio value="safe" className="data-checked:bg-glaze-accent-500">
          <RadioIndicator className="h-2 w-2 rounded-full bg-glaze-on-accent" />
        </Radio>
        稳健模式
      </label>
    </RadioGroup>
  )
}`,
      },
    ],
  },

  'radio-group': {
    hero: {
      render: () => <RadioHeroDemo />,
      code: `import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="balanced">
      <label className="flex items-start gap-2.5">
        <Radio value="eco" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">节能模式</span>
          <span className="text-xs text-glaze-n600">降低同步频率</span>
        </span>
      </label>
      <label className="flex items-start gap-2.5">
        <Radio value="balanced" />
        <span className="flex flex-col gap-0.5">
          <span className="text-sm font-medium">均衡模式</span>
          <span className="text-xs text-glaze-n600">性能与能耗平衡</span>
        </span>
      </label>
    </RadioGroup>
  )
}`,
    },
    examples: [
      {
        id: 'cards',
        title: '卡片样式',
        render: () => <RadioCardDemo />,
        code: `import * as React from 'react'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  const [plan, setPlan] = React.useState('pro')
  return (
    <RadioGroup value={plan} onValueChange={(v) => setPlan(String(v))}>
      {[
        { value: 'starter', label: '入门版', description: '3 个边缘节点' },
        { value: 'pro', label: '专业版', description: '不限节点，自动异地备份' },
      ].map((item) => (
        <label
          key={item.value}
          className="flex items-start gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500"
        >
          <Radio value={item.value} />
          <span className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">{item.label}</span>
            <span className="text-xs text-glaze-n600">{item.description}</span>
          </span>
        </label>
      ))}
    </RadioGroup>
  )
}`,
      },
      {
        id: 'with-fieldset',
        title: '分组标题',
        render: () => (
          <FieldSet className="w-full max-w-sm">
            <FieldLegend>更新通道</FieldLegend>
            <RadioGroup defaultValue="stable" name="channel">
              {[
                { value: 'stable', label: '稳定版', description: '只推送完成全量测试的版本' },
                { value: 'canary', label: '测试版', description: '最早用到新功能' },
              ].map((item) => (
                <label key={item.value} className="flex cursor-pointer items-start gap-2.5 select-none">
                  <Radio value={item.value} />
                  <span className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium text-glaze-n900">{item.label}</span>
                    <span className="text-xs text-glaze-n600">{item.description}</span>
                  </span>
                </label>
              ))}
            </RadioGroup>
          </FieldSet>
        ),
        code: `import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>更新通道</FieldLegend>
      <RadioGroup defaultValue="stable" name="channel">
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Radio value="stable" />
          稳定版
        </label>
        <label className="flex items-center gap-2.5 text-sm font-medium">
          <Radio value="canary" />
          测试版
        </label>
      </RadioGroup>
    </FieldSet>
  )
}`,
      },
      {
        id: 'disabled-group',
        title: '整组禁用与横排',
        minHeight: 140,
        render: () => (
          <RadioGroup defaultValue="cn-sh" disabled className="flex-row flex-wrap gap-5">
            <label className="flex items-center gap-2 text-sm font-medium text-glaze-n900">
              <Radio value="cn-sh" />
              华东（上海）
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-glaze-n900">
              <Radio value="cn-bj" />
              华北（北京）
            </label>
            <label className="flex items-center gap-2 text-sm font-medium text-glaze-n900">
              <Radio value="ap-sg" />
              新加坡
            </label>
          </RadioGroup>
        ),
        code: `import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  return (
    <RadioGroup defaultValue="cn-sh" disabled className="flex-row gap-5">
      <label className="flex items-center gap-2 text-sm font-medium">
        <Radio value="cn-sh" />
        华东（上海）
      </label>
      <label className="flex items-center gap-2 text-sm font-medium">
        <Radio value="cn-bj" />
        华北（北京）
      </label>
    </RadioGroup>
  )
}`,
      },
    ],
  },

  'theme-toggle': {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-5">
          <ThemeToggle />
          <ThemeToggle variant="segmented" />
        </div>
      ),
      code: `import { ThemeToggle } from '@/components/ui/theme-toggle'

export function Example() {
  return (
    <div className="flex items-center gap-5">
      <ThemeToggle />
      <ThemeToggle variant="segmented" />
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'segmented-labels',
        title: '分段样式',
        minHeight: 150,
        render: () => (
          <div className="flex flex-col items-center gap-4">
            <ThemeToggle variant="segmented" showLabels />
            <ThemeToggle variant="segmented" size="sm" showLabels />
          </div>
        ),
        code: `import { ThemeToggle } from '@/components/ui/theme-toggle'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ThemeToggle variant="segmented" showLabels />
      <ThemeToggle variant="segmented" size="sm" showLabels />
    </div>
  )
}`,
      },
      {
        id: 'use-theme',
        title: '自定义控件',
        description: 'useTheme() 读取和设置主题，与页面上其他开关保持同步。',
        minHeight: 170,
        render: () => <ThemeHookDemo />,
        code: `import { Button } from '@/components/ui/button'
import { StatusPill } from '@/components/ui/status-pill'
import { useTheme } from '@/lib/theme'

export function Example() {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme()
  return (
    <div className="flex flex-col items-center gap-3">
      <StatusPill status="info">{\`偏好 \${theme} · 当前 \${resolvedTheme}\`}</StatusPill>
      <div className="flex items-center gap-2">
        <Button size="sm" onClick={toggleTheme}>切换明暗</Button>
        <Button size="sm" variant="secondary" onClick={() => setTheme('system')}>
          跟随系统
        </Button>
      </div>
    </div>
  )
}`,
      },
      {
        id: 'scoped',
        title: '局部主题',
        description: '给容器加 .dark 或 .light 类名，固定这一块的主题。',
        minHeight: 220,
        render: () => (
          <div className="grid w-full max-w-xl grid-cols-2 gap-3">
            {(['light', 'dark'] as const).map((mode) => (
              <div
                key={mode}
                className={`${mode} flex flex-col gap-3 rounded-tile bg-glaze-canvas p-4 text-glaze-n900`}
              >
                <span className="text-xs font-medium text-glaze-n600">.{mode}</span>
                <div className="flex flex-col gap-2.5 rounded-inner bg-glaze-n0 p-3.5">
                  <span className="text-sm font-semibold">本月账单</span>
                  <div className="flex items-center gap-2">
                    <Button size="sm">支付</Button>
                    <Button size="sm" variant="soft">
                      查看
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'

export function Example() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {(['light', 'dark'] as const).map((mode) => (
        <div key={mode} className={\`\${mode} rounded-tile bg-glaze-canvas p-4 text-glaze-n900\`}>
          <div className="rounded-inner bg-glaze-n0 p-3.5">
            <Button size="sm">支付</Button>
            <Button size="sm" variant="soft">查看</Button>
          </div>
        </div>
      ))}
    </div>
  )
}`,
      },
      {
        id: 'sizes-and-callback',
        title: '紧凑尺寸与切换回调',
        description: 'size="sm" 适配紧凑工具栏；onThemeChange 在用户主动切换主题时触发。',
        minHeight: 150,
        render: () => <ThemeToggleCallbackDemo />,
        code: `import * as React from 'react'
import { ThemeToggle } from '@/components/ui/theme-toggle'

export function Example() {
  const [lastPicked, setLastPicked] = React.useState<string | null>(null)
  return (
    <div className="flex items-center gap-4">
      <ThemeToggle size="sm" onThemeChange={setLastPicked} />
      <ThemeToggle variant="segmented" size="sm" onThemeChange={setLastPicked} />
      {lastPicked && <span className="text-xs text-glaze-n600">{lastPicked}</span>}
    </div>
  )
}`,
      },
    ],
  },

  switch: {
    hero: {
      render: () => <SwitchHeroDemo />,
      code: `import * as React from 'react'
import { Switch } from '@/components/ui/switch'

export function Example() {
  const [enabled, setEnabled] = React.useState(true)
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium">
      <Switch checked={enabled} onCheckedChange={setEnabled} hue="mint" />
      <span>广告拦截</span>
    </label>
  )
}`,
    },
    examples: [
      {
        id: 'hues-and-sizes',
        title: '尺寸与颜色',
        minHeight: 160,
        render: () => (
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              {ALL_HUES.map((hue) => (
                <Switch key={hue} defaultChecked hue={hue} aria-label={hue} />
              ))}
              <Switch defaultChecked hue="ink" aria-label="ink" />
            </div>
            <div className="flex items-center gap-5 text-xs text-glaze-n600">
              <label className="flex cursor-pointer items-center gap-2">
                <Switch defaultChecked size="sm" hue="accent" />
                <span>sm</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2">
                <Switch defaultChecked size="md" hue="accent" />
                <span>md</span>
              </label>
            </div>
          </div>
        ),
        code: `import { Switch } from '@/components/ui/switch'

export function Example() {
  return (
    <div className="flex items-center gap-4">
      <Switch defaultChecked size="sm" hue="accent" />
      <Switch defaultChecked size="md" hue="mint" />
      <Switch defaultChecked size="md" hue="ink" />
    </div>
  )
}`,
      },
      {
        id: 'custom-thumb-and-disabled',
        title: '自定义滑块与禁用态',
        description: '传入 SwitchThumb 定制滑块内图标；支持开启/关闭两种禁用状态。',
        minHeight: 140,
        render: () => (
          <div className="flex flex-wrap items-center gap-5">
            <Switch defaultChecked hue="accent" aria-label="静音切换">
              <SwitchThumb className="flex items-center justify-center text-glaze-accent-700">
                <Lock size={11} weight="bold" />
              </SwitchThumb>
            </Switch>
            <Switch disabled aria-label="禁用关" />
            <Switch disabled defaultChecked hue="mint" aria-label="禁用开" />
          </div>
        ),
        code: `import { Lock } from '@phosphor-icons/react'
import { Switch, SwitchThumb } from '@/components/ui/switch'

export function Example() {
  return (
    <div className="flex items-center gap-5">
      <Switch defaultChecked hue="accent" aria-label="锁定">
        <SwitchThumb className="flex items-center justify-center text-glaze-accent-700">
          <Lock size={11} weight="bold" />
        </SwitchThumb>
      </Switch>
      <Switch disabled />
      <Switch disabled defaultChecked hue="mint" />
    </div>
  )
}`,
      },
      {
        id: 'settings-list',
        title: '设置列表',
        description: '用 label 包住整行，点哪里都能切换。',
        render: () => <SwitchSettingsListDemo />,
        code: `import * as React from 'react'
import { Switch } from '@/components/ui/switch'

export function Example() {
  const [backup, setBackup] = React.useState(true)
  return (
    <label className="flex cursor-pointer items-center justify-between rounded-inner bg-glaze-n25 px-4 py-3">
      <div>
        <div className="text-sm font-semibold">每日快照备份</div>
        <div className="text-xs text-glaze-n600">凌晨 03:00 自动归档</div>
      </div>
      <Switch checked={backup} onCheckedChange={setBackup} hue="mint" />
    </label>
  )
}`,
      },
    ],
  },

  slider: {
    hero: {
      render: () => <SliderHeroDemo />,
      code: `import * as React from 'react'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [val, setVal] = React.useState(68)
  const [range, setRange] = React.useState<[number, number]>([25, 78])
  return (
    <div className="flex flex-col gap-5">
      <Slider value={val} onValueChange={(v) => setVal(Number(v))}>
        <div className="flex items-center justify-between">
          <SliderLabel>亮度</SliderLabel>
          <SliderValue>{([value]) => \`\${value}%\`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
      <Slider value={range} onValueChange={(v) => Array.isArray(v) && setRange([v[0], v[1]])}>
        <div className="flex items-center justify-between">
          <SliderLabel>告警阈值</SliderLabel>
          <SliderValue>{(values) => values.map((v) => \`\${v}%\`).join(' – ')}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'live-preview',
        title: '联动预览',
        render: () => <SliderInteractiveRadiusDemo />,
        code: `import * as React from 'react'
import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  const [radius, setRadius] = React.useState(24)
  return (
    <Slider
      value={radius}
      onValueChange={(v) => setRadius(Number(v))}
      min={4}
      max={36}
      step={2}
    >
      <div className="flex items-center justify-between">
        <SliderLabel>圆角</SliderLabel>
        <SliderValue>{([value]) => \`\${value}px\`}</SliderValue>
      </div>
      <SliderControl />
    </Slider>
  )
}`,
      },
      {
        id: 'hues-and-disabled',
        title: '颜色与禁用',
        render: () => (
          <div className="flex w-full max-w-sm flex-col gap-4">
            <Slider defaultValue={82} hue="mint">
              <div className="flex items-center justify-between">
                <SliderLabel>音量</SliderLabel>
                <SliderValue>{([value]) => `${value}%`}</SliderValue>
              </div>
              <SliderControl />
            </Slider>
            <Slider defaultValue={54} hue="coral">
              <SliderLabel>对比度</SliderLabel>
              <SliderControl />
            </Slider>
            <Slider defaultValue={40} hue="ink" disabled>
              <div className="flex items-center justify-between">
                <SliderLabel>配额上限</SliderLabel>
                <SliderValue>{([value]) => `${value}%`}</SliderValue>
              </div>
              <SliderControl />
            </Slider>
          </div>
        ),
        code: `import { Slider, SliderControl, SliderLabel, SliderValue } from '@/components/ui/slider'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Slider defaultValue={82} hue="mint">
        <div className="flex items-center justify-between">
          <SliderLabel>音量</SliderLabel>
          <SliderValue>{([value]) => \`\${value}%\`}</SliderValue>
        </div>
        <SliderControl />
      </Slider>
      <Slider defaultValue={54} hue="coral">
        <SliderLabel>对比度</SliderLabel>
        <SliderControl />
      </Slider>
      <Slider defaultValue={40} disabled>
        <SliderLabel>配额上限</SliderLabel>
        <SliderControl />
      </Slider>
    </div>
  )
}`,
      },
      {
        id: 'custom-parts',
        title: '自定义轨道与拇指',
        description: '给 SliderControl 传 children，各部件用 className 改样式。',
        minHeight: 150,
        render: () => (
          <Slider defaultValue={[20, 65]} className="max-w-sm">
            <div className="flex items-center justify-between">
              <SliderLabel>价格区间</SliderLabel>
              <SliderValue>{(values) => values.map((v) => `¥${v}`).join(' – ')}</SliderValue>
            </div>
            <SliderControl className="h-8">
              <SliderTrack className="h-3">
                <SliderIndicator />
                <SliderThumb index={0} className="h-6 w-6 bg-glaze-n0 border-glaze-accent-500" />
                <SliderThumb index={1} className="h-6 w-6 bg-glaze-n0 border-glaze-accent-500" />
              </SliderTrack>
            </SliderControl>
          </Slider>
        ),
        code: `import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@/components/ui/slider'

export function Example() {
  return (
    <Slider defaultValue={[20, 65]}>
      <div className="flex items-center justify-between">
        <SliderLabel>价格区间</SliderLabel>
        <SliderValue>{(values) => values.map((v) => \`¥\${v}\`).join(' – ')}</SliderValue>
      </div>
      <SliderControl className="h-8">
        <SliderTrack className="h-3">
          <SliderIndicator />
          <SliderThumb index={0} className="h-6 w-6 bg-glaze-n0 border-glaze-accent-500" />
          <SliderThumb index={1} className="h-6 w-6 bg-glaze-n0 border-glaze-accent-500" />
        </SliderTrack>
      </SliderControl>
    </Slider>
  )
}`,
      },
      {
        id: 'slider-marks',
        title: '档位刻度',
        description: 'SliderMarks 与 SliderMark 在轨道下方放离散档位，点击直接切换。',
        minHeight: 160,
        render: () => <SliderMarksDemo />,
        code: `import * as React from 'react'
import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderLabel,
  SliderMark,
  SliderMarks,
  SliderThumb,
  SliderTrack,
} from '@/components/ui/slider'

const MARKS = ['快速', '均衡', '深度', '极限']

export function Example() {
  const [level, setLevel] = React.useState(1)
  return (
    <Slider value={level} onValueChange={(v) => setLevel(Number(v))} min={0} max={3} step={1}>
      <SliderLabel>推理强度</SliderLabel>
      <SliderControl>
        <SliderTrack>
          <SliderIndicator />
          <SliderThumb />
        </SliderTrack>
      </SliderControl>
      <SliderMarks>
        {MARKS.map((label, i) => (
          <SliderMark key={label} active={level === i} onClick={() => setLevel(i)}>
            {label}
          </SliderMark>
        ))}
      </SliderMarks>
    </Slider>
  )
}`,
      },
    ],
  },

  toggle: {
    hero: {
      render: () => <ToggleHeroDemo />,
      code: `import { TextB, TextItalic } from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'

export function Example() {
  return (
    <div className="flex items-center gap-2.5">
      <Toggle defaultPressed aria-label="加粗"><TextB size={16} weight="bold" /><span>加粗</span></Toggle>
      <Toggle aria-label="斜体"><TextItalic size={16} weight="bold" /><span>斜体</span></Toggle>
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'controlled-states',
        title: '受控模式',
        minHeight: 150,
        render: () => <ToggleControlledDemo />,
        code: `import * as React from 'react'
import { BookmarkSimple } from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'

export function Example() {
  const [saved, setSaved] = React.useState(false)
  return (
    <Toggle pressed={saved} onPressedChange={setSaved} aria-label="收藏">
      <BookmarkSimple size={16} weight={saved ? 'fill' : 'regular'} />
      <span>{saved ? '已收藏' : '收藏'}</span>
    </Toggle>
  )
}`,
      },
      {
        id: 'disabled',
        title: '禁用状态',
        minHeight: 140,
        render: () => (
          <div className="flex items-center gap-3">
            <Toggle disabled aria-label="加粗">
              <TextB size={16} weight="bold" />
              <span>加粗</span>
            </Toggle>
            <Toggle disabled defaultPressed aria-label="锁定">
              <Lock size={16} weight="bold" />
              <span>已锁定</span>
            </Toggle>
          </div>
        ),
        code: `import { Toggle } from '@/components/ui/toggle'

export function Example() {
  return (
    <div className="flex gap-3">
      <Toggle disabled>加粗</Toggle>
      <Toggle disabled defaultPressed>已锁定</Toggle>
    </div>
  )
}`,
      },
      {
        id: 'sizes-and-press',
        title: '尺寸、纯图标与按压缩放',
        description: 'size 支持 sm 和 md；pressScale={false} 关闭按压缩放。',
        minHeight: 140,
        render: () => (
          <div className="flex flex-wrap items-center gap-3">
            <Toggle size="sm" defaultPressed aria-label="小尺寸">
              <BookmarkSimple size={14} weight="bold" />
              <span>小尺寸</span>
            </Toggle>
            <Toggle size="md" aria-label="默认尺寸">
              <BookmarkSimple size={16} weight="bold" />
              <span>默认尺寸</span>
            </Toggle>
            <Toggle size="sm" pressScale={false} aria-label="静音" className="w-9 px-0">
              <SpeakerSlash size={15} weight="bold" />
            </Toggle>
          </div>
        ),
        code: `import { BookmarkSimple, SpeakerSlash } from '@phosphor-icons/react'
import { Toggle } from '@/components/ui/toggle'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Toggle size="sm" defaultPressed><BookmarkSimple size={14} /><span>小尺寸</span></Toggle>
      <Toggle size="md"><BookmarkSimple size={16} /><span>默认尺寸</span></Toggle>
      <Toggle size="sm" pressScale={false} aria-label="静音" className="w-9 px-0">
        <SpeakerSlash size={15} />
      </Toggle>
    </div>
  )
}`,
      },
    ],
  },

  'toggle-group': {
    hero: {
      render: () => <ToggleGroupHeroDemo />,
      code: `import { TextAlignCenter, TextAlignLeft, TextAlignRight } from '@phosphor-icons/react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  return (
    <ToggleGroup defaultValue={['left']}>
      <ToggleGroupItem value="left" aria-label="左对齐"><TextAlignLeft size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="居中"><TextAlignCenter size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="右对齐"><TextAlignRight size={16} /></ToggleGroupItem>
    </ToggleGroup>
  )
}`,
    },
    examples: [
      {
        id: 'multiple',
        title: '多选',
        minHeight: 160,
        render: () => <ToggleGroupMultipleDemo />,
        code: `import * as React from 'react'
import { TextB, TextItalic, TextUnderline } from '@phosphor-icons/react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  const [styles, setStyles] = React.useState(['bold', 'underline'])
  return (
    <ToggleGroup multiple value={styles} onValueChange={setStyles}>
      <ToggleGroupItem value="bold" aria-label="加粗"><TextB size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="italic" aria-label="斜体"><TextItalic size={16} /></ToggleGroupItem>
      <ToggleGroupItem value="underline" aria-label="下划线"><TextUnderline size={16} /></ToggleGroupItem>
    </ToggleGroup>
  )
}`,
      },
      {
        id: 'text-and-disabled',
        title: '文本与禁用',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center gap-4">
            <ToggleGroup size="sm" defaultValue={['7d']}>
              <ToggleGroupItem value="24h">24 小时</ToggleGroupItem>
              <ToggleGroupItem value="7d">7 天</ToggleGroupItem>
              <ToggleGroupItem value="30d">30 天</ToggleGroupItem>
              <ToggleGroupItem value="all" disabled>全部</ToggleGroupItem>
            </ToggleGroup>
          </div>
        ),
        code: `import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  return (
    <ToggleGroup size="sm" defaultValue={['7d']}>
      <ToggleGroupItem value="24h">24 小时</ToggleGroupItem>
      <ToggleGroupItem value="7d">7 天</ToggleGroupItem>
      <ToggleGroupItem value="30d">30 天</ToggleGroupItem>
      <ToggleGroupItem value="all" disabled>全部</ToggleGroupItem>
    </ToggleGroup>
  )
}`,
      },
      {
        id: 'disabled-and-vertical',
        title: '整组禁用与纵向排布',
        minHeight: 160,
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            <ToggleGroup disabled defaultValue={['7d']}>
              <ToggleGroupItem value="24h">24 小时</ToggleGroupItem>
              <ToggleGroupItem value="7d">7 天</ToggleGroupItem>
              <ToggleGroupItem value="30d">30 天</ToggleGroupItem>
            </ToggleGroup>
            <ToggleGroup orientation="vertical" size="sm" defaultValue={['left']} className="flex-col rounded-inner">
              <ToggleGroupItem value="left" aria-label="左对齐"><TextAlignLeft size={15} /></ToggleGroupItem>
              <ToggleGroupItem value="center" aria-label="居中"><TextAlignCenter size={15} /></ToggleGroupItem>
              <ToggleGroupItem value="right" aria-label="右对齐"><TextAlignRight size={15} /></ToggleGroupItem>
            </ToggleGroup>
          </div>
        ),
        code: `import { TextAlignCenter, TextAlignLeft, TextAlignRight } from '@phosphor-icons/react'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

export function Example() {
  return (
    <div className="flex items-center gap-6">
      <ToggleGroup disabled defaultValue={['7d']}>
        <ToggleGroupItem value="24h">24 小时</ToggleGroupItem>
        <ToggleGroupItem value="7d">7 天</ToggleGroupItem>
      </ToggleGroup>
      <ToggleGroup orientation="vertical" size="sm" defaultValue={['left']} className="flex-col rounded-inner">
        <ToggleGroupItem value="left" aria-label="左对齐"><TextAlignLeft size={15} /></ToggleGroupItem>
        <ToggleGroupItem value="center" aria-label="居中"><TextAlignCenter size={15} /></ToggleGroupItem>
        <ToggleGroupItem value="right" aria-label="右对齐"><TextAlignRight size={15} /></ToggleGroupItem>
      </ToggleGroup>
    </div>
  )
}`,
      },
    ],
  },

  field: {
    hero: {
      render: () => (
        <div className="w-full max-w-sm">
          <Field name="domain">
            <FieldLabel>自定义域名</FieldLabel>
            <Input defaultValue="https://example.com" />
            <FieldDescription>生效约需 10 分钟</FieldDescription>
          </Field>
        </div>
      ),
      code: `import { Field, FieldDescription, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <Field name="domain">
      <FieldLabel>自定义域名</FieldLabel>
      <Input placeholder="https://example.com" />
      <FieldDescription>生效约需 10 分钟</FieldDescription>
    </Field>
  )
}`,
    },
    examples: [
      {
        id: 'validation-errors',
        title: '校验提示',
        description: 'FieldError 的 match 对应原生 ValidityState 的键。',
        render: () => <FieldValidationDemo />,
        code: `import { Button } from '@/components/ui/button'
import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
      <Field name="slug" validationMode="onBlur">
        <FieldLabel>仓库名称</FieldLabel>
        <Input required pattern="^[a-z0-9-]+$" placeholder="例如 order-service" />
        <FieldDescription>仅小写字母、数字和连字符</FieldDescription>
        <FieldError match="valueMissing">仓库名称不能为空</FieldError>
        <FieldError match="patternMismatch">只能包含小写字母、数字和连字符 (-)</FieldError>
      </Field>
      <Button type="submit" size="sm">提交</Button>
    </form>
  )
}`,
      },
      {
        id: 'disabled-and-invalid',
        title: '禁用与报错',
        description: 'disabled 会传给内部控件；invalid 直接显示 FieldError。',
        render: () => (
          <div className="flex w-full max-w-sm flex-col gap-4">
            <Field name="org" disabled>
              <FieldLabel>所属组织</FieldLabel>
              <Input defaultValue="acme-core" />
              <FieldDescription>迁移组织请联系管理员</FieldDescription>
            </Field>
            <Field name="token" invalid>
              <FieldLabel>访问令牌</FieldLabel>
              <Input defaultValue="tok_expired_920" />
              <FieldError match={true}>该令牌已过期，请重新生成</FieldError>
            </Field>
          </div>
        ),
        code: `import { Field, FieldDescription, FieldError, FieldLabel } from '@/components/ui/field'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <Field name="org" disabled>
        <FieldLabel>所属组织</FieldLabel>
        <Input defaultValue="acme-core" />
      </Field>
      <Field name="token" invalid>
        <FieldLabel>访问令牌</FieldLabel>
        <Input defaultValue="tok_expired_920" />
        <FieldError match={true}>该令牌已过期</FieldError>
      </Field>
    </div>
  )
}`,
      },
      {
        id: 'horizontal-and-group',
        title: '横向排布、分组与原生控件',
        description: 'FieldGroup 组合多字段，FieldSeparator 分隔区块；orientation="horizontal" 搭配 FieldContent 放置开关，FieldControl 用于原生控件。',
        render: () => (
          <FieldGroup className="max-w-md">
            <Field name="alerts" orientation="horizontal" className="justify-between">
              <FieldContent>
                <FieldLabel>异常自动告警</FieldLabel>
                <FieldDescription>错误率超过 1% 时发送通知</FieldDescription>
              </FieldContent>
              <Switch defaultChecked hue="accent" />
            </Field>
            <FieldSeparator />
            <Field name="webhook-port">
              <FieldLabel>监听端口</FieldLabel>
              <FieldControl
                type="number"
                defaultValue={8080}
                className="h-10 rounded-full bg-glaze-n25 px-4 text-sm text-glaze-n900 outline-none focus:ring-2 focus:ring-glaze-accent-500"
              />
              <FieldDescription>无样式原生 input 接入 Field 上下文</FieldDescription>
            </Field>
          </FieldGroup>
        ),
        code: `import {
  Field,
  FieldContent,
  FieldControl,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from '@/components/ui/field'
import { Switch } from '@/components/ui/switch'

export function Example() {
  return (
    <FieldGroup className="max-w-md">
      <Field name="alerts" orientation="horizontal" className="justify-between">
        <FieldContent>
          <FieldLabel>异常自动告警</FieldLabel>
          <FieldDescription>错误率超过 1% 时发送通知</FieldDescription>
        </FieldContent>
        <Switch defaultChecked hue="accent" />
      </Field>
      <FieldSeparator />
      <Field name="webhook-port">
        <FieldLabel>监听端口</FieldLabel>
        <FieldControl
          type="number"
          defaultValue={8080}
          className="h-10 rounded-full bg-glaze-n25 px-4 text-sm outline-none"
        />
      </Field>
    </FieldGroup>
  )
}`,
      },
    ],
  },

  fieldset: {
    hero: {
      render: () => (
        <FieldSet className="w-full max-w-md">
          <FieldLegend>通知设置</FieldLegend>
          <label className="flex cursor-pointer items-center justify-between text-sm">
            <span>Webhook 告警</span>
            <Switch defaultChecked hue="accent" />
          </label>
          <label className="flex cursor-pointer items-center justify-between text-sm">
            <span>邮件日报</span>
            <Switch hue="accent" />
          </label>
        </FieldSet>
      ),
      code: `import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Switch } from '@/components/ui/switch'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>通知设置</FieldLegend>
      <label className="flex items-center justify-between">
        <span>Webhook 告警</span>
        <Switch defaultChecked hue="accent" />
      </label>
      <label className="flex items-center justify-between">
        <span>邮件日报</span>
        <Switch hue="accent" />
      </label>
    </FieldSet>
  )
}`,
    },
    examples: [
      {
        id: 'multi-field-group',
        title: '字段分组',
        render: () => (
          <FieldSet className="w-full max-w-md">
            <FieldLegend>TLS 证书</FieldLegend>
            <Field name="cn">
              <FieldLabel>主域名</FieldLabel>
              <Input surface="white" defaultValue="shop.example.com" />
            </Field>
            <Field name="email">
              <FieldLabel>续期提醒邮箱</FieldLabel>
              <Input surface="white" type="email" defaultValue="ops@example.com" />
            </Field>
          </FieldSet>
        ),
        code: `import { Field, FieldLabel } from '@/components/ui/field'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <FieldSet>
      <FieldLegend>TLS 证书</FieldLegend>
      <Field name="cn">
        <FieldLabel>主域名</FieldLabel>
        <Input surface="white" defaultValue="shop.example.com" />
      </Field>
      <Field name="email">
        <FieldLabel>续期提醒邮箱</FieldLabel>
        <Input surface="white" type="email" defaultValue="ops@example.com" />
      </Field>
    </FieldSet>
  )
}`,
      },
      {
        id: 'disabled-fieldset',
        title: '整组禁用',
        render: () => (
          <FieldSet disabled className="w-full max-w-md opacity-70">
            <FieldLegend>企业版功能（未开通）</FieldLegend>
            <Field name="ip">
              <FieldLabel>固定出口 IP</FieldLabel>
              <Input surface="white" defaultValue="103.24.18.9" />
            </Field>
            <label className="flex items-center justify-between text-sm">
              <span>独享网关</span>
              <Switch defaultChecked hue="accent" />
            </label>
          </FieldSet>
        ),
        code: `import { Field, FieldLabel } from '@/components/ui/field'
import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Input } from '@/components/ui/input'

export function Example() {
  return (
    <FieldSet disabled>
      <FieldLegend>企业版功能（未开通）</FieldLegend>
      <Field name="ip">
        <FieldLabel>固定出口 IP</FieldLabel>
        <Input surface="white" defaultValue="103.24.18.9" />
      </Field>
    </FieldSet>
  )
}`,
      },
    ],
  },

  form: {
    hero: {
      render: () => <FormHeroDemo />,
      code: `import {
  Form,
  FormControl,
  FormDescription,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export function Example() {
  const form = useForm({
    defaultValues: { project: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="project"
        validators={{
          onBlur: ({ value }) =>
            !value.trim()
              ? '请输入项目标识'
              : !/^[a-z0-9-]+$/.test(value)
                ? '只能用小写字母、数字和连字符'
                : undefined,
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>项目标识</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="例如 order-console"
              />
            </FormControl>
            <FormDescription>小写字母、数字和连字符</FormDescription>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <FormSubmit>创建</FormSubmit>
    </Form>
  )
}`,
    },
    examples: [
      {
        id: 'async-field-debounce',
        title: '异步校验',
        description: 'onChangeAsync 做远程校验，onChangeAsyncDebounceMs 设置防抖，signal 用来丢弃过期请求。',
        render: () => <FormAsyncDebounceDemo />,
        code: `import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { InputGroup, InputGroupAddon, InputGroupInput, InputGroupText } from '@/components/ui/input'

const RESERVED = new Set(['api', 'app', 'admin', 'www'])

export function Example() {
  const form = useForm({
    defaultValues: { subdomain: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="subdomain"
        validators={{
          onChange: ({ value }) =>
            value.length < 3 ? '至少需要 3 个字符' : undefined,
          onChangeAsyncDebounceMs: 400,
          onChangeAsync: async ({ value, signal }) => {
            await new Promise((r) => setTimeout(r, 450))
            if (signal.aborted) return undefined
            return RESERVED.has(value) ? \`「\${value}」已被占用\` : undefined
          },
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>子域名</FormLabel>
            <InputGroup>
              <FormControl>
                <InputGroupInput
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                />
              </FormControl>
              <InputGroupAddon align="inline-end">
                <InputGroupText>.example.com</InputGroupText>
              </InputGroupAddon>
            </InputGroup>
            <FormMessage validatingText="检查中..." />
          </FormItem>
        )}
      </form.Field>
      <FormSubmit disableWhenInvalid>绑定</FormSubmit>
    </Form>
  )
}`,
      },
      {
        id: 'linked-fields',
        title: '联动校验',
        description: 'onChangeListenTo 指定要监听的字段，对方变化时重新校验。',
        render: () => <FormLinkedFieldsDemo />,
        code: `import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import {
  PasswordField,
  PasswordFieldGroup,
  PasswordFieldInput,
  PasswordFieldToggle,
} from '@/components/ui/password-field'

export function Example() {
  const form = useForm({
    defaultValues: { password: '', confirmPassword: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="password"
        validators={{
          onChange: ({ value }) => (value.length < 8 ? '密码长度至少 8 位' : undefined),
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>新密码</FormLabel>
            <PasswordField>
              <PasswordFieldGroup>
                <FormControl>
                  <PasswordFieldInput
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </FormControl>
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <form.Field
        name="confirmPassword"
        validators={{
          onChangeListenTo: ['password'],
          onChange: ({ value, fieldApi }) =>
            value !== fieldApi.form.getFieldValue('password')
              ? '两次输入的密码不一致'
              : undefined,
        }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>确认密码</FormLabel>
            <PasswordField>
              <PasswordFieldGroup>
                <FormControl>
                  <PasswordFieldInput
                    autoComplete="new-password"
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                  />
                </FormControl>
                <PasswordFieldToggle />
              </PasswordFieldGroup>
            </PasswordField>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>

      <FormSubmit disableWhenInvalid>更新密码</FormSubmit>
    </Form>
  )
}`,
      },
      {
        id: 'dynamic-array',
        title: '数组字段',
        render: () => <FormDynamicArrayDemo />,
        code: `import { Plus, Trash } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormItem,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export function Example() {
  const form = useForm({
    defaultValues: {
      env: [{ key: 'NODE_ENV', value: 'production' }],
    },
    onSubmit: ({ value }) => console.log(value.env),
  })

  return (
    <Form form={form}>
      <form.Field name="env" mode="array">
        {(arrayField) => (
          <div className="flex flex-col gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={() => arrayField.pushValue({ key: '', value: '' })}
            >
              <Plus size={14} weight="bold" /> 新增变量
            </Button>
            {arrayField.state.value.map((_, i) => (
              <div key={i} className="flex items-start gap-2">
                <form.Field
                  name={\`env[\${i}].key\`}
                  validators={{ onBlur: ({ value }) => (!value ? '必填' : undefined) }}
                >
                  {(subField) => (
                    <FormItem field={subField}>
                      <FormControl>
                        <Input
                          value={subField.state.value}
                          onBlur={subField.handleBlur}
                          onChange={(e) => subField.handleChange(e.target.value)}
                          placeholder="KEY"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                </form.Field>
                <form.Field name={\`env[\${i}].value\`}>
                  {(subField) => (
                    <Input
                      value={subField.state.value}
                      onChange={(e) => subField.handleChange(e.target.value)}
                      placeholder="VALUE"
                    />
                  )}
                </form.Field>
                <Button
                  type="button"
                  variant="danger"
                  size="sm"
                  onClick={() => arrayField.removeValue(i)}
                >
                  <Trash size={14} weight="bold" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </form.Field>
      <FormSubmit>保存</FormSubmit>
    </Form>
  )
}`,
      },
      {
        id: 'nested-and-listeners',
        title: '嵌套与联动',
        description: 'name 可以写嵌套路径（如 compute.preset）；listeners.onChange 用来同步其他字段。',
        render: () => <FormNestedListenersDemo />,
        code: `import { FieldLegend, FieldSet } from '@/components/ui/fieldset'
import { Form, FormControl, FormItem, FormLabel, FormSubmit, useForm } from '@/components/ui/form'
import {
  NumberField,
  NumberFieldGroup,
  NumberFieldLabel,
  NumberFieldScrubArea,
} from '@/components/ui/number-field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'

const PRESETS = {
  starter: { replicas: 1, autoScale: false },
  pro: { replicas: 3, autoScale: true },
  enterprise: { replicas: 8, autoScale: true },
}

const TEMPLATES = [
  { value: 'starter', label: '入门版 · 1 副本' },
  { value: 'pro', label: '专业版 · 3 副本' },
  { value: 'enterprise', label: '企业版 · 8 副本' },
]

export function Example() {
  const form = useForm({
    defaultValues: {
      compute: { preset: 'starter', replicas: 1, autoScale: false },
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <FieldSet>
        <FieldLegend>计算规格</FieldLegend>
        <form.Field
          name="compute.preset"
          listeners={{
            onChange: ({ value, fieldApi }) => {
              const p = PRESETS[value as keyof typeof PRESETS]
              if (!p) return
              fieldApi.form.setFieldValue('compute.replicas', p.replicas)
              fieldApi.form.setFieldValue('compute.autoScale', p.autoScale)
            },
          }}
        >
          {(field) => (
            <FormItem field={field}>
              <FormLabel>规格模板</FormLabel>
              <Select
                items={TEMPLATES}
                value={field.state.value}
                onValueChange={(val) => val && field.handleChange(val)}
              >
                <FormControl>
                  <SelectTrigger surface="white">
                    <SelectValue />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {TEMPLATES.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          )}
        </form.Field>
        <form.Field name="compute.replicas">
          {(field) => (
            <NumberField
              min={1}
              max={32}
              value={field.state.value}
              onValueChange={(v) => v !== null && field.handleChange(v)}
            >
              <NumberFieldScrubArea>
                <NumberFieldLabel>副本数</NumberFieldLabel>
              </NumberFieldScrubArea>
              <NumberFieldGroup surface="white" />
            </NumberField>
          )}
        </form.Field>
        <form.Field name="compute.autoScale">
          {(field) => (
            <Switch checked={field.state.value} onCheckedChange={field.handleChange} />
          )}
        </form.Field>
      </FieldSet>
      <FormSubmit>应用配置</FormSubmit>
    </Form>
  )
}`,
      },
      {
        id: 'revalidate-logic',
        title: '校验时机',
        description: 'revalidateLogic 让校验在第一次提交后改为输入时触发。',
        render: () => <FormRevalidateLogicDemo />,
        code: `import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  FormSubscribe,
  revalidateLogic,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Radio } from '@/components/ui/radio'
import { RadioGroup } from '@/components/ui/radio-group'

export function Example() {
  const form = useForm({
    defaultValues: { channel: 'webhook' as 'webhook' | 'email', webhookUrl: '', email: '' },
    validationLogic: revalidateLogic({ mode: 'submit', modeAfterSubmission: 'change' }),
    validators: {
      onDynamic: ({ value }) => {
        if (value.channel === 'webhook' && !value.webhookUrl.startsWith('https://')) {
          return { fields: { webhookUrl: '地址需以 https:// 开头' } }
        }
        if (value.channel === 'email' && !value.email.includes('@')) {
          return { fields: { email: '邮箱格式不正确' } }
        }
        return undefined
      },
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field name="channel">
        {(field) => (
          <RadioGroup
            value={field.state.value}
            onValueChange={(v) => field.handleChange(v as 'webhook' | 'email')}
          >
            <label className="flex items-center gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 text-sm font-medium has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500">
              <Radio value="webhook" />
              Webhook
            </label>
            <label className="flex items-center gap-2.5 rounded-inner bg-glaze-n25 px-4 py-3 text-sm font-medium has-data-checked:ring-2 has-data-checked:ring-glaze-accent-500">
              <Radio value="email" />
              电子邮件
            </label>
          </RadioGroup>
        )}
      </form.Field>
      <FormSubscribe selector={(s) => s.values.channel}>
        {(channel) =>
          channel === 'webhook' ? (
            <form.Field name="webhookUrl">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required>Webhook 地址</FormLabel>
                  <FormControl>
                    <Input
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            </form.Field>
          ) : (
            <form.Field name="email">
              {(field) => (
                <FormItem field={field}>
                  <FormLabel required>值班邮箱</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            </form.Field>
          )
        }
      </FormSubscribe>
      <FormSubmit>保存</FormSubmit>
    </Form>
  )
}`,
      },
      {
        id: 'server-errors',
        title: '服务端错误',
        description: 'onSubmitAsync 返回 { form, fields }，分别显示在 FormErrors 和各字段的 FormMessage。',
        render: () => <FormServerErrorsDemo />,
        code: `import {
  Form,
  FormControl,
  FormErrors,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'

export function Example() {
  const form = useForm({
    defaultValues: { username: 'admin' },
    validators: {
      onSubmitAsync: async ({ value }) => {
        if (value.username.toLowerCase() === 'admin') {
          return {
            form: '提交失败，请修改用户名后重试',
            fields: { username: '「admin」已被占用，请换一个' },
          }
        }
        return undefined
      },
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <FormErrors />
      <form.Field name="username">
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>管理员账号</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <FormSubmit>提交</FormSubmit>
    </Form>
  )
}`,
      },
      {
        id: 'submit-meta',
        title: '多个提交按钮',
        description: 'onSubmitMeta 区分是哪个按钮触发的提交。',
        render: () => <FormSubmitMetaDemo />,
        code: `import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormSubmit,
  formOptions,
  useForm,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'

const releaseFormOpts = formOptions({
  defaultValues: { version: 'v2.4.0', changelog: '' },
  onSubmitMeta: { action: 'publish' as 'draft' | 'publish' },
})

export function Example() {
  const form = useForm({
    ...releaseFormOpts,
    onSubmit: ({ value, meta }) => {
      console.log(meta.action, value)
    },
  })

  return (
    <Form form={form}>
      <form.Field name="version">
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>版本号</FormLabel>
            <FormControl>
              <Input
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <form.Field name="changelog">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>变更说明</FormLabel>
            <FormControl>
              <Textarea
                rows={2}
                value={field.state.value}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </FormControl>
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-2">
        <FormSubmit>发布</FormSubmit>
        <Button
          type="button"
          variant="secondary"
          onClick={() => void form.handleSubmit({ action: 'draft' })}
        >
          保存草稿
        </Button>
      </div>
    </Form>
  )
}`,
      },
      {
        id: 'complete-form',
        title: '完整示例',
        render: () => <FormCompleteDemo />,
        code: `import { Checkbox } from '@/components/ui/checkbox'
import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  FormSubscribe,
  useForm,
} from '@/components/ui/form'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

const REGIONS = [{ value: 'cn-sh', label: '华东 · 上海' }]

export function Example() {
  const form = useForm({
    defaultValues: {
      service: 'edge-gateway',
      region: 'cn-sh',
      notes: '',
      tls: true,
    },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="service"
        validators={{ onChange: ({ value }) => (!value.trim() ? '请填写服务名称' : undefined) }}
      >
        {(field) => (
          <FormItem field={field}>
            <FormLabel required>服务名称</FormLabel>
            <FormControl>
              <Input
                name={field.name}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      </form.Field>
      <form.Field name="region">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>部署区域</FormLabel>
            <Select
              items={REGIONS}
              value={field.state.value}
              onValueChange={(val) => val && field.handleChange(val)}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                {REGIONS.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormItem>
        )}
      </form.Field>
      <form.Field name="notes">
        {(field) => (
          <FormItem field={field}>
            <FormLabel>备注</FormLabel>
            <FormControl>
              <Textarea
                rows={2}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="选填"
              />
            </FormControl>
          </FormItem>
        )}
      </form.Field>
      <form.Field name="tls">
        {(field) => (
          <label className="flex items-center gap-2.5 text-sm font-medium">
            <Checkbox
              checked={field.state.value}
              onCheckedChange={(checked) => field.handleChange(Boolean(checked))}
            />
            强制使用 HTTPS
          </label>
        )}
      </form.Field>
      <div className="flex items-center gap-2">
        <FormSubmit>创建服务</FormSubmit>
        <FormReset>重置</FormReset>
        <FormSubscribe selector={(state) => state.isDirty}>
          {(isDirty) => (isDirty ? <HueTag hue="sky" size="xs">有未保存更改</HueTag> : null)}
        </FormSubscribe>
      </div>
    </Form>
  )
}`,
      },
      {
        id: 'hooks-and-visibility',
        title: '上下文 Hook 与校验展示策略',
        description: 'useFormField / useFormContext 读取字段与表单状态；errorVisibility 控制报错时机，FormReset 的 disableWhenPristine 在未修改时禁用重置。',
        render: () => <FormReusableHooksDemo />,
        code: `import {
  Form,
  FormControl,
  FormItem,
  FormLabel,
  FormMessage,
  FormReset,
  FormSubmit,
  FormSubscribe,
  useForm,
  useFormContext,
  useFormField,
} from '@/components/ui/form'
import { HueTag } from '@/components/ui/hue-tag'
import { Input } from '@/components/ui/input'

function FieldStatusBadge() {
  const { invalid } = useFormField()
  const form = useFormContext()
  return (
    <FormSubscribe selector={(s) => s.isDirty}>
      {(isDirty) => (
        <HueTag hue={invalid ? 'coral' : isDirty ? 'sky' : 'mint'} size="xs">
          {invalid ? '校验未通过' : isDirty && form ? '已修改' : '未修改'}
        </HueTag>
      )}
    </FormSubscribe>
  )
}

export function Example() {
  const form = useForm({
    defaultValues: { apiKey: '' },
    onSubmit: ({ value }) => console.log(value),
  })

  return (
    <Form form={form}>
      <form.Field
        name="apiKey"
        validators={{
          onChange: ({ value }) =>
            value.length < 8 || !value.startsWith('sk_') ? '需以 sk_ 开头且至少 8 位' : undefined,
        }}
      >
        {(field) => (
          <FormItem field={field} errorVisibility="always">
            <div className="flex items-center justify-between">
              <FormLabel required>API 密钥</FormLabel>
              <FieldStatusBadge />
            </div>
            <FormControl>
              <Input
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                placeholder="sk_live_..."
              />
            </FormControl>
            <FormMessage showAll />
          </FormItem>
        )}
      </form.Field>
      <div className="flex items-center gap-2">
        <FormSubmit disableWhenInvalid>保存密钥</FormSubmit>
        <FormReset disableWhenPristine>重置</FormReset>
      </div>
    </Form>
  )
}`,
      },
    ],
  },

  'copy-button': {
    hero: {
      render: () => (
        <div className="flex flex-wrap items-center gap-3">
          <CopyButton value="pnpm dlx shadcn@latest add @glaze/copy-button" />
          <CopyButton value="glaze_live_9f2a8c" variant="primary" label="复制密钥" />
          <CopyButton value="https://glaze.dev" size="icon" variant="soft" />
        </div>
      ),
      code: `import { CopyButton } from '@/components/ui/copy-button'

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <CopyButton value="pnpm dlx shadcn@latest add @glaze/copy-button" />
      <CopyButton value="glaze_live_9f2a8c" variant="primary" label="复制密钥" />
      <CopyButton value="https://glaze.dev" size="icon" variant="soft" />
    </div>
  )
}`,
    },
    examples: [
      {
        id: 'copy-field',
        title: '搭配 InputGroup 做复制框',
        render: () => (
          <InputGroup className="max-w-md pr-1.5">
            <InputGroupInput readOnly value="https://api.example.com/webhooks/v1/orders" />
            <InputGroupAddon align="inline-end">
              <CopyButton value="https://api.example.com/webhooks/v1/orders" size="sm" />
            </InputGroupAddon>
          </InputGroup>
        ),
        code: `import { CopyButton } from '@/components/ui/copy-button'
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input'

export function Example() {
  return (
    <InputGroup className="max-w-md pr-1.5">
      <InputGroupInput readOnly value="https://api.example.com/webhooks/v1/orders" />
      <InputGroupAddon align="inline-end">
        <CopyButton value="https://api.example.com/webhooks/v1/orders" size="sm" />
      </InputGroupAddon>
    </InputGroup>
  )
}`,
      },
      {
        id: 'feedback-and-hook',
        title: '自定义反馈与 useCopyToClipboard',
        description: 'copiedLabel、timeout 与 onCopied 定制复制反馈；自定义元素可直接调用 useCopyToClipboard。',
        render: () => <CopyButtonFeedbackDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import { CopyButton, useCopyToClipboard } from '@/components/ui/copy-button'

export function Example() {
  const [lastCopied, setLastCopied] = React.useState<string | null>(null)
  const { copied, copy } = useCopyToClipboard({ timeout: 2400 })

  return (
    <div className="flex flex-wrap items-center gap-3">
      <CopyButton
        value="https://docs.example.com/invite/9f2a"
        label="复制邀请链接"
        copiedLabel="链接已就绪"
        timeout={2400}
        onCopied={setLastCopied}
      />
      <Button size="sm" variant="soft" onClick={() => void copy('cn-sh-cluster-01')}>
        {copied ? '已复制集群 ID' : '用 Hook 复制集群 ID'}
      </Button>
      {lastCopied && <span className="text-xs text-glaze-n600">{lastCopied}</span>}
    </div>
  )
}`,
      },
      {
        id: 'async-and-error',
        title: '异步取值与复制失败',
        description: 'value 传函数时点击才取值，等待期间显示加载；取值或写入剪贴板失败时显示 failedLabel 并调用 onCopyError。',
        render: () => <CopyButtonAsyncDemo />,
        code: `import { CopyButton } from '@/components/ui/copy-button'
import { useToast } from '@/components/ui/toast'

export function Example() {
  const toast = useToast()
  return (
    <CopyButton
      label="复制临时令牌"
      value={async () => {
        const res = await fetch('/api/tokens', { method: 'POST' })
        if (!res.ok) throw new Error('令牌签发失败')
        return (await res.json()).token
      }}
      onCopyError={(error) =>
        toast({
          title: '没能复制令牌',
          description: error instanceof Error ? error.message : undefined,
          status: 'error',
        })
      }
    />
  )
}`,
      },
    ],
  },

  'file-upload': {
    hero: {
      render: () => <FileUploadInteractiveDemo />,
      code: `import * as React from 'react'
import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadList,
  FileUploadTrigger,
} from '@/components/ui/file-upload'

export function Example() {
  const [files, setFiles] = React.useState<File[]>([])
  return (
    <FileUpload value={files} onValueChange={setFiles} maxFiles={5}>
      <FileUploadDropzone />
      <FileUploadList>
        {files.map((file, i) => (
          <FileUploadItem key={i} value={file} status="uploading" progress={64}>
            <FileUploadItemPreview />
            <div className="flex min-w-0 flex-1 flex-col">
              <FileUploadItemMetadata />
              <FileUploadItemProgress />
            </div>
            <FileUploadItemDelete />
          </FileUploadItem>
        ))}
      </FileUploadList>
      <div className="flex items-center justify-between">
        <FileUploadTrigger>选择文件</FileUploadTrigger>
        <FileUploadClear />
      </div>
    </FileUpload>
  )
}`,
    },
    examples: [
      {
        id: 'validation-and-limits',
        title: '格式、体积校验与拒绝回调',
        description: '通过 accept、maxSize、maxFiles 限制上传，onFilesReject 返回被拒绝文件与原因；formatFileSize 格式化字节数。',
        render: () => <FileUploadValidationDemo />,
        code: `import * as React from 'react'
import {
  FileUpload,
  FileUploadClear,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadList,
  FileUploadTrigger,
  formatFileSize,
  type FileRejection,
} from '@/components/ui/file-upload'

export function Example() {
  const [files, setFiles] = React.useState<File[]>([])
  const [rejections, setRejections] = React.useState<FileRejection[]>([])

  return (
    <FileUpload
      value={files}
      onValueChange={setFiles}
      accept="image/*,.pdf"
      maxFiles={3}
      maxSize={2 * 1024 * 1024}
      onFilesAccept={() => setRejections([])}
      onFilesReject={setRejections}
    >
      <FileUploadDropzone>
        <span className="font-semibold">仅支持图片或 PDF</span>
        <span className="text-xs text-glaze-n600">
          单文件不超过 {formatFileSize(2 * 1024 * 1024)}，最多 3 个
        </span>
      </FileUploadDropzone>
      <FileUploadList>
        {files.map((file, i) => (
          <FileUploadItem key={i} value={file} status="done">
            <FileUploadItemPreview />
            <FileUploadItemMetadata />
            <FileUploadItemDelete />
          </FileUploadItem>
        ))}
      </FileUploadList>
      <div className="flex items-center justify-between">
        <FileUploadTrigger>选择文件</FileUploadTrigger>
        <FileUploadClear />
      </div>
      {rejections.length > 0 && (
        <span className="text-xs text-glaze-coral-700">
          已拒绝 {rejections.length} 个文件
        </span>
      )}
    </FileUpload>
  )
}`,
      },
      {
        id: 'upload-states',
        title: '文件类型图标、上传进度与错误态',
        description: 'FileUploadItem 支持 idle、uploading、done、error 四种状态，搭配 FileUploadItemProgress 与 error 文案展示。',
        render: () => <FileUploadStatesDemo />,
        code: `import {
  FileUpload,
  FileUploadItem,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadItemProgress,
  FileUploadList,
} from '@/components/ui/file-upload'

export function Example({ files }: { files: File[] }) {
  return (
    <FileUpload value={files}>
      <FileUploadList>
        <FileUploadItem value={files[0]} status="done">
          <FileUploadItemPreview />
          <FileUploadItemMetadata />
        </FileUploadItem>
        <FileUploadItem value={files[1]} status="uploading" progress={58}>
          <FileUploadItemPreview />
          <div className="flex min-w-0 flex-1 flex-col">
            <FileUploadItemMetadata />
            <FileUploadItemProgress />
          </div>
        </FileUploadItem>
        <FileUploadItem value={files[2]} status="error" error="校验失败：压缩包已损坏">
          <FileUploadItemPreview />
          <FileUploadItemMetadata />
        </FileUploadItem>
      </FileUploadList>
    </FileUpload>
  )
}`,
      },
      {
        id: 'single-and-disabled',
        title: '单文件模式、自定义触发器与禁用',
        description: 'multiple={false} 每次替换已选文件；FileUploadTrigger 支持 render 组合自定义按钮，disabled 禁用整个区域。',
        render: () => (
          <div className="flex w-full max-w-md flex-col gap-4">
            <FileUpload multiple={false} accept=".csv,.xlsx">
              <div className="flex items-center gap-3">
                <FileUploadTrigger render={<Button variant="soft" size="sm" />}>
                  导入表格（单文件）
                </FileUploadTrigger>
                <span className="text-xs text-glaze-n600">支持 CSV / XLSX</span>
              </div>
            </FileUpload>
            <FileUpload disabled>
              <FileUploadDropzone />
            </FileUpload>
          </div>
        ),
        code: `import { Button } from '@/components/ui/button'
import { FileUpload, FileUploadDropzone, FileUploadTrigger } from '@/components/ui/file-upload'

export function Example() {
  return (
    <div className="flex flex-col gap-4">
      <FileUpload multiple={false} accept=".csv,.xlsx">
        <FileUploadTrigger render={<Button variant="soft" size="sm" />}>
          导入表格（单文件）
        </FileUploadTrigger>
      </FileUpload>
      <FileUpload disabled>
        <FileUploadDropzone />
      </FileUpload>
    </div>
  )
}`,
      },
    ],
  },

  'date-picker': {
    hero: {
      render: () => <DatePickerSingleDemo />,
      code: `import * as React from 'react'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  const [date, setDate] = React.useState<Date | null>(new Date())
  return (
    <DatePicker value={date} onValueChange={setDate}>
      <DatePickerTrigger className="w-56">
        <DatePickerValue placeholder="选择发布日期" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar />
        <DatePickerPresets>
          <DatePickerPreset value={new Date()}>今天</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DatePicker>
  )
}`,
    },
    examples: [
      {
        id: 'date-range',
        title: '日期区间与预设',
        render: () => <DateRangePickerDemo />,
        code: `import * as React from 'react'
import { addDays } from 'date-fns'
import {
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
  DatePickerValue,
  DateRangePicker,
  type DateRange,
} from '@/components/ui/date-picker'

export function Example() {
  const [range, setRange] = React.useState<DateRange | null>(null)
  const today = new Date()
  return (
    <DateRangePicker value={range} onValueChange={setRange}>
      <DatePickerTrigger className="w-72">
        <DatePickerValue placeholder="选择统计区间" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar />
        <DatePickerPresets>
          <DatePickerPreset value={{ from: addDays(today, -6), to: today }}>近 7 天</DatePickerPreset>
          <DatePickerPreset value={{ from: addDays(today, -29), to: today }}>近 30 天</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DateRangePicker>
  )
}`,
      },
      {
        id: 'inline',
        title: '放在页面上',
        description: '不写 DatePickerContent，日历就一直显示；其余部件可以放在任意位置。',
        surface: 'canvas',
        minHeight: 460,
        render: () => <DatePickerInlineDemo />,
        code: `import * as React from 'react'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 18))
  return (
    <DatePicker value={date} onValueChange={setDate}>
      <div className="flex flex-col items-center gap-3">
        <DatePickerCalendar surface="card" size="md" />
        <div className="flex h-7 items-center gap-1 text-sm">
          <DatePickerValue />
          <DatePickerClear />
        </div>
      </div>
    </DatePicker>
  )
}`,
      },
      {
        id: 'format-and-constraints',
        title: '双月面板、自定义格式与禁用日期',
        description: 'format 设定显示格式，closeOnSelect={false} 选后不关闭；Calendar 的 props 都能写在 DatePickerCalendar 上。',
        render: () => <DatePickerConstraintsDemo />,
        code: `import * as React from 'react'
import { addDays } from 'date-fns'
import {
  DatePicker,
  DatePickerCalendar,
  DatePickerClear,
  DatePickerContent,
  DatePickerPreset,
  DatePickerPresets,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  const [date, setDate] = React.useState<Date | null>(new Date(2026, 10, 20))
  return (
    <DatePicker
      value={date}
      onValueChange={setDate}
      format="yyyy年MM月dd日"
      closeOnSelect={false}
    >
      <DatePickerTrigger className="w-60">
        <DatePickerValue placeholder="选择排期日期" />
      </DatePickerTrigger>
      <DatePickerContent>
        <DatePickerCalendar
          numberOfMonths={2}
          showOutsideDays={false}
          disabled={{ before: new Date(2026, 10, 15) }}
        />
        <DatePickerPresets>
          <DatePickerPreset value={new Date(2026, 10, 18)}>今天</DatePickerPreset>
          <DatePickerPreset value={addDays(new Date(2026, 10, 18), 14)}>两周后</DatePickerPreset>
          <DatePickerClear className="ml-auto" />
        </DatePickerPresets>
      </DatePickerContent>
    </DatePicker>
  )
}`,
      },
      {
        id: 'surfaces-sizes-disabled',
        title: '底面、尺寸与禁用',
        description: 'DatePickerTrigger 支持 surface="white"、size="sm" / "md"；disabled 禁用整组选择器。',
        surface: 'canvas',
        minHeight: 150,
        render: () => (
          <div className="flex flex-wrap items-center gap-3">
            <DatePicker defaultValue={new Date(2026, 10, 18)}>
              <DatePickerTrigger surface="white" size="sm" className="w-48">
                <DatePickerValue />
              </DatePickerTrigger>
              <DatePickerContent>
                <DatePickerCalendar />
              </DatePickerContent>
            </DatePicker>
            <DatePicker defaultValue={new Date(2026, 10, 18)} disabled>
              <DatePickerTrigger surface="white" size="md" className="w-52">
                <DatePickerValue />
              </DatePickerTrigger>
              <DatePickerContent>
                <DatePickerCalendar />
              </DatePickerContent>
            </DatePicker>
          </div>
        ),
        code: `import {
  DatePicker,
  DatePickerCalendar,
  DatePickerContent,
  DatePickerTrigger,
  DatePickerValue,
} from '@/components/ui/date-picker'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <DatePicker defaultValue={new Date(2026, 10, 18)}>
        <DatePickerTrigger surface="white" size="sm" className="w-48">
          <DatePickerValue />
        </DatePickerTrigger>
        <DatePickerContent>
          <DatePickerCalendar />
        </DatePickerContent>
      </DatePicker>
      <DatePicker defaultValue={new Date(2026, 10, 18)} disabled>
        <DatePickerTrigger surface="white" size="md" className="w-52">
          <DatePickerValue />
        </DatePickerTrigger>
        <DatePickerContent>
          <DatePickerCalendar />
        </DatePickerContent>
      </DatePicker>
    </div>
  )
}`,
      },
    ],
  },

  'hold-button': {
    hero: {
      render: () => <HoldButtonDemo />,
      code: `import { HoldButton } from '@/components/ui/hold-button'

export function Example() {
  return (
    <HoldButton variant="danger" duration={900} onConfirm={() => console.log('confirmed')}>
      长按销毁节点
    </HoldButton>
  )
}`,
    },
    examples: [
      {
        id: 'variants-and-sizes',
        title: '样式与尺寸',
        description: 'variant 支持 primary、danger、secondary；size 支持 sm、md、lg。',
        render: () => (
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <HoldButton variant="primary">长按发布</HoldButton>
              <HoldButton variant="danger">长按清空缓存</HoldButton>
              <HoldButton variant="secondary">长按切换主备</HoldButton>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <HoldButton size="sm" variant="secondary">小尺寸</HoldButton>
              <HoldButton size="md" variant="secondary">默认尺寸</HoldButton>
              <HoldButton size="lg" variant="secondary">大尺寸</HoldButton>
            </div>
          </div>
        ),
        code: `import { HoldButton } from '@/components/ui/hold-button'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <HoldButton variant="primary" size="sm">长按发布</HoldButton>
      <HoldButton variant="danger" size="md">长按清空缓存</HoldButton>
      <HoldButton variant="secondary" size="lg">长按切换主备</HoldButton>
    </div>
  )
}`,
      },
      {
        id: 'labels-and-disabled',
        title: '时长、过程文案与禁用',
        description: 'holdingLabel 在按住期间替换文案，confirmedLabel 定制确认后提示，duration 设置所需毫秒数。',
        render: () => (
          <div className="flex flex-wrap items-center gap-3">
            <HoldButton
              variant="danger"
              duration={1500}
              holdingLabel="保持按住 1.5 秒…"
              confirmedLabel="节点已释放"
            >
              长按释放实例
            </HoldButton>
            <HoldButton variant="primary" disabled>
              无操作权限
            </HoldButton>
          </div>
        ),
        code: `import { HoldButton } from '@/components/ui/hold-button'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <HoldButton
        variant="danger"
        duration={1500}
        holdingLabel="保持按住 1.5 秒…"
        confirmedLabel="节点已释放"
      >
        长按释放实例
      </HoldButton>
      <HoldButton variant="primary" disabled>
        无操作权限
      </HoldButton>
    </div>
  )
}`,
      },
    ],
  },

  'inline-edit': {
    hero: {
      render: () => <InlineEditDemo />,
      code: `import * as React from 'react'
import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
} from '@/components/ui/inline-edit'

export function Example() {
  const [title, setTitle] = React.useState('华东主集群 · 边缘网关')
  return (
    <InlineEdit value={title} onValueCommitted={setTitle} className="font-glaze-display text-xl font-semibold">
      <InlineEditPreview />
      <InlineEditInput />
      <InlineEditControls />
    </InlineEdit>
  )
}`,
    },
    examples: [
      {
        id: 'blur-and-placeholder',
        title: '失焦不保存与空值占位',
        description: 'submitOnBlur={false} 时失焦自动还原，需按 Enter 或点保存按钮确认；showIcon={false} 隐藏悬停编辑图标。',
        render: () => (
          <div className="flex flex-col items-start gap-3">
            <InlineEdit defaultValue="生产环境配置" submitOnBlur={false} className="text-base font-semibold">
              <InlineEditPreview />
              <InlineEditInput />
              <InlineEditControls />
            </InlineEdit>
            <InlineEdit placeholder="添加项目备注…" className="text-sm">
              <InlineEditPreview showIcon={false} />
              <InlineEditInput />
            </InlineEdit>
          </div>
        ),
        code: `import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
} from '@/components/ui/inline-edit'

export function Example() {
  return (
    <div className="flex flex-col items-start gap-3">
      <InlineEdit defaultValue="生产环境配置" submitOnBlur={false}>
        <InlineEditPreview />
        <InlineEditInput />
        <InlineEditControls />
      </InlineEdit>
      <InlineEdit placeholder="添加项目备注…">
        <InlineEditPreview showIcon={false} />
        <InlineEditInput />
      </InlineEdit>
    </div>
  )
}`,
      },
      {
        id: 'controlled-and-disabled',
        title: '受控编辑态与禁用',
        description: '通过 editing 和 onEditingChange 由外部按钮触发编辑；disabled 禁用编辑。',
        render: () => <InlineEditControlledDemo />,
        code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  InlineEdit,
  InlineEditControls,
  InlineEditInput,
  InlineEditPreview,
} from '@/components/ui/inline-edit'

export function Example() {
  const [name, setName] = React.useState('核心交易网关')
  const [editing, setEditing] = React.useState(false)

  return (
    <div className="flex items-center gap-2">
      <InlineEdit
        value={name}
        onValueCommitted={setName}
        editing={editing}
        onEditingChange={setEditing}
      >
        <InlineEditPreview />
        <InlineEditInput />
        <InlineEditControls />
      </InlineEdit>
      {!editing && (
        <Button size="sm" variant="secondary" onClick={() => setEditing(true)}>
          重命名
        </Button>
      )}
    </div>
  )
}`,
      },
    ],
  },

  rating: {
    hero: {
      render: () => <RatingDemo />,
      code: `import * as React from 'react'
import { Rating } from '@/components/ui/rating'

export function Example() {
  const [score, setScore] = React.useState(4.5)
  return <Rating value={score} onValueChange={setScore} allowHalf size="lg" />
}`,
    },
    examples: [
      {
        id: 'readonly-and-hues',
        title: '只读与不同色系',
        render: () => (
          <div className="flex flex-wrap items-center gap-6">
            <Rating value={5} readOnly size="sm" hue="peach" />
            <Rating value={3.5} allowHalf readOnly size="md" hue="rose" />
            <Rating value={4} readOnly size="lg" hue="accent" />
          </div>
        ),
        code: `import { Rating } from '@/components/ui/rating'

export function Example() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Rating value={5} readOnly size="sm" hue="peach" />
      <Rating value={3.5} allowHalf readOnly size="md" hue="rose" />
      <Rating value={4} readOnly size="lg" hue="accent" />
    </div>
  )
}`,
      },
      {
        id: 'max-disabled-tile',
        title: '自定义总星数、禁用与深色卡片',
        description: 'max 调整总星数，defaultValue 非受控使用，disabled 禁用交互；放在深色卡片内自动适配高亮色。',
        surface: 'canvas',
        render: () => (
          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap items-center gap-6">
              <Rating defaultValue={7} max={10} hue="accent" />
              <Rating defaultValue={3} disabled />
            </div>
            <Tile tone="ink" className="min-h-0 flex-row items-center gap-3 px-5 py-3">
              <span className="text-sm font-medium">用户满意度</span>
              <Rating defaultValue={4.5} allowHalf readOnly />
            </Tile>
          </div>
        ),
        code: `import { Rating } from '@/components/ui/rating'
import { Tile } from '@/components/ui/tile'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <Rating defaultValue={7} max={10} hue="accent" />
      <Rating defaultValue={3} disabled />
      <Tile tone="ink" className="flex-row items-center gap-3 px-5 py-3">
        <span>用户满意度</span>
        <Rating defaultValue={4.5} allowHalf readOnly />
      </Tile>
    </div>
  )
}`,
      },
    ],
  },

  'color-swatch': {
    hero: {
      render: () => <ColorSwatchDemo />,
      code: `import * as React from 'react'
import { ColorSwatchGroup } from '@/components/ui/color-swatch'

export function Example() {
  const [hue, setHue] = React.useState('periwinkle')
  return <ColorSwatchGroup value={hue} onValueChange={setHue} />
}`,
    },
    examples: [
      {
        id: 'sizes-and-subset',
        title: '尺寸与限定色系',
        description: 'size 支持 sm、md、lg；传 hues 限定可选色系子集，defaultValue 非受控使用。',
        render: () => (
          <div className="flex flex-col items-center gap-4">
            <ColorSwatchGroup size="sm" defaultValue="sky" hues={['sky', 'mint', 'peach', 'coral']} />
            <ColorSwatchGroup size="md" defaultValue="mint" hues={['sky', 'mint', 'peach', 'coral']} />
            <ColorSwatchGroup size="lg" defaultValue="peach" hues={['sky', 'mint', 'peach', 'coral']} />
          </div>
        ),
        code: `import { ColorSwatchGroup } from '@/components/ui/color-swatch'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-4">
      <ColorSwatchGroup size="sm" defaultValue="sky" hues={['sky', 'mint', 'peach', 'coral']} />
      <ColorSwatchGroup size="md" defaultValue="mint" hues={['sky', 'mint', 'peach', 'coral']} />
      <ColorSwatchGroup size="lg" defaultValue="peach" hues={['sky', 'mint', 'peach', 'coral']} />
    </div>
  )
}`,
      },
      {
        id: 'custom-swatches',
        title: '自定义色值组合',
        description: '在 ColorSwatchGroup 内组合 ColorSwatch，传入任意 CSS 色值作为选项。',
        render: () => <ColorSwatchCustomDemo />,
        code: `import * as React from 'react'
import { ColorSwatch, ColorSwatchGroup } from '@/components/ui/color-swatch'

const PRESETS = [
  { value: '#3B82F6', label: '品牌蓝' },
  { value: '#10B981', label: '翡翠绿' },
  { value: '#F59E0B', label: '琥珀黄' },
  { value: '#EC4899', label: '玫红' },
]

export function Example() {
  const [selected, setSelected] = React.useState('#3B82F6')
  return (
    <ColorSwatchGroup value={selected} onValueChange={setSelected} size="lg">
      {PRESETS.map((item) => (
        <ColorSwatch key={item.value} value={item.value} color={item.value} aria-label={item.label} />
      ))}
    </ColorSwatchGroup>
  )
}`,
      },
    ],
  },
}
