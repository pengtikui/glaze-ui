import { OtpVerifyCard } from '@/components/cards/otp-verify-card'
import type { CardPreview } from '@/docs/examples/types'

const preview: CardPreview = ({ toast }) => (
  <OtpVerifyCard
    tone="white"
    expectedCode="248910"
    onVerify={(_, ok) =>
      toast({
        title: ok ? '验证通过' : '验证码不对，试试 248910',
        status: ok ? 'normal' : 'warning',
      })
    }
  />
)

export default preview
