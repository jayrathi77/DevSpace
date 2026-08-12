import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  FolderKanban,
  Sparkles,
} from 'lucide-react'
import { ProjectHeader } from '@/components/projects/ProjectHeader'
import { ProjectStats } from '@/components/projects/ProjectStats'
import { RecentActivity } from '@/components/dashboard/RecentActivity'
import { Tabs } from '@/components/ui/Tabs'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { EmptyState } from '@/components/ui/EmptyState'
import { LinkButton } from '@/components/ui/LinkButton'
import { useSimulatedLoading } from '@/hooks/useSimulatedLoading'
import { Skeleton } from '@/components/ui/Skeleton'
import {
  activity,
  documents,
  projects,
  tasks,
  teamMembers,
  users,
} from '@/data/dummyData'
import { formatRelativeTime } from '@/utils/format'
import {
  documentStatusLabels,
  documentStatusVariants,
  roleLabels,
  taskPriorityLabels,
  taskPriorityVariants,
  taskStatusLabels,
} from '@/utils/presentation'

export function ProjectDetails() {
  const { projectId } = useParams<{ projectId: string }>()
  const [activeTab, setActiveTab] = useState('overview')
  const loading = useSimulatedLoading()

  const project = useMemo(
    () => projects.find((item) => item.id === projectId),
    [projectId],
  )

  if (!project) {
    return (
      <EmptyState
        icon={FolderKanban}
        title="Project not found"
        description="This project may have been removed or the link is incorrect."
        action={<LinkButton to="/app/projects">Back to Projects</LinkButton>}
      />
    )
  }

  const projectMembers = users.filter((member) => project.memberIds.includes(member.id))
  const projectTasks = tasks.filter((task) => task.projectId === project.id)
  const activeTasks = projectTasks.filter((task) => task.status !== 'done').length
  const projectDocuments = documents.slice(0, 4)

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'tasks', label: 'Tasks', badge: projectTasks.length },
    { id: 'documents', label: 'Documents', badge: projectDocuments.length },
    { id: 'github', label: 'GitHub' },
    { id: 'ai', label: 'AI Assistant' },
  ]

  return (
    <div className="space-y-6">
      <ProjectHeader project={project} members={projectMembers} />

      <Tabs items={tabs} activeId={activeTab} onChange={setActiveTab} />

      {loading ? (
        <Skeleton className="h-80" />
      ) : (
        <div className="animate-fade-in-up">
          {activeTab === 'overview' && (
            <OverviewTab project={project} activeTasks={activeTasks} documents={projectDocuments.length} />
          )}
          {activeTab === 'tasks' && <TasksTab />}
          {activeTab === 'documents' && <DocumentsTab />}
          {activeTab === 'github' && <GithubTab repository={project.repository} />}
          {activeTab === 'ai' && <AiTab projectName={project.name} />}
        </div>
      )}
    </div>
  )
}

function OverviewTab({ project, activeTasks, documents }: { project: (typeof projects)[number]; activeTasks: number; documents: number }) {
  const projectMembers = teamMembers.filter((member) => project.memberIds.includes(member.id))

  return (
    <div className="space-y-6">
      <ProjectStats project={project} activeTasks={activeTasks} documents={documents} />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <div>
              <CardTitle>Project Progress</CardTitle>
              <CardDescription>Overall completion</CardDescription>
            </div>
          </CardHeader>
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold tracking-tight text-foreground">{project.progress}%</span>
            <div
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-elevated"
              role="progressbar"
              aria-valuenow={project.progress}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="h-full rounded-full bg-primary" style={{ width: `${project.progress}%` }} />
            </div>
          </div>
          <dl className="mt-5 space-y-2.5 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Repository</dt>
              <dd className="font-medium text-foreground">{project.repository}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Status</dt>
              <dd className="font-medium text-foreground capitalize">{project.status}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Last activity</dt>
              <dd className="font-medium text-foreground">{formatRelativeTime(project.lastActivity)}</dd>
            </div>
          </dl>
        </Card>

        <RecentActivity items={activity.slice(0, 5)} />

        <Card>
          <CardHeader>
            <div>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>{projectMembers.length} members on this project</CardDescription>
            </div>
          </CardHeader>
          <ul className="space-y-4">
            {projectMembers.map((member) => (
              <li key={member.id} className="flex items-center gap-3">
                <Avatar name={member.name} color={member.avatarColor} size="md" status={member.status} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{member.name}</p>
                  <p className="text-xs text-muted">{roleLabels[member.role]}</p>
                </div>
                <span className="text-xs text-subtle">{formatRelativeTime(member.lastActive)}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  )
}

function TasksTab() {
  const { projectId } = useParams<{ projectId: string }>()
  const projectTasks = tasks.filter((task) => task.projectId === projectId)

  if (projectTasks.length === 0) {
    return <EmptyState icon={FolderKanban} title="No tasks yet" description="Create tasks to track work on this project." />
  }

  return (
    <Card padding="none" className="overflow-hidden">
      <ul className="divide-y divide-border">
        {projectTasks.map((task) => {
          const assignee = users.find((user) => user.id === task.assigneeId)
          return (
            <li key={task.id} className="flex flex-wrap items-center gap-3 px-5 py-4">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-foreground">{task.title}</p>
                <p className="mt-0.5 text-xs text-muted">{taskStatusLabels[task.status]}</p>
              </div>
              <Badge variant={taskPriorityVariants[task.priority]}>{taskPriorityLabels[task.priority]}</Badge>
              <Badge variant="neutral">{task.label}</Badge>
              {assignee && <Avatar name={assignee.name} color={assignee.avatarColor} size="sm" />}
              <span className="text-xs text-muted">Due {formatRelativeTime(task.dueDate)}</span>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

function DocumentsTab() {
  return (
    <Card padding="none" className="overflow-hidden">
      <ul className="divide-y divide-border">
        {documents.slice(0, 6).map((document) => (
          <li key={document.id} className="flex items-center gap-3 px-5 py-3.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-elevated text-muted">
              <FileText className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{document.name}</p>
              <p className="text-xs text-muted">
                {document.type} · {document.size}
              </p>
            </div>
            <Badge variant={documentStatusVariants[document.status]} dot>
              {documentStatusLabels[document.status]}
            </Badge>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function GithubTab({ repository }: { repository: string }) {
  return (
    <Card className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-elevated text-foreground">
        <BookOpen className="size-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-sm font-semibold text-foreground">GitHub integration</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">
        Connect and index <span className="font-medium text-foreground">{repository}</span> so the AI
        assistant can answer questions grounded in its issues, PRs and documentation.
      </p>
      <div className="mt-5">
        <LinkButton to="/app/github" variant="outline">
          <ArrowUpRight className="size-4" aria-hidden="true" /> Open GitHub Integration
        </LinkButton>
      </div>
    </Card>
  )
}

function AiTab({ projectName }: { projectName: string }) {
  return (
    <Card className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">
        <Sparkles className="size-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-sm font-semibold text-foreground">Ask about {projectName}</h3>
      <p className="mt-1 max-w-sm text-sm text-muted">
        Ask the AI assistant about this project's architecture, APIs, deployments and engineering practices.
      </p>
      <div className="mt-5">
        <LinkButton to="/app/ai-assistant">
          <Sparkles className="size-4" aria-hidden="true" /> Ask the AI Assistant
        </LinkButton>
      </div>
    </Card>
  )
}
