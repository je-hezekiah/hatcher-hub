import Link from 'next/link'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FileCode2,
  GitBranch,
  ShieldCheck,
  Sparkles,
  Terminal,
  UserRound,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Agent } from '@/lib/agents'

export function AgentDetail({ agent }: { agent: Agent }) {
  const Icon = agent.icon
  const isValidated = agent.status === 'pilot-validated'

  return (
    <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <Link
        href="/#agents"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Agents
      </Link>

      {/* Header */}
      <header className="mt-8">
        <div className="flex items-start gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-primary ring-1 ring-primary/25">
            <Icon className="h-7 w-7" />
          </span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl">
                {agent.name}
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                {isValidated ? (
                  <ShieldCheck className="h-3.5 w-3.5" />
                ) : (
                  <Sparkles className="h-3.5 w-3.5" />
                )}
                {isValidated ? 'Phase B Pilot Validated' : 'Example Template'}
              </span>
            </div>
            <p className="mt-1.5 text-pretty text-base font-medium text-primary/90">
              {agent.tagline}
            </p>
          </div>
        </div>

        {/* Category + tags */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            {agent.category}
          </span>
          <span className="hidden text-border sm:inline" aria-hidden="true">
            |
          </span>
          {agent.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* Framework, builder, and release */}
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <InfoCard
          icon={<Cpu className="h-5 w-5" />}
          label="Framework"
          value={agent.framework === 'Both' ? 'OpenClaw + Hermes' : agent.framework}
        />
        {agent.builder ? (
          <InfoCard
            icon={<UserRound className="h-5 w-5" />}
            label="Builder"
            value={`${agent.builder.name} · ${agent.builder.handle}`}
            href={agent.builder.href}
          />
        ) : null}
        {agent.release ? (
          <InfoCard
            icon={<GitBranch className="h-5 w-5" />}
            label="Pinned release"
            value={agent.release.version}
            href={agent.release.href}
          />
        ) : null}
      </div>

      {/* Status notice */}
      <p className="mt-6 rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm leading-relaxed text-muted-foreground">
        {isValidated
          ? 'Builder-owned template with one scoped Hatcher-supervised pilot validation. Live execution is disabled by default. This is not a verified or production-ready product.'
          : 'This is an example template for demonstration purposes only. It is not a live, verified, or production-ready product.'}
      </p>

      {/* Description */}
      <div className="mt-10">
        <h2 className="text-lg font-semibold tracking-tight">Overview</h2>
        <div className="mt-3 space-y-4">
          {agent.description.map((paragraph, i) => (
            <p key={i} className="text-pretty leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      {agent.validation ? (
        <div className="mt-10 rounded-3xl border border-primary/30 bg-card p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/25">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-primary">
                Validation evidence
              </p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight">
                {agent.validation.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {agent.validation.summary}
              </p>
            </div>
          </div>

          <dl className="mt-6 grid gap-3 sm:grid-cols-2">
            {agent.validation.evidence.map((item) => (
              <div key={item.label} className="rounded-2xl border border-border bg-background/50 p-4">
                <dt className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  {item.label}
                </dt>
                <dd className="mt-1 text-sm font-medium text-foreground">
                  {item.href ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-start gap-1.5 text-primary transition-colors hover:text-primary/80"
                    >
                      <span>{item.value}</span>
                      <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            {agent.validation.disclaimer}
          </p>
        </div>
      ) : null}

      {/* Key features */}
      <div className="mt-10">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold tracking-tight">Key features</h2>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {agent.features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40"
            >
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <CheckCircle2 className="h-4 w-4 text-primary" />
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Example template */}
      <div className="mt-10">
        <div className="flex items-center gap-2">
          <FileCode2 className="h-5 w-5 text-primary" />
          <h2 className="text-lg font-semibold tracking-tight">
            {isValidated ? 'Validated release template' : 'Example template'}
          </h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {isValidated
            ? 'Safe defaults from the pinned builder release. Review the complete repository before creating a deployment.'
            : 'A starting point you can customize when building your own agent on Hatcher.'}
        </p>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <CodePanel
            label="Prompt"
            icon={<Terminal className="h-4 w-4" />}
            content={agent.template.prompt}
          />
          <CodePanel
            label="Configuration"
            icon={<FileCode2 className="h-4 w-4" />}
            content={agent.template.configuration}
          />
        </div>
      </div>

      {/* Deploy CTA */}
      <div className="relative mt-12 overflow-hidden rounded-3xl border border-primary/30 bg-card p-8 text-center sm:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              'radial-gradient(70% 80% at 50% 0%, oklch(0.83 0.17 165 / 0.16), transparent 70%)',
          }}
        />
        <h2 className="mx-auto max-w-xl text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
          Create your own agent on Hatcher
        </h2>
        <p className="mx-auto mt-3 max-w-md text-pretty leading-relaxed text-muted-foreground">
          Use this template as a starting point and build your own Hatcher-native
          agent for the Solana ecosystem.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          {agent.release ? (
            <Button
              size="lg"
              variant="outline"
              className="h-11 px-6 text-sm"
              nativeButton={false}
              render={<a href={agent.release.href} target="_blank" rel="noopener noreferrer" />}
            >
              View pinned release
              <ExternalLink className="h-4 w-4" />
            </Button>
          ) : null}
          <Button size="lg" className="h-11 px-6 text-sm" nativeButton={false} render={<a href="https://hatcher.host/create" target="_blank" rel="noopener noreferrer" />}>
            Create on Hatcher
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}

function InfoCard({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode
  label: string
  value: string
  href?: string
}) {
  const content = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary ring-1 ring-primary/25">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
        <span className="mt-0.5 block truncate text-sm font-semibold text-foreground">
          {value}
        </span>
      </span>
      {href ? <ExternalLink className="ml-auto h-4 w-4 shrink-0 text-muted-foreground" /> : null}
    </>
  )

  const className =
    'flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-colors hover:border-primary/40'

  return href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <div className={className}>{content}</div>
  )
}

function CodePanel({
  label,
  icon,
  content,
}: {
  label: string
  icon: React.ReactNode
  content: string
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-background/60">
      <div className="flex items-center gap-2 border-b border-border/60 bg-muted/40 px-4 py-2.5">
        <span className="text-primary">{icon}</span>
        <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {label}
        </span>
      </div>
      <pre className="overflow-x-auto px-4 py-4 text-xs leading-relaxed text-foreground/90">
        <code className="font-mono">{content}</code>
      </pre>
    </div>
  )
}
