import * as React from 'react'
import { ThumbsUpIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Rating } from '@/components/ui/rating'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Tile } from '@/components/ui/tile'
import { createChangeEventDetails, useControllableState, type ChangeEventDetails } from '@/lib/controllable'
import type { Hue } from '@/lib/tokens'

export type CommerceProductReviewsBlockChangeEventDetails = ChangeEventDetails<'item-press' | 'none'>

export interface CommerceProductReviewsBlockProps
  extends Omit<React.ComponentProps<'section'>, 'title' | 'onSelect' | 'onSubmit' | 'onChange'> {
  /** Heading of the score summary */
  title?: string
  /** Average score out of 5 */
  average?: number
  /** Number of reviews per star, from five stars down to one */
  distribution?: [number, number, number, number, number]
  /** Reviews in the list; pass it together with onReviewsChange to control the list */
  reviews?: ProductReview[]
  /** Reviews the block starts with when it manages the list itself */
  defaultReviews?: ProductReview[]
  /** Called with the next list when a review is posted */
  onReviewsChange?: (reviews: ProductReview[], eventDetails: CommerceProductReviewsBlockChangeEventDetails) => void
  /** Ids of the reviews marked as helpful; pass it together with onHelpfulIdsChange to control them */
  helpfulIds?: string[]
  /** Ids of the reviews marked as helpful at the start */
  defaultHelpfulIds?: string[]
  /** Called with the next ids when a review is marked as helpful or unmarked */
  onHelpfulIdsChange?: (ids: string[], eventDetails: CommerceProductReviewsBlockChangeEventDetails) => void
  /** Name shown on a review written here */
  currentUser?: string
  /** Called when a new review is posted */
  onReviewCreate?: (review: { rating: number; content: string }) => void
  /** Called when a review is marked as helpful or unmarked */
  onHelpfulChange?: (id: string, helpful: boolean) => void
}

export interface ProductReview {
  id: string
  author: string
  /** Avatar color */
  hue: Hue
  /** Stars given, 1 to 5 */
  rating: number
  /** Variant the reviewer bought */
  variant: string
  /** Formatted date */
  date: string
  content: string
  /** Number of people who found it helpful */
  helpful: number
}

const SORT_OPTIONS = [
  { value: 'helpful', label: '最有用' },
  { value: 'high', label: '评分从高到低' },
  { value: 'low', label: '评分从低到高' },
]

const DEFAULT_HELPFUL_IDS: string[] = []

const DEFAULT_REVIEWS: ProductReview[] = [
  {
    id: 'r1',
    author: '沈嘉宁',
    hue: 'sky',
    rating: 5,
    variant: '雾蓝 · 20L',
    date: '10 月 12 日',
    content: '背了三周，下雨天电脑没湿过。侧袋放得下 750ml 的水杯，地铁上掏手机也方便。',
    helpful: 86,
  },
  {
    id: 'r2',
    author: 'Marcus',
    hue: 'peach',
    rating: 4,
    variant: '陶土 · 16L',
    date: '10 月 8 日',
    content: '颜色比图片深一点，做工没话说。16L 装完电脑和饭盒就满了，常带东西的话选大一号。',
    helpful: 41,
  },
  {
    id: 'r3',
    author: '罗亦舟',
    hue: 'mint',
    rating: 2,
    variant: '苔绿 · 26L',
    date: '9 月 27 日',
    content: '胸扣用了十天就松了，客服同意换新，但来回等了一周。',
    helpful: 23,
  },
]

