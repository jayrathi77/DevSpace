import { useState } from 'react'
import { Bot, CheckCircle2, FolderKanban, FileText, ListTodo } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Select } from '@/components/ui/Select'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { StatCard } from '@/components/dashboard/StatCard'
import { Skeleton } from '@/components/ui/Skeleton'
import { TaskChart } from '@/components/analytics/TaskChart'
import { ProjectChart } from '@/components/analytics/ProjectChart'
import { ActivityChart } from '@/components/analytics/ActivityChart'
import { TeamActivityChart } from '@/components/analytics/TeamActivityChart'
import { useSimulatedLoading } from '@/hooks/useSimulatedLoading'
import { analytics, dashboardStats } from '@/data/dummyData'

const periodOptions = [
  { value: 'week', label: 'Last 7 days' },
  { value: 'month', label: 'Last 30 days' },
  { value: 'quarter', label: 'Last quarter' },
]

export function Analytics() {
  const loading = useSimulatedLoading()
  const [period, setPeriod] = useState('week')

  const completedThisWeek = analytics.weeklyTaskCompletion.reduce(
    (total, day) => total + day.completed,
    0,
  )

  const aiUsageSeries = analytics.aiUsage.map((point) => ({
    label: point.week,
    value: point.queries,
  }))

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Insights into progress, AI usage and team productivity."
        actions={
          <Select
            name="period"
            aria-label="Time period"
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            className="w-40"
          >
            {periodOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </Select>
        }
      />

      {loading ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
            <Skeleton className="h-28" />
          </div>
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
            <StatCard
              label="Projects"
              value={dashboardStats.projects}
              icon={FolderKanban}
              accent="primary"
              trend={{ value: 8, direction: 'up', label: 'vs last period' }}
            />
            <StatCard
              label="Active Tasks"
              value={dashboardStats.activeTasks}
              icon={ListTodo}
              accent="info"
              trend={{ value: 4, direction: 'up', label: 'vs last period' }}
            />
            <StatCard
              label="Tasks Completed"
              value={completedThisWeek}
              icon={CheckCircle2}
              accent="success"
              trend={{ value: 12, direction: 'up', label: 'this week' }}
            />
            <StatCard
              label="Documents Indexed"
              value={dashboardStats.documents}
              icon={FileText}
              accent="warning"
            />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Weekly Task Completion</CardTitle>
                  <CardDescription>Tasks created vs completed this week</CardDescription>
                </div>
              </CardHeader>
              <TaskChart data={analytics.weeklyTaskCompletion} />
            </Card>

            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Project Progress</CardTitle>
                  <CardDescription>Completion by project</CardDescription>
                </div>
              </CardHeader>
              <ProjectChart data={analytics.projectProgress} />
            </Card>

            <Card>
              <CardHeader>
                <div>
                  <CardTitle>AI Assistant Usage</CardTitle>
                  <CardDescription>Queries answered per week</CardDescription>
                </div>
                <div className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Bot className="size-5" aria-hidden="true" />
                </div>
              </CardHeader>
              <ActivityChart data={aiUsageSeries} seriesName="AI queries" color="#4f46e5" />
            </Card>

            <Card>
              <CardHeader>
                <div>
                  <CardTitle>Team Productivity</CardTitle>
                  <CardDescription>Tasks completed per member</CardDescription>
                </div>
              </CardHeader>
              <TeamActivityChart data={analytics.teamActivity} />
            </Card>
          </div>
        </>
      )}
    </div>
  )
}
