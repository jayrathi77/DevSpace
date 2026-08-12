import {
  CheckCircle2,
  FileText,
  GitPullRequest,
  MessageSquare,
  UserPlus,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ActivityItem } from '@/types'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { formatRelativeTime } from '@/utils/format'
import { cn } from '@/utils/cn'

const kindStyles: Record<
  ActivityItem['kind'],
  { icon: LucideIcon; classes: string }
> = {
  task: { icon: CheckCircle2, classes: 'bg-primary-soft text-primary' },
  document: { icon: FileText, classes: 'bg-info-soft text-info' },
  pr: { icon: GitPullRequest, classes: 'bg-success-soft text-success' },
  comment: { icon: MessageSquare, classes: 'bg-warning-soft text-warning' },
  member: { icon: UserPlus, classes: 'bg-elevated text-muted' },
}

/**
 * Latest workspace activity feed.
 */
export function RecentActivity({ items }: { items: ActivityItem[] }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>What's happening in your workspace</CardDescription>
        </div>
      </CardHeader>

      <ul className="space-y-4">
        {items.map((item) => {
          const { icon: Icon, classes } = kindStyles[item.kind]
          return (
            <li key={item.id} className="flex items-start gap-3">
              <span className={cn('mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg', classes)}>
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-snug text-foreground">
                  <span className="font-medium">{item.actor}</span>{' '}
                  <span className="text-muted">{item.action}</span>{' '}
                  <span className="font-medium">{item.target}</span>
                </p>
                <p className="mt-0.5 text-xs text-subtle">{formatRelativeTime(item.timestamp)}</p>
              </div>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
