import type {
  ActivityItem,
  AnalyticsData,
  ChatMessage,
  DashboardStats,
  Document,
  IndexedKnowledge,
  Organization,
  Project,
  Repository,
  RepositoryActivityPoint,
  Task,
  TeamMember,
  User,
} from '@/types'

/* ------------------------------------------------------------------ */
/* Date helpers — dates are generated relative to "now" so the demo    */
/* always looks fresh. In a real app these come from the backend.      */
/* ------------------------------------------------------------------ */

function daysFromNow(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

function hoursAgo(hours: number): string {
  const d = new Date()
  d.setHours(d.getHours() - hours)
  return d.toISOString()
}

function daysAgo(days: number): string {
  const d = new Date()
  d.setDate(d.getDate() - days)
  return d.toISOString()
}

function weekLabel(weeksAgo: number): string {
  const d = new Date()
  const daysSinceMonday = (d.getDay() + 6) % 7
  d.setDate(d.getDate() - daysSinceMonday - weeksAgo * 7)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

/* ------------------------------------------------------------------ */
/* Users & organization                                                */
/* ------------------------------------------------------------------ */

export const currentUser: User = {
  id: 'u1',
  name: 'Jay Rathi',
  email: 'jay@devspace.io',
  role: 'admin',
  avatarColor: '#4f46e5',
  status: 'online',
}

export const organization: Organization = {
  id: 'org-1',
  name: 'Nimbus Labs',
  plan: 'Scale',
  memberCount: 12,
}

export const users: User[] = [
  currentUser,
  {
    id: 'u2',
    name: 'Manasi Rane',
    email: 'manasi@devspace.io',
    role: 'developer',
    avatarColor: '#0ea5e9',
    status: 'online',
  },
  {
    id: 'u3',
    name: 'Raman Vhantale',
    email: 'raman@devspace.io',
    role: 'developer',
    avatarColor: '#f59e0b',
    status: 'away',
  },
  {
    id: 'u4',
    name: 'Sharwari Rajput',
    email: 'shwari@devspace.io',
    role: 'manager',
    avatarColor: '#10b981',
    status: 'online',
  },
]

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    id: 'p1',
    name: 'E-Commerce Platform',
    description:
      'Full-featured storefront with cart, checkout and inventory management.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Redis'],
    progress: 78,
    memberIds: ['u1', 'u2', 'u3', 'u4'],
    taskCount: 10,
    lastActivity: hoursAgo(2),
    status: 'active',
    repository: 'e-commerce-platform',
  },
  {
    id: 'p2',
    name: 'Payment Service',
    description:
      'Microservice handling payment processing, webhooks and billing events.',
    technologies: ['Node.js', 'PostgreSQL', 'Redis'],
    progress: 64,
    memberIds: ['u1', 'u2', 'u3'],
    taskCount: 8,
    lastActivity: hoursAgo(6),
    status: 'active',
    repository: 'payment-service',
  },
  {
    id: 'p3',
    name: 'Employee Management',
    description:
      'Internal HR suite for onboarding, leave, payroll and performance review.',
    technologies: ['React', 'Express', 'MongoDB'],
    progress: 91,
    memberIds: ['u1', 'u4'],
    taskCount: 6,
    lastActivity: daysAgo(1),
    status: 'active',
    repository: 'employee-management',
  },
  {
    id: 'p4',
    name: 'Developer Platform',
    description:
      'Internal developer platform with docs, API catalogue and CI/CD tooling.',
    technologies: ['TypeScript', 'Next.js', 'PostgreSQL'],
    progress: 45,
    memberIds: ['u2', 'u3', 'u4'],
    taskCount: 7,
    lastActivity: daysAgo(2),
    status: 'active',
    repository: 'developer-platform',
  },
  {
    id: 'p5',
    name: 'Mobile App Backend',
    description: 'REST + WebSocket API powering the mobile applications.',
    technologies: ['Node.js', 'MongoDB', 'Socket.io'],
    progress: 32,
    memberIds: ['u1', 'u3'],
    taskCount: 5,
    lastActivity: daysAgo(3),
    status: 'on-hold',
    repository: 'mobile-app-backend',
  },
]

/* ------------------------------------------------------------------ */
/* Tasks (18 active across backlog → code review, plus completed)      */
/* ------------------------------------------------------------------ */

