import { cn } from '@/utils/cn'

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

export interface AvatarProps {
  name: string
  color?: string
  size?: AvatarSize
  status?: 'online' | 'away' | 'offline'
  className?: string
}

const sizeClasses: Record<AvatarSize, { box: string; text: string }> = {
  xs: { box: 'size-6', text: 'text-[10px]' },
  sm: { box: 'size-8', text: 'text-xs' },
  md: { box: 'size-9', text: 'text-sm' },
  lg: { box: 'size-11', text: 'text-base' },
  xl: { box: 'size-16', text: 'text-xl' },
}

const statusColors: Record<NonNullable<AvatarProps['status']>, string> = {
  online: 'bg-success',
  away: 'bg-warning',
  offline: 'bg-muted',
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/)
  const first = parts[0]?.[0] ?? ''
  const last = parts.length > 1 ? parts[parts.length - 1][0] : ''
  return (first + last).toUpperCase()
}

/**
 * Initials-based avatar with an optional presence dot.
 * A real avatar image URL can replace the initials later.
 */
export function Avatar({ name, color = '#64748b', size = 'md', status, className }: AvatarProps) {
  const { box, text } = sizeClasses[size]

  return (
    <span className={cn('relative inline-flex shrink-0', className)}>
      <span
        aria-hidden="true"
        className={cn(
          'inline-flex items-center justify-center rounded-full font-semibold text-white',
          box,
          text,
        )}
        style={{ backgroundColor: color }}
      >
        {initials(name)}
      </span>
      {status && (
        <span
          aria-hidden="true"
          className={cn(
            'absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full ring-2 ring-surface',
            statusColors[status],
          )}
        />
      )}
    </span>
  )
}
