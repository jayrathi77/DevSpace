import { useEffect, useRef, useState } from 'react'
import { Check, Moon, Sun } from 'lucide-react'
import type { ReactNode } from 'react'
import { currentUser, organization } from '@/data/dummyData'
import { Avatar } from '@/components/ui/Avatar'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Toggle } from '@/components/ui/Toggle'
import { Card, CardDescription, CardTitle } from '@/components/ui/Card'
import { useTheme } from '@/hooks/useTheme'
import { roleLabels } from '@/utils/presentation'
import { cn } from '@/utils/cn'

export function SectionCard({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <Card>
      <CardTitle>{title}</CardTitle>
      <CardDescription className="mb-5">{description}</CardDescription>
      <div className="space-y-5">{children}</div>
    </Card>
  )
}

function SavedBadge({ visible }: { visible: boolean }) {
  return (
    <span
      className={cn(
        'flex items-center gap-1.5 text-xs font-medium text-success transition-opacity',
        visible ? 'opacity-100' : 'opacity-0',
      )}
      aria-live="polite"
    >
      <Check className="size-3.5" aria-hidden="true" /> Saved
    </span>
  )
}

function useSavedFlash() {
  const [saved, setSaved] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  return {
    saved,
    flash: () => {
      setSaved(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setSaved(false), 2000)
    },
  }
}

export function ProfileSection() {
  const { saved, flash } = useSavedFlash()
  const [name, setName] = useState(currentUser.name)
  const [email, setEmail] = useState(currentUser.email)
  const [showPresence, setShowPresence] = useState(true)

  return (
    <SectionCard title="Profile" description="How you appear to your team and the AI assistant.">
      <div className="flex items-center gap-4">
        <Avatar name={name} color={currentUser.avatarColor} size="lg" />
        <div>
          <Badge variant="primary">{roleLabels[currentUser.role]}</Badge>
          <p className="mt-1 text-sm text-subtle">
            {currentUser.email} — avatar color auto-generated from your name.
          </p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Input label="Full name" name="profile-name" value={name} onChange={(event) => setName(event.target.value)} />
        <Input
          label="Email address"
          name="profile-email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
      </div>

      <Toggle
        label="Show presence status"
        description="Display your online / away / offline status to teammates."
        checked={showPresence}
        onChange={setShowPresence}
      />

      <div className="flex items-center justify-between border-t border-border pt-4">
        <SavedBadge visible={saved} />
        <Button onClick={flash}>Save Changes</Button>
      </div>
    </SectionCard>
  )
}

export function AccountSection() {
  const [workspaceName, setWorkspaceName] = useState(organization.name)
  const [confirmDelete, setConfirmDelete] = useState(false)

  return (
    <SectionCard
      title="Account"
      description="Manage your workspace account and subscription details."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Workspace name"
          name="workspace-name"
          value={workspaceName}
          onChange={(event) => setWorkspaceName(event.target.value)}
        />
        <Input
          label="Plan"
          name="plan"
          value={organization.plan}
          disabled
          hint="Billing management arrives with the backend phase."
        />
      </div>

      <div className="rounded-lg border border-danger/25 bg-danger-soft/40 p-4">
        <p className="text-sm font-semibold text-danger">Delete account</p>
        <p className="mt-1 text-sm text-muted">
          Permanently remove your workspace, projects and indexed knowledge. This cannot be undone.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <Button variant="outline" onClick={() => setConfirmDelete((current) => !current)}>
            {confirmDelete ? 'Confirming…' : 'Delete Account'}
          </Button>
          {confirmDelete && (
            <Button variant="danger" onClick={() => window.alert('Demo: account deletion requires the backend.')}>
              I understand, delete it
            </Button>
          )}
        </div>
      </div>
    </SectionCard>
  )
}

export function SecuritySection() {
  const { saved, flash } = useSavedFlash()
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState<string>()
  const [twoFactor, setTwoFactor] = useState(false)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (next.length < 8) {
      setError('New password must be at least 8 characters.')
      return
    }
    if (next !== confirm) {
      setError('New password and confirmation do not match.')
      return
    }
    setError(undefined)
    setCurrent('')
    setNext('')
    setConfirm('')
    flash()
  }

  return (
    <SectionCard title="Security" description="Keep your workspace credentials safe.">
      <form id="password-form" onSubmit={handleSubmit} noValidate className="grid gap-5">
        <Input
          label="Current password"
          name="current-password"
          type="password"
          value={current}
          onChange={(event) => setCurrent(event.target.value)}
          autoComplete="current-password"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="New password"
            name="new-password"
            type="password"
            value={next}
            onChange={(event) => setNext(event.target.value)}
            autoComplete="new-password"
          />
          <Input
            label="Confirm new password"
            name="confirm-password"
            type="password"
            value={confirm}
            onChange={(event) => setConfirm(event.target.value)}
            autoComplete="new-password"
          />
        </div>
        {error && <p className="text-xs text-danger">{error}</p>}
        <div className="flex items-center justify-between border-t border-border pt-4">
          <SavedBadge visible={saved} />
          <Button type="submit" form="password-form">
            Update Password
          </Button>
        </div>
      </form>

      <div className="border-t border-border pt-5">
        <Toggle
          label="Two-factor authentication"
          description="Require a one-time code in addition to your password when signing in."
          checked={twoFactor}
          onChange={setTwoFactor}
        />
      </div>
    </SectionCard>
  )
}

