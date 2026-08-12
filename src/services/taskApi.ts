import type { Task, TaskStatus } from '@/types'
import { tasks } from '@/data/dummyData'

/**
 * taskApi — task contract.
 *
 * FUTURE BACKEND: these functions will call
 *   GET  /api/tasks
 *   POST /api/tasks
 *   PATCH /api/tasks/:id
 */

export function listTasks(): Promise<Task[]> {
  // TODO: replace with `GET /api/tasks`.
  return Promise.resolve(tasks)
}

export function createTask(data: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
  // TODO: replace with `POST /api/tasks`.
  const task: Task = { ...data, id: `t-${Date.now()}`, createdAt: new Date().toISOString() }
  return Promise.resolve(task)
}

export function updateTaskStatus(id: string, status: TaskStatus): Promise<Task> {
  // TODO: replace with `PATCH /api/tasks/:id`.
  const task = tasks.find((item) => item.id === id)
  if (!task) return Promise.reject(new Error(`Task ${id} not found`))
  return Promise.resolve({ ...task, status })
}
