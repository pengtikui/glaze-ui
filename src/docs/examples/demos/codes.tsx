import * as React from 'react'
import { ArrowClockwise, DownloadSimple, Mountains } from '@phosphor-icons/react'
import { Barcode, BarcodeBars } from '@/components/ui/barcode'
import { Button } from '@/components/ui/button'
import { MatrixCode, type MatrixCodeFormat } from '@/components/ui/matrix-code'
import { QrCode, QrCodeLogo, QrCodeOverlay } from '@/components/ui/qr-code'
import { downloadCodeImage } from '@/lib/code-image'
import type { ComponentDemoGroup } from '@/docs/examples/types'

const FORMATS: { format: MatrixCodeFormat; label: string; value: string }[] = [
  { format: 'data-matrix', label: '零件标识', value: 'PN 48210-B SN 0093417' },
  { format: 'aztec', label: '车票', value: 'G1024 SHH BJN 1224 06C' },
  { format: 'pdf417', label: '登机牌', value: 'MU5105 PVG PEK 24DEC 12A' },
]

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
        <Mountains size={24} weight="fill" className="text-glaze-mint-700" />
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
            <ArrowClockwise size={14} weight="bold" />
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
          <DownloadSimple size={14} weight="bold" />
          PNG
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => ref.current && downloadCodeImage(ref.current, 'wifi', { type: 'svg' })}
        >
          <DownloadSimple size={14} weight="bold" />
          SVG
        </Button>
      </div>
    </div>
  )
}

function BarcodeHeroDemo() {
  return <Barcode value="SF1428865309217" aria-label="运单号 SF1428865309217" />
}

function BarcodeEan13Demo() {
  return <Barcode format="ean13" value="690123456789" aria-label="商品条码" />
}

function BarcodeSizesDemo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <Barcode value="A-2041" className="w-72" />
      <Barcode value="A-2041" className="w-40">
        <BarcodeBars />
      </Barcode>
    </div>
  )
}

function MatrixCodeHeroDemo() {
  return <MatrixCode value="LOT 2612-A07 EXP 2028-06" aria-label="药品批号" />
}

function MatrixCodeFormatsDemo() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-8">
      {FORMATS.map(({ format, label, value }) => (
        <div key={format} className="flex flex-col items-center gap-2">
          <MatrixCode
            format={format}
            value={value}
            aria-label={label}
            className={format === 'pdf417' ? 'w-60' : 'size-28'}
          />
          <span className="text-xs text-glaze-n600">{label}</span>
        </div>
      ))}
    </div>
  )
}

export const CODES_DEMOS: Record<string, ComponentDemoGroup> = {
  'qr-code': {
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
        code: `import { Mountains } from '@phosphor-icons/react'
import { QrCode, QrCodeLogo } from '@/components/ui/qr-code'

export function Example() {
  return (
    <QrCode value="https://example.com/t/8f3k2" aria-label="加入群聊的二维码" className="size-48">
      <QrCodeLogo>
        <Mountains size={24} weight="fill" className="text-glaze-mint-700" />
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
import { ArrowClockwise } from '@phosphor-icons/react'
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
            <ArrowClockwise size={14} weight="bold" />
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
import { DownloadSimple } from '@phosphor-icons/react'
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
          <DownloadSimple size={14} weight="bold" />
          PNG
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => ref.current && downloadCodeImage(ref.current, 'wifi', { type: 'svg' })}
        >
          <DownloadSimple size={14} weight="bold" />
          SVG
        </Button>
      </div>
    </div>
  )
}`,
      },
    ],
  },
  barcode: {
    hero: {
      minHeight: 200,
      render: () => <BarcodeHeroDemo />,
      code: `import { Barcode } from '@/components/ui/barcode'

export function Example() {
  return <Barcode value="SF1428865309217" aria-label="运单号 SF1428865309217" />
}`,
    },
    examples: [
      {
        id: 'ean13',
        title: '商品条码',
        description: 'EAN-13 填 12 位或 13 位数字，校验位会自动补上。',
        minHeight: 200,
        render: () => <BarcodeEan13Demo />,
        code: `import { Barcode } from '@/components/ui/barcode'

export function Example() {
  return <Barcode format="ean13" value="690123456789" aria-label="商品条码" />
}`,
      },
      {
        id: 'sizes',
        title: '改大小',
        description: '宽高用 className 设置；只放 BarcodeBars 就不显示下方文字。',
        minHeight: 240,
        render: () => <BarcodeSizesDemo />,
        code: `import { Barcode, BarcodeBars } from '@/components/ui/barcode'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-5">
      <Barcode value="A-2041" className="w-72" />
      <Barcode value="A-2041" className="w-40">
        <BarcodeBars />
      </Barcode>
    </div>
  )
}`,
      },
    ],
  },
  'matrix-code': {
    hero: {
      minHeight: 240,
      render: () => <MatrixCodeHeroDemo />,
      code: `import { MatrixCode } from '@/components/ui/matrix-code'

export function Example() {
  return <MatrixCode value="LOT 2612-A07 EXP 2028-06" aria-label="药品批号" />
}`,
    },
    examples: [
      {
        id: 'formats',
        title: '三种格式',
        minHeight: 260,
        render: () => <MatrixCodeFormatsDemo />,
        code: `import { MatrixCode, type MatrixCodeFormat } from '@/components/ui/matrix-code'

const FORMATS: { format: MatrixCodeFormat; label: string; value: string }[] = [
  { format: 'data-matrix', label: '零件标识', value: 'PN 48210-B SN 0093417' },
  { format: 'aztec', label: '车票', value: 'G1024 SHH BJN 1224 06C' },
  { format: 'pdf417', label: '登机牌', value: 'MU5105 PVG PEK 24DEC 12A' },
]

export function Example() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-8">
      {FORMATS.map(({ format, label, value }) => (
        <div key={format} className="flex flex-col items-center gap-2">
          <MatrixCode
            format={format}
            value={value}
            aria-label={label}
            className={format === 'pdf417' ? 'w-60' : 'size-28'}
          />
          <span className="text-xs text-glaze-n600">{label}</span>
        </div>
      ))}
    </div>
  )
}`,
      },
    ],
  },
}
