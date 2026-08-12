import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/utils/cn'

export interface ToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onChange'> {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  description?: string
  disabled?: boolean
}

/**
 * Accessible switch (role="switch") used in settings and preferences.
 */
export function Toggle({ checked, onChange, label, description, disabled, className, ...props }: ToggleProps) {
  return (
    <label className={cn('flex w-full items-center justify-between gap-4', disabled && 'opacity-50', className)}>
      <span className="min-w-0">
        {label && <span className="block text-sm font-medium text-foreground">{label}</span>}
        {description && <span className="mt-0.5 block text-xs text-subtle">{description}</span>}
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label ?? props['aria-label']}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          'relative h-5.5 w-10 shrink-0 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary/25',
          checked ? 'bg-primary' : 'bg-border-strong',
          disabled && 'cursor-not-allowed',
        )}
        {...props}
      >
        <span
          className={cn(
            'absolute top-0.5 left-0.5 size-4.5 rounded-full bg-white shadow-sm transition-transform',
            checked && 'translate-x-4.5',
          )}
          aria-hidden="true"
        />
      </button>
    </label>
  )
}
