import type { Project } from '@/types'
import { projects } from '@/data/dummyData'

/**
 * projectApi — project contract.
 *
 * FUTURE BACKEND: these functions will call
 *   GET  /api/projects
 *   GET  /api/projects/:id
 *   POST /api/projects
 *   PATCH /api/projects/:id
 */

export function listProjects(): Promise<Project[]> {
  // TODO: replace with `GET /api/projects`.
  return Promise.resolve(projects)
}

export function getProject(id: string): Promise<Project | undefined> {
  // TODO: replace with `GET /api/projects/:id`.
  return Promise.resolve(projects.find((project) => project.id === id))
}

export function createProject(data: Omit<Project, 'id'>): Promise<Project> {
  // TODO: replace with `POST /api/projects`.
  const project: Project = { ...data, id: `p-${Date.now()}` }
  return Promise.resolve(project)
}
