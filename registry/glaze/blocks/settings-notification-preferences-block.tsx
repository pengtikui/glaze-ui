import * as React from 'react'
import { ChatTextIcon, DeviceMobileIcon, EnvelopeSimpleIcon, MoonIcon, type Icon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'

export interface SettingsNotificationPreferencesBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'defaultValue' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Heading above the topic rows */
  title?: string
  /** Delivery channels, one checkbox column each */
  channels?: NotificationChannel[]
  /** Topic groups, one row per topic */
  groups?: NotificationTopicGroup[]
  /** Channel IDs turned on for each topic ID */
  defaultValue?: Record<string, string[]>
  /** Whether quiet hours start switched on */
  defaultQuietHours?: boolean
  /** Hour quiet hours begin at to start with, as `HH:00` */
  defaultQuietFrom?: string
  /** Hour quiet hours end at to start with, as `HH:00` */
  defaultQuietTo?: string
  /** Called with all settings when saved */
  onSave?: (preferences: NotificationPreferences) => void
}

export interface NotificationChannel {
  id: string
  label: string
  /** Phosphor icon shown above the column */
  icon: Icon
}

export interface NotificationTopicGroup {
  /** Group name; also the key of the group, so it has to be unique */
  label: string
  topics: {
    id: string
    label: string
    /** Always sent; its checkboxes cannot be cleared */
    required?: boolean
  }[]
}

export interface NotificationPreferences {
  /** Channel IDs turned on for each topic ID */
  topics: Record<string, string[]>
  /** Whether notifications are held during quiet hours */
  quietHours: boolean
  /** Hour quiet hours begin, as `HH:00` */
  quietFrom: string
  /** Hour quiet hours end, as `HH:00` */
  quietTo: string
}

const DEFAULT_CHANNELS: NotificationChannel[] = [
  { id: 'app', label: '应用', icon: DeviceMobileIcon },
  { id: 'email', label: '邮件', icon: EnvelopeSimpleIcon },
  { id: 'sms', label: '短信', icon: ChatTextIcon },
]

const DEFAULT_GROUPS: NotificationTopicGroup[] = [
  {
    label: '协作',
    topics: [
      { id: 'mention', label: '有人提到我' },
      { id: 'comment', label: '回复与评论' },
      { id: 'assign', label: '任务指派' },
    ],
  },
  {
    label: '账户',
    topics: [
      { id: 'security', label: '登录与安全', required: true },
      { id: 'billing', label: '账单与付款' },
      { id: 'weekly', label: '每周摘要' },
    ],
  },
]

const DEFAULT_VALUE: Record<string, string[]> = {
  mention: ['app', 'email'],
  comment: ['app'],
  assign: ['app', 'email'],
  security: ['app', 'email', 'sms'],
  billing: ['email'],
  weekly: [],
}

const HOURS = Array.from({ length: 24 }, (_, hour) => {
  const value = `${String(hour).padStart(2, '0')}:00`
  return { value, label: value }
})

export function SettingsNotificationPreferencesBlock({
  title = '通知',
  channels = DEFAULT_CHANNELS,
  groups = DEFAULT_GROUPS,
  defaultValue = DEFAULT_VALUE,
  defaultQuietHours = true,
  defaultQuietFrom = '22:00',
  defaultQuietTo = '08:00',
  onSave,
  className,
  ...props
}: SettingsNotificationPreferencesBlockProps) {
  const toast = useToast()
  const initial: NotificationPreferences = {
    topics: defaultValue,
    quietHours: defaultQuietHours,
    quietFrom: defaultQuietFrom,
    quietTo: defaultQuietTo,
  }
  const [saved, setSaved] = React.useState(initial)
  const [draft, setDraft] = React.useState(initial)
  const dirty = JSON.stringify(saved) !== JSON.stringify(draft)
  const columns = { gridTemplateColumns: `minmax(0, 1fr) repeat(${channels.length}, 4rem)` }

  const toggle = (topic: string, channel: string, on: boolean) =>
    setDraft((current) => {
      const enabled = current.topics[topic] ?? []
      const next = channels
        .map((item) => item.id)
        .filter((id) => (id === channel ? on : enabled.includes(id)))
      return { ...current, topics: { ...current.topics, [topic]: next } }
    })

  const hourSelect = (key: 'quietFrom' | 'quietTo', label: string) => (
    <Select
      items={HOURS}
      value={draft[key]}
      onValueChange={(value) => value && setDraft({ ...draft, [key]: value })}
      disabled={!draft.quietHours}
    >
      <SelectTrigger size="sm" className="w-24" aria-label={label}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {HOURS.map((hour) => (
          <SelectItem key={hour.value} value={hour.value}>
            {hour.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )

  return (
    <section
      data-slot="settings-notification-preferences-block"
      className={cn('mx-auto flex w-full max-w-3xl flex-col gap-4', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-2 p-6">
        <div className="grid items-end" style={columns}>
          <h3 className="m-0 text-lg font-semibold">{title}</h3>
          {channels.map((channel) => (
            <span key={channel.id} className="flex flex-col items-center gap-1 text-xs text-glaze-n600">
              <channel.icon size={20} weight="duotone" aria-hidden />
              {channel.label}
            </span>
          ))}
        </div>
        {groups.map((group) => (
          <div key={group.label} role="group" aria-label={group.label} className="flex flex-col pt-3">
            <span className="text-sm text-glaze-n600">{group.label}</span>
            {group.topics.map((topic) => (
              <div key={topic.id} className="grid h-12 items-center" style={columns}>
                <span className="truncate pr-3 text-base font-medium">{topic.label}</span>
                {channels.map((channel) => (
                  <span key={channel.id} className="flex justify-center">
                    <Checkbox
                      aria-label={`${topic.label} · ${channel.label}`}
                      checked={draft.topics[topic.id]?.includes(channel.id) ?? false}
                      disabled={topic.required}
                      onCheckedChange={(checked) => toggle(topic.id, channel.id, checked)}
                    />
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </Tile>

      <Tile className="min-h-0 flex-row flex-wrap items-center gap-4 p-6">
        <label className="flex flex-1 cursor-pointer items-center gap-3 whitespace-nowrap">
          <MoonIcon size={20} weight="duotone" aria-hidden />
          <span className="text-base font-medium">免打扰</span>
          <Switch
            checked={draft.quietHours}
            onCheckedChange={(quietHours) => setDraft({ ...draft, quietHours })}
          />
        </label>
        <span className="flex items-center gap-2 text-sm text-glaze-n600">
          {hourSelect('quietFrom', '开始时间')}至{hourSelect('quietTo', '结束时间')}
        </span>
      </Tile>

      <div className="flex justify-end gap-2.5">
        <Button variant="secondary" disabled={!dirty} onClick={() => setDraft(saved)}>
          撤销
        </Button>
        <Button
          disabled={!dirty}
          onClick={() => {
            setSaved(draft)
            onSave?.(draft)
            if (!onSave) toast({ title: '已保存', status: 'normal' })
          }}
        >
          保存
        </Button>
      </div>
    </section>
  )
}
