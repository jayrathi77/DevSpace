import {
  BookOpen,
  FolderKanban,
  ListTodo,
  Sparkles,
  Zap,
} from 'lucide-react'
import { StatCard } from '@/components/dashboard/StatCard'
import { ProjectProgress } from '@/components/dashboard/ProjectProgress'
import { TaskOverview } from '@/components/dashboard/TaskOverview'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { TaskChart } from '@/components/analytics/TaskChart'
import { ActivityChart } from '@/components/analytics/ActivityChart'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Skeleton } from '@/components/ui/Skeleton'
import { LinkButton } from '@/components/ui/LinkButton'
import { useSimulatedLoading } from '@/hooks/useSimulatedLoading'
import {
  activity,
  analytics,
  currentUser,
  dashboardStats,
  projects,
  repositoryActivity,
  tasks,
} from '@/data/dummyData'
import { formatGreetingDate, greeting } from '@/utils/format'

export function Dashboard() {
  const loading = useSimulatedLoading()

  const firstName = currentUser.name.split(' ')[0]
  const activeTasks = tasks.filter((task) => task.status !== 'done').length
  const weeklyActivity = repositoryActivity.map((point) => ({
    label: point.label,
    value: point.commits,
  }))

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {greeting()}, {firstName} <span aria-hidden="true">👋</span>
          </h1>
          <p className="mt-1 text-sm text-muted">Here's what's happening across your workspace.</p>
          <p className="mt-0.5 text-xs text-subtle">{formatGreetingDate()}</p>
        </div>
        <div className="flex items-center gap-2">
          <LinkButton to="/app/ai-assistant" variant="outline" size="sm">
            <Sparkles className="size-4" aria-hidden="true" /> Ask AI
          </LinkButton>
          <LinkButton to="/app/tasks" size="sm">
            <Zap className="size-4" aria-hidden="true" /> New Task
          </LinkButton>
        </div>
      </div>

      {loading ? (
        <DashboardSkeleton />
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard
              label="Projects"
              value={dashboardStats.projects}
              icon={FolderKanban}
              accent="primary"
              trend={{ value: 25, direction: 'up', label: 'vs last month' }}
            />
            <StatCard
              label="Active Tasks"
              value={activeTasks}
              icon={ListTodo}
              accent="info"
              trend={{ value: 8, direction: 'up', label: 'vs last week' }}
            />
            <StatCard
              label="Knowledge Documents"
              value={dashboardStats.documents}
              icon={BookOpen}
              accent="success"
              trend={{ value: 12, direction: 'up', label: 'this month' }}
            />
            <StatCard
              label="AI Queries"
              value={dashboardStats.aiQueries}
              icon={Sparkles}
              accent="warning"
              trend={{ value: 18, direction: 'up', label: 'vs last week' }}
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-3">
            <ProjectProgress projects={projects.slice(0, 3)} />
            <TaskOverview tasks={tasks} />
            <RecentActivity items={activity.slice(0, 6)} />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Task Completion</CardTitle>
                  <CardDescription>Created vs completed, this week</CardDescription>
                </div>
              </CardHeader>
              <TaskChart data={analytics.weeklyTaskCompletion} />
            </Card>

            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Weekly Activity</CardTitle>
                  <CardDescription>Commits across connected repositories</CardDescription>
                </div>
              </CardHeader>
              <ActivityChart data={weeklyActivity} seriesName="Commits" color="#10b981" />
            </Card>
          </div>
        </>
      )}
    </div>
  )
}

function DashboardSkeleton() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-28" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <Skeleton key={index} className="h-72" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {Array.from({ length: 2 }).map((_, index) => (
          <Skeleton key={index} className="h-80" />
        ))}
      </div>
    </div>
  )
}
