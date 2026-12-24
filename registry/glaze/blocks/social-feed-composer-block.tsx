import * as React from 'react'
import { GlobeIcon, LockSimpleIcon, PaperPlaneTiltIcon, SmileyIcon, UsersIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { LeaderboardCard } from '@/components/cards/leaderboard-card'
import { SocialCommunityInviteCard } from '@/components/cards/social-community-invite-card'
import { SocialPostHighlightCard } from '@/components/cards/social-post-highlight-card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  EmojiPicker,
  EmojiPickerCategories,
  EmojiPickerList,
  EmojiPickerSearch,
} from '@/components/ui/emoji-picker'
import { HueTag } from '@/components/ui/hue-tag'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { useToast } from '@/components/ui/toast'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { SocialPlatformId } from '@/lib/social'
import type { Hue, TileTone } from '@/lib/tokens'

export interface SocialFeedComposerBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Block title */
  title?: string
  /** Block subtitle (shows the post count when omitted) */
  subtitle?: string
  /** Feed posts, newest first; pass it together with onPostsChange to control the list */
  posts?: FeedPostItem[]
  /** Feed posts the block starts with when it manages the list itself */
  defaultPosts?: FeedPostItem[]
  /** Called with the next list when a post is published */
  onPostsChange?: (posts: FeedPostItem[], eventDetails: SocialFeedComposerBlockChangeEventDetails) => void
  /** Topics offered in the composer and as feed filters */
  topics?: FeedTopicOption[]
  /** Active creators leaderboard on the right */
  leaderboard?: FeedLeaderboardEntry[]
  /** Community invite card config on the right */
  community?: FeedCommunityConfig
  /** Author of the posts written in the composer */
  currentUser?: { name: string; handle: string; initials: string; hue: Hue }
  /** Called with the new post after it is published */
  onPublish?: (post: FeedPostItem) => void
  /** Called with the post and the next state when its like button is pressed */
  onLikeChange?: (post: FeedPostItem, liked: boolean) => void
  /** Called with the next state when the join button of the community card is pressed */
  onJoinChange?: (joined: boolean) => void
}

export type SocialFeedComposerBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'keyboard'>

export type FeedVisibility = 'public' | 'followers' | 'private'

export interface FeedTopicOption {
  /** Topic ID */
  id: string
  /** Topic label */
  label: string
  /** Tag color */
  hue: Hue
}

export interface FeedPostItem {
  /** Unique post ID */
  id: string
  /** Platform ID */
  platform: SocialPlatformId
  /** Author name */
  author: string
  /** Author handle */
  handle: string
  /** Published time text */
  timestamp: string
  /** Post body */
  content: string
  /** Topic ID it belongs to */
  topicId: string
  /** Visibility */
  visibility: FeedVisibility
  /** Whether pinned */
  pinned?: boolean
  /** Like count */
  likes: number
  /** Comment count text */
  replies: string
  /** Repost count text */
  reposts: string
  /** View count text */
  views?: string
  /** Card tone */
  tone?: TileTone
}

export interface FeedLeaderboardEntry {
  /** Creator name */
  name: string
  /** Avatar initials */
  initials: string
  /** Avatar hue */
  hue: Hue
  /** Points or engagement count */
  score: string
  /** Secondary text */
  sub?: string
}

export interface FeedCommunityConfig {
  /** Community platform */
  platform: SocialPlatformId
  /** Community name */
  communityName: string
  /** Community details */
  subtitle?: string
  /** Online count text */
  onlineCount: string
  /** Total member count text */
  memberCount: string
  /** Avatars of active members; the card shows sample avatars when omitted */
  members?: { label: string; hue: Hue; src?: string }[]
  /** Invite link opened when the visitor joins */
  inviteUrl?: string
}

const DEFAULT_TOPICS: FeedTopicOption[] = [
  { id: 'design', label: '#设计系统', hue: 'periwinkle' },
  { id: 'product', label: '#产品复盘', hue: 'sky' },
  { id: 'indie', label: '#独立开发', hue: 'mint' },
  { id: 'ai', label: '#AI工作流', hue: 'lilac' },
  { id: 'weekly', label: '#周报打卡', hue: 'peach' },
]

const DEFAULT_POSTS: FeedPostItem[] = [
  {
    id: 'post-1',
    platform: 'jike',
    author: '林知夏',
    handle: '@zhixia',
    timestamp: '18 分钟前',
    content:
      '把团队的表单校验和空状态收进同一套规范后，新页面的评审返工率直接降了一半。少写说明文字，把状态放在控件本身上，效果比预期还好。',
    topicId: 'design',
    visibility: 'public',
    pinned: true,
    likes: 186,
    replies: '34',
    reposts: '29',
    views: '4.2K',
    tone: 'white',
  },
  {
    id: 'post-2',
    platform: 'x',
    author: '周明哲',
    handle: '@mingzhe_dev',
    timestamp: '2 小时前',
    content:
      '新版本把定时账单导出改成异步队列后，高峰期接口 P95 延迟从 1.8s 降到了 210ms。小团队做稳定性，先把慢查询和同步 I/O 清干净最值。',
    topicId: 'indie',
    visibility: 'public',
    pinned: false,
    likes: 94,
    replies: '19',
    reposts: '15',
    views: '2.1K',
    tone: 'white',
  },
  {
    id: 'post-3',
    platform: 'xiaohongshu',
    author: '许清禾',
    handle: '@qinghe_pm',
    timestamp: '昨天',
    content:
      '本周用户访谈最大的收获：高频用户在全局搜索里根本不记菜单层级，他们只搜工单号、客户名或者最近改过的文档标题。',
    topicId: 'product',
    visibility: 'followers',
    pinned: false,
    likes: 128,
    replies: '26',
    reposts: '11',
    views: '3.6K',
    tone: 'sky',
  },
]