export const tasks: Task[] = [
  {
    id: 't1',
    title: 'Implement JWT Authentication',
    description:
      'Add login, token refresh and protected-route middleware using JWT.',
    status: 'in-progress',
    priority: 'high',
    label: 'Backend',
    assigneeId: 'u1',
    projectId: 'p1',
    dueDate: daysFromNow(4),
    createdAt: daysAgo(6),
  },
  {
    id: 't2',
    title: 'Create Payment API',
    description: 'Build the create-checkout-session endpoint for card payments.',
    status: 'code-review',
    priority: 'high',
    label: 'Backend',
    assigneeId: 'u2',
    projectId: 'p2',
    dueDate: daysFromNow(2),
    createdAt: daysAgo(8),
  },
  {
    id: 't3',
    title: 'Build Dashboard Analytics',
    description: 'Render sales analytics with daily and monthly aggregations.',
    status: 'todo',
    priority: 'medium',
    label: 'Frontend',
    assigneeId: 'u3',
    projectId: 'p1',
    dueDate: daysFromNow(7),
    createdAt: daysAgo(3),
  },
  {
    id: 't4',
    title: 'Set up Redis caching layer',
    description: 'Cache product listings and session data in Redis.',
    status: 'todo',
    priority: 'medium',
    label: 'Backend',
    assigneeId: 'u1',
    projectId: 'p1',
    dueDate: daysFromNow(6),
    createdAt: daysAgo(4),
  },
  {
    id: 't5',
    title: 'Add role-based access control',
    description: 'Protect admin endpoints with an RBAC middleware.',
    status: 'backlog',
    priority: 'high',
    label: 'Backend',
    assigneeId: 'u2',
    projectId: 'p1',
    dueDate: daysFromNow(12),
    createdAt: daysAgo(5),
  },
  {
    id: 't6',
    title: 'Design checkout flow',
    description: 'Create Figma prototype for the checkout and confirmation flow.',
    status: 'backlog',
    priority: 'low',
    label: 'Design',
    assigneeId: 'u4',
    projectId: 'p1',
    dueDate: daysFromNow(15),
    createdAt: daysAgo(6),
  },
  {
    id: 't7',
    title: 'Write webhook signature verification',
    description: 'Verify Stripe webhook signatures before handling events.',
    status: 'in-progress',
    priority: 'high',
    label: 'Backend',
    assigneeId: 'u2',
    projectId: 'p2',
    dueDate: daysFromNow(3),
    createdAt: daysAgo(7),
  },
  {
    id: 't8',
    title: 'Implement payment retry queue',
    description: 'Use BullMQ to retry failed payment webhook deliveries.',
    status: 'backlog',
    priority: 'medium',
    label: 'Backend',
    assigneeId: 'u1',
    projectId: 'p2',
    dueDate: daysFromNow(10),
    createdAt: daysAgo(2),
  },
  {
    id: 't9',
    title: 'Database indexes for invoices',
    description: 'Add composite indexes for invoice queries.',
    status: 'todo',
    priority: 'medium',
    label: 'Database',
    assigneeId: 'u3',
    projectId: 'p2',
    dueDate: daysFromNow(5),
    createdAt: daysAgo(3),
  },
  {
    id: 't10',
    title: 'Refund flow API',
    description: 'Implement refund and partial-refund endpoints.',
    status: 'backlog',
    priority: 'low',
    label: 'Backend',
    assigneeId: 'u2',
    projectId: 'p2',
    dueDate: daysFromNow(18),
    createdAt: daysAgo(4),
  },
  {
    id: 't11',
    title: 'Onboarding wizard',
    description: 'Build multi-step onboarding for new employees.',
    status: 'code-review',
    priority: 'medium',
    label: 'Frontend',
    assigneeId: 'u3',
    projectId: 'p3',
    dueDate: daysFromNow(1),
    createdAt: daysAgo(9),
  },
  {
    id: 't12',
    title: 'Leave management module',
    description: 'Create leave request and approval workflows.',
    status: 'in-progress',
    priority: 'medium',
    label: 'Frontend',
    assigneeId: 'u4',
    projectId: 'p3',
    dueDate: daysFromNow(4),
    createdAt: daysAgo(5),
  },
  {
    id: 't13',
    title: 'Export payroll reports',
    description: 'Generate monthly payroll CSV exports.',
    status: 'todo',
    priority: 'low',
    label: 'Backend',
    assigneeId: 'u1',
    projectId: 'p3',
    dueDate: daysFromNow(9),
    createdAt: daysAgo(3),
  },
  {
    id: 't14',
    title: 'Performance review cycle',
    description: 'Implement review forms and 360-degree feedback.',
    status: 'backlog',
    priority: 'medium',
    label: 'Full-stack',
    assigneeId: 'u4',
    projectId: 'p3',
    dueDate: daysFromNow(20),
    createdAt: daysAgo(2),
  },
  {
    id: 't15',
    title: 'API documentation site',
    description: 'Host Swagger UI and versioned API docs.',
    status: 'code-review',
    priority: 'medium',
    label: 'Docs',
    assigneeId: 'u2',
    projectId: 'p4',
    dueDate: daysFromNow(3),
    createdAt: daysAgo(6),
  },
  {
    id: 't16',
    title: 'CI pipeline for docs',
    description: 'Deploy documentation on every merge to main.',
    status: 'todo',
    priority: 'low',
    label: 'DevOps',
    assigneeId: 'u3',
    projectId: 'p4',
    dueDate: daysFromNow(8),
    createdAt: daysAgo(4),
  },
  {
    id: 't17',
    title: 'WebSocket auth handshake',
    description: 'Authenticate socket connections with the access token.',
    status: 'in-progress',
    priority: 'high',
    label: 'Backend',
    assigneeId: 'u1',
    projectId: 'p5',
    dueDate: daysFromNow(6),
    createdAt: daysAgo(5),
  },
  {
    id: 't18',
    title: 'Rate limiting middleware',
    description: 'Add rate limits for public API endpoints.',
    status: 'backlog',
    priority: 'medium',
    label: 'Backend',
    assigneeId: 'u3',
    projectId: 'p5',
    dueDate: daysFromNow(11),
    createdAt: daysAgo(3),
  },
  {
    id: 't19',
    title: 'Product listing page',
    description: 'Responsive product grid with filters.',
    status: 'done',
    priority: 'high',
    label: 'Frontend',
    assigneeId: 'u3',
    projectId: 'p1',
    dueDate: daysAgo(2),
    createdAt: daysAgo(14),
  },
  {
    id: 't20',
    title: 'User registration endpoint',
    description: 'Create account endpoint with email validation.',
    status: 'done',
    priority: 'high',
    label: 'Backend',
    assigneeId: 'u1',
    projectId: 'p1',
    dueDate: daysAgo(5),
    createdAt: daysAgo(16),
  },
  {
    id: 't21',
    title: 'Cart state management',
    description: 'Persist cart across sessions with Redux.',
    status: 'done',
    priority: 'medium',
    label: 'Frontend',
    assigneeId: 'u3',
    projectId: 'p1',
    dueDate: daysAgo(7),
    createdAt: daysAgo(20),
  },
  {
    id: 't22',
    title: 'Webhook event store',
    description: 'Persist incoming webhook events for auditing.',
    status: 'done',
    priority: 'medium',
    label: 'Backend',
    assigneeId: 'u2',
    projectId: 'p2',
    dueDate: daysAgo(3),
    createdAt: daysAgo(12),
  },
  {
    id: 't23',
    title: 'Employee directory',
    description: 'Searchable employee directory with profiles.',
    status: 'done',
    priority: 'medium',
    label: 'Frontend',
    assigneeId: 'u4',
    projectId: 'p3',
    dueDate: daysAgo(6),
    createdAt: daysAgo(18),
  },
  {
    id: 't24',
    title: 'Annual leave balance API',
    description: 'Compute leave balance from accrual rules.',
    status: 'done',
    priority: 'low',
    label: 'Backend',
    assigneeId: 'u1',
    projectId: 'p3',
    dueDate: daysAgo(9),
    createdAt: daysAgo(22),
  },
]

