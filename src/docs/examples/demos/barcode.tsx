import { Barcode, BarcodeBars } from '@/components/ui/barcode'
import type { ComponentDemoGroup } from '@/docs/examples/types'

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

const demo: ComponentDemoGroup = {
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
}

export default demo
