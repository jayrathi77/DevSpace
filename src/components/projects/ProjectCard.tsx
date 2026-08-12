import { Link } from 'react-router-dom'
import { ArrowUpRight, ListTodo } from 'lucide-react'
import type { Project, User } from '@/types'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { formatRelativeTime } from '@/utils/format'
import { cn } from '@/utils/cn'

export interface ProjectCardProps {
  project: Project
  members: User[]
}

/**
 * Project card shown in the projects grid.
 */
export function ProjectCard({ project, members }: ProjectCardProps) {
  const projectMembers = members.filter((member) => project.memberIds.includes(member.id))

  return (
    <Card
      padding="none"
      className="group flex h-full flex-col transition-colors hover:border-primary/40"
    >
      <Link to={`/app/projects/${project.id}`} className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
            {project.name}
          </h3>
          <ArrowUpRight
            className="size-4 shrink-0 text-subtle transition-colors group-hover:text-primary"
            aria-hidden="true"
          />
        </div>

        <p className="mt-1.5 line-clamp-2 text-sm text-muted">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <Badge key={tech} variant="neutral">
              {tech}
            </Badge>
          ))}
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted">Progress</span>
            <span className="font-semibold text-foreground">{project.progress}%</span>
          </div>
          <div
            className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-elevated"
            role="progressbar"
            aria-valuenow={project.progress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`${project.name} progress`}
          >
            <div
              className={cn('h-full rounded-full transition-[width] duration-500', project.status === 'on-hold' ? 'bg-warning' : 'bg-primary')}
              style={{ width: `${project.progress}%` }}
            />
          </div>
        </div>
      </Link>

      <div className="flex items-center justify-between border-t border-border px-5 py-3.5">
        <div className="flex -space-x-1.5">
          {projectMembers.slice(0, 4).map((member) => (
            <Avatar
              key={member.id}
              name={member.name}
              color={member.avatarColor}
              size="sm"
              className="ring-2 ring-surface"
            />
          ))}
          {projectMembers.length > 4 && (
            <span className="flex size-8 items-center justify-center rounded-full bg-elevated text-xs font-medium text-muted ring-2 ring-surface">
              +{projectMembers.length - 4}
            </span>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs text-muted">
          <span className="flex items-center gap-1">
            <ListTodo className="size-3.5" aria-hidden="true" />
            {project.taskCount}
          </span>
          <span>{formatRelativeTime(project.lastActivity)}</span>
        </div>
      </div>
    </Card>
  )
}
