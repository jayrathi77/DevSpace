import { Plus } from 'lucide-react'
import type { Task, TaskStatus, User } from '@/types'
import { TaskCard } from './TaskCard'
import { cn } from '@/utils/cn'
import { taskStatusColors, taskStatusLabels } from '@/utils/presentation'

export interface KanbanColumnProps {
  status: TaskStatus
  tasks: Task[]
  usersById: Record<string, User>
  onOpenTask: (task: Task) => void
  onCreateTask: (status: TaskStatus) => void
}

/**
 * One Kanban column. The board is horizontally scrollable on
 * smaller screens so columns keep a comfortable reading width.
 */
export function KanbanColumn({ status, tasks, usersById, onOpenTask, onCreateTask }: KanbanColumnProps) {
  return (
    <section
      aria-label={`${taskStatusLabels[status]} column`}
      className="flex w-72 shrink-0 flex-col rounded-xl border border-border bg-elevated/50"
    >
      <header className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <span className={cn('size-2 rounded-full', taskStatusColors[status])} aria-hidden="true" />
          <h2 className="text-sm font-semibold text-foreground">{taskStatusLabels[status]}</h2>
          <span className="rounded-full bg-surface px-1.5 py-0.5 text-[11px] font-semibold text-muted">
            {tasks.length}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onCreateTask(status)}
          aria-label={`Add task to ${taskStatusLabels[status]}`}
          className="rounded-md p-1 text-muted transition-colors hover:bg-elevated hover:text-foreground"
        >
          <Plus className="size-4" aria-hidden="true" />
        </button>
      </header>

      <div className="flex flex-1 flex-col gap-2.5 overflow-y-auto px-3 pb-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} assignee={usersById[task.assigneeId]} onOpen={onOpenTask} />
        ))}
        {tasks.length === 0 && (
          <div className="rounded-lg border border-dashed border-border-strong px-3 py-6 text-center text-xs text-subtle">
            No tasks here yet
          </div>
        )}
      </div>
    </section>
  )
}
