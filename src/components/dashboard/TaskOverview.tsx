import type { Task, TaskStatus } from '@/types'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { cn } from '@/utils/cn'
import {
  taskStatusColors,
  taskStatusLabels,
} from '@/utils/presentation'

/**
 * Task distribution by status with a stacked bar.
 */
export function TaskOverview({ tasks }: { tasks: Task[] }) {
  const statuses: TaskStatus[] = ['backlog', 'todo', 'in-progress', 'code-review', 'done']
  const counts = statuses.map((status) => ({
    status,
    count: tasks.filter((task) => task.status === status).length,
  }))
  const total = tasks.length || 1
  const done = counts.find((item) => item.status === 'done')?.count ?? 0

  return (
    <Card className="h-full">
      <CardHeader>
        <div>
          <CardTitle>Task Overview</CardTitle>
          <CardDescription>
            {done} of {tasks.length} tasks completed
          </CardDescription>
        </div>
      </CardHeader>

      <div
        className="flex h-2.5 w-full overflow-hidden rounded-full bg-elevated"
        role="img"
        aria-label="Task distribution by status"
      >
        {counts.map(({ status, count }) => (
          <div
            key={status}
            className={cn('h-full first:rounded-l-full last:rounded-r-full', taskStatusColors[status])}
            style={{ width: `${(count / total) * 100}%` }}
          />
        ))}
      </div>

      <ul className="mt-5 space-y-3">
        {counts.map(({ status, count }) => (
          <li key={status} className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2.5 text-muted">
              <span className={cn('size-2 rounded-full', taskStatusColors[status])} aria-hidden="true" />
              {taskStatusLabels[status]}
            </span>
            <span className="font-semibold text-foreground">{count}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
