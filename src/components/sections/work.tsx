import Link from "next/link"
import { projects } from "@/src/data/projects"
import { Reveal } from "@/src/components/ui/reveal"
import { SectionHeader } from "@/src/components/ui/section-header"
import { Chip } from "@/src/components/ui/chip"
import { ArrowRight, ArrowUpRight } from "@/src/components/ui/icons"

export function Work() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="shell py-20 sm:py-28 lg:py-32"
    >
      <SectionHeader
        id="work-title"
        eyebrow="02 — Selected Work"
        title="Selected projects"
        subtitle="Four systems, each with the problem, architecture, and engineering decisions written down."
      />

      <div className="mt-14 border-t border-line">
        {projects.map((project, index) => (
          <Reveal key={project.id}>
            <article className="group border-b border-line py-8 transition-colors sm:py-10">
              <div className="grid gap-6 lg:grid-cols-[2.5rem_minmax(0,1fr)_14rem] lg:gap-10">
                <p className="meta pt-1 text-subtle">
                  {String(index + 1).padStart(2, "0")}
                </p>

                <div className="min-w-0">
                  {/* Links sit at the top of the entry so a recruiter does not
                      have to scroll through the write-up to find the demo or
                      source. */}
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <p className="meta text-accent">{project.category}</p>
                      <span aria-hidden="true" className="size-1 rounded-full bg-line-strong" />
                      <p className="meta text-subtle">{project.context}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[0.8125rem] text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent hover:decoration-accent/40"
                        >
                          {link.label}
                          <ArrowUpRight className="size-3" />
                        </a>
                      ))}
                      {project.confidential && (
                        <span className="text-[0.8125rem] text-subtle">
                          Source under NDA
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="display mt-4 text-[clamp(1.9rem,4vw,2.75rem)]">
                    <Link
                      href={`/projects/${project.id}`}
                      className="transition-colors group-hover:text-accent"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  {project.subtitle && (
                    <p className="mt-1 text-sm text-muted">{project.subtitle}</p>
                  )}

                  <p className="mt-4 max-w-2xl text-[0.9375rem] leading-relaxed text-muted">
                    {project.tagline}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {project.features.slice(0, 3).map((feature) => (
                      <li key={feature}>
                        <Chip>{feature}</Chip>
                      </li>
                    ))}
                  </ul>

                  <p className="meta mt-5 text-subtle">
                    {project.stack.slice(0, 7).join(" · ")}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
                    >
                      Read case study
                      <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                    <span className="meta text-subtle">
                      {project.timeline}
                    </span>
                  </div>
                </div>

                <div className="hidden border-l border-line pl-6 lg:block">
                  <p className="meta text-muted">Role</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.role}
                  </p>
                  <p className="meta mt-5 text-muted">Stack</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.stack.slice(0, 4).join(", ")}
                  </p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
