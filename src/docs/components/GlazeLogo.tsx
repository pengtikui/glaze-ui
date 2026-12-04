import * as React from 'react'

export interface GlazeLogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number
}

/**
 * Glaze UI brand mark — deep porcelain-navy squircle housing a crisp white
 * geometric G-arc paired with a luminous sky-aqua Glaze capsule.
 */
export function GlazeLogo({ size = 32, className, ...props }: GlazeLogoProps) {
  const uid = React.useId().replace(/:/g, '')
  const bgId = `glaze-logo-bg-${uid}`
  const pillId = `glaze-logo-pill-${uid}`

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <defs>
        <linearGradient id={bgId} x1="3" y1="2" x2="33" y2="34" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1A4C75" />
          <stop offset="100%" stopColor="var(--glaze-sky-900)" />
        </linearGradient>
        <linearGradient id={pillId} x1="17" y1="18" x2="28" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="var(--glaze-sky-300)" />
          <stop offset="100%" stopColor="var(--glaze-aqua-300)" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="10.5" fill={`url(#${bgId})`} />
      <path
        d="M24.9 11.7A9.4 9.4 0 1 0 25.7 23.4"
        stroke="#FFFFFF"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <rect x="17.8" y="16" width="10" height="4" rx="2" fill={`url(#${pillId})`} />
    </svg>
  )
}
