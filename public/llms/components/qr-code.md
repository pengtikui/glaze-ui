# QrCode

> Vector QR code with a choice of shape, color, and logo.

- Install: `npx shadcn@latest add @glaze/qr-code`
- Import from: `@/components/ui/qr-code`
- Exports: `QrCode`, `QrCodeLogo`, `QrCodeOverlay`
- npm dependencies: `cn`, `etiket`
- Registry dependencies: `@glaze/code-image`, `@glaze/style`, `@glaze/tokens`
- Source: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/qr-code.json · examples as files: https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/r/qr-code-demo.json

## Usage

```tsx
import { QrCode } from '@/components/ui/qr-code'

export function Example() {
  return (
    <div className="flex flex-col items-center gap-3">
      <QrCode value="https://example.com/t/8f3k2" aria-label="QR code to join the group" />
      <span className="text-sm text-glaze-n600">Scan to join Weekend Hikes</span>
    </div>
  )
}
```

## Examples

### Logo in the middle

With a logo, error correction goes up so the covered code still scans.

```tsx
import { MountainsIcon } from '@phosphor-icons/react'
import { QrCode, QrCodeLogo } from '@/components/ui/qr-code'

export function Example() {
  return (
    <QrCode value="https://example.com/t/8f3k2" aria-label="QR code to join the group" className="size-48">
      <QrCodeLogo>
        <MountainsIcon size={24} weight="fill" className="text-glaze-mint-700" />
      </QrCodeLogo>
    </QrCode>
  )
}
```

### Shapes and colors

```tsx
import { QrCode } from '@/components/ui/qr-code'

export function Example() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-5">
      <QrCode value="https://example.com/a" shape="square" aria-label="QR code with squares" />
      <QrCode value="https://example.com/b" shape="rounded" hue="periwinkle" aria-label="QR code with rounded corners" />
      <QrCode value="https://example.com/c" shape="dots" hue="aqua" aria-label="QR code with dots" />
    </div>
  )
}
```

### Refresh after it expires

QrCodeOverlay Covers the code and leaves only the action.

```tsx
import * as React from 'react'
import { ArrowClockwiseIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { QrCode, QrCodeOverlay } from '@/components/ui/qr-code'

export function Example() {
  const [round, setRound] = React.useState(1)
  const [expired, setExpired] = React.useState(true)

  return (
    <QrCode value={`https://example.com/login/${round}`} aria-label="Sign-in QR code" className="size-48">
      {expired && (
        <QrCodeOverlay>
          <span className="text-sm font-medium text-glaze-n900">This code has expired</span>
          <Button
            size="sm"
            onClick={() => {
              setRound(round + 1)
              setExpired(false)
            }}
          >
            <ArrowClockwiseIcon size={14} weight="bold" />
            Refresh
          </Button>
        </QrCodeOverlay>
      )}
    </QrCode>
  )
}
```

### Download the image

downloadCodeImage Saves as PNG or SVG.

```tsx
import * as React from 'react'
import { DownloadSimpleIcon } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { QrCode } from '@/components/ui/qr-code'
import { downloadCodeImage } from '@/lib/code-image'

export function Example() {
  const ref = React.useRef<HTMLDivElement>(null)

  return (
    <div className="flex flex-col items-center gap-4">
      <QrCode ref={ref} value="WIFI:T:WPA;S:Cafe-Guest;P:latte2026;;" aria-label="QR code for the café Wi-Fi" />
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
```

## When to Use & Alternatives

- Scan to sign in, join, pay, or connect to Wi-Fi
- Codes to print or download; save them with downloadCodeImage

| Alternative | When to Choose It Instead |
| --- | --- |
| [Barcode](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/barcode.md) | Shipping labels and product numbers read by a scanner |
| [MatrixCode](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/matrix-code.md) | Parts, medicine, or tickets that require another format |
| [CopyButton](https://raw.githubusercontent.com/pengtikui/glaze-ui/main/public/llms/components/copy-button.md) | People open the link on this device |

## API Reference

### QrCode

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Text or link in the code |
| `level?` | `QrCodeLevel` | — | Error correction, from L (7% can be covered) to H (30%). H when there is something on top of the code, otherwise M |
| `shape?` | `QrCodeShape` | `'rounded'` | Shape of the modules |
| `hue?` | `Hue \| 'ink'` | `'ink'` | Color of the modules; always the dark shade, so it still scans |

### QrCodeLogo

Also takes the props of [`<span>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span).

### QrCodeOverlay

Also takes the props of [`<div>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div).

### Types

- `QrCodeLevel` = `ErrorCorrectionLevel`
- `QrCodeShape` = `ModuleShape`

### Data Attributes

| Attribute | Description |
| --- | --- |
| `data-invalid` | Present when the content is too long to encode |
