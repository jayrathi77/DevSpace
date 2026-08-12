import type { Task, TaskStatus, User } from '@/types'
import { KanbanColumn } from './KanbanColumn'

const STATUSES: TaskStatus[] = ['backlog', 'todo', 'in-progress', 'code-review', 'done']

export interface KanbanBoardProps {
  tasks: Task[]
  usersById: Record<string, User>
  onOpenTask: (task: Task) => void
  onCreateTask: (status: TaskStatus) => void
}

/**
 * The full Kanban board: five columns grouped by status.
 */
export function KanbanBoard({ tasks, usersById, onOpenTask, onCreateTask }: KanbanBoardProps) {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {STATUSES.map((status) => (
        <KanbanColumn
          key={status}
          status={status}
          tasks={tasks.filter((task) => task.status === status)}
          usersById={usersById}
          onOpenTask={onOpenTask}
          onCreateTask={onCreateTask}
        />
      ))}
    </div>
  )
}
