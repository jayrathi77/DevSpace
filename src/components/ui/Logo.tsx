import { cn } from '@/utils/cn'

export interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showText?: boolean
  subtitle?: boolean
  className?: string
}

const markSizes = { sm: 'size-7', md: 'size-8', lg: 'size-10' }
const textSizes = { sm: 'text-sm', md: 'text-base', lg: 'text-lg' }

/**
 * DevSpace brand mark — a rounded indigo square with a terminal chevron.
 * Used by the sidebar, navbar, landing page and auth screens.
 */
export function Logo({ size = 'md', showText = true, subtitle = false, className }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <span
        className={cn(
          'flex shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground',
          markSizes[size],
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" fill="none" className="size-[55%]">
          <path
            d="M7 8l4.5 4L7 16"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M13 16h4.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" opacity="0.75" />
        </svg>
      </span>
      {showText && (
        <span className="flex flex-col leading-tight">
          <span className={cn('font-bold tracking-tight text-foreground', textSizes[size])}>DevSpace</span>
          {subtitle && <span className="text-[11px] text-muted">Developer Knowledge Platform</span>}
        </span>
      )}
    </span>
  )
}
