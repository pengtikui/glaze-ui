import * as React from 'react'
import { Coin, Eye, Gift, Heart, PaperPlaneTilt, ShoppingBag, Smiley, X } from '@phosphor-icons/react'
import { cn } from 'cn'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  EmojiPicker,
  EmojiPickerCategories,
  EmojiPickerList,
  EmojiPickerSearch,
} from '@/components/ui/emoji-picker'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { SCENES } from '@/lib/scenes'
import type { Hue } from '@/lib/tokens'

export interface SocialLiveRoomBlockProps extends Omit<React.ComponentProps<'section'>, 'title'> {
  title?: string
  host?: { name: string; hue: Hue; followers: string }
  /** Still or poster of the stream */
  cover?: string
  /** Video shown in place of the cover, such as a `<video>` */
  stream?: React.ReactNode
  viewers?: number
  product?: LiveProduct
  gifts?: LiveGift[]
  defaultMessages?: LiveMessage[]
  /** Messages that keep coming in, one every few seconds; an empty list turns them off */
  incoming?: LiveMessage[]
  /** Coins the viewer has at first */
  defaultCoins?: number
  onMessageSend?: (text: string) => void
  onGiftSend?: (gift: LiveGift) => void
  onProductBuy?: (product: LiveProduct) => void
}

export interface LiveMessage {
  user: string
  hue: Hue
  text: string
}

export interface LiveGift {
  id: string
  name: string
  emoji: string
  coins: number
}

export interface LiveProduct {
  name: string
  image: string
  price: string
  stock: number
}

const DEFAULT_MESSAGES: LiveMessage[] = [
  { user: '小满', hue: 'mint', text: '黄色那朵是什么花？' },
  { user: '橘子汽水', hue: 'peach', text: '瓶子好看，单卖吗' },
  { user: '阿昭', hue: 'sky', text: '上周买的开了十天还没谢' },
]

const DEFAULT_INCOMING: LiveMessage[] = [
  { user: '林间', hue: 'lilac', text: '水要多久换一次呀' },
  { user: '木子', hue: 'rose', text: '已下单，等收货' },
  { user: '晚风', hue: 'aqua', text: '主播剪枝的手法好利落' },
  { user: '小鹿', hue: 'lemon', text: '北方能发吗' },
  { user: '一颗糖', hue: 'coral', text: '想看搭配尤加利叶' },
]

const DEFAULT_GIFTS: LiveGift[] = [
  { id: 'rose', name: '玫瑰', emoji: '🌹', coins: 1 },
  { id: 'coffee', name: '咖啡', emoji: '☕️', coins: 9 },
  { id: 'cake', name: '蛋糕', emoji: '🍰', coins: 28 },
  { id: 'balloon', name: '气球', emoji: '🎈', coins: 52 },
  { id: 'rocket', name: '火箭', emoji: '🚀', coins: 188 },
  { id: 'crown', name: '皇冠', emoji: '👑', coins: 520 },
]

const DEFAULT_PRODUCT: LiveProduct = { name: '夏日花束配蓝瓶', image: SCENES.flowers, price: '¥128', stock: 24 }

const HEARTS = ['❤️', '🧡', '💛', '💜']

