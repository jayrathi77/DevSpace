import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Project } from '@/types'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'

/**
 * Compact list of projects with progress bars for the dashboard.
 */
export function ProjectProgress({ projects }: { projects: Project[] }) {
  return (
    <Card className="h-full">
      <CardHeader>
        <div>
          <CardTitle>Project Progress</CardTitle>
          <CardDescription>Completion across active projects</CardDescription>
        </div>
      </CardHeader>

      <ul className="space-y-5">
        {projects.map((project) => (
          <li key={project.id}>
            <div className="flex items-center justify-between gap-3">
              <Link
                to={`/app/projects/${project.id}`}
                className="truncate text-sm font-medium text-foreground transition-colors hover:text-primary"
              >
                {project.name}
              </Link>
              <span className="shrink-0 text-sm font-semibold text-muted">{project.progress}%</span>
            </div>
            <div
              className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-elevated"
              role="progressbar"
              aria-valuenow={project.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${project.name} progress`}
            >
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-500"
                style={{ width: `${project.progress}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <Link
        to="/app/projects"
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-hover"
      >
        View all projects <ArrowRight className="size-4" aria-hidden="true" />
      </Link>
    </Card>
  )
}
