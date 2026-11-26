import Image from "next/image"
import { experiences, education } from "@/src/data/experience"
import { Reveal } from "@/src/components/ui/reveal"
import { SectionHeader } from "@/src/components/ui/section-header"
import { Chip } from "@/src/components/ui/chip"
import { ButtonLink } from "@/src/components/ui/button-link"
import { DownloadIcon } from "@/src/components/ui/icons"
import { site } from "@/src/data/site"
import { cn } from "@/src/lib/utils"

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="shell py-20 sm:py-28 lg:py-32"
    >
      <SectionHeader
        id="experience-title"
        eyebrow="01 — Experience"
        title="Where I've worked"
        subtitle="Two roles at TechPlek Technologies, from internship delivery on client projects to full-stack product work."
      />

      <div className="mt-14 border-t border-line">
        {experiences.map((company) => (
          <div key={company.company} className="border-b border-line py-10 sm:py-14">
            <div className="grid gap-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-16">
              <Reveal>
                <p className="meta text-accent">Company</p>
                <h3 className="display mt-3 text-2xl sm:text-3xl">
                  {company.company}
                </h3>
                <p className="mt-2 text-sm text-muted">{company.location}</p>
                <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
                  {company.summary}
                </p>
              </Reveal>

              <div className="relative border-l border-line pl-6 sm:pl-8">
                {company.roles.map((role, roleIndex) => (
                  <Reveal key={role.title} delay={Math.min(roleIndex, 2) * 0.06}>
                    <article
                      className={cn(
                        "relative",
                        roleIndex > 0 && "mt-10 border-t border-line pt-10"
                      )}
                    >
                      {/* The timeline marker: accent for the current full-time
                          role, quieter for the internship. */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute top-[0.55rem] -left-6 size-2 -translate-x-1/2 rounded-full sm:-left-8",
                          role.type === "Full-time"
                            ? "bg-accent ring-4 ring-background"
                            : "bg-line-strong ring-4 ring-background"
                        )}
                      />

                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <h4 className="text-lg font-medium tracking-tight">
                              {role.title}
                            </h4>
                            <Chip
                              tone={
                                role.type === "Full-time" ? "accent" : "default"
                              }
                            >
                              {role.type}
                            </Chip>
                          </div>
                          <p className="meta mt-2 text-muted">{role.period}</p>
                        </div>

                        <p className="meta shrink-0 text-subtle">
                          {role.projects.length}{" "}
                          {role.projects.length === 1 ? "project" : "projects"}
                        </p>
                      </div>

                      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted">
                        {role.summary}
                      </p>

                      <div className="mt-7 grid gap-4 sm:gap-5">
                        {role.projects.map((project) => (
                          <div
                            key={project.name}
                            className="rounded-lg border border-line bg-surface p-5 sm:p-6"
                          >
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                              <div className="min-w-0">
                                <p className="meta text-subtle">
                                  {project.context}
                                </p>
                                <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                                  <h5 className="text-[1.0625rem] font-medium tracking-tight text-foreground">
                                    {project.name}
                                  </h5>
                                  {project.project && (
                                    <span className="text-xs text-muted">
                                      — {project.project}
                                    </span>
                                  )}
                                </div>
                              </div>

                              {project.href && (
                                <a
                                  href={project.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`Visit ${project.name} live project`}
                                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line bg-surface-muted/60 px-3.5 py-1.5 text-xs font-medium text-foreground transition-all hover:border-accent hover:text-accent hover:bg-accent/5"
                                >
                                  Visit Live Project ↗
                                </a>
                              )}
                            </div>

                            {project.description && (
                              <p className="mt-3 text-sm leading-relaxed text-muted">
                                {project.description}
                              </p>
                            )}

                            {project.screenshot && (
                              <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-md border border-line">
                                <Image
                                  src={project.screenshot}
                                  alt={`${project.name} preview`}
                                  fill
                                  sizes="(min-width: 1024px) 60vw, 100vw"
                                  className="object-cover"
                                />
                              </div>
                            )}

                            <ul className="mt-4 space-y-2.5">
                              {project.highlights.map((highlight) => (
                                <li
                                  key={highlight}
                                  className="relative pl-4 text-sm leading-relaxed text-muted before:absolute before:top-[0.72em] before:left-0 before:size-[3px] before:rounded-full before:bg-line-strong"
                                >
                                  {highlight}
                                </li>
                              ))}
                            </ul>

                            <ul
                              aria-label={`${project.name} technology stack`}
                              className="mt-4 flex flex-wrap gap-1.5"
                            >
                              {project.stack.map((technology) => (
                                <li key={technology}>
                                  <Chip>{technology}</Chip>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Reveal className="mt-14">
        <div className="flex flex-col gap-6 border-b border-line pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="meta text-muted">Education & certifications</p>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted">
              Formal computer applications training, focused full-stack
              certification, and ongoing algorithmic practice.
            </p>
          </div>
          <ButtonLink
            href={site.links.resume}
            download
            variant="secondary"
            size="sm"
            icon={<DownloadIcon className="size-4" />}
          >
            Download resume
          </ButtonLink>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-3 sm:gap-6">
          {education.map((item) => (
            <div key={item.title} className="print-avoid-break">
              <p className="meta text-muted">{item.period}</p>
              <h3 className="mt-2 text-sm font-medium tracking-tight">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-muted">{item.organization}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
