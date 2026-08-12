/**
 * Formatting helpers shared across the app.
 * Centralised here so pages stay consistent and future API data
 * (which may arrive as raw timestamps) can be formatted the same way.
 */

const dateTimeFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

const shortDateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
})

/** "Aug 15, 2026" */
export function formatDate(value: string | Date): string {
  return dateTimeFormatter.format(new Date(value))
}

/** "Aug 15" */
export function formatShortDate(value: string | Date): string {
  return shortDateFormatter.format(new Date(value))
}

/** "2h ago", "3d ago", "Just now" */
export function formatRelativeTime(value: string | Date): string {
  const date = new Date(value)
  const diffMs = Date.now() - date.getTime()
  const diffMinutes = Math.floor(diffMs / 60_000)

  if (diffMinutes < 1) return 'Just now'
  if (diffMinutes < 60) return `${diffMinutes}m ago`

  const diffHours = Math.floor(diffMinutes / 60)
  if (diffHours < 24) return `${diffHours}h ago`

  const diffDays = Math.floor(diffHours / 24)
  if (diffDays < 7) return `${diffDays}d ago`

  return formatShortDate(date)
}

/** "Aug 15, 2026 · 2:30 PM" */
export function formatDateTime(value: string | Date): string {
  const date = new Date(value)
  return `${formatDate(date)} · ${date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })}`
}

/** Full weekday + date, e.g. "Tuesday, August 11" */
export function formatGreetingDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })
}

/** "Good morning / afternoon / evening" based on local time. */
export function greeting(): string {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}
