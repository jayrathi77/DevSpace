export type TaskStatus =
  | 'backlog'
  | 'todo'
  | 'in-progress'
  | 'code-review'
  | 'done'

export type TaskPriority = 'high' | 'medium' | 'low'

export type UserRole = 'admin' | 'developer' | 'manager'

export type UserStatus = 'online' | 'away' | 'offline'

export type DocumentStatus = 'ready' | 'processing' | 'failed'

export type DocumentCategory =
  | 'architecture'
  | 'api'
  | 'engineering'
  | 'troubleshooting'
  | 'project'

export type ChatRole = 'user' | 'assistant'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatarColor: string
  status: UserStatus
}

export interface Organization {
  id: string
  name: string
  plan: string
  memberCount: number
}

export type ProjectStatus = 'active' | 'on-hold' | 'archived'

export interface Project {
  id: string
  name: string
  description: string
  technologies: string[]
  progress: number
  memberIds: string[]
  taskCount: number
  lastActivity: string
  status: ProjectStatus
  repository: string
}

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  label: string
  assigneeId: string
  projectId: string
  dueDate: string
  createdAt: string
}

export interface Document {
  id: string
  name: string
  type: string
  category: DocumentCategory
  size: string
  status: DocumentStatus
  updatedAt: string
  uploadedBy: string
}

export interface TeamMember {
  id: string
  name: string
  role: UserRole
  email: string
  avatarColor: string
  status: UserStatus
  projects: string[]
  lastActive: string
}

export interface ActivityItem {
  id: string
  actor: string
  action: string
  target: string
  timestamp: string
  kind: 'task' | 'document' | 'pr' | 'comment' | 'member'
}

export interface Repository {
  id: string
  name: string
  owner: string
  description: string
  stars: number
  forks: number
  issues: number
  pullRequests: number
  languages: { name: string; percent: number }[]
  updatedAt: string
}

export interface RepositoryActivityPoint {
  label: string
  commits: number
  issues: number
  pullRequests: number
}

export interface IndexedKnowledge {
  name: string
  status: 'indexed' | 'processing' | 'failed'
}

export interface ChatSource {
  id: string
  title: string
  type: string
  project: string
}

export type ChatFeedback = 'up' | 'down'

export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
  sources?: ChatSource[]
  timestamp: string
  feedback: ChatFeedback | null
}

export interface DashboardStats {
  projects: number
  activeTasks: number
  documents: number
  aiQueries: number
}

export interface ProjectProgress {
  name: string
  progress: number
}

export interface WeeklyTaskCompletion {
  day: string
  completed: number
  created: number
}

export interface TeamActivity {
  name: string
  tasks: number
}

export interface AiUsage {
  week: string
  queries: number
}

export interface AnalyticsData {
  weeklyTaskCompletion: WeeklyTaskCompletion[]
  projectProgress: ProjectProgress[]
  teamActivity: TeamActivity[]
  aiUsage: AiUsage[]
}
