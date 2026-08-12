import { GitFork, GitPullRequest, MessageSquareWarning, Star } from 'lucide-react'
import { Card } from '@/components/ui/Card'

export interface GitHubStatsProps {
  stars: number
  forks: number
  issues: number
  pullRequests: number
}

const statItems = [
  { key: 'stars', label: 'Stars', icon: Star, classes: 'bg-warning-soft text-warning' },
  { key: 'forks', label: 'Forks', icon: GitFork, classes: 'bg-info-soft text-info' },
  { key: 'issues', label: 'Issues', icon: MessageSquareWarning, classes: 'bg-danger-soft text-danger' },
  { key: 'pullRequests', label: 'Pull Requests', icon: GitPullRequest, classes: 'bg-success-soft text-success' },
] as const

/**
 * Quick repository metric tiles.
 */
export function GitHubStats({ stars, forks, issues, pullRequests }: GitHubStatsProps) {
  const values = { stars, forks, issues, pullRequests }

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {statItems.map((item) => (
        <Card key={item.key} className="flex items-center gap-3.5">
          <span className={`flex size-10 shrink-0 items-center justify-center rounded-lg ${item.classes}`}>
            <item.icon className="size-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-lg font-bold leading-tight text-foreground">{values[item.key]}</p>
            <p className="truncate text-xs text-muted">{item.label}</p>
          </div>
        </Card>
      ))}
    </div>
  )
}
