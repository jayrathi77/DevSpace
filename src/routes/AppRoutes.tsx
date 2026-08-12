import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { DashboardLayout } from '@/components/layout/DashboardLayout'
import { Logo } from '@/components/ui/Logo'

/* Route-level code splitting: each page is fetched only when visited. */
const Landing = lazy(() => import('@/pages/Landing').then((module) => ({ default: module.Landing })))
const Login = lazy(() => import('@/pages/Login').then((module) => ({ default: module.Login })))
const Register = lazy(() => import('@/pages/Register').then((module) => ({ default: module.Register })))
const Dashboard = lazy(() => import('@/pages/Dashboard').then((module) => ({ default: module.Dashboard })))
const Projects = lazy(() => import('@/pages/Projects').then((module) => ({ default: module.Projects })))
const ProjectDetails = lazy(() =>
  import('@/pages/ProjectDetails').then((module) => ({ default: module.ProjectDetails })),
)
const Tasks = lazy(() => import('@/pages/Tasks').then((module) => ({ default: module.Tasks })))
const KnowledgeBase = lazy(() =>
  import('@/pages/KnowledgeBase').then((module) => ({ default: module.KnowledgeBase })),
)
const AIAssistant = lazy(() =>
  import('@/pages/AIAssistant').then((module) => ({ default: module.AIAssistant })),
)
const GitHub = lazy(() => import('@/pages/GitHub').then((module) => ({ default: module.GitHub })))
const Team = lazy(() => import('@/pages/Team').then((module) => ({ default: module.Team })))
const Analytics = lazy(() => import('@/pages/Analytics').then((module) => ({ default: module.Analytics })))
const Settings = lazy(() => import('@/pages/Settings').then((module) => ({ default: module.Settings })))

/** Shown while a lazy route chunk is loading. */
function RouteFallback() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-background">
      <Logo size="lg" className="animate-pulse" />
    </div>
  )
}

/**
 * Public routes (/) and the authenticated application area (/app),
 * which shares the DashboardLayout shell.
 */
export function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/app" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="projects" element={<Projects />} />
          <Route path="projects/:projectId" element={<ProjectDetails />} />
          <Route path="tasks" element={<Tasks />} />
          <Route path="knowledge" element={<KnowledgeBase />} />
          <Route path="ai-assistant" element={<AIAssistant />} />
          <Route path="github" element={<GitHub />} />
          <Route path="team" element={<Team />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  )
}
