import * as React from 'react'
import { ArrowRightIcon, ArrowUpIcon, CheckCircleIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Tile, type TileProps } from '@/components/ui/tile'
import { getSocialPlatform, SocialPlatformBadge, type SocialPlatformId } from '@/lib/social'

export interface SiteFooterBlockProps extends Omit<TileProps, 'tone' | 'size' | 'render'> {
  /** Also drawn at full width along the bottom edge */
  brand?: string
  /** Link columns of the site map */
  columns?: SiteFooterColumn[]
  /** Heading above the email field */
  newsletterTitle?: string
  /** Languages offered in the select at the bottom */
  languages?: { value: string; label: string }[]
  /** `value` of the language selected at first */
  defaultLanguage?: string
  /** Social accounts linked below the email field */
  social?: { platform: SocialPlatformId; href: string }[]
  /** Copyright, registration number and other legal lines */
  legal?: string[]
  /** Called with a valid email address */
  onSubscribe?: (email: string) => void
  /** Called with the `value` of the language picked in the select */
  onLanguageChange?: (language: string) => void
}

export interface SiteFooterColumn {
  title: string
  /** Links under the title; `badge` is a short tag after the label, such as a count */
  links: { label: string; href: string; badge?: string }[]
}

const DEFAULT_COLUMNS: SiteFooterColumn[] = [
  {
    title: '产品',
    links: [
      { label: '排班', href: '#scheduling' },
      { label: '考勤', href: '#attendance' },
      { label: '工资条', href: '#payroll', badge: '新' },
      { label: '价格', href: '#pricing' },
    ],
  },
  {
    title: '行业',
    links: [
      { label: '餐饮', href: '#food' },
      { label: '零售', href: '#retail' },
      { label: '健身', href: '#fitness' },
      { label: '酒店', href: '#hotels' },
    ],
  },
  {
    title: '支持',
    links: [
      { label: '帮助中心', href: '#help' },
      { label: '开放接口', href: '#api' },
      { label: '服务状态', href: '#status' },
      { label: '联系客服', href: '#contact' },
    ],
  },
  {
    title: '公司',
    links: [
      { label: '关于我们', href: '#about' },
      { label: '招聘', href: '#jobs', badge: '6' },
      { label: '客户故事', href: '#stories' },
    ],
  },
]

const DEFAULT_LANGUAGES = [
  { value: 'zh-Hans', label: '简体中文' },
  { value: 'zh-Hant', label: '繁體中文' },
  { value: 'en', label: 'English' },
  { value: 'ja', label: '日本語' },
]

const DEFAULT_SOCIAL: { platform: SocialPlatformId; href: string }[] = [
  { platform: 'wechat', href: '#wechat' },
  { platform: 'xiaohongshu', href: '#xiaohongshu' },
  { platform: 'bilibili', href: '#bilibili' },
  { platform: 'github', href: '#github' },
]

const DEFAULT_LEGAL = ['© 2026 班次科技', '沪 ICP 备 2024000001 号', '隐私政策', '服务条款']

