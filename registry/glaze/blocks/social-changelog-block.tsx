import * as React from 'react'
import { CaretDownIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { HueTag } from '@/components/ui/hue-tag'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Tile } from '@/components/ui/tile'
import type { Hue } from '@/lib/tokens'

export interface SocialChangelogBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Heading above the releases */
  title?: string
  /** Releases, newest first */
  releases?: ChangelogRelease[]
  /** Releases shown before the "show more" button */
  initialCount?: number
}

export type ChangeType = 'added' | 'improved' | 'fixed'

export interface ChangelogRelease {
  /** Version number; identifies the release */
  version: string
  /** Formatted date */
  date: string
  /** Main change of the release */
  title: string
  /** Picture or preview of the main change */
  media?: React.ReactNode
  /** Single changes, each tagged as added, improved or fixed */
  changes: { type: ChangeType; text: string }[]
}

const CHANGE_META: Record<ChangeType, { label: string; hue: Hue }> = {
  added: { label: '新增', hue: 'mint' },
  improved: { label: '优化', hue: 'sky' },
  fixed: { label: '修复', hue: 'peach' },
}

const FILTERS: { value: ChangeType | 'all'; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'added', label: CHANGE_META.added.label },
  { value: 'improved', label: CHANGE_META.improved.label },
  { value: 'fixed', label: CHANGE_META.fixed.label },
]

const DEFAULT_RELEASES: ChangelogRelease[] = [
  {
    version: '4.2',
    date: '10 月 14 日',
    title: '共享相册',
    changes: [
      { type: 'added', text: '最多 12 人一起往同一本相册里传照片' },
      { type: 'added', text: '相册可以设密码和有效期' },
      { type: 'improved', text: '千张以上的相册滚动不再掉帧' },
      { type: 'fixed', text: '实况照片导出后没有声音' },
    ],
  },
  {
    version: '4.1.2',
    date: '9 月 28 日',
    title: '搜索更快',
    changes: [
      { type: 'improved', text: '按人物搜索从 1.8 秒降到 0.3 秒' },
      { type: 'fixed', text: '时区切换后照片日期错一天' },
      { type: 'fixed', text: '删除的照片仍出现在小组件里' },
    ],
  },
  {
    version: '4.1',
    date: '9 月 10 日',
    title: '批量调色',
    changes: [
      { type: 'added', text: '一组照片套用同一套调色参数' },
      { type: 'improved', text: '导出时记住上次选的尺寸' },
    ],
  },
  {
    version: '4.0.3',
    date: '8 月 26 日',
    title: '稳定性修复',
    changes: [{ type: 'fixed', text: '备份中断后重复上传' }],
  },
]

export function SocialChangelogBlock({
  title = '更新日志',
  releases = DEFAULT_RELEASES,
  initialCount = 3,
  className,
  ...props
}: SocialChangelogBlockProps) {
  const [filter, setFilter] = React.useState<ChangeType | 'all'>('all')
  const [expanded, setExpanded] = React.useState(false)

  const matching = releases
    .map((release) => ({
      ...release,
      changes: release.changes.filter((change) => filter === 'all' || change.type === filter),
    }))
    .filter((release) => release.changes.length > 0)
  const visible = expanded ? matching : matching.slice(0, initialCount)

  return (
    <section
      data-slot="social-changelog-block"
      className={cn('mx-auto flex w-full max-w-4xl flex-col gap-6', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="m-0 font-glaze-display text-2xl font-semibold">{title}</h3>
        <SegmentedControl size="sm" options={FILTERS} value={filter} onValueChange={setFilter} aria-label="类型" />
      </div>

      <ol className="m-0 flex list-none flex-col gap-4 p-0">
        {visible.map((release) => (
          <li key={release.version} className="grid grid-cols-1 gap-x-6 gap-y-2 md:grid-cols-[8rem_1fr]">
            <div className="flex items-baseline gap-2 md:sticky md:top-6 md:flex-col md:gap-0 md:self-start md:pt-6">
              <span className="font-glaze-mono text-lg font-semibold">{release.version}</span>
              <span className="text-sm text-glaze-n600">{release.date}</span>
            </div>
            <Tile className="min-h-0 min-w-0 gap-4 p-6">
              <span className="text-lg font-semibold">{release.title}</span>
              {release.media}
              <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
                {release.changes.map((change) => (
                  <li key={change.text} className="flex items-start gap-3 text-base">
                    <HueTag hue={CHANGE_META[change.type].hue} size="xs" className="mt-0.5 shrink-0">
                      {CHANGE_META[change.type].label}
                    </HueTag>
                    {change.text}
                  </li>
                ))}
              </ul>
            </Tile>
          </li>
        ))}
      </ol>

      {matching.length > initialCount && !expanded && (
        <Button variant="secondary" className="self-center" onClick={() => setExpanded(true)}>
          更早版本
          <CaretDownIcon size={14} />
        </Button>
      )}
    </section>
  )
}
