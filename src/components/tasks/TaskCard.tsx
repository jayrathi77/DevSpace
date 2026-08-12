import { CalendarDays } from 'lucide-react'
import type { Task, User } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { formatShortDate } from '@/utils/format'
import { taskPriorityLabels, taskPriorityVariants } from '@/utils/presentation'

export interface TaskCardProps {
  task: Task
  assignee?: User
  onOpen: (task: Task) => void
}

/**
 * Compact task card used inside a Kanban column.
 */
export function TaskCard({ task, assignee, onOpen }: TaskCardProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(task)}
      className="w-full rounded-lg border border-border bg-surface p-3.5 text-left shadow-subtle transition-all hover:border-primary/40 hover:shadow-card"
    >
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm font-medium leading-snug text-foreground">{task.title}</p>
        <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-primary/70" aria-hidden="true" />
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <Badge variant={taskPriorityVariants[task.priority]}>{taskPriorityLabels[task.priority]}</Badge>
        <Badge variant="neutral">{task.label}</Badge>
      </div>

      <div className="mt-3.5 flex items-center justify-between border-t border-border pt-3">
        {assignee ? (
          <div className="flex items-center gap-2">
            <Avatar name={assignee.name} color={assignee.avatarColor} size="xs" />
            <span className="text-xs text-muted">{assignee.name.split(' ')[0]}</span>
          </div>
        ) : (
          <span className="text-xs text-subtle">Unassigned</span>
        )}
        <span className="flex items-center gap-1 text-xs text-muted">
          <CalendarDays className="size-3.5" aria-hidden="true" />
          {formatShortDate(task.dueDate)}
        </span>
      </div>
    </button>
  )
}
