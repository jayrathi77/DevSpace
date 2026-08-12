import { Link } from 'react-router-dom'
import { ArrowLeft, GitBranch } from 'lucide-react'
import type { Project, User } from '@/types'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'

export interface ProjectHeaderProps {
  project: Project
  members: User[]
}

/**
 * Header block for the project details page: back link, name,
 * description, tech badges and team avatars.
 */
export function ProjectHeader({ project, members }: ProjectHeaderProps) {
  const projectMembers = members.filter((member) => project.memberIds.includes(member.id))

  return (
    <div>
      <Link
        to="/app/projects"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" aria-hidden="true" /> Projects
      </Link>

      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">{project.name}</h1>
            <Badge variant={project.status === 'on-hold' ? 'warning' : 'success'} dot>
              {project.status === 'on-hold' ? 'On hold' : 'Active'}
            </Badge>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{project.description}</p>

          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {project.technologies.map((tech) => (
              <Badge key={tech} variant="primary">
                {tech}
              </Badge>
            ))}
            <span className="ml-2 inline-flex items-center gap-1.5 text-sm text-muted">
              <GitBranch className="size-4" aria-hidden="true" />
              {project.repository}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex -space-x-1.5">
            {projectMembers.map((member) => (
              <Avatar
                key={member.id}
                name={member.name}
                color={member.avatarColor}
                size="lg"
                status={member.status}
                className="ring-2 ring-surface"
              />
            ))}
          </div>
          <span className="text-sm text-muted">{projectMembers.length} members</span>
        </div>
      </div>
    </div>
  )
}