const DEFAULT_LEADERBOARD: FeedLeaderboardEntry[] = [
  { name: '林知夏', initials: '林', hue: 'periwinkle', score: '2,480', sub: '14 篇精选' },
  { name: '周明哲', initials: '周', hue: 'aqua', score: '1,920', sub: '11 篇精选' },
  { name: '许清禾', initials: '许', hue: 'rose', score: '1,640', sub: '9 篇精选' },
  { name: '陆远', initials: '陆', hue: 'mint', score: '1,290', sub: '8 篇精选' },
]

const DEFAULT_COMMUNITY: FeedCommunityConfig = {
  platform: 'discord',
  communityName: '产品与设计建造者',
  subtitle: '每周四晚作品互评',
  onlineCount: '412 在线',
  memberCount: '14.6K 成员',
}

const DEFAULT_USER = {
  name: '陈思远',
  handle: '@siyuan',
  initials: '陈',
  hue: 'sky' as Hue,
}

const VISIBILITY_LABELS: Record<FeedVisibility, string> = {
  public: '公开可见',
  followers: '仅关注者',
  private: '仅自己',
}

export function SocialFeedComposerBlock({
  title = '社区动态',
  subtitle,
  posts: postsProp,
  defaultPosts = DEFAULT_POSTS,
  topics = DEFAULT_TOPICS,
  leaderboard = DEFAULT_LEADERBOARD,
  community = DEFAULT_COMMUNITY,
  currentUser = DEFAULT_USER,
  onPostsChange,
  onPublish,
  onLikeChange,
  onJoinChange,
  className,
  ...props
}: SocialFeedComposerBlockProps) {
  const toast = useToast()
  const [posts, setPosts] = useControllableState<FeedPostItem[], SocialFeedComposerBlockChangeEventDetails>(
    postsProp,
    defaultPosts,
    onPostsChange,
  )
  const [draft, setDraft] = React.useState('')
  const draftRef = React.useRef<HTMLTextAreaElement>(null)
  const [emojiOpen, setEmojiOpen] = React.useState(false)
  const [selectedTopicId, setSelectedTopicId] = React.useState(topics[0]?.id ?? 'design')
  const [visibility, setVisibility] = React.useState<FeedVisibility>('public')
  const [filterTopicId, setFilterTopicId] = React.useState<string>('all')

  const topicMap = React.useMemo(
    () => new Map(topics.map((t) => [t.id, t])),
    [topics],
  )

  const filteredPosts = React.useMemo(
    () =>
      filterTopicId === 'all'
        ? posts
        : posts.filter((post) => post.topicId === filterTopicId),
    [posts, filterTopicId],
  )

  const handlePublish = (event: React.SyntheticEvent) => {
    const content = draft.trim()
    if (!content) {
      toast({ title: '请先输入动态内容', status: 'warning' })
      return
    }
    const topic = topicMap.get(selectedTopicId)
    const nextPost: FeedPostItem = {
      id: `post-${Date.now()}`,
      platform: 'jike',
      author: currentUser.name,
      handle: currentUser.handle,
      timestamp: '刚刚',
      content: topic ? `${topic.label} ${content}` : content,
      topicId: selectedTopicId,
      visibility,
      pinned: false,
      likes: 0,
      replies: '0',
      reposts: '0',
      views: '1',
      tone: 'white',
    }
    const eventDetails = createChangeEventDetails(event.type === 'keydown' ? 'keyboard' : 'item-press', event)
    if (!setPosts([nextPost, ...posts], eventDetails)) return
    setDraft('')
    setFilterTopicId('all')
    onPublish?.(nextPost)
    toast({
      title: '动态已发布',
      description: `${topic?.label ?? '全部话题'} · ${VISIBILITY_LABELS[visibility]}`,
      status: 'normal',
    })
  }

  const resolvedSubtitle = subtitle ?? `${posts.length} 条动态 · ${community.onlineCount}`

  return (
    <section
      data-slot="social-feed-composer-block"
      className={cn('flex w-full flex-col gap-5', className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="m-0 font-glaze-display text-xl leading-7 font-semibold tracking-tight text-glaze-n900">
            {title}
          </h2>
          <p className="mt-0.5 mb-0 text-sm text-glaze-n600">{resolvedSubtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilterTopicId('all')}
            className="cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
          >
            <HueTag hue="periwinkle" tone={filterTopicId === 'all' ? 'solid' : 'neutral'} size="sm">
              全部
            </HueTag>
          </button>
          {topics.map((topic) => (
            <button
              key={topic.id}
              type="button"
              onClick={() => setFilterTopicId(topic.id)}
              className="cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
            >
              <HueTag
                hue={topic.hue}
                tone={filterTopicId === topic.id ? 'solid' : 'soft'}
                size="sm"
              >
                {topic.label}
              </HueTag>
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-8">
          <Tile tone="white" className="min-h-0 gap-4 p-5">
            <div className="flex items-start gap-3">
              <Avatar hue={currentUser.hue} size="md">
                <AvatarFallback>{currentUser.initials}</AvatarFallback>
              </Avatar>
              <div className="min-w-0 flex-1">
                <Textarea
                  ref={draftRef}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                      e.preventDefault()
                      handlePublish(e)
                    }
                  }}
                  placeholder="分享今天的进展、复盘或灵感…"
                  aria-label="发布新动态"
                  className="min-h-24"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {topics.map((topic) => {
                const selected = selectedTopicId === topic.id
                return (
                  <button
                    key={topic.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setSelectedTopicId(topic.id)}
                    className="cursor-pointer rounded-full outline-none focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                  >
                    <HueTag hue={topic.hue} tone={selected ? 'solid' : 'soft'} size="sm">
                      {topic.label}
                    </HueTag>
                  </button>
                )
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Popover open={emojiOpen} onOpenChange={setEmojiOpen}>
                  <PopoverTrigger
                    render={<Button size="icon" variant="ghost" aria-label="插入表情" className="size-8" />}
                  >
                    <SmileyIcon size={18} />
                  </PopoverTrigger>
                  <PopoverContent align="start" finalFocus={draftRef} className="w-auto gap-0 p-0">
                    <EmojiPicker
                      autoFocusSearch
                      onEmojiSelect={(emoji) => {
                        const caret = draftRef.current?.selectionStart ?? draft.length
                        setDraft(draft.slice(0, caret) + emoji + draft.slice(caret))
                        setEmojiOpen(false)
                      }}
                    >
                      <EmojiPickerSearch />
                      <EmojiPickerCategories />
                      <EmojiPickerList />
                    </EmojiPicker>
                  </PopoverContent>
                </Popover>
                <SegmentedControl
                  aria-label="选择可见范围"
                  size="sm"
                  value={visibility}
                  onValueChange={setVisibility}
                  options={[
                    { value: 'public', label: '公开', icon: <GlobeIcon size={13} weight="bold" /> },
                    { value: 'followers', label: '关注者', icon: <UsersIcon size={13} weight="bold" /> },
                    { value: 'private', label: '仅自己', icon: <LockSimpleIcon size={13} weight="bold" /> },
                  ]}
                />
              </div>

              <div className="flex items-center gap-3">
                <span className="font-glaze-mono text-xs text-glaze-n600 tabular-nums">
                  {draft.length} / 280
                </span>
                <Button size="sm" onClick={handlePublish} disabled={draft.trim().length === 0}>
                  <PaperPlaneTiltIcon size={14} weight="bold" />
                  <span>发布动态</span>
                </Button>
              </div>
            </div>
          </Tile>

          <div className="flex flex-col gap-4">
            {filteredPosts.map((post) => {
              const topic = topicMap.get(post.topicId)
              return (
                <div key={post.id} className="flex flex-col gap-1.5">
                  <SocialPostHighlightCard
                    size="f"
                    tone={post.tone ?? 'white'}
                    platform={post.platform}
                    author={post.author}
                    handle={post.handle}
                    timestamp={
                      topic
                        ? `${post.timestamp} · ${topic.label} · ${VISIBILITY_LABELS[post.visibility]}`
                        : `${post.timestamp} · ${VISIBILITY_LABELS[post.visibility]}`
                    }
                    content={post.content}
                    pinned={post.pinned}
                    likes={post.likes}
                    replies={post.replies}
                    reposts={post.reposts}
                    views={post.views}
                    onLikeChange={(liked) => {
                      if (liked) {
                        toast({ title: `已赞 ${post.author} 的动态`, status: 'info' })
                      }
                      onLikeChange?.(post, liked)
                    }}
                    className="min-h-0"
                  />
                </div>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-4">
          <LeaderboardCard
            title="本周活跃创作者"
            entries={leaderboard}
            tone="white"
            size="t"
            className="min-h-0"
          />

          <SocialCommunityInviteCard
            platform={community.platform}
            communityName={community.communityName}
            subtitle={community.subtitle}
            onlineCount={community.onlineCount}
            memberCount={community.memberCount}
            members={community.members}
            inviteUrl={community.inviteUrl}
            tone="periwinkle"
            size="s"
            onJoinChange={(joined) => {
              toast({
                title: joined
                  ? `已加入「${community.communityName}」`
                  : `已退出「${community.communityName}」`,
                status: joined ? 'normal' : 'info',
              })
              onJoinChange?.(joined)
            }}
          />
        </div>
      </div>
    </section>
  )
}
