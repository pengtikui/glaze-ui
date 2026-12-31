import * as React from 'react'
import { ArrowRightIcon, ListIcon } from '@phosphor-icons/react'
import { cn } from 'cn'
import BackpackIcon from 'kubai-icons-react/icons/backpack'
import CampStoveIcon from 'kubai-icons-react/icons/camp-stove'
import CanoeIcon from 'kubai-icons-react/icons/canoe'
import FlashlightIcon from 'kubai-icons-react/icons/flashlight'
import HikingBootIcon from 'kubai-icons-react/icons/hiking-boot'
import TentIcon from 'kubai-icons-react/icons/tent'
import { Button } from '@/components/ui/button'
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { FeatureIcon } from '@/components/ui/feature-icon'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from '@/components/ui/navigation-menu'
import { ThemeToggle } from '@/components/ui/theme-toggle'
import { Tile, type TileProps } from '@/components/ui/tile'
import { SCENES } from '@/lib/scenes'
import type { Hue } from '@/lib/tokens'

export interface SiteHeaderBlockProps extends Omit<TileProps, 'title' | 'size' | 'render'> {
  /** Brand name in the top-left corner */
  brand?: string
  /** Top-level menu; an entry with `links` opens a panel */
  menu?: SiteHeaderMenu[]
  /** Headline; each string is a line of its own */
  title?: string[]
  /** Sentence under the headline */
  description?: string
  /** Main call to action */
  action?: { label: string; href: string }
  /** Second call to action, shown as a text button */
  secondaryAction?: { label: string; href: string }
  /** Large picture that runs off the right edge */
  picture?: { src: string; alt: string }
  /** Facts along the bottom of the hero */
  facts?: { value: string; label: string }[]
  /** Called when the sign-in button is pressed, in the header or in the mobile drawer */
  onSignIn?: () => void
}

export interface SiteHeaderMenu {
  /** Text of the menu entry; also its key, so keep it unique */
  label: string
  /** Link of an entry without a panel */
  href?: string
  /** Links inside the panel, each with a Kubai icon and a line of detail */
  links?: { label: string; meta: string; href: string; icon: React.ReactNode; hue: Hue }[]
  /** Picture link beside the panel's links */
  feature?: { title: string; meta: string; href: string; picture: string }
}

const DEFAULT_MENU: SiteHeaderMenu[] = [
  {
    label: '租装备',
    links: [
      { label: '帐篷', meta: '¥88 起 / 天', href: '#tents', icon: <TentIcon />, hue: 'peach' },
      { label: '背包', meta: '¥35 起 / 天', href: '#packs', icon: <BackpackIcon />, hue: 'mint' },
      { label: '炉具', meta: '¥20 起 / 天', href: '#stoves', icon: <CampStoveIcon />, hue: 'coral' },
      { label: '登山鞋', meta: '¥45 起 / 天', href: '#boots', icon: <HikingBootIcon />, hue: 'lemon' },
      { label: '皮划艇', meta: '¥160 起 / 天', href: '#canoes', icon: <CanoeIcon />, hue: 'sky' },
      { label: '照明', meta: '¥12 起 / 天', href: '#lights', icon: <FlashlightIcon />, hue: 'lilac' },
    ],
    feature: { title: '两人过夜套装', meta: '帐篷、睡袋、炉具 ¥218', href: '#overnight', picture: SCENES.night },
  },
  {
    label: '营地',
    links: [
      { label: '莫干山云顶', meta: '杭州 · 2.5 小时', href: '#moganshan', icon: <TentIcon />, hue: 'mint' },
      { label: '太湖南岸', meta: '湖州 · 2 小时', href: '#taihu', icon: <CanoeIcon />, hue: 'sky' },
    ],
    feature: { title: '周末还有 14 个营位', meta: '12 月 26 日 – 27 日', href: '#weekend', picture: SCENES.forest },
  },
  { label: '取还门店', href: '#stores' },
  { label: '价格', href: '#pricing' },
]

const DEFAULT_FACTS = [
  { value: '¥88', label: '帐篷每天起' },
  { value: '26 家', label: '取还门店' },
  { value: '当天', label: '退还押金' },
]

