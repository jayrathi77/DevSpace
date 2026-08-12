import { useState } from 'react'
import type { Task, TaskPriority, TaskStatus } from '@/types'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { cn } from '@/utils/cn'
import { projects, users } from '@/data/dummyData'

export interface TaskModalProps {
  open: boolean
  onClose: () => void
  task?: Task
  defaultStatus?: TaskStatus
  onSave: (task: Task) => void
}

interface TaskForm {
  title: string
  description: string
  projectId: string
  status: TaskStatus
  priority: TaskPriority
  label: string
  assigneeId: string
  dueDate: string
}

function toForm(task?: Task, defaultStatus: TaskStatus = 'todo'): TaskForm {
  if (!task) {
    return {
      title: '',
      description: '',
      projectId: projects[0].id,
      status: defaultStatus,
      priority: 'medium',
      label: 'Backend',
      assigneeId: users[0].id,
      dueDate: '',
    }
  }
  return {
    title: task.title,
    description: task.description,
    projectId: task.projectId,
    status: task.status,
    priority: task.priority,
    label: task.label,
    assigneeId: task.assigneeId,
    dueDate: task.dueDate.slice(0, 10),
  }
}

/**
 * Create / edit task modal. All state is frontend-only; in the
 * backend phase this form submits to POST /api/tasks or PATCH.
 */
export function TaskModal({ open, onClose, task, defaultStatus = 'todo', onSave }: TaskModalProps) {
  const [form, setForm] = useState<TaskForm>(() => toForm(task, defaultStatus))
  const [error, setError] = useState<string>()

  // Re-seed the form whenever the modal opens for a different task.
  const [lastOpenKey, setLastOpenKey] = useState<string | null>(null)
  const openKey = task ? task.id : `new:${defaultStatus}`
  if (open && lastOpenKey !== openKey) {
    setLastOpenKey(openKey)
    setForm(toForm(task, defaultStatus))
    setError(undefined)
  }

  const setField = <K extends keyof TaskForm>(key: K, value: TaskForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!form.title.trim()) {
      setError('Task title is required')
      return
    }

    const savedTask: Task = task
      ? { ...task, ...form, title: form.title.trim() }
      : {
          id: `t-${Date.now()}`,
          title: form.title.trim(),
          description: form.description.trim(),
          projectId: form.projectId,
          status: form.status,
          priority: form.priority,
          label: form.label || 'General',
          assigneeId: form.assigneeId,
          dueDate: form.dueDate ? new Date(form.dueDate).toISOString() : new Date().toISOString(),
          createdAt: new Date().toISOString(),
        }

    onSave(savedTask)
    onClose()
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={task ? 'Edit task' : 'Create task'}
      description={task ? 'Update the task details.' : 'Add a new task to your board.'}
      size="lg"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="task-form">
            {task ? 'Save changes' : 'Create Task'}
          </Button>
        </>
      }
    >
      <form id="task-form" onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input
          label="Title"
          name="title"
          placeholder="e.g. Implement JWT Authentication"
          value={form.title}
          onChange={(event) => {
            setField('title', event.target.value)
            setError(undefined)
          }}
          error={error}
          autoFocus
        />

        <div>
          <label htmlFor="task-description" className="mb-1.5 block text-sm font-medium text-foreground">
            Description
          </label>
          <textarea
            id="task-description"
            name="description"
            rows={3}
            placeholder="Add more context about this task…"
            value={form.description}
            onChange={(event) => setField('description', event.target.value)}
            className={cn(
              'w-full resize-none rounded-lg border border-border-strong bg-surface px-3 py-2 text-sm text-foreground',
              'placeholder:text-subtle transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25',
            )}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Select
            label="Project"
            name="projectId"
            value={form.projectId}
            onChange={(event) => setField('projectId', event.target.value)}
          >
            {projects.map((project) => (
              <option key={project.id} value={project.id}>
                {project.name}
              </option>
            ))}
          </Select>

          <Select
            label="Status"
            name="status"
            value={form.status}
            onChange={(event) => setField('status', event.target.value as TaskStatus)}
          >
            {(['backlog', 'todo', 'in-progress', 'code-review', 'done'] as TaskStatus[]).map((status) => (
              <option key={status} value={status}>
                {status === 'in-progress' ? 'In Progress' : status === 'code-review' ? 'Code Review' : status.charAt(0).toUpperCase() + status.slice(1)}
              </option>
            ))}
          </Select>

          <Select
            label="Priority"
            name="priority"
            value={form.priority}
            onChange={(event) => setField('priority', event.target.value as TaskPriority)}
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </Select>

          <Input
            label="Label"
            name="label"
            placeholder="e.g. Backend, Frontend, DevOps"
            value={form.label}
            onChange={(event) => setField('label', event.target.value)}
          />

          <Select
            label="Assignee"
            name="assigneeId"
            value={form.assigneeId}
            onChange={(event) => setField('assigneeId', event.target.value)}
          >
            {users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name}
              </option>
            ))}
          </Select>

          <Input
            label="Due date"
            name="dueDate"
            type="date"
            value={form.dueDate}
            onChange={(event) => setField('dueDate', event.target.value)}
          />
        </div>
      </form>
    </Modal>
  )
}
