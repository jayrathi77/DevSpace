import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { cn } from '@/utils/cn'

export type StatAccent = 'primary' | 'success' | 'warning' | 'info'

export interface StatCardProps {
  label: string
  value: number | string
  icon: LucideIcon
  accent?: StatAccent
  trend?: { value: number; direction: 'up' | 'down'; label: string }
}

const accentClasses: Record<StatAccent, { chip: string; trend: string }> = {
  primary: { chip: 'bg-primary-soft text-primary', trend: 'text-success' },
  success: { chip: 'bg-success-soft text-success', trend: 'text-success' },
  warning: { chip: 'bg-warning-soft text-warning', trend: 'text-warning' },
  info: { chip: 'bg-info-soft text-info', trend: 'text-info' },
}

/**
 * KPI card for the top of the dashboard.
 */
export function StatCard({ label, value, icon: Icon, accent = 'primary', trend }: StatCardProps) {
  const { chip, trend: trendColor } = accentClasses[accent]

  return (
    <Card className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p className="text-sm text-muted">{label}</p>
        <p className="mt-1.5 text-2xl font-bold tracking-tight text-foreground">{value}</p>
        {trend && (
          <p className={cn('mt-1.5 flex items-center gap-1 text-xs font-medium', trendColor)}>
            {trend.direction === 'up' ? (
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            ) : (
              <ArrowDownRight className="size-3.5" aria-hidden="true" />
            )}
            {trend.value}%
            <span className="font-normal text-subtle">{trend.label}</span>
          </p>
        )}
      </div>
      <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', chip)}>
        <Icon className="size-5" aria-hidden="true" />
      </span>
    </Card>
  )
}
