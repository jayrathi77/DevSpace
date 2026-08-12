/* Recharts tooltip styled with the app's design tokens so it
 * matches in both light and dark mode. */
export function ChartTooltip(props: unknown) {
  const { active, payload, label } = props as {
    active?: boolean
    payload?: { name?: string; value?: number | string; color?: string }[]
    label?: string
  }

  if (!active || !payload?.length) return null

  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 text-xs shadow-popover">
      {label && <p className="mb-1.5 font-semibold text-foreground">{label}</p>}
      <div className="space-y-1">
        {payload.map((entry) => (
          <p key={entry.name ?? entry.color} className="flex items-center gap-2 text-muted">
            <span className="size-2 shrink-0 rounded-full" style={{ backgroundColor: entry.color }} aria-hidden="true" />
            {entry.name}: <span className="font-semibold text-foreground">{entry.value}</span>
          </p>
        ))}
      </div>
    </div>
  )
}
