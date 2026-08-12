import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { Logo } from '@/components/ui/Logo'

export interface AuthLayoutProps {
  title: string
  description: string
  children: ReactNode
}

const highlights = [
  'Manage projects, docs and tasks in one workspace',
  'Ask an AI assistant grounded in your knowledge',
  'Index GitHub repositories automatically',
]

/**
 * Shared two-column shell for login / register.
 * Brand panel on large screens, form on the right.
 */
export function AuthLayout({ title, description, children }: AuthLayoutProps) {
  return (
    <div className="flex min-h-dvh bg-background text-foreground">
      {/* Brand panel */}
      <div className="relative hidden w-1/2 overflow-hidden border-r border-border bg-surface lg:block">
        <div aria-hidden="true" className="absolute -left-24 -top-24 size-96 rounded-full bg-primary/10 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 -right-24 size-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/" aria-label="DevSpace home">
            <Logo size="lg" subtitle />
          </Link>

          <div>
            <blockquote className="max-w-md rounded-xl border border-border bg-surface p-6 shadow-card">
              <p className="text-base leading-relaxed text-foreground">
                &ldquo;DevSpace cut our onboarding time in half. New engineers get grounded answers about our
                architecture in seconds.&rdquo;
              </p>
              <footer className="mt-4 flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground" aria-hidden="true">
                  PR
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">Priya Rao</p>
                  <p className="text-xs text-muted">Engineering Lead, Loopwise</p>
                </div>
              </footer>
            </blockquote>

            <ul className="mt-8 space-y-3">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-2.5 text-sm text-muted">
                  <span className="flex size-5 items-center justify-center rounded-full bg-success-soft text-success" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" className="size-3">
                      <path d="M5 12l4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 items-center justify-center px-4 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <Link to="/" aria-label="DevSpace home" className="mb-8 inline-block lg:hidden">
            <Logo size="lg" subtitle />
          </Link>

          <h1 className="text-2xl font-bold tracking-tight text-foreground">{title}</h1>
          <p className="mt-2 text-sm text-muted">{description}</p>

          <div className="mt-8">{children}</div>
        </div>
      </div>
    </div>
  )
}
