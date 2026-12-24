import * as React from 'react'
import { ArrowClockwiseIcon, DownloadSimpleIcon, MountainsIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { QrCode, QrCodeLogo, QrCodeOverlay } from '@/components/ui/qr-code'
import { downloadCodeImage } from '@/lib/code-image'
import type { ComponentDemoGroup } from '@/docs/examples/types'

function QrCodeHeroDemo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <QrCode value="https://example.com/t/8f3k2" aria-label="加入群聊的二维码" />
      <span className="text-sm text-glaze-n600">扫码加入「周末徒步」</span>
    </div>
  )
}

function QrCodeLogoDemo() {
  return (
    <QrCode value="https://example.com/t/8f3k2" aria-label="加入群聊的二维码" className="size-48">
      <QrCodeLogo>
        <MountainsIcon size={24} weight="fill" className="text-glaze-mint-700" />
      </QrCodeLogo>
    </QrCode>
  )
}

function QrCodeShapeDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <QrCode value="https://example.com/a" shape="square" aria-label="方形二维码" />
      <QrCode value="https://example.com/b" shape="rounded" hue="periwinkle" aria-label="圆角二维码" />
      <QrCode value="https://example.com/c" shape="dots" hue="aqua" aria-label="圆点二维码" />
    </div>
  )
}

function QrCodeExpiredDemo() {
  const [round, setRound] = React.useState(1)
  const [expired, setExpired] = React.useState(true)

  return (
    <QrCode value={`https://example.com/login/${round}`} aria-label="登录二维码" className="size-48">
      {expired && (
        <QrCodeOverlay>
          <span className="text-sm font-medium text-glaze-n900">二维码已过期</span>
          <Button
            size="sm"
            onClick={() => {
              setRound(round + 1)
              setExpired(false)
            }}
          >
            <ArrowClockwiseIcon size={14} weight="bold" />
            刷新
          </Button>
        </QrCodeOverlay>
      )}
    </QrCode>
  )
}

function QrCodeDownloadDemo() {
  const ref = React.useRef<HTMLDivElement>(null)

  return (
    <div className="flex flex-col items-center gap-4">
      <QrCode ref={ref} value="WIFI:T:WPA;S:Cafe-Guest;P:latte2026;;" aria-label="店内 Wi-Fi 二维码" />
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => ref.current && downloadCodeImage(ref.current, 'wifi', { type: 'png' })}
        >
          <DownloadSimpleIcon size={14} weight="bold" />
          PNG
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => ref.current && downloadCodeImage(ref.current, 'wifi', { type: 'svg' })}
        >
          <DownloadSimpleIcon size={14} weight="bold" />
          SVG
        </Button>
      </div>
    </div>
  )
}

const demo: ComponentDemoGroup = {
  hero: {
    minHeight: 300,
    render: () => <QrCodeHeroDemo />,
    code: `import { QrCode } from '@/components/ui/qr-code'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-3">
      <QrCode value="https://example.com/t/8f3k2" aria-label="加入群聊的二维码" />
      <span className="text-sm text-glaze-n600">扫码加入「周末徒步」</span>
    </div>
  )
}`,
  },
  examples: [
    {
      id: 'logo',
      title: '中间放标志',
      description: '有标志时自动提高容错，遮住一部分仍能扫出来。',
      minHeight: 280,
      render: () => <QrCodeLogoDemo />,
      code: `import { MountainsIcon } from '@phosphor-icons/react'
import { QrCode, QrCodeLogo } from '@/components/ui/qr-code'

export function Example() {
  return (
    <QrCode value="https://example.com/t/8f3k2" aria-label="加入群聊的二维码" className="size-48">
      <QrCodeLogo>
        <MountainsIcon size={24} weight="fill" className="text-glaze-mint-700" />
      </QrCodeLogo>
    </QrCode>
  )
}`,
    },
    {
      id: 'shape',
      title: '形状和颜色',
      minHeight: 260,
      render: () => <QrCodeShapeDemo />,
      code: `import { QrCode } from '@/components/ui/qr-code'

export function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <QrCode value="https://example.com/a" shape="square" aria-label="方形二维码" />
      <QrCode value="https://example.com/b" shape="rounded" hue="periwinkle" aria-label="圆角二维码" />
      <QrCode value="https://example.com/c" shape="dots" hue="aqua" aria-label="圆点二维码" />
    </div>
  )
}`,
    },
    {
      id: 'expired',
      title: '过期后刷新',
      description: 'QrCodeOverlay 盖住二维码，只留下操作。',
      minHeight: 280,
      render: () => <QrCodeExpiredDemo />,
      code: `import * as React from 'react'
import { ArrowClockwiseIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { QrCode, QrCodeOverlay } from '@/components/ui/qr-code'

export function Example() {
  const [round, setRound] = React.useState(1)
  const [expired, setExpired] = React.useState(true)

  return (
    <QrCode value={\`https://example.com/login/\${round}\`} aria-label="登录二维码" className="size-48">
      {expired && (
        <QrCodeOverlay>
          <span className="text-sm font-medium text-glaze-n900">二维码已过期</span>
          <Button
            size="sm"
            onClick={() => {
              setRound(round + 1)
              setExpired(false)
            }}
          >
            <ArrowClockwiseIcon size={14} weight="bold" />
            刷新
          </Button>
        </QrCodeOverlay>
      )}
    </QrCode>
  )
}`,
    },
    {
      id: 'download',
      title: '下载图片',
      description: 'downloadCodeImage 可存成 PNG 或 SVG。',
      minHeight: 320,
      render: () => <QrCodeDownloadDemo />,
      code: `import * as React from 'react'
import { DownloadSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { QrCode } from '@/components/ui/qr-code'
import { downloadCodeImage } from '@/lib/code-image'

export function Example() {
  const ref = React.useRef<HTMLDivElement>(null)

  return (
    <div className="flex flex-col items-center gap-4">
      <QrCode ref={ref} value="WIFI:T:WPA;S:Cafe-Guest;P:latte2026;;" aria-label="店内 Wi-Fi 二维码" />
      <div className="flex gap-2">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => ref.current && downloadCodeImage(ref.current, 'wifi', { type: 'png' })}
        >
          <DownloadSimpleIcon size={14} weight="bold" />
          PNG
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => ref.current && downloadCodeImage(ref.current, 'wifi', { type: 'svg' })}
        >
          <DownloadSimpleIcon size={14} weight="bold" />
          SVG
        </Button>
      </div>
    </div>
  )
}`,
    },
  ],
}

export default demo