/* ------------------------------------------------------------------ */
/* Documents                                                           */
/* ------------------------------------------------------------------ */

export const documents: Document[] = [
  {
    id: 'd1',
    name: 'authentication.md',
    type: 'Markdown',
    category: 'api',
    size: '24 KB',
    status: 'ready',
    updatedAt: hoursAgo(3),
    uploadedBy: 'Jay Rathi',
  },
  {
    id: 'd2',
    name: 'system-architecture.pdf',
    type: 'PDF',
    category: 'architecture',
    size: '1.2 MB',
    status: 'ready',
    updatedAt: hoursAgo(8),
    uploadedBy: 'Sharwari Rajput',
  },
  {
    id: 'd3',
    name: 'deployment-guide.md',
    type: 'Markdown',
    category: 'engineering',
    size: '18 KB',
    status: 'processing',
    updatedAt: hoursAgo(1),
    uploadedBy: 'Raman Vhantale',
  },
  {
    id: 'd4',
    name: 'database-architecture.pdf',
    type: 'PDF',
    category: 'architecture',
    size: '860 KB',
    status: 'ready',
    updatedAt: daysAgo(1),
    uploadedBy: 'Manasi Rane',
  },
  {
    id: 'd5',
    name: 'api-reference.yaml',
    type: 'YAML',
    category: 'api',
    size: '42 KB',
    status: 'ready',
    updatedAt: daysAgo(2),
    uploadedBy: 'Manasi Rane',
  },
  {
    id: 'd6',
    name: 'redis-cache-troubleshooting.md',
    type: 'Markdown',
    category: 'troubleshooting',
    size: '12 KB',
    status: 'ready',
    updatedAt: daysAgo(3),
    uploadedBy: 'Jay Rathi',
  },
  {
    id: 'd7',
    name: 'checkout-flow-docs.md',
    type: 'Markdown',
    category: 'project',
    size: '9 KB',
    status: 'failed',
    updatedAt: daysAgo(4),
    uploadedBy: 'Raman Vhantale',
  },
  {
    id: 'd8',
    name: 'microservices-patterns.pdf',
    type: 'PDF',
    category: 'engineering',
    size: '2.4 MB',
    status: 'ready',
    updatedAt: daysAgo(5),
    uploadedBy: 'Sharwari Rajput',
  },
]

