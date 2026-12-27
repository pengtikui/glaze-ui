import * as React from 'react'
import { MagnifyingGlassIcon, ShoppingCartSimpleIcon } from '@phosphor-icons/react'
import CupSodaIcon from 'kubai-icons-react/icons/cup-soda'
import LaptopIcon from 'kubai-icons-react/icons/laptop'
import PencilCaseIcon from 'kubai-icons-react/icons/pencil-case'
import UmbrellaIcon from 'kubai-icons-react/icons/umbrella'
import { CommerceProductDetailBlock } from '@/components/blocks/commerce-product-detail-block'
import { CommerceProductReviewsBlock } from '@/components/blocks/commerce-product-reviews-block'
import { CartSummaryCard, type CartItem } from '@/components/cards/cart-summary-card'
import { ProductCard, type ProductColor } from '@/components/cards/product-card'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { Button } from '@/components/ui/button'
import { CountBadge } from '@/components/ui/count-badge'
import { Drawer, DrawerBody, DrawerContent, DrawerHeader, DrawerTitle } from '@/components/ui/drawer'
import { FeatureIcon } from '@/components/ui/feature-icon'
import { Grid } from '@/components/ui/grid'
import { useToast } from '@/components/ui/toast'
import type { Hue } from '@/lib/tokens'

const BAG_PRICE = 459

function colorsOf(icon: React.ReactNode, colors: { name: string; hue: Hue }[]): ProductColor[] {
  return colors.map((color) => ({
    ...color,
    media: <FeatureIcon hue={color.hue} surface="none" className="size-26">{icon}</FeatureIcon>,
  }))
}

const RELATED = [
  {
    id: 'cup',
    name: '保温随行杯 500ml',
    price: 129,
    rating: { score: 4.8, count: '3,120' },
    colors: colorsOf(<CupSodaIcon />, [
      { name: '雾蓝', hue: 'sky' },
      { name: '杏色', hue: 'peach' },
    ]),
  },
  {
    id: 'sleeve',
    name: '羊毛毡电脑内胆包',
    price: 159,
    originalPrice: '¥199',
    rating: { score: 4.6, count: '842' },
    colors: colorsOf(<LaptopIcon />, [
      { name: '丁香', hue: 'lilac' },
      { name: '苔绿', hue: 'mint' },
    ]),
  },
  {
    id: 'umbrella',
    name: '三折防风晴雨伞',
    price: 89,
    rating: { score: 4.7, count: '5,407' },
    colors: colorsOf(<UmbrellaIcon />, [
      { name: '陶土', hue: 'peach' },
      { name: '雾蓝', hue: 'sky' },
      { name: '柠黄', hue: 'lemon' },
    ]),
  },
  {
    id: 'case',
    name: '帆布收纳笔袋',
    price: 49,
    rating: { score: 4.9, count: '1,986' },
    colors: colorsOf(<PencilCaseIcon />, [
      { name: '苔绿', hue: 'mint' },
      { name: '玫瑰', hue: 'rose' },
    ]),
  },
]

export function ProductDetailPage() {
  const toast = useToast()
  const [cart, setCart] = React.useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = React.useState(false)
  const count = cart.reduce((sum, item) => sum + item.quantity, 0)

  const add = (item: CartItem) => {
    setCart((prev) =>
      prev.some((line) => line.id === item.id)
        ? prev.map((line) => (line.id === item.id ? { ...line, quantity: line.quantity + item.quantity } : line))
        : [...prev, item],
    )
    toast({ title: '已加入购物车', description: `${item.name} · ${item.variant}`, status: 'normal' })
  }

  return (
    <div className="glaze-accent-sky min-h-screen bg-glaze-canvas text-glaze-n900">
      <header className="sticky top-0 z-30 bg-glaze-canvas/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-312 items-center justify-between gap-4 px-4 sm:px-6">
          <span className="font-glaze-display text-xl font-semibold tracking-tight">山行杂货</span>
          <div className="flex items-center gap-1">
            <Button size="icon" variant="ghost" aria-label="搜索">
              <MagnifyingGlassIcon size={20} />
            </Button>
            <Button variant="ghost" onClick={() => setCartOpen(true)}>
              <ShoppingCartSimpleIcon size={20} />
              购物车
              {count > 0 && <CountBadge count={count} hue="ink" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-312 flex-col gap-12 px-4 pt-4 pb-16 sm:px-6">
        <div className="flex flex-col gap-5">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">箱包</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="#">双肩包</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>通勤双肩包</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="sr-only">通勤双肩包</h1>
          <CommerceProductDetailBlock
            onAddToCart={({ color, size, quantity }) =>
              add({
                id: `bag-${color.id}-${size.id}`,
                name: '通勤双肩包',
                variant: `${color.name} · ${size.label}`,
                price: BAG_PRICE,
                quantity,
              })
            }
          />
        </div>

        <CommerceProductReviewsBlock
          onReviewCreate={() => toast({ title: '评价已发布', status: 'normal' })}
        />

        <section className="flex flex-col gap-5">
          <h2 className="m-0 font-glaze-display text-2xl font-semibold tracking-tight">搭配购买</h2>
          <Grid>
            {RELATED.map((item) => (
              <ProductCard
                key={item.id}
                name={item.name}
                price={`¥${item.price}`}
                originalPrice={item.originalPrice}
                rating={item.rating}
                colors={item.colors}
                onAddToCart={(color) =>
                  add({
                    id: `${item.id}-${color.hue}`,
                    name: item.name,
                    variant: color.name,
                    price: item.price,
                    quantity: 1,
                  })
                }
              />
            ))}
          </Grid>
        </section>
      </main>

      <Drawer open={cartOpen} onOpenChange={setCartOpen}>
        <DrawerContent className="glaze-accent-sky">
          <DrawerHeader>
            <DrawerTitle>购物车</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <CartSummaryCard
              title="山行杂货"
              className="min-h-0 bg-glaze-n25"
              items={cart}
              freeShippingFrom={99}
              shipping={12}
              onItemsChange={setCart}
              onCheckout={(items) => {
                setCartOpen(false)
                toast({
                  title: '订单已生成',
                  description: `共 ${items.reduce((sum, item) => sum + item.quantity, 0)} 件`,
                  status: 'normal',
                })
              }}
            />
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