export function SocialLiveRoomBlock({
  title = '一瓶花怎么插才不散',
  host = { name: '木棉花店', hue: 'rose', followers: '3.2 万粉丝' },
  cover = SCENES.flowers,
  stream,
  viewers = 2816,
  product = DEFAULT_PRODUCT,
  gifts = DEFAULT_GIFTS,
  defaultMessages = DEFAULT_MESSAGES,
  incoming = DEFAULT_INCOMING,
  defaultCoins = 300,
  onMessageSend,
  onGiftSend,
  onProductBuy,
  className,
  ...props
}: SocialLiveRoomBlockProps) {
  const chatRef = React.useRef<HTMLDivElement>(null)
  const key = React.useRef(0)
  const reducedMotion = useReducedMotion()
  const [messages, setMessages] = React.useState(() => defaultMessages.map((message) => ({ ...message, key: key.current++ })))
  const [draft, setDraft] = React.useState('')
  const [following, setFollowing] = React.useState(false)
  const [likes, setLikes] = React.useState(12840)
  const [floats, setFloats] = React.useState<{ key: number; emoji: string; drift: number }[]>([])
  const [banner, setBanner] = React.useState<{ gift: LiveGift; count: number; key: number } | null>(null)
  const [coins, setCoins] = React.useState(defaultCoins)
  const [pinned, setPinned] = React.useState(true)
  const [stock, setStock] = React.useState(product.stock)

  const push = React.useCallback((message: LiveMessage) => {
    const id = key.current++
    setMessages((current) => [...current.slice(-29), { ...message, key: id }])
  }, [])

  React.useEffect(() => {
    if (!incoming.length) return
    let index = 0
    const timer = window.setInterval(() => push(incoming[index++ % incoming.length]!), 3600)
    return () => window.clearInterval(timer)
  }, [incoming, push])

  // Follows new messages, unless the viewer has scrolled up to read
  React.useEffect(() => {
    const chat = chatRef.current
    if (chat && chat.scrollHeight - chat.scrollTop - chat.clientHeight < 120) chat.scrollTop = chat.scrollHeight
  }, [messages])

  React.useEffect(() => {
    if (!banner) return
    const timer = window.setTimeout(() => setBanner(null), 2600)
    return () => window.clearTimeout(timer)
  }, [banner])

  const react = (emoji: string) => {
    if (reducedMotion) return
    const id = key.current++
    setFloats((current) => [...current.slice(-14), { key: id, emoji, drift: ((id * 37) % 60) - 30 }])
  }
  const send = (event: React.FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return
    push({ user: '我', hue: 'accent', text })
    onMessageSend?.(text)
    setDraft('')
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }
  const give = (gift: LiveGift) => {
    setCoins((current) => current - gift.coins)
    setBanner((current) => ({ gift, count: current?.gift.id === gift.id ? current.count + 1 : 1, key: key.current++ }))
    react(gift.emoji)
    onGiftSend?.(gift)
  }

  return (
    <section
      data-slot="social-live-room-block"
      className={cn('glaze-accent-rose glaze-on-dark overflow-hidden rounded-tile bg-glaze-ink text-glaze-n0', className)}
      {...props}
    >
      <div className="relative flex h-160 flex-col justify-between overflow-hidden lg:h-170">
        {stream ?? <img src={cover} alt="" className="absolute inset-0 size-full object-cover" />}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b from-glaze-ink/70 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-glaze-ink/90 to-transparent" />

        <header className="relative flex items-center gap-3 p-4 sm:p-6">
          <Avatar hue={host.hue} size="lg" className="ring-2 ring-glaze-accent-500">
            <AvatarFallback>{host.name.slice(0, 1)}</AvatarFallback>
          </Avatar>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-base font-semibold">{host.name}</span>
            <span className="truncate text-xs text-glaze-n0/80">{host.followers}</span>
          </span>
          <Button
            size="sm"
            variant={following ? 'dark-surface' : 'secondary'}
            aria-pressed={following}
            onClick={() => setFollowing(!following)}
          >
            {following ? '已关注' : '关注'}
          </Button>
          <span className="ml-auto flex items-center gap-1.5 rounded-full bg-glaze-ink/60 px-3 py-1.5 text-sm font-medium tabular-nums">
            <Eye size={16} weight="fill" aria-label="观看人数" />
            {viewers.toLocaleString('en-US')}
          </span>
        </header>

        <div className="relative flex flex-col gap-4 p-4 sm:p-6">
          <AnimatePresence>
            {banner && (
              <motion.div
                key={banner.gift.id}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                role="status"
                className="flex w-fit items-center gap-3 rounded-full bg-glaze-rose-500 py-1.5 pr-5 pl-3 text-glaze-on-accent"
              >
                <span className="text-3xl">{banner.gift.emoji}</span>
                <span className="text-sm font-medium">送出{banner.gift.name}</span>
                <span className="font-glaze-display text-3xl font-bold tabular-nums">×{banner.count}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-end justify-between gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-3 sm:max-w-96">
              <h3 className="m-0 text-2xl font-semibold tracking-tight text-balance">{title}</h3>
              <div
                ref={chatRef}
                role="log"
                aria-label="聊天"
                tabIndex={0}
                className="flex h-44 flex-col gap-1.5 overflow-y-auto pt-8 mask-t-from-75% outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-glaze-accent-300 sm:h-56"
              >
                {messages.map((message) => (
                  <span
                    key={message.key}
                    className="w-fit max-w-full rounded-inner bg-glaze-ink/55 px-3 py-1.5 text-sm wrap-anywhere"
                  >
                    <span className="mr-2 font-medium" style={{ color: `var(--glaze-${message.hue}-300)` }}>
                      {message.user}
                    </span>
                    {message.text}
                  </span>
                ))}
              </div>
            </div>

            {pinned && (
              <div className="relative flex w-32 shrink-0 flex-col gap-2 rounded-overlay bg-glaze-n0 p-2 text-glaze-n900 sm:w-44">
                <img src={product.image} alt="" className="aspect-square w-full rounded-control object-cover" />
                <button
                  type="button"
                  aria-label="收起商品"
                  onClick={() => setPinned(false)}
                  className="glaze-hit-area absolute top-3 right-3 flex size-6 cursor-pointer items-center justify-center rounded-full bg-glaze-ink/60 text-glaze-n0 outline-none [--glaze-hit-size:32px] focus-visible:ring-2 focus-visible:ring-glaze-accent-500"
                >
                  <X size={12} weight="bold" />
                </button>
                <span className="px-1 text-sm font-medium">{product.name}</span>
                <span className="flex items-baseline justify-between px-1">
                  <span className="text-lg font-semibold text-glaze-rose-700">{product.price}</span>
                  <span className="text-xs text-glaze-n600 tabular-nums">剩 {stock}</span>
                </span>
                <Button
                  size="sm"
                  disabled={stock === 0}
                  onClick={() => {
                    setStock(stock - 1)
                    react('🛍️')
                    onProductBuy?.(product)
                  }}
                >
                  {stock === 0 ? '售罄' : '购买'}
                </Button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <form onSubmit={send} className="flex h-11 min-w-0 flex-1 items-center rounded-full bg-glaze-n0/20 pr-1 pl-4">
              <input
                aria-label="发消息"
                placeholder="说点什么"
                maxLength={60}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                className="min-w-0 flex-1 bg-transparent text-sm text-glaze-n0 outline-none placeholder:text-glaze-n0/70"
              />
              <Popover>
                <PopoverTrigger
                  render={
                    <Button type="button" size="icon" variant="ghost" aria-label="表情" className="size-9 text-glaze-n0 hover:bg-glaze-n0/15 hover:text-glaze-n0">
                      <Smiley size={20} />
                    </Button>
                  }
                />
                <PopoverContent side="top" align="end" className="w-auto p-0">
                  <EmojiPicker onEmojiSelect={(emoji) => setDraft((current) => current + emoji)}>
                    <EmojiPickerSearch />
                    <EmojiPickerCategories />
                    <EmojiPickerList />
                  </EmojiPicker>
                </PopoverContent>
              </Popover>
              <Button type="submit" size="icon" variant="secondary" aria-label="发送" disabled={!draft.trim()} className="size-9">
                <PaperPlaneTilt size={18} weight="fill" />
              </Button>
            </form>
            {!pinned && (
              <Button size="icon" variant="dark-surface" aria-label="查看商品" className="size-11" onClick={() => setPinned(true)}>
                <ShoppingBag size={20} weight="fill" />
              </Button>
            )}
            <div className="relative">
              <div className="pointer-events-none absolute bottom-full left-1/2" aria-hidden>
                {floats.map((item) => (
                  <motion.span
                    key={item.key}
                    initial={{ opacity: 1, y: 0, x: '-50%', scale: 0.6 }}
                    animate={{ opacity: 0, y: -260, x: `calc(-50% + ${item.drift}px)`, scale: 1.3 }}
                    transition={{ duration: 2.2, ease: 'easeOut' }}
                    onAnimationComplete={() => setFloats((current) => current.filter((other) => other.key !== item.key))}
                    className="absolute bottom-0 text-3xl"
                  >
                    {item.emoji}
                  </motion.span>
                ))}
              </div>
              <Button
                variant="dark-surface"
                aria-label="点赞"
                className="h-11 px-4 tabular-nums"
                onClick={() => {
                  setLikes(likes + 1)
                  react(HEARTS[likes % HEARTS.length]!)
                }}
              >
                <Heart size={20} weight="fill" className="text-glaze-accent-500" />
                <span className="hidden sm:inline">{likes.toLocaleString('en-US')}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 px-4 py-3 sm:px-6">
        <span className="hidden items-center gap-2 text-sm font-medium sm:flex">
          <Gift size={20} weight="fill" className="text-glaze-accent-500" />
          礼物
        </span>
        <div className="flex min-w-0 flex-1 gap-1 overflow-x-auto [scrollbar-width:none]">
          {gifts.map((gift) => (
            <button
              key={gift.id}
              type="button"
              disabled={coins < gift.coins}
              onClick={() => give(gift)}
              className="flex w-20 shrink-0 cursor-pointer flex-col items-center gap-0.5 rounded-inner py-2 outline-none hover:bg-glaze-n0/10 focus-visible:ring-2 focus-visible:ring-glaze-accent-300 focus-visible:ring-inset disabled:cursor-default disabled:opacity-35"
            >
              <span className="text-2xl" aria-hidden>
                {gift.emoji}
              </span>
              <span className="text-xs">{gift.name}</span>
              <span className="text-xs text-glaze-n0/65 tabular-nums">{gift.coins}</span>
            </button>
          ))}
        </div>
        <span className="flex shrink-0 items-center gap-1.5 text-sm font-medium tabular-nums">
          <Coin size={20} weight="fill" className="text-glaze-lemon-500" aria-label="余额" />
          {coins}
        </span>
      </div>
    </section>
  )
}