export function CommerceProductReviewsBlock({
  title = '评价',
  average = 4.7,
  distribution = [942, 226, 71, 28, 19],
  reviews: reviewsProp,
  defaultReviews = DEFAULT_REVIEWS,
  onReviewsChange,
  helpfulIds,
  defaultHelpfulIds = DEFAULT_HELPFUL_IDS,
  onHelpfulIdsChange,
  currentUser = '我',
  onReviewCreate,
  onHelpfulChange,
  className,
  ...props
}: CommerceProductReviewsBlockProps) {
  const [items, setItems] = useControllableState<ProductReview[], CommerceProductReviewsBlockChangeEventDetails>(
    reviewsProp,
    defaultReviews,
    onReviewsChange,
  )
  const [star, setStar] = React.useState<number | null>(null)
  const [sort, setSort] = React.useState('helpful')
  const [helpful, setHelpful] = useControllableState<string[], CommerceProductReviewsBlockChangeEventDetails>(
    helpfulIds,
    defaultHelpfulIds,
    onHelpfulIdsChange,
  )
  const [open, setOpen] = React.useState(false)
  const [draftRating, setDraftRating] = React.useState(5)
  const [draft, setDraft] = React.useState('')

  const total = distribution.reduce((sum, count) => sum + count, 0)
  const visible = items
    .filter((review) => star === null || review.rating === star)
    .sort((a, b) =>
      sort === 'helpful' ? b.helpful - a.helpful : sort === 'high' ? b.rating - a.rating : a.rating - b.rating,
    )

  const submit = (event: React.MouseEvent) => {
    const content = draft.trim()
    if (!content) return
    const posted = setItems(
      [
        {
          id: `new-${items.length}`,
          author: currentUser,
          hue: 'accent',
          rating: draftRating,
          variant: '',
          date: '刚刚',
          content,
          helpful: 0,
        },
        ...items,
      ],
      createChangeEventDetails('item-press', event),
    )
    if (!posted) return
    onReviewCreate?.({ rating: draftRating, content })
    setDraft('')
    setStar(null)
    setOpen(false)
  }

  return (
    <section
      data-slot="commerce-product-reviews-block"
      className={cn('grid grid-cols-1 items-start gap-4 lg:grid-cols-3', className)}
      {...props}
    >
      <Tile className="min-w-0 gap-5 p-6">
        <h3 className="m-0 text-lg font-semibold">{title}</h3>
        <div className="flex items-center gap-4">
          <span className="font-glaze-display text-5xl font-semibold tracking-tight">{average.toFixed(1)}</span>
          <div className="flex flex-col gap-1">
            <Rating value={average} allowHalf readOnly size="sm" />
            <span className="text-sm text-glaze-n600">{total.toLocaleString('en-US')} 条</span>
          </div>
        </div>

        <div className="flex flex-col">
          {distribution.map((count, index) => {
            const value = 5 - index
            const share = Math.round((count / total) * 100)
            return (
              <button
                key={value}
                type="button"
                aria-pressed={star === value}
                onClick={() => setStar(star === value ? null : value)}
                className={cn(
                  'glaze-hit-area -mx-2 flex h-8 cursor-pointer items-center gap-3 rounded-full px-2 text-sm text-glaze-n600 outline-none transition-opacity hover:bg-glaze-n25 focus-visible:ring-2 focus-visible:ring-glaze-accent-500',
                  star !== null && star !== value && 'opacity-45',
                )}
              >
                <span className="w-8 shrink-0 text-left whitespace-nowrap">{value} 星</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-glaze-n50">
                  <span className="block h-full rounded-full bg-glaze-lemon-500" style={{ width: `${share}%` }} />
                </span>
                <span className="w-9 shrink-0 text-right tabular-nums">{share}%</span>
              </button>
            )
          })}
        </div>

        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger render={<Button variant="secondary">写评价</Button>} />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>写评价</DialogTitle>
            </DialogHeader>
            <div className="flex flex-col gap-4">
              <Rating value={draftRating} onValueChange={(value) => setDraftRating(value || 1)} size="lg" />
              <Textarea
                aria-label="评价内容"
                rows={4}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
              />
            </div>
            <DialogFooter>
              <DialogClose render={<Button variant="secondary">取消</Button>} />
              <Button disabled={!draft.trim()} onClick={submit}>
                发布
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Tile>

      <Tile className="min-w-0 gap-2 p-6 lg:col-span-2">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-glaze-n600">{star ? `${star} 星评价` : '全部评价'}</span>
          <Select items={SORT_OPTIONS} value={sort} onValueChange={(value) => setSort(value ?? 'helpful')}>
            <SelectTrigger size="sm" className="w-36" aria-label="排序">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <ul className="m-0 flex list-none flex-col divide-y divide-glaze-n50 p-0">
          {visible.map((review) => {
            const marked = helpful.includes(review.id)
            return (
              <li key={review.id} className="flex flex-col gap-3 py-5 last:pb-0">
                <div className="flex items-center gap-3">
                  <Avatar hue={review.hue}>
                    <AvatarFallback>{review.author.slice(0, 1)}</AvatarFallback>
                  </Avatar>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-sm font-semibold">{review.author}</span>
                    <span className="truncate text-xs text-glaze-n600">
                      {[review.date, review.variant].filter(Boolean).join(' · ')}
                    </span>
                  </div>
                  <Rating value={review.rating} readOnly size="sm" />
                </div>
                <p className="m-0 text-sm leading-relaxed text-glaze-n700">{review.content}</p>
                <Button
                  size="sm"
                  variant={marked ? 'soft' : 'ghost'}
                  aria-pressed={marked}
                  className="-ml-3 self-start"
                  onClick={(event) => {
                    const next = marked ? helpful.filter((id) => id !== review.id) : [...helpful, review.id]
                    if (setHelpful(next, createChangeEventDetails('item-press', event))) {
                      onHelpfulChange?.(review.id, !marked)
                    }
                  }}
                >
                  <ThumbsUpIcon size={14} weight={marked ? 'fill' : 'regular'} />
                  有用 {review.helpful + (marked ? 1 : 0)}
                </Button>
              </li>
            )
          })}
          {visible.length === 0 && (
            <li className="grid h-40 place-items-center text-sm text-glaze-n600">还没有这个评分的评价</li>
          )}
        </ul>
      </Tile>
    </section>
  )
}
