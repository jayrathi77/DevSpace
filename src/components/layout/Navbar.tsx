import { useMemo } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  Bell,
  Check,
  Menu,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Sun,
  LogOut,
} from 'lucide-react'
import { cn } from '@/utils/cn'
import { Dropdown } from '@/components/ui/Dropdown'
import { Avatar } from '@/components/ui/Avatar'
import { Tooltip } from '@/components/ui/Tooltip'
import { GlobalSearch } from '@/components/layout/GlobalSearch'
import { useTheme } from '@/hooks/useTheme'
import { useDisclosure } from '@/hooks/useDisclosure'
import { activity, currentUser, projects } from '@/data/dummyData'
import { formatRelativeTime } from '@/utils/format'

interface NavbarProps {
  collapsed: boolean
  onMenuClick: () => void
  onCollapseToggle: () => void
}

const routeTitles: Record<string, string> = {
  '/app': 'Dashboard',
  '/app/projects': 'Projects',
  '/app/tasks': 'Tasks',
  '/app/knowledge': 'Knowledge Base',
  '/app/ai-assistant': 'AI Assistant',
  '/app/github': 'GitHub',
  '/app/team': 'Team',
  '/app/analytics': 'Analytics',
  '/app/settings': 'Settings',
}

const notificationIcons = {
  task: Bell,
  document: Check,
  pr: Bell,
  comment: Check,
  member: Bell,
}

/** Resolves a breadcrumb title for the current route. */
function useBreadcrumb(): string {
  const { pathname } = useLocation()
  const { projectId } = useParams()

  if (pathname.startsWith('/app/projects/') && projectId) {
    const project = projects.find((item) => item.id === projectId)
    return project ? project.name : 'Project Details'
  }
  return routeTitles[pathname] ?? 'DevSpace'
}

/**
 * Top bar for the dashboard: mobile menu, collapse toggle, breadcrumb,
 * global search, theme toggle, notifications and the profile menu.
 */
export function Navbar({ collapsed, onMenuClick, onCollapseToggle }: NavbarProps) {
  const { theme, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const search = useDisclosure()
  const title = useBreadcrumb()

  const notificationItems = useMemo(
    () => [
      ...activity.slice(0, 5).map((item) => {
        const Icon = notificationIcons[item.kind]
        return {
          key: item.id,
          label: `${item.actor} ${item.action} ${item.target}`,
          icon: <Icon className="size-4" />,
          onClick: () => navigate('/app'),
        }
      }),
      { key: 'divider', divider: true as const },
      {
        key: 'all-read',
        label: 'Mark all as read',
        icon: <Check className="size-4" />,
      },
    ],
    [navigate],
  )

  return (
    <header className="flex h-16 shrink-0 items-center gap-3 border-b border-border bg-surface px-4 sm:px-6">
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open navigation menu"
        className="rounded-lg p-2 text-muted transition-colors hover:bg-elevated hover:text-foreground lg:hidden"
      >
        <Menu className="size-5" />
      </button>

      <Tooltip label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} side="bottom">
        <button
          type="button"
          onClick={onCollapseToggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className="hidden rounded-lg p-2 text-muted transition-colors hover:bg-elevated hover:text-foreground lg:inline-flex"
        >
          {collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
        </button>
      </Tooltip>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-foreground">{title}</p>
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        <button
          type="button"
          onClick={search.open}
          className={cn(
            'hidden items-center gap-2 rounded-lg border border-border-strong bg-surface px-3 py-2 text-sm text-muted md:flex',
            'transition-colors hover:bg-elevated hover:text-foreground',
          )}
        >
          <Search className="size-4" />
          <span>Search…</span>
          <kbd className="ml-6 rounded border border-border bg-elevated px-1.5 py-0.5 font-mono text-[11px] text-subtle">
            ⌘K
          </kbd>
        </button>
        <button
          type="button"
          onClick={search.open}
          aria-label="Search"
          className="rounded-lg p-2 text-muted transition-colors hover:bg-elevated hover:text-foreground md:hidden"
        >
          <Search className="size-5" />
        </button>

        <Tooltip label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} side="bottom">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="rounded-lg p-2 text-muted transition-colors hover:bg-elevated hover:text-foreground"
          >
            {theme === 'dark' ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </button>
        </Tooltip>

        <Dropdown
          trigger={
            <span className="relative rounded-lg p-2 text-muted transition-colors hover:bg-elevated hover:text-foreground">
              <Bell className="size-5" />
              <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-danger ring-2 ring-surface" aria-hidden="true" />
            </span>
          }
          items={notificationItems}
          menuClassName="w-72"
          header={
            <div>
              <p className="text-sm font-semibold text-foreground">Notifications</p>
              <p className="text-xs text-muted">{activity.length} recent updates</p>
            </div>
          }
        />

        <Dropdown
          trigger={
            <span className="flex items-center gap-2.5 rounded-lg p-1.5 pl-2 transition-colors hover:bg-elevated">
              <Avatar name={currentUser.name} color={currentUser.avatarColor} size="sm" status={currentUser.status} />
              <span className="hidden text-sm font-medium text-foreground lg:block">{currentUser.name}</span>
            </span>
          }
          items={[
            { key: 'profile', label: 'Profile & settings', icon: <Settings className="size-4" />, onClick: () => navigate('/app/settings') },
            { key: 'divider', divider: true as const },
            { key: 'signout', label: 'Sign out', icon: <LogOut className="size-4" />, danger: true, onClick: () => navigate('/login') },
          ]}
          header={
            <div className="min-w-52">
              <p className="text-sm font-semibold text-foreground">{currentUser.name}</p>
              <p className="truncate text-xs text-muted">{currentUser.email}</p>
              <p className="mt-1 text-xs text-subtle">Last active {formatRelativeTime(new Date().toISOString())}</p>
            </div>
          }
        />
      </div>

      <GlobalSearch open={search.isOpen} onClose={search.close} />
    </header>
  )
}