export function SiteHeaderBlock({
  brand = '野集',
  menu = DEFAULT_MENU,
  title = ['周五下班，', '去山里住一晚'],
  description = '帐篷、睡袋和炉具按天租，下班路上取，周一还。',
  action = { label: '选装备', href: '#gear' },
  secondaryAction = { label: '找营地', href: '#camps' },
  picture = { src: SCENES.dawn, alt: '日出时的群山' },
  facts = DEFAULT_FACTS,
  tone = 'accent',
  onSignIn,
  className,
  ...props
}: SiteHeaderBlockProps) {
  const [menuOpen, setMenuOpen] = React.useState(false)

  return (
    <Tile
      render={<section />}
      tone={tone}
      size="f"
      data-slot="site-header-block"
      className={cn('min-h-170 justify-start p-0', className)}
      {...props}
    >
      <header className="relative z-10 flex h-18 items-center justify-between gap-4 px-5 sm:px-10">
        <a href="#home" className="glaze-focus rounded-full font-glaze-display text-2xl font-semibold tracking-tight text-inherit no-underline">
          {brand}
        </a>

        <NavigationMenu className="hidden lg:inline-flex">
          <NavigationMenuList className="bg-transparent p-0">
            {menu.map((entry) => (
              <NavigationMenuItem key={entry.label} value={entry.label}>
                {entry.links ? (
                  <>
                    <NavigationMenuTrigger>{entry.label}</NavigationMenuTrigger>
                    <NavigationMenuContent className="w-160 grid-cols-[1fr_240px] gap-3">
                      <div className="grid grid-cols-2 content-start gap-1 py-1">
                        {entry.links.map((link) => (
                          <NavigationMenuLink key={link.label} href={link.href} className="flex-row items-center gap-3 px-2.5 py-2.5 no-underline">
                            <FeatureIcon hue={link.hue} size="md">{link.icon}</FeatureIcon>
                            <span className="flex min-w-0 flex-col">
                              <span className="truncate text-sm font-semibold">{link.label}</span>
                              <span className="truncate text-xs text-glaze-n600">{link.meta}</span>
                            </span>
                          </NavigationMenuLink>
                        ))}
                      </div>
                      {entry.feature && (
                        <NavigationMenuLink
                          href={entry.feature.href}
                          className="glaze-on-dark relative min-h-60 justify-end gap-0.5 overflow-hidden rounded-control p-4 text-glaze-n0 no-underline"
                        >
                          <img src={entry.feature.picture} alt="" className="absolute inset-0 size-full object-cover" />
                          <span className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-glaze-ink to-transparent" />
                          <span className="relative text-base font-semibold">{entry.feature.title}</span>
                          <span className="relative text-xs">{entry.feature.meta}</span>
                        </NavigationMenuLink>
                      )}
                    </NavigationMenuContent>
                  </>
                ) : (
                  <NavigationMenuLink href={entry.href} className={cn(navigationMenuTriggerStyle(), 'flex-row no-underline')}>
                    {entry.label}
                  </NavigationMenuLink>
                )}
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <ThemeToggle className="bg-transparent" />
          <Button className="hidden sm:inline-flex" onClick={onSignIn}>
            登录
          </Button>
          <Drawer open={menuOpen} onOpenChange={setMenuOpen}>
            <DrawerTrigger
              render={
                <Button size="icon" variant="ghost" aria-label="打开菜单" className="lg:hidden">
                  <ListIcon size={20} weight="bold" />
                </Button>
              }
            />
            <DrawerContent>
              <DrawerHeader>
                <DrawerTitle>{brand}</DrawerTitle>
              </DrawerHeader>
              <DrawerBody className="flex flex-col gap-6">
                {menu.map((entry) => (
                  <div key={entry.label} className="flex flex-col gap-1">
                    {entry.links ? (
                      <span className="text-sm font-medium text-glaze-n600">{entry.label}</span>
                    ) : (
                      <a href={entry.href} onClick={() => setMenuOpen(false)} className="glaze-focus rounded-control py-1 text-xl font-semibold text-glaze-n900 no-underline">
                        {entry.label}
                      </a>
                    )}
                    {entry.links?.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="glaze-focus flex items-center gap-3 rounded-control py-2 text-glaze-n900 no-underline"
                      >
                        <FeatureIcon hue={link.hue} size="md">{link.icon}</FeatureIcon>
                        <span className="flex-1 text-base font-medium">{link.label}</span>
                        <span className="text-sm text-glaze-n600">{link.meta}</span>
                      </a>
                    ))}
                  </div>
                ))}
              </DrawerBody>
              <DrawerFooter>
                <Button className="flex-1" onClick={onSignIn}>
                  登录
                </Button>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>
        </div>
      </header>

      <div className="grid flex-1 grid-cols-1 lg:grid-cols-12">
        <div className="z-10 flex flex-col justify-between gap-12 px-5 pt-10 pb-8 sm:px-10 lg:col-span-7 lg:row-start-1 lg:pt-20 lg:pb-10">
          <div className="flex flex-col items-start gap-8">
            <h1 className="m-0 font-glaze-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              {title.map((text) => (
                <span key={text} className="block">
                  {text}
                </span>
              ))}
            </h1>
            <p className="m-0 max-w-md text-lg text-(--tile-soft)">{description}</p>
            <div className="flex flex-wrap gap-2">
              <Button size="lg" nativeButton={false} render={<a href={action.href} className="no-underline" />}>
                {action.label}
                <ArrowRightIcon className="rtl:-scale-x-100" size={18} weight="bold" />
              </Button>
              <Button size="lg" variant="ghost" nativeButton={false} render={<a href={secondaryAction.href} className="no-underline" />} className="text-(--tile-ink)">
                {secondaryAction.label}
              </Button>
            </div>
          </div>
          <dl className="m-0 flex flex-wrap gap-x-10 gap-y-4">
            {facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse">
                <dt className="text-sm text-(--tile-soft)">{fact.label}</dt>
                <dd className="m-0 text-2xl font-semibold tracking-tight">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {/* Rounded on one corner only, so the picture reads as running off the page */}
        <img
          src={picture.src}
          alt={picture.alt}
          className="ms-5 h-72 w-[calc(100%-1.25rem)] rounded-ss-tile object-cover sm:ms-10 sm:w-[calc(100%-2.5rem)] lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:ms-0 lg:h-full lg:w-full"
        />
      </div>
    </Tile>
  )
}
