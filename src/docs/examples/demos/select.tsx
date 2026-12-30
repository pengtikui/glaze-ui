import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectFilterProvider,
  SelectGroup,
  SelectInput,
  SelectItem,
  SelectLabel,
  SelectList,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { StatusDot } from '@/components/ui/status-dot'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const REGION_GROUPS = [
  {
    label: '中国区',
    items: [
      { value: 'cn-sh', label: '华东 · 上海', description: '低延迟 12ms' },
      { value: 'cn-bj', label: '华北 · 北京', description: '双活主节点' },
    ],
  },
  {
    label: '海外节点',
    items: [
      { value: 'ap-sg', label: '亚太 · 新加坡', description: '跨境专线' },
      { value: 'us-w', label: '美西 · 硅谷', description: '边缘缓存' },
    ],
  },
]

const REGION_ITEMS = REGION_GROUPS.flatMap((group) => group.items)

const ENV_ITEMS = [
  { value: 'dev', label: '开发环境', description: '自动热更新，无缓存' },
  { value: 'staging', label: '预发环境', description: '与生产镜像一致' },
  { value: 'prod', label: '生产环境', description: '多活边缘分发' },
]

function SelectHeroDemo() {
  const [val, setVal] = React.useState('cn-sh')
  return (
    <div className="w-full max-w-xs">
      <Select items={REGION_ITEMS} value={val} onValueChange={(v) => setVal(v ?? 'cn-sh')}>
        <SelectTrigger aria-label="节点区域">
          <SelectValue placeholder="选择节点区域" />
        </SelectTrigger>
        <SelectContent>
          {REGION_GROUPS.map((group, index) => (
            <React.Fragment key={group.label}>
              {index > 0 && <SelectSeparator />}
              <SelectGroup>
                <SelectLabel>{group.label}</SelectLabel>
                {group.items.map((item) => (
                  <SelectItem key={item.value} value={item.value} description={item.description}>
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </React.Fragment>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function SelectSizesDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2.5">
      <Select items={REGION_ITEMS} defaultValue="cn-sh">
        <SelectTrigger aria-label="节点区域" size="sm" surface="white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {REGION_ITEMS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select items={REGION_ITEMS} defaultValue="ap-sg">
        <SelectTrigger aria-label="节点区域" surface="white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {REGION_ITEMS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

function SelectControlledDemo() {
  const [env, setEnv] = React.useState('prod')
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <Select items={ENV_ITEMS} value={env} onValueChange={(v) => v && setEnv(v)}>
        <SelectTrigger aria-label="环境">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ENV_ITEMS.map((item) => (
            <SelectItem key={item.value} value={item.value} description={item.description}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="flex items-center justify-between text-xs text-glaze-n500">
        <span>当前环境：{env}</span>
        <div className="flex gap-1.5">
          <Button size="sm" variant="secondary" onClick={() => setEnv('dev')}>
            切到开发
          </Button>
          <Button size="sm" variant="soft" onClick={() => setEnv('prod')}>
            切到生产
          </Button>
        </div>
      </div>
    </div>
  )
}

const SERVICE_STATUS_OPTIONS = [
  { value: 'normal', label: '运行正常', status: 'normal' as const },
  { value: 'warning', label: '高负载', status: 'warning' as const },
  { value: 'error', label: '故障降级', status: 'error' as const },
]

function SelectCustomValueDemo() {
  const [status, setStatus] = React.useState('normal')
  return (
    <div className="w-full max-w-xs">
      <Select items={SERVICE_STATUS_OPTIONS} value={status} onValueChange={(v) => v && setStatus(v)}>
        <SelectTrigger aria-label="状态">
          <SelectValue>
            {(val: string | null) => {
              const found = SERVICE_STATUS_OPTIONS.find((item) => item.value === val)
              return found ? (
                <span className="inline-flex items-center gap-2">
                  <StatusDot status={found.status} size="sm" />
                  <span>{found.label}</span>
                </span>
              ) : (
                '选择状态'
              )
            }}
          </SelectValue>
        </SelectTrigger>
        <SelectContent alignItemWithTrigger>
          {SERVICE_STATUS_OPTIONS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              <span className="inline-flex items-center gap-2">
                <StatusDot status={item.status} size="sm" />
                <span>{item.label}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

const CITY_GROUPS = [
  {
    label: '国内',
    items: [
      { value: 'sha', label: '上海', pinyin: 'shanghai' },
      { value: 'bjs', label: '北京', pinyin: 'beijing' },
      { value: 'can', label: '广州', pinyin: 'guangzhou' },
      { value: 'szx', label: '深圳', pinyin: 'shenzhen' },
      { value: 'ctu', label: '成都', pinyin: 'chengdu' },
    ],
  },
  {
    label: '海外',
    items: [
      { value: 'tyo', label: '东京', pinyin: 'dongjing' },
      { value: 'sin', label: '新加坡', pinyin: 'xinjiapo' },
      { value: 'lon', label: '伦敦', pinyin: 'lundun' },
    ],
  },
]

const CITIES = CITY_GROUPS.flatMap((group) => group.items)

function SelectFilterDemo() {
  return (
    <div className="w-full max-w-xs">
      <SelectFilterProvider autoHighlight>
        <Select items={CITIES} defaultValue="sha">
          <SelectTrigger aria-label="出发城市">
            <SelectValue placeholder="选择城市" />
          </SelectTrigger>
          <SelectContent>
            <SelectInput aria-label="搜索城市" placeholder="城市名或拼音" />
            <SelectEmpty>没有这个城市</SelectEmpty>
            <SelectList>
              {CITY_GROUPS.map((group, index) => (
                <React.Fragment key={group.label}>
                  {index > 0 && <SelectSeparator />}
                  <SelectGroup>
                    <SelectLabel>{group.label}</SelectLabel>
                    {group.items.map((city) => (
                      <SelectItem
                        key={city.value}
                        value={city.value}
                        label={`${city.label} ${city.pinyin}`}
                      >
                        {city.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </React.Fragment>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </SelectFilterProvider>
    </div>
  )
}

const LANGUAGES = [
  { value: 'zh', label: '中文' },
  { value: 'en', label: '英语' },
  { value: 'ja', label: '日语' },
  { value: 'ko', label: '韩语' },
  { value: 'fr', label: '法语' },
  { value: 'de', label: '德语' },
  { value: 'es', label: '西班牙语' },
]

function SelectFilterMultipleDemo() {
  return (
    <div className="w-full max-w-xs">
      <SelectFilterProvider
        onValueChange={(_query, details) => {
          if (details.isItemPress) details.cancel()
        }}
      >
        <Select multiple items={LANGUAGES} defaultValue={['zh', 'en']}>
          <SelectTrigger aria-label="字幕语言">
            <SelectValue placeholder="选择语言" />
          </SelectTrigger>
          <SelectContent>
            <SelectInput aria-label="搜索语言" placeholder="搜索语言" />
            <SelectEmpty>没有这种语言</SelectEmpty>
            <SelectList>
              {LANGUAGES.map((language) => (
                <SelectItem key={language.value} value={language.value}>
                  {language.label}
                </SelectItem>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </SelectFilterProvider>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    render: () => <SelectHeroDemo />,
    code: `import * as React from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const REGIONS = [
  { value: 'cn-sh', label: '华东 · 上海', description: '低延迟 12ms' },
  { value: 'cn-bj', label: '华北 · 北京', description: '双活主节点' },
  { value: 'ap-sg', label: '亚太 · 新加坡', description: '跨境专线' },
]

export function Example() {
  const [region, setRegion] = React.useState('cn-sh')
  return (
    <Select items={REGIONS} value={region} onValueChange={(v) => v && setRegion(v)}>
      <SelectTrigger aria-label="节点区域">
        <SelectValue placeholder="选择节点区域" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>中国区</SelectLabel>
          {REGIONS.slice(0, 2).map((item) => (
            <SelectItem key={item.value} value={item.value} description={item.description}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>海外节点</SelectLabel>
          <SelectItem value="ap-sg" description="跨境专线">
            亚太 · 新加坡
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}`,
  },
  examples: [
    {
      id: 'sizes-and-surface',
      title: '尺寸与白底',
      description: 'size 和 surface 加在 SelectTrigger 上；surface="white" 用在灰色页面背景上。',
      surface: 'canvas',
      minHeight: 160,
      render: () => <SelectSizesDemo />,
      code: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const REGIONS = [
  { value: 'cn-sh', label: '华东 · 上海' },
  { value: 'ap-sg', label: '亚太 · 新加坡' },
]

export function Example() {
  return (
    <div className="flex flex-col gap-2.5">
      <Select items={REGIONS} defaultValue="cn-sh">
        <SelectTrigger aria-label="节点区域" size="sm" surface="white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {REGIONS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select items={REGIONS} defaultValue="ap-sg">
        <SelectTrigger aria-label="节点区域" surface="white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {REGIONS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}`,
    },
    {
      id: 'disabled-options',
      title: '禁用状态',
      minHeight: 160,
      render: () => (
        <div className="flex w-full max-w-sm flex-col gap-3">
          <Select
            defaultValue="standard"
            items={[
              { value: 'standard', label: '标准 NVMe 存储' },
              { value: 'ultra', label: '极速 RAID-10（售罄）' },
              { value: 'archive', label: '冷归档对象存储' },
            ]}
          >
            <SelectTrigger aria-label="存储类型">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="standard">标准 NVMe 存储</SelectItem>
              <SelectItem value="ultra" disabled>
                极速 RAID-10（售罄）
              </SelectItem>
              <SelectItem value="archive">冷归档对象存储</SelectItem>
            </SelectContent>
          </Select>
          <Select disabled defaultValue="locked" items={[{ value: 'locked', label: '默认集群' }]}>
            <SelectTrigger aria-label="集群">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="locked">默认集群</SelectItem>
            </SelectContent>
          </Select>
        </div>
      ),
      code: `import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

export function Example() {
  return (
    <div className="flex flex-col gap-3">
      <Select
        defaultValue="standard"
        items={[
          { value: 'standard', label: '标准 NVMe 存储' },
          { value: 'ultra', label: '极速 RAID-10（售罄）' },
        ]}
      >
        <SelectTrigger aria-label="存储类型">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="standard">标准 NVMe 存储</SelectItem>
          <SelectItem value="ultra" disabled>
            极速 RAID-10（售罄）
          </SelectItem>
        </SelectContent>
      </Select>
      <Select disabled defaultValue="locked" items={[{ value: 'locked', label: '默认集群' }]}>
        <SelectTrigger aria-label="集群">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="locked">默认集群</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}`,
    },
    {
      id: 'controlled',
      title: '受控模式',
      render: () => <SelectControlledDemo />,
      code: `import * as React from 'react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const ENVS = [
  { value: 'dev', label: '开发环境' },
  { value: 'prod', label: '生产环境' },
]

export function Example() {
  const [env, setEnv] = React.useState('prod')
  return (
    <div className="flex flex-col gap-3">
      <Select items={ENVS} value={env} onValueChange={(v) => v && setEnv(v)}>
        <SelectTrigger aria-label="环境">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {ENVS.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button size="sm" onClick={() => setEnv('dev')}>切到开发</Button>
    </div>
  )
}`,
    },
    {
      id: 'custom-value',
      title: '自定义选中内容与对齐触发器',
      description: 'SelectValue 传入渲染函数定制展示，SelectContent 设 alignItemWithTrigger 使选中项与触发器对齐。',
      render: () => <SelectCustomValueDemo />,
      code: `import * as React from 'react'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { StatusDot } from '@/components/ui/status-dot'

const OPTIONS = [
  { value: 'normal', label: '运行正常', status: 'normal' as const },
  { value: 'warning', label: '高负载', status: 'warning' as const },
  { value: 'error', label: '故障降级', status: 'error' as const },
]

export function Example() {
  const [status, setStatus] = React.useState('normal')
  return (
    <Select items={OPTIONS} value={status} onValueChange={(v) => v && setStatus(v)}>
      <SelectTrigger aria-label="状态">
        <SelectValue>
          {(val: string | null) => {
            const found = OPTIONS.find((item) => item.value === val)
            return found ? (
              <span className="inline-flex items-center gap-2">
                <StatusDot status={found.status} size="sm" />
                <span>{found.label}</span>
              </span>
            ) : (
              '选择状态'
            )
          }}
        </SelectValue>
      </SelectTrigger>
      <SelectContent alignItemWithTrigger>
        {OPTIONS.map((item) => (
          <SelectItem key={item.value} value={item.value}>
            <span className="inline-flex items-center gap-2">
              <StatusDot status={item.status} size="sm" />
              <span>{item.label}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}`,
    },
    {
      id: 'filterable',
      title: '下拉内搜索',
      description: '外面套 SelectFilterProvider，选项放进 SelectList；SelectItem 的 label 用来补充可搜索的文字，比如拼音。',
      render: () => <SelectFilterDemo />,
      code: `import * as React from 'react'
import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectFilterProvider,
  SelectGroup,
  SelectInput,
  SelectItem,
  SelectLabel,
  SelectList,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const CITY_GROUPS = [
  {
    label: '国内',
    items: [
      { value: 'sha', label: '上海', pinyin: 'shanghai' },
      { value: 'bjs', label: '北京', pinyin: 'beijing' },
      { value: 'can', label: '广州', pinyin: 'guangzhou' },
      { value: 'szx', label: '深圳', pinyin: 'shenzhen' },
      { value: 'ctu', label: '成都', pinyin: 'chengdu' },
    ],
  },
  {
    label: '海外',
    items: [
      { value: 'tyo', label: '东京', pinyin: 'dongjing' },
      { value: 'sin', label: '新加坡', pinyin: 'xinjiapo' },
      { value: 'lon', label: '伦敦', pinyin: 'lundun' },
    ],
  },
]

const CITIES = CITY_GROUPS.flatMap((group) => group.items)

export function Example() {
  return (
    <div className="w-full max-w-xs">
      <SelectFilterProvider autoHighlight>
        <Select items={CITIES} defaultValue="sha">
          <SelectTrigger aria-label="出发城市">
            <SelectValue placeholder="选择城市" />
          </SelectTrigger>
          <SelectContent>
            <SelectInput aria-label="搜索城市" placeholder="城市名或拼音" />
            <SelectEmpty>没有这个城市</SelectEmpty>
            <SelectList>
              {CITY_GROUPS.map((group, index) => (
                <React.Fragment key={group.label}>
                  {index > 0 && <SelectSeparator />}
                  <SelectGroup>
                    <SelectLabel>{group.label}</SelectLabel>
                    {group.items.map((city) => (
                      <SelectItem
                        key={city.value}
                        value={city.value}
                        label={\`\${city.label} \${city.pinyin}\`}
                      >
                        {city.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </React.Fragment>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </SelectFilterProvider>
    </div>
  )
}`,
    },
    {
      id: 'filterable-multiple',
      title: '多选时保留搜索词',
      description: '多选默认在选中后清空搜索词，在 onValueChange 里取消即可保留。',
      render: () => <SelectFilterMultipleDemo />,
      code: `import {
  Select,
  SelectContent,
  SelectEmpty,
  SelectFilterProvider,
  SelectInput,
  SelectItem,
  SelectList,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const LANGUAGES = [
  { value: 'zh', label: '中文' },
  { value: 'en', label: '英语' },
  { value: 'ja', label: '日语' },
  { value: 'ko', label: '韩语' },
  { value: 'fr', label: '法语' },
  { value: 'de', label: '德语' },
  { value: 'es', label: '西班牙语' },
]

export function Example() {
  return (
    <div className="w-full max-w-xs">
      <SelectFilterProvider
        onValueChange={(_query, details) => {
          if (details.isItemPress) details.cancel()
        }}
      >
        <Select multiple items={LANGUAGES} defaultValue={['zh', 'en']}>
          <SelectTrigger aria-label="字幕语言">
            <SelectValue placeholder="选择语言" />
          </SelectTrigger>
          <SelectContent>
            <SelectInput aria-label="搜索语言" placeholder="搜索语言" />
            <SelectEmpty>没有这种语言</SelectEmpty>
            <SelectList>
              {LANGUAGES.map((language) => (
                <SelectItem key={language.value} value={language.value}>
                  {language.label}
                </SelectItem>
              ))}
            </SelectList>
          </SelectContent>
        </Select>
      </SelectFilterProvider>
    </div>
  )
}`,
    },
  ],
}

export default demo
