import { FolderKanban } from 'lucide-react'
import type { Project, User } from '@/types'
import { ProjectCard } from './ProjectCard'
import { EmptyState } from '@/components/ui/EmptyState'
import { Button } from '@/components/ui/Button'

export interface ProjectGridProps {
  projects: Project[]
  members: User[]
  onCreate?: () => void
}

/**
 * Responsive grid of project cards with a shared empty state.
 */
export function ProjectGrid({ projects, members, onCreate }: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <EmptyState
        icon={FolderKanban}
        title="No projects found"
        description="Adjust your search or create a new project to get started."
        action={onCreate && <Button onClick={onCreate}>New Project</Button>}
      />
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} members={members} />
      ))}
    </div>
  )
}
