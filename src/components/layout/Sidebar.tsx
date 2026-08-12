import { NavLink } from 'react-router-dom'
import {
  BarChart3,
  BookOpen,
  FolderKanban,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Settings,
  Sparkles,
  Users,
} from 'lucide-react'
import type { ComponentType } from 'react'
import type { LucideIcon } from 'lucide-react'
import { cn } from '@/utils/cn'
import { Logo } from '@/components/ui/Logo'
import { Avatar } from '@/components/ui/Avatar'
import { GithubIcon } from '@/components/ui/GithubIcon'
import { currentUser, organization } from '@/data/dummyData'

interface NavItem {
  label: string
  href: string
  icon: LucideIcon | ComponentType<{ className?: string }>
  exact?: boolean
}

interface NavSection {
  label: string
  items: NavItem[]
}

const navSections: NavSection[] = [
  {
    label: 'Overview',
    items: [{ label: 'Dashboard', href: '/app', icon: LayoutDashboard, exact: true }],
  },
  {
    label: 'Workspace',
    items: [
      { label: 'Projects', href: '/app/projects', icon: FolderKanban },
      { label: 'Tasks', href: '/app/tasks', icon: ListTodo },
      { label: 'Knowledge Base', href: '/app/knowledge', icon: BookOpen },
    ],
  },
  {
    label: 'AI',
    items: [{ label: 'AI Assistant', href: '/app/ai-assistant', icon: Sparkles }],
  },
  {
    label: 'Integrations',
    items: [{ label: 'GitHub', href: '/app/github', icon: GithubIcon }],
  },
  {
    label: 'Management',
    items: [
      { label: 'Team', href: '/app/team', icon: Users },
      { label: 'Analytics', href: '/app/analytics', icon: BarChart3 },
    ],
  },
]

interface SidebarProps {
  collapsed: boolean
  onNavigate?: () => void
}

/**
 * Primary navigation sidebar for the dashboard. Collapses to
 * an icon-only rail on tablet and is replaced by a drawer on mobile.
 */
export function Sidebar({ collapsed, onNavigate }: SidebarProps) {
  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r border-border bg-surface transition-[width] duration-200',
        collapsed ? 'w-[68px]' : 'w-60',
      )}
    >
      <div className={cn('flex h-16 shrink-0 items-center border-b border-border px-4', collapsed && 'justify-center px-2')}>
        {collapsed ? <Logo showText={false} size="sm" /> : <Logo subtitle />}
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Primary">
        {navSections.map((section) => (
          <div key={section.label} className="mb-5">
            {!collapsed && (
              <p className="mb-1.5 px-2 text-[11px] font-semibold uppercase tracking-wider text-subtle">
                {section.label}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.href}>
                  <NavLink
                    to={item.href}
                    end={item.exact}
                    onClick={onNavigate}
                    title={collapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      cn(
                        'group flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-primary-soft text-primary'
                          : 'text-muted hover:bg-elevated hover:text-foreground',
                        collapsed && 'justify-center px-0',
                      )
                    }
                  >
                    <item.icon className="size-4 shrink-0" aria-hidden="true" />
                    {!collapsed && <span className="truncate">{item.label}</span>}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-border p-3">
        <NavLink
          to="/app/settings"
          onClick={onNavigate}
          title={collapsed ? 'Settings' : undefined}
          className={({ isActive }) =>
            cn(
              'flex items-center gap-3 rounded-lg px-2 py-2 text-sm font-medium transition-colors',
              isActive ? 'bg-primary-soft text-primary' : 'text-muted hover:bg-elevated hover:text-foreground',
              collapsed && 'justify-center px-0',
            )
          }
        >
          <Settings className="size-4 shrink-0" aria-hidden="true" />
          {!collapsed && <span>Settings</span>}
        </NavLink>

        <div className={cn('mt-2 rounded-lg p-2', collapsed ? 'flex justify-center' : 'flex items-center gap-2.5')}>
          <Avatar name={currentUser.name} color={currentUser.avatarColor} size="sm" status={currentUser.status} />
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{currentUser.name}</p>
              <p className="truncate text-[11px] text-muted">{organization.name}</p>
            </div>
          )}
          {!collapsed && (
            <button
              type="button"
              aria-label="Log out"
              title="Log out"
              className="rounded-md p-1.5 text-muted transition-colors hover:bg-elevated hover:text-danger"
            >
              <LogOut className="size-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  )
}