export function SiteFooterBlock({
  brand = '班次',
  columns = DEFAULT_COLUMNS,
  newsletterTitle = '每月一封，讲门店用工',
  languages = DEFAULT_LANGUAGES,
  defaultLanguage = 'zh-Hans',
  social = DEFAULT_SOCIAL,
  legal = DEFAULT_LEGAL,
  onSubscribe,
  onLanguageChange,
  className,
  ...props
}: SiteFooterBlockProps) {
  const [email, setEmail] = React.useState('')
  const [state, setState] = React.useState<'idle' | 'invalid' | 'done'>('idle')
  const errorId = React.useId()

  const subscribe = (event: React.SubmitEvent) => {
    event.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setState('invalid')
      return
    }
    setState('done')
    onSubscribe?.(email)
  }

  return (
    <Tile
      render={<footer />}
      tone="ink"
      size="f"
      data-slot="site-footer-block"
      className={cn('justify-start gap-0 p-0', className)}
      {...props}
    >
      <div className="grid grid-cols-1 gap-12 px-6 pt-10 sm:px-12 sm:pt-14 lg:grid-cols-[1.2fr_2fr] lg:gap-20">
        <form noValidate onSubmit={subscribe} className="flex flex-col gap-5">
          <h2 className="m-0 font-glaze-display text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
            {newsletterTitle}
          </h2>
          {state === 'done' ? (
            <p role="status" className="m-0 flex h-12 items-center gap-2 text-base">
              <CheckCircleIcon size={20} weight="fill" className="shrink-0" />
              <span className="truncate">已订阅 {email}</span>
            </p>
          ) : (
            <div className="flex flex-col gap-2">
              {/* An underline instead of a pill: the field belongs to the footer, not to a form card */}
              <div className="flex items-center gap-2 border-b-2 border-glaze-n0/30 transition-colors focus-within:border-glaze-n0">
                <input
                  type="email"
                  aria-label="邮箱"
                  placeholder="你的邮箱"
                  autoComplete="email"
                  value={email}
                  aria-invalid={state === 'invalid'}
                  aria-describedby={state === 'invalid' ? errorId : undefined}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setState('idle')
                  }}
                  className="h-12 min-w-0 flex-1 border-0 bg-transparent text-lg text-glaze-n0 outline-none placeholder:text-glaze-n400"
                />
                <Button type="submit" size="icon" variant="dark-surface" aria-label="订阅">
                  <ArrowRightIcon className="rtl:-scale-x-100" size={18} weight="bold" />
                </Button>
              </div>
              {state === 'invalid' && (
                <span id={errorId} role="alert" className="text-sm text-glaze-coral-300">
                  邮箱格式不对
                </span>
              )}
            </div>
          )}
          <div className="mt-auto flex gap-2 pt-4">
            {social.map(({ platform, href }) => (
              <a key={platform} href={href} aria-label={getSocialPlatform(platform).label} className="glaze-focus rounded-control transition-[filter] hover:brightness-125">
                <SocialPlatformBadge platform={platform} variant="glass" />
              </a>
            ))}
          </div>
        </form>

        <nav aria-label="网站地图" className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h3 className="m-0 text-sm font-medium text-(--tile-soft)">{column.title}</h3>
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="glaze-focus inline-flex items-center gap-2 rounded-thumb py-1 text-base text-glaze-n0 no-underline decoration-2 underline-offset-4 hover:underline">
                      {link.label}
                      {link.badge && (
                        <span className="rounded-full bg-glaze-n0 px-2 text-2xs font-medium text-glaze-n900">{link.badge}</span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 px-6 text-sm text-(--tile-soft) sm:px-12">
        {legal.map((line) => (
          <span key={line}>{line}</span>
        ))}
        <div className="flex items-center gap-2 sm:ms-auto">
          <Select items={languages} defaultValue={defaultLanguage} onValueChange={(next) => next && onLanguageChange?.(next)}>
            <SelectTrigger size="sm" aria-label="语言" className="w-32 bg-glaze-n0/15 text-glaze-n0 hover:bg-glaze-n0/25 data-popup-open:bg-glaze-n0/25">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {languages.map((language) => (
                <SelectItem key={language.value} value={language.value}>
                  {language.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            size="icon"
            variant="dark-surface"
            aria-label="回到顶部"
            className="size-8"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUpIcon size={16} weight="bold" />
          </Button>
        </div>
      </div>

      {/* SVG text scales with the footer; the viewBox cuts off the lower part of the letters */}
      <svg viewBox="0 0 1000 250" aria-hidden="true" className="mt-10 block w-full">
        <text
          x="500"
          y="300"
          textAnchor="middle"
          textLength="920"
          lengthAdjust="spacing"
          className="fill-glaze-n0/12 font-glaze-display font-bold"
          fontSize="360"
        >
          {brand}
        </text>
      </svg>
    </Tile>
  )
}
