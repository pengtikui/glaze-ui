import { Button, type ButtonProps } from '@/components/ui/button'

export interface LinkButtonProps extends Omit<ButtonProps, 'render' | 'nativeButton'> {
  href: string
  /** Opens in a new tab */
  external?: boolean
}

/** A link that looks like a `Button`. Stays a plain link for assistive tech, so `role="button"` is dropped. */
export function LinkButton({ href, external = false, ...props }: LinkButtonProps) {
  return (
    <Button
      nativeButton={false}
      role={undefined}
      render={
        <a
          href={href}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
        />
      }
      {...props}
    />
  )
}