/* ------------------------------------------------------------------ */
/* Team & activity                                                     */
/* ------------------------------------------------------------------ */

export const teamMembers: TeamMember[] = [
  {
    id: 'u1',
    name: 'Jay Rathi',
    role: 'admin',
    email: 'jay@devspace.io',
    avatarColor: '#4f46e5',
    status: 'online',
    projects: ['E-Commerce Platform', 'Payment Service', 'Employee Management'],
    lastActive: hoursAgo(1),
  },
  {
    id: 'u2',
    name: 'Manasi Rane',
    role: 'developer',
    email: 'manasi@devspace.io',
    avatarColor: '#0ea5e9',
    status: 'online',
    projects: ['E-Commerce Platform', 'Payment Service'],
    lastActive: hoursAgo(2),
  },
  {
    id: 'u3',
    name: 'Raman Vhantale',
    role: 'developer',
    email: 'raman@devspace.io',
    avatarColor: '#f59e0b',
    status: 'away',
    projects: ['E-Commerce Platform', 'Payment Service', 'Employee Management'],
    lastActive: hoursAgo(4),
  },
  {
    id: 'u4',
    name: 'Sharwari Rajput',
    role: 'manager',
    email: 'shwari@devspace.io',
    avatarColor: '#10b981',
    status: 'online',
    projects: ['E-Commerce Platform', 'Employee Management'],
    lastActive: hoursAgo(1),
  },
]

export const activity: ActivityItem[] = [
  {
    id: 'a1',
    actor: 'Jay Rathi',
    action: 'completed',
    target: 'JWT Authentication',
    timestamp: hoursAgo(1),
    kind: 'task',
  },
  {
    id: 'a2',
    actor: 'Manasi Rane',
    action: 'uploaded',
    target: 'API Documentation',
    timestamp: hoursAgo(3),
    kind: 'document',
  },
  {
    id: 'a3',
    actor: 'Raman Vhantale',
    action: 'created',
    target: 'Payment API Integration',
    timestamp: hoursAgo(5),
    kind: 'task',
  },
  {
    id: 'a4',
    actor: 'Sharwari Rajput',
    action: 'merged',
    target: 'PR #124',
    timestamp: hoursAgo(8),
    kind: 'pr',
  },
  {
    id: 'a5',
    actor: 'Manasi Rane',
    action: 'commented on',
    target: 'Implement JWT Authentication',
    timestamp: hoursAgo(10),
    kind: 'comment',
  },
  {
    id: 'a6',
    actor: 'Jay Rathi',
    action: 'invited',
    target: 'Neha Joshi to the team',
    timestamp: daysAgo(1),
    kind: 'member',
  },
  {
    id: 'a7',
    actor: 'Raman Vhantale',
    action: 'pushed 4 commits to',
    target: 'payment-service',
    timestamp: daysAgo(1),
    kind: 'pr',
  },
]