export function NotificationsSection() {
  const [preferences, setPreferences] = useState({
    emailDigest: true,
    mentions: true,
    assignments: true,
    securityAlerts: true,
    aiSummary: false,
  })

  const setPreference = (key: keyof typeof preferences) => (value: boolean) => {
    setPreferences((current) => ({ ...current, [key]: value }))
  }

  return (
    <SectionCard
      title="Notifications"
      description="Choose what you want to be notified about."
    >
      <Toggle
        label="Daily email digest"
        description="A morning summary of activity across your projects."
        checked={preferences.emailDigest}
        onChange={setPreference('emailDigest')}
      />
      <div className="h-px bg-border" />
      <Toggle
        label="Mentions & comments"
        description="When someone mentions you in a comment or task."
        checked={preferences.mentions}
        onChange={setPreference('mentions')}
      />
      <div className="h-px bg-border" />
      <Toggle
        label="Task assignments"
        description="When a task is assigned to you or changes status."
        checked={preferences.assignments}
        onChange={setPreference('assignments')}
      />
      <div className="h-px bg-border" />
      <Toggle
        label="Security alerts"
        description="Sign-in activity, permission changes and repository access."
        checked={preferences.securityAlerts}
        onChange={setPreference('securityAlerts')}
      />
      <div className="h-px bg-border" />
      <Toggle
        label="Weekly AI summary"
        description="A weekly recap of what your AI assistant learned and answered."
        checked={preferences.aiSummary}
        onChange={setPreference('aiSummary')}
      />
    </SectionCard>
  )
}

export function AppearanceSection() {
  const { theme, toggleTheme } = useTheme()

  return (
    <SectionCard
      title="Appearance"
      description="Customize how DevSpace looks on your device."
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {[
          { value: 'light', label: 'Light', description: 'Bright and airy', icon: Sun },
          { value: 'dark', label: 'Dark', description: 'Easy on the eyes', icon: Moon },
        ].map((option) => {
          const selected = theme === option.value
          const Icon = option.icon
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => {
                if (!selected) toggleTheme()
              }}
              aria-pressed={selected}
              className={cn(
                'flex items-center gap-3 rounded-xl border p-4 text-left transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-primary/25',
                selected
                  ? 'border-primary bg-primary-soft/40 ring-1 ring-primary/20'
                  : 'border-border hover:border-border-strong',
              )}
            >
              <span
                className={cn(
                  'flex size-10 items-center justify-center rounded-lg',
                  selected ? 'bg-primary text-primary-foreground' : 'bg-elevated text-muted',
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-foreground">{option.label}</span>
                <span className="block text-xs text-subtle">{option.description}</span>
              </span>
              {selected && (
                <Check className="ml-auto size-4 text-primary" aria-hidden="true" />
              )}
            </button>
          )
        })}
      </div>
    </SectionCard>
  )
}

export function WorkspaceSection() {
  const { saved, flash } = useSavedFlash()
  const [name, setName] = useState(organization.name)
  const [timezone, setTimezone] = useState('Asia/Kolkata')

  return (
    <SectionCard
      title="Workspace"
      description="Default settings applied to all projects in this workspace."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Input
          label="Workspace name"
          name="workspace-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <Select label="Timezone" name="timezone" value={timezone} onChange={(event) => setTimezone(event.target.value)}>
          <option value="America/New_York">Eastern Time (ET)</option>
          <option value="Europe/London">Greenwich Mean Time (GMT)</option>
          <option value="Asia/Kolkata">India Standard Time (IST)</option>
          <option value="Asia/Tokyo">Japan Standard Time (JST)</option>
          <option value="Australia/Sydney">Australian Eastern (AEST)</option>
        </Select>
      </div>
      <p className="text-sm text-subtle">
        {organization.memberCount} members · Shared knowledge index: <span className="font-medium text-muted">on</span>
      </p>
      <div className="flex items-center justify-between border-t border-border pt-4">
        <SavedBadge visible={saved} />
        <Button onClick={flash}>Save Settings</Button>
      </div>
    </SectionCard>
  )
}

export function IntegrationsSection() {
  const [connected, setConnected] = useState({
    github: true,
    slack: false,
    calendly: false,
  })

  const integrations = [
    {
      key: 'github' as const,
      name: 'GitHub',
      description: 'Sync repositories, issues and PRs into the knowledge index.',
      connected: connected.github,
      color: 'bg-neutral-200 text-neutral-600',
      monogram: 'GH',
    },
    {
      key: 'slack' as const,
      name: 'Slack',
      description: 'Ask the AI assistant questions without leaving Slack.',
      connected: connected.slack,
      color: 'bg-purple-100 text-purple-600',
      monogram: 'SL',
    },
    {
      key: 'calendly' as const,
      name: 'Calendly',
      description: 'Auto-schedule pairing sessions from task descriptions.',
      connected: connected.calendly,
      color: 'bg-sky-100 text-sky-600',
      monogram: 'CA',
    },
  ]

  return (
    <SectionCard
      title="Integrations"
      description="Connect the tools your team already uses."
    >
      {integrations.map((integration) => (
        <div
          key={integration.key}
          className="flex flex-col gap-3 rounded-xl border border-border p-4 sm:flex-row sm:items-center"
        >
          <span
            className={cn(
              'flex size-10 shrink-0 items-center justify-center rounded-lg font-mono text-sm font-bold',
              integration.color,
            )}
          >
            {integration.monogram}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-foreground">{integration.name}</p>
            <p className="text-xs text-subtle">{integration.description}</p>
          </div>
          {integration.connected ? (
            <Button
              variant="outline"
              onClick={() => setConnected((current) => ({ ...current, [integration.key]: false }))}
            >
              Disconnect
            </Button>
          ) : (
            <Button onClick={() => setConnected((current) => ({ ...current, [integration.key]: true }))}>
              Connect
            </Button>
          )}
        </div>
      ))}
    </SectionCard>
  )
}
