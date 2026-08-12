import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  BrainCircuit,
  Check,
  Database,
  FileSearch,
  FileText,
  FolderKanban,
  Layers,
  Network,
  Search,
  Sparkles,
  Users,
} from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Logo } from '@/components/ui/Logo'
import { GithubIcon } from '@/components/ui/GithubIcon'
import { cn } from '@/utils/cn'

/* ------------------------------------------------------------------ */
/* Small building blocks for the landing page                          */
/* ------------------------------------------------------------------ */

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'AI Assistant', href: '#ai' },
  { label: 'GitHub', href: '#github' },
]

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <Badge variant="primary" className="mb-3">
        {eyebrow}
      </Badge>
      <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 text-base text-muted">{description}</p>}
    </div>
  )
}

function PageNavbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" aria-label="DevSpace home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-muted transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/login"
            className="inline-flex h-8 items-center justify-center rounded-lg px-3 text-sm font-medium text-muted transition-colors hover:bg-elevated hover:text-foreground"
          >
            Sign In
          </Link>
          <Link
            to="/register"
            className="inline-flex h-8 items-center justify-center gap-2 rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  )
}

/** A mock of the AI assistant used in the hero to preview the product. */
function HeroPreview() {
  return (
    <div className="mx-auto mt-16 max-w-3xl">
      <div className="relative">
        <div aria-hidden="true" className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-primary/20 via-primary/5 to-transparent blur-2xl" />

        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface shadow-card">
          <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="size-2.5 rounded-full bg-danger/70" />
                <span className="size-2.5 rounded-full bg-warning/70" />
                <span className="size-2.5 rounded-full bg-success/70" />
              </div>
              <span className="ml-2 flex items-center gap-1.5 text-sm font-medium text-foreground">
                <Sparkles className="size-4 text-primary" /> DevSpace AI
              </span>
            </div>
            <Badge variant="primary" dot>Connected to developer-platform</Badge>
          </div>

          <div className="space-y-4 p-5 sm:p-6">
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-xl rounded-br-sm bg-primary px-4 py-2.5 text-sm text-primary-foreground">
                How does authentication work?
              </div>
            </div>

            <div className="flex gap-3">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
                <Sparkles className="size-3.5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="rounded-xl rounded-tl-sm border border-border bg-elevated/60 px-4 py-3 text-sm leading-relaxed text-foreground">
                  The application uses JWT-based authentication. During login, the server validates the user's
                  credentials and generates an access token. Protected routes validate this token through
                  authentication middleware before the request reaches the controller.
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-medium uppercase tracking-wider text-subtle">Sources</span>
                  <Badge variant="neutral"><FileText className="size-3" /> authentication.md</Badge>
                  <Badge variant="neutral"><FileText className="size-3" /> api-reference.yaml</Badge>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-border pt-4">
              {[
                { label: 'Answers', value: 'grounded' },
                { label: 'Docs indexed', value: '126' },
                { label: 'Avg. latency', value: '1.2s' },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-sm font-semibold text-foreground">{stat.value}</p>
                  <p className="text-xs text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const problems = [
  'Documentation is scattered across wikis, READMEs and chat',
  'Developers waste hours searching for known answers',
  'New developers take too long to get onboarded',
  'Engineering context is difficult to discover',
]

const features = [
  {
    icon: FolderKanban,
    title: 'Project Management',
    description: 'Organize projects, track tasks on a Kanban board and keep every sprint visible.',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Base',
    description: 'Centralize docs, architecture notes and API references in one searchable place.',
  },
  {
    icon: BrainCircuit,
    title: 'RAG AI Assistant',
    description: 'Ask questions and get answers grounded in your team\u2019s actual engineering knowledge.',
  },
  {
    icon: GithubIcon,
    title: 'GitHub Integration',
    description: 'Index repositories, issues and PRs so context is retrieved automatically.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description: 'Onboard faster with shared context, member profiles and recent activity.',
  },
  {
    icon: BarChart3,
    title: 'Analytics',
    description: 'Track task completion, project progress and AI usage across the workspace.',
  },
]

const ragSteps = [
  { icon: FileText, label: 'Documents', description: 'Docs, READMEs, APIs' },
  { icon: Layers, label: 'Text Chunking', description: 'Split into segments' },
  { icon: Network, label: 'Embeddings', description: 'Vector representations' },
  { icon: Database, label: 'Vector Search', description: 'Similarity retrieval' },
  { icon: Sparkles, label: 'AI Answer', description: 'Grounded response' },
]

const developerHighlights = [
  { title: 'Source-grounded answers', description: 'Every AI response cites the exact documents it was built from.' },
  { title: 'Project-specific context', description: 'The assistant only retrieves from the projects you choose.' },
  { title: 'GitHub knowledge', description: 'Issues, PRs and READMEs become part of your knowledge graph.' },
  { title: 'Technical documentation', description: 'Architecture and API docs are indexed and queryable instantly.' },
  { title: 'Faster onboarding', description: 'New engineers get answers in seconds instead of weeks.' },
]

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageNavbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-[36rem] bg-gradient-to-b from-primary/[0.07] to-transparent" />
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-16 text-center sm:px-6 sm:pt-20">
          <Badge variant="primary" className="mx-auto">
            <Sparkles className="size-3" /> AI-powered knowledge platform
          </Badge>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Your team&apos;s engineering knowledge,{' '}
            <span className="bg-gradient-to-r from-primary to-indigo-400 bg-clip-text text-transparent">
              intelligently connected.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Manage projects, documentation and GitHub knowledge in one workspace — with an AI assistant that
            understands your engineering context.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/register"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow-subtle transition-colors hover:bg-primary-hover"
            >
              Get Started <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/register"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border-strong bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:bg-elevated"
            >
              View Demo
            </Link>
          </div>
          <p className="mt-4 text-xs text-subtle">Free for small teams · No credit card required</p>

          <HeroPreview />
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="border-y border-border bg-surface/60">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="The problem" title="Engineering knowledge is locked away" />
            <ul className="mt-8 space-y-4">
              {problems.map((problem) => (
                <li key={problem} className="flex items-start gap-3 rounded-lg border border-border bg-surface p-4 text-sm text-muted">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-danger-soft text-danger" aria-hidden="true">
                    <span className="size-1.5 rounded-full bg-danger" />
                  </span>
                  {problem}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <SectionHeading eyebrow="The solution" title="One connected knowledge layer" />
            <div className="mt-8 rounded-xl border border-border bg-surface p-6 shadow-card">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <FileSearch className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Centralized + retrievable</p>
                  <p className="text-xs text-muted">Retrieval-Augmented Generation</p>
                </div>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm text-muted">
                {['Indexed documents and repositories', 'Semantic vector search', 'Citations for every answer', 'Works across all projects'].map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <Check className="size-4 shrink-0 text-success" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="scroll-mt-20">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="Features"
            title="Everything your team needs to ship"
            description="A workspace built for developers — from task tracking to AI-assisted knowledge retrieval."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-xl border border-border bg-surface p-6 shadow-subtle transition-colors hover:border-primary/40"
              >
                <span className="flex size-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <feature.icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-sm font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How RAG works */}
      <section id="how-it-works" className="scroll-mt-20 border-y border-border bg-surface/60">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHeading
            eyebrow="How it works"
            title="From documents to grounded answers"
            description="The RAG pipeline turns scattered knowledge into answers you can trust."
          />
          <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {ragSteps.map((step, index) => (
              <li key={step.label} className="relative">
                <div className="h-full rounded-xl border border-border bg-surface p-5">
                  <div className="flex items-center justify-between">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                      <step.icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-semibold text-subtle">0{index + 1}</span>
                  </div>
                  <p className="mt-3 text-sm font-semibold text-foreground">{step.label}</p>
                  <p className="mt-1 text-xs text-muted">{step.description}</p>
                </div>
                {index < ragSteps.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="absolute -right-3 top-1/2 z-10 hidden size-5 -translate-y-1/2 text-subtle lg:block"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Developer-focused */}
      <section id="ai" className="scroll-mt-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2">
          <div>
            <Badge variant="primary" className="mb-3">For developers</Badge>
            <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              An assistant that actually knows your codebase
            </h2>
            <p className="mt-3 text-base text-muted">
              DevSpace connects your documentation and GitHub repositories so every answer is grounded in your
              engineering reality — not generic internet advice.
            </p>
            <ul className="mt-7 space-y-3">
              {developerHighlights.map((highlight) => (
                <li key={highlight.title} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-success-soft text-success">
                    <Check className="size-3.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-foreground">{highlight.title}</p>
                    <p className="text-sm text-muted">{highlight.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex justify-center">
            <div className={cn('w-full max-w-sm rounded-2xl border border-border bg-surface p-6 shadow-card')}>
              <p className="text-xs font-semibold uppercase tracking-wider text-subtle">Knowledge sources</p>
              <ul className="mt-4 space-y-3">
                {[
                  { icon: BookOpen, name: 'Architecture docs', detail: '12 documents' },
                  { icon: FileText, name: 'API references', detail: '38 documents' },
                  { icon: GithubIcon, name: 'GitHub repositories', detail: '4 repositories' },
                  { icon: Search, name: 'Indexed issues & PRs', detail: '64 entries' },
                ].map((source) => (
                  <li key={source.name} className="flex items-center gap-3 rounded-lg border border-border bg-elevated/50 p-3">
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-md bg-surface text-primary">
                      <source.icon className="size-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-foreground">{source.name}</p>
                      <p className="text-xs text-muted">{source.detail}</p>
                    </div>
                    <Check className="ml-auto size-4 shrink-0 text-success" aria-hidden="true" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* GitHub */}
      <section id="github" className="scroll-mt-20 border-y border-border bg-surface/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 py-20 text-center sm:px-6">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-surface text-foreground shadow-card">
            <GithubIcon className="size-6" />
          </span>
          <h2 className="max-w-2xl text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Connect your repositories, index your knowledge
          </h2>
          <p className="max-w-xl text-base text-muted">
            DevSpace reads your READMEs, documentation and issues so the AI assistant can answer questions
            about your actual code and processes.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-primary-soft px-6 py-14 text-center sm:px-12">
          <div aria-hidden="true" className="absolute -right-16 -top-16 size-64 rounded-full bg-primary/10 blur-2xl" />
          <div aria-hidden="true" className="absolute -bottom-16 -left-16 size-64 rounded-full bg-primary/10 blur-2xl" />
          <h2 className="relative text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Build with your team&apos;s knowledge.
          </h2>
          <p className="relative mx-auto mt-3 max-w-md text-base text-muted">
            Stop re-discovering answers. Start a workspace and give your team an AI assistant that knows your
            engineering context.
          </p>
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/register"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground shadow-subtle transition-colors hover:bg-primary-hover"
            >
              Start building free <ArrowRight className="size-4" />
            </Link>
            <Link
              to="/login"
              className="inline-flex h-11 items-center justify-center rounded-lg border border-border-strong bg-surface px-5 text-sm font-medium text-foreground transition-colors hover:bg-elevated"
            >
              Sign in
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-10 sm:px-6 md:flex-row">
          <Logo size="sm" subtitle />
          <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-6 text-sm text-muted">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-xs text-subtle">© {new Date().getFullYear()} DevSpace. Built for developers.</p>
        </div>
      </footer>
    </div>
  )
}
