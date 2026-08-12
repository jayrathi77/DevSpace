import { BookOpen, GitPullRequest, ListTodo, TrendingUp } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Project } from '@/types'
import { Card } from '@/components/ui/Card'
import { cn } from '@/utils/cn'

export interface ProjectStatsProps {
  project: Project
  activeTasks: number
  documents: number
}

interface StatItem {
  label: string
  value: string
  icon: LucideIcon
  accent: string
}

/**
 * Quick metrics row on the project details page.
 */
export function ProjectStats({ project, activeTasks, documents }: ProjectStatsProps) {
  const stats: StatItem[] = [
    {
      label: 'Progress',
      value: `${project.progress}%`,
      icon: TrendingUp,
      accent: 'bg-primary-soft text-primary',
    },
    {
      label: 'Active Tasks',
      value: String(activeTasks),
      icon: ListTodo,
      accent: 'bg-info-soft text-info',
    },
    {
      label: 'Knowledge Docs',
      value: String(documents),
      icon: BookOpen,
      accent: 'bg-success-soft text-success',
    },
    {
      label: 'Open Pull Requests',
      value: '5',
      icon: GitPullRequest,
      accent: 'bg-warning-soft text-warning',
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="flex items-center gap-3.5">
          <span className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', stat.accent)}>
            <stat.icon className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-lg font-bold leading-tight text-foreground">{stat.value}</p>
            <p className="truncate text-xs text-muted">{stat.label}</p>
          </div>
        </Card>
      ))}
    </div>
  )
}
