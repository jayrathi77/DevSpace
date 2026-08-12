import { useMemo, useState } from 'react'
import { ListTodo, Plus } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { SearchBar } from '@/components/ui/SearchBar'
import { Button } from '@/components/ui/Button'
import { Dropdown, DropdownTrigger } from '@/components/ui/Dropdown'
import { KanbanBoard } from '@/components/tasks/KanbanBoard'
import { TaskModal } from '@/components/tasks/TaskModal'
import { EmptyState } from '@/components/ui/EmptyState'
import { Skeleton } from '@/components/ui/Skeleton'
import { useSimulatedLoading } from '@/hooks/useSimulatedLoading'
import { tasks as seedTasks, users } from '@/data/dummyData'
import type { Task, TaskPriority, TaskStatus } from '@/types'

type PriorityFilter = 'all' | TaskPriority

const priorityLabels: Record<PriorityFilter, string> = {
  all: 'All priorities',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

export function Tasks() {
  const loading = useSimulatedLoading()
  const [tasks, setTasks] = useState<Task[]>(seedTasks)
  const [query, setQuery] = useState('')
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>('all')
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<Task | undefined>(undefined)
  const [defaultStatus, setDefaultStatus] = useState<TaskStatus>('todo')

  const usersById = useMemo(
    () => Object.fromEntries(users.map((user) => [user.id, user])),
    [],
  )

  const filteredTasks = useMemo(() => {
    const q = query.trim().toLowerCase()
    return tasks.filter((task) => {
      const assignee = usersById[task.assigneeId]
      const matchesQuery =
        !q ||
        task.title.toLowerCase().includes(q) ||
        task.label.toLowerCase().includes(q) ||
        (assignee?.name.toLowerCase().includes(q) ?? false)
      const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter
      return matchesQuery && matchesPriority
    })
  }, [tasks, query, priorityFilter, usersById])

  const openCreate = (status: TaskStatus) => {
    setEditingTask(undefined)
    setDefaultStatus(status)
    setModalOpen(true)
  }

  const openEdit = (task: Task) => {
    setEditingTask(task)
    setModalOpen(true)
  }

  const handleSave = (task: Task) => {
    setTasks((current) => {
      const exists = current.some((item) => item.id === task.id)
      return exists ? current.map((item) => (item.id === task.id ? task : item)) : [task, ...current]
    })
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tasks"
        description="Plan and track work across your projects."
        actions={
          <Button onClick={() => openCreate('todo')}>
            <Plus className="size-4" aria-hidden="true" /> Create Task
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SearchBar
          value={query}
          onChange={setQuery}
          placeholder="Search tasks by title, label or assignee…"
          className="sm:max-w-sm"
          shortcut="/"
        />
        <Dropdown
          trigger={<DropdownTrigger label={priorityLabels[priorityFilter]} />}
          items={[
            { key: 'all', label: 'All priorities', onClick: () => setPriorityFilter('all') },
            { key: 'high', label: 'High', onClick: () => setPriorityFilter('high') },
            { key: 'medium', label: 'Medium', onClick: () => setPriorityFilter('medium') },
            { key: 'low', label: 'Low', onClick: () => setPriorityFilter('low') },
          ]}
        />
      </div>

      {loading ? (
        <div className="flex gap-4 overflow-hidden">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-96 w-72 shrink-0" />
          ))}
        </div>
      ) : filteredTasks.length === 0 ? (
        <EmptyState
          icon={ListTodo}
          title="No tasks match your filters"
          description="Try clearing the search or adjusting the priority filter."
          action={<Button onClick={() => { setQuery(''); setPriorityFilter('all') }}>Clear filters</Button>}
        />
      ) : (
        <KanbanBoard
          tasks={filteredTasks}
          usersById={usersById}
          onOpenTask={openEdit}
          onCreateTask={openCreate}
        />
      )}

      <TaskModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        task={editingTask}
        defaultStatus={defaultStatus}
        onSave={handleSave}
      />
    </div>
  )
}
