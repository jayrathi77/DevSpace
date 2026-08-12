import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { buttonClasses } from '@/components/ui/Button'
import type { ButtonSize, ButtonVariant } from '@/components/ui/Button'

export interface LinkButtonProps {
  to: string
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
  ariaLabel?: string
}

/**
 * A link styled exactly like a Button — avoids nesting <a> inside <button>.
 */
export function LinkButton({ to, variant = 'primary', size = 'md', className, children, ariaLabel }: LinkButtonProps) {
  return (
    <Link to={to} aria-label={ariaLabel} className={buttonClasses(variant, size, className)}>
      {children}
    </Link>
  )
}
