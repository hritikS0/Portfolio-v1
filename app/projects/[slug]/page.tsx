import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getNextProject, getProject, projects } from "@/src/data/projects"
import { site } from "@/src/data/site"
import { Reveal } from "@/src/components/ui/reveal"
import { ButtonLink } from "@/src/components/ui/button-link"
import { Chip } from "@/src/components/ui/chip"
import { ArrowRight, ArrowUpRight } from "@/src/components/ui/icons"
import { SystemMap } from "@/src/components/projects/system-map"

type Props = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.id }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) return {}

  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.id}` },
    openGraph: {
      title: `${project.title} — ${site.name}`,
      description: project.tagline,
      type: "article",
      url: `/projects/${project.id}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — ${site.name}`,
      description: project.tagline,
    },
  }
}

const sections = [
  { id: "scope", label: "Scope" },
  { id: "problem", label: "Problem" },
  { id: "approach", label: "Approach" },
  { id: "architecture", label: "Architecture" },
  { id: "decisions", label: "Decisions" },
  { id: "challenges", label: "Challenges" },
  { id: "outcomes", label: "Outcomes" },
  { id: "stack", label: "Stack" },
  { id: "links", label: "Links" },
] as const

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProject(slug)

  if (!project) notFound()

  const nextProject = getNextProject(project.id)

  return (
    <article className="shell pt-28 pb-20 sm:pt-36 sm:pb-28">
      <Reveal>
        <Link
          href="/#work"
          className="meta inline-flex items-center gap-2 text-muted transition-colors hover:text-foreground"
        >
          ← All work
        </Link>
      </Reveal>

      <header className="mt-10 border-b border-line pb-10">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <Reveal>
              <p className="meta text-accent">{project.category}</p>
            </Reveal>
            <Reveal delay={0.04}>
              <h1 className="display mt-4 text-[clamp(2.5rem,6vw,4.5rem)]">
                {project.title}
              </h1>
            </Reveal>
            {project.subtitle && (
              <Reveal delay={0.06}>
                <p className="mt-2 text-lg text-muted">{project.subtitle}</p>
              </Reveal>
            )}
            <Reveal delay={0.08}>
              <p className="mt-5 max-w-2xl text-[0.9375rem] leading-relaxed text-muted sm:text-base">
                {project.summary}
              </p>
            </Reveal>
          </div>

          {/* Primary links live at the top of the page, not at the bottom of a
              long case study. */}
          <Reveal delay={0.1} className="shrink-0">
            <div className="flex flex-wrap items-center gap-2 lg:flex-col lg:items-stretch">
              {project.links.map((link) => (
                <ButtonLink
                  key={link.href}
                  href={link.href}
                  external
                  variant="secondary"
                  size="sm"
                  icon={<ArrowUpRight className="size-3.5" />}
                >
                  {link.label}
                </ButtonLink>
              ))}
              {project.confidential && (
                <p className="max-w-[15rem] text-xs leading-relaxed text-muted">
                  Client work — source is under NDA.
                </p>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <dl className="mt-8 grid gap-6 border-t border-line pt-6 sm:grid-cols-3">
            <div>
              <dt className="meta text-muted">Role</dt>
              <dd className="mt-2 text-sm">{project.role}</dd>
            </div>
            <div>
              <dt className="meta text-muted">Context</dt>
              <dd className="mt-2 text-sm text-muted">{project.context}</dd>
            </div>
            <div>
              <dt className="meta text-muted">Timeline</dt>
              <dd className="mt-2 text-sm text-muted">{project.timeline}</dd>
            </div>
          </dl>
        </Reveal>
      </header>

      {project.media && (
        <Reveal delay={0.14}>
          <figure className="mt-10">
            {project.media.type === "video" ? (
              <video
                controls
                preload="metadata"
                poster={project.media.poster}
                playsInline
                className="w-full rounded-lg border border-line bg-surface"
                aria-label={project.media.alt}
              >
                <source src={project.media.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            ) : (
              <Image
                src={project.media.src}
                alt={project.media.alt}
                width={1200}
                height={675}
                className="h-auto w-full rounded-lg border border-line bg-surface"
              />
            )}
            <figcaption className="meta mt-3 text-muted">
              {project.media.caption}
            </figcaption>
          </figure>
        </Reveal>
      )}

      <div className="mt-12 grid gap-12 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
        <aside className="hidden lg:block">
          <nav
            aria-label="Case study sections"
            className="sticky top-24 space-y-1.5"
          >
            <p className="meta mb-3 text-muted">On this page</p>
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="block py-1 text-sm text-muted transition-colors hover:text-foreground"
              >
                {section.label}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0 space-y-12">
          <Reveal>
            <section
              id="scope"
              aria-labelledby="scope-title"
              className="scroll-mt-28"
            >
              <h2 id="scope-title" className="meta text-accent">
                Scope
              </h2>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.features.map((feature) => (
                  <li key={feature}>
                    <Chip>{feature}</Chip>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section
              id="problem"
              aria-labelledby="problem-title"
              className="scroll-mt-28 border-t border-line pt-8"
            >
              <h2 id="problem-title" className="meta text-accent">
                Problem
              </h2>
              <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                {project.problem}
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section
              id="approach"
              aria-labelledby="approach-title"
              className="scroll-mt-28 border-t border-line pt-8"
            >
              <h2 id="approach-title" className="meta text-accent">
                Approach
              </h2>
              <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                {project.approach}
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section
              id="architecture"
              aria-labelledby="architecture-title"
              className="scroll-mt-28 border-t border-line pt-8"
            >
              <h2 id="architecture-title" className="meta text-accent">
                Architecture
              </h2>
              <p className="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                {project.architecture}
              </p>
              <SystemMap
                layers={project.system}
                label={`${project.title} — system map, from interface to runtime.`}
              />
            </section>
          </Reveal>

          <Reveal>
            <section
              id="decisions"
              aria-labelledby="decisions-title"
              className="scroll-mt-28 border-t border-line pt-8"
            >
              <h2 id="decisions-title" className="meta text-accent">
                Key decisions
              </h2>
              <ol className="mt-4 space-y-5">
                {project.decisions.map((decision, index) => (
                  <li
                    key={decision.title}
                    className="grid gap-2 sm:grid-cols-[2rem_minmax(0,1fr)]"
                  >
                    <span className="meta text-subtle">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-sm font-medium tracking-tight">
                        {decision.title}
                      </h3>
                      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
                        {decision.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          <Reveal>
            <section
              id="challenges"
              aria-labelledby="challenges-title"
              className="scroll-mt-28 border-t border-line pt-8"
            >
              <h2 id="challenges-title" className="meta text-accent">
                Challenges & solutions
              </h2>
              <ul className="mt-4 space-y-5">
                {project.challenges.map((item) => (
                  <li
                    key={item.challenge}
                    className="border-l border-line pl-5"
                  >
                    <p className="text-sm font-medium tracking-tight">
                      {item.challenge}
                    </p>
                    <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
                      {item.solution}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section
              id="outcomes"
              aria-labelledby="outcomes-title"
              className="scroll-mt-28 border-t border-line pt-8"
            >
              <h2 id="outcomes-title" className="meta text-accent">
                Outcomes
              </h2>
              <ul className="mt-4 max-w-2xl space-y-2.5">
                {project.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="relative pl-4 text-[0.9375rem] leading-relaxed text-muted before:absolute before:top-[0.72em] before:left-0 before:size-[3px] before:rounded-full before:bg-line-strong"
                  >
                    {outcome}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section
              id="stack"
              aria-labelledby="stack-title"
              className="scroll-mt-28 border-t border-line pt-8"
            >
              <h2 id="stack-title" className="meta text-accent">
                Stack
              </h2>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {project.stack.map((technology) => (
                  <li key={technology}>
                    <Chip>{technology}</Chip>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section
              id="links"
              aria-labelledby="links-title"
              className="scroll-mt-28 border-t border-line pt-8"
            >
              <h2 id="links-title" className="meta text-accent">
                Links
              </h2>
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                {project.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent/40"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ))}
                {project.confidential && (
                  <p className="text-sm text-muted">
                    Client work — source is under NDA.
                  </p>
                )}
              </div>
            </section>
          </Reveal>
        </div>
      </div>

      <nav
        aria-label="Project navigation"
        className="mt-16 border-t border-line pt-8"
      >
        <p className="meta text-muted">Next project</p>
        <Link
          href={`/projects/${nextProject.id}`}
          className="group mt-3 flex items-end justify-between gap-6"
        >
          <span className="display text-[clamp(1.75rem,4vw,2.75rem)] transition-colors group-hover:text-accent">
            {nextProject.title}
          </span>
          <ArrowRight className="mb-2 size-5 shrink-0 text-muted transition-all group-hover:translate-x-1 group-hover:text-accent" />
        </Link>
      </nav>
    </article>
  )
}