/* ------------------------------------------------------------------ */
/* GitHub                                                              */
/* ------------------------------------------------------------------ */

export const repository: Repository = {
  id: 'r1',
  name: 'developer-platform',
  owner: 'nimbus-labs',
  description: 'Internal developer platform — docs, APIs and CI/CD tooling.',
  stars: 24,
  forks: 8,
  issues: 12,
  pullRequests: 8,
  languages: [
    { name: 'TypeScript', percent: 62 },
    { name: 'Python', percent: 24 },
    { name: 'CSS', percent: 14 },
  ],
  updatedAt: hoursAgo(2),
}

export const repositoryActivity: RepositoryActivityPoint[] = [
  { label: weekLabel(5), commits: 12, issues: 3, pullRequests: 2 },
  { label: weekLabel(4), commits: 18, issues: 5, pullRequests: 4 },
  { label: weekLabel(3), commits: 15, issues: 4, pullRequests: 3 },
  { label: weekLabel(2), commits: 22, issues: 7, pullRequests: 5 },
  { label: weekLabel(1), commits: 28, issues: 6, pullRequests: 6 },
  { label: weekLabel(0), commits: 24, issues: 4, pullRequests: 5 },
]

export const indexedKnowledge: IndexedKnowledge[] = [
  { name: 'README.md', status: 'indexed' },
  { name: 'Documentation', status: 'indexed' },
  { name: 'Issues', status: 'indexed' },
  { name: 'Pull Requests', status: 'processing' },
]

/* ------------------------------------------------------------------ */
/* AI Assistant                                                        */
/* ------------------------------------------------------------------ */

export const suggestedQuestions: string[] = [
  'How does authentication work?',
  'Explain the database architecture.',
  'How do I deploy this project?',
  'Which API handles user registration?',
]

export const initialChatMessages: ChatMessage[] = [
  {
    id: 'm1',
    role: 'user',
    content: 'How does authentication work?',
    timestamp: hoursAgo(2),
    feedback: null,
  },
  {
    id: 'm2',
    role: 'assistant',
    content:
      'The application uses JWT-based authentication. During login, the server validates the user\u2019s credentials and generates an access token. Protected routes validate this token through authentication middleware before the request reaches the controller.',
    sources: [
      { id: 's1', title: 'authentication.md', type: 'Markdown', project: 'E-Commerce Platform' },
      { id: 's2', title: 'API Documentation.md', type: 'Markdown', project: 'E-Commerce Platform' },
    ],
    timestamp: hoursAgo(2),
    feedback: null,
  },
]

/* ------------------------------------------------------------------ */
/* Analytics & dashboard                                               */
/* ------------------------------------------------------------------ */

export const dashboardStats: DashboardStats = {
  projects: 5,
  activeTasks: 18,
  documents: 126,
  aiQueries: 84,
}

export const analytics: AnalyticsData = {
  weeklyTaskCompletion: [
    { day: 'Mon', completed: 4, created: 6 },
    { day: 'Tue', completed: 6, created: 5 },
    { day: 'Wed', completed: 5, created: 7 },
    { day: 'Thu', completed: 8, created: 6 },
    { day: 'Fri', completed: 7, created: 4 },
    { day: 'Sat', completed: 3, created: 2 },
    { day: 'Sun', completed: 2, created: 1 },
  ],
  projectProgress: [
    { name: 'E-Commerce Platform', progress: 78 },
    { name: 'Payment Service', progress: 64 },
    { name: 'Employee Management', progress: 91 },
    { name: 'Developer Platform', progress: 45 },
    { name: 'Mobile App Backend', progress: 32 },
  ],
  teamActivity: [
    { name: 'Jay', tasks: 24 },
    { name: 'Manasi', tasks: 18 },
    { name: 'Raman', tasks: 21 },
    { name: 'Sharwari', tasks: 12 },
  ],
  aiUsage: [
    { week: weekLabel(5), queries: 42 },
    { week: weekLabel(4), queries: 51 },
    { week: weekLabel(3), queries: 48 },
    { week: weekLabel(2), queries: 67 },
    { week: weekLabel(1), queries: 74 },
    { week: weekLabel(0), queries: 84 },
  ],
}
