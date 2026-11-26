import { Reveal } from "@/src/components/ui/reveal"
import { ButtonLink } from "@/src/components/ui/button-link"
import { Chip } from "@/src/components/ui/chip"
import {
  ArrowDown,
  ArrowUpRight,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
} from "@/src/components/ui/icons"
import { site } from "@/src/data/site"

const coreStack = ["TypeScript", "Node.js", "PostgreSQL", "Docker"]

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="border-b border-line"
    >
      <div className="shell grid gap-12 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(18rem,0.7fr)] lg:items-start lg:gap-20 lg:pt-40 lg:pb-28">
        <div>
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <p className="meta text-muted">
                Full-Stack Engineer · New Delhi, India
              </p>
              <span className="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent"
                />
                <span className="meta text-[0.625rem] text-muted">
                  {site.availability}
                </span>
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1
              id="hero-title"
              className="display mt-7 text-[clamp(3.25rem,9vw,6.5rem)]"
            >
              {site.name}
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="display mt-8 max-w-3xl text-[clamp(1.75rem,3.4vw,2.85rem)] leading-[1.12] text-foreground">
              I build <span className="text-accent">production systems</span>,
              reliable backend architectures, and AI-powered applications.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-7 max-w-xl text-[0.9375rem] leading-relaxed text-muted sm:text-base">
              {site.description}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink
                href="#experience"
                variant="primary"
                icon={<ArrowDown className="size-4" />}
              >
                View experience
              </ButtonLink>
              <ButtonLink
                href={site.links.resume}
                download
                variant="secondary"
                icon={<DownloadIcon className="size-4" />}
              >
                Download resume
              </ButtonLink>
              <ButtonLink href="#contact" variant="ghost">
                Contact
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.25}>
            <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-line pt-6">
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
              >
                <GithubIcon className="size-4" />
                GitHub
                <ArrowUpRight className="size-3 text-subtle" />
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
              >
                <LinkedinIcon className="size-4" />
                LinkedIn
                <ArrowUpRight className="size-3 text-subtle" />
              </a>
              <a
                href={`mailto:${site.email}`}
                className="text-sm text-muted transition-colors hover:text-foreground"
              >
                {site.email}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.18} className="lg:pt-1">
          <aside
            aria-label="Profile at a glance"
            className="panel rounded-lg"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <p className="meta text-muted">At a glance</p>
              <span className="meta text-accent">2026</span>
            </div>

            <div className="divide-y divide-line">
              <div className="px-5 py-5">
                <p className="meta text-muted">Currently</p>
                <p className="mt-2 text-sm font-medium">
                  {site.current.role}
                </p>
                <p className="mt-1 text-sm text-muted">
                  {site.current.company}
                </p>
                <p className="meta mt-2 text-subtle">
                  {site.current.project}
                </p>
                <p className="meta mt-1 text-subtle">
                  {site.current.period}
                </p>
              </div>

              <div className="px-5 py-5">
                <p className="meta text-muted">Focus</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {site.focus.map((item) => (
                    <li key={item}>
                      <Chip>{item}</Chip>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="px-5 py-5">
                <p className="meta text-muted">Core stack</p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-muted">
                  {coreStack.join(" · ")}
                </p>
              </div>

              <div className="px-5 py-5">
                <p className="meta text-muted">Based in</p>
                <p className="mt-2 text-sm">{site.location}</p>
                <p className="mt-1 text-sm text-muted">
                  Open to remote and on-site roles.
                </p>
              </div>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
