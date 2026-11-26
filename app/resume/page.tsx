import type { Metadata } from "next"
import type { ReactNode } from "react"
import Link from "next/link"
import { ButtonLink } from "@/src/components/ui/button-link"
import { DownloadIcon } from "@/src/components/ui/icons"
import { PrintButton } from "@/src/components/resume/print-button"
import { site } from "@/src/data/site"
import { experiences, education } from "@/src/data/experience"
import { skillCategories } from "@/src/data/skills"
import { projects } from "@/src/data/projects"

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Hritik Sharma — Full-Stack Engineer. Experience, projects, and technical skills.",
  alternates: { canonical: "/resume" },
}

const toolstack = projects.find((project) => project.id === "toolstack-ai")
const homeLab = projects.find((project) => project.id === "home-lab")

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="border-b border-neutral-300 pb-1 text-[0.7rem] font-semibold tracking-[0.16em] text-neutral-500 uppercase">
      {children}
    </h2>
  )
}

export default function ResumePage() {
  return (
    <div className="shell print-container pt-24 pb-20 sm:pt-28">
      <div className="no-print mx-auto mb-6 flex max-w-[52rem] flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="meta text-muted transition-colors hover:text-foreground"
        >
          ← Back to portfolio
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <ButtonLink
            href={site.links.resume}
            download
            variant="primary"
            size="sm"
            icon={<DownloadIcon className="size-3.5" />}
          >
            Download PDF
          </ButtonLink>
          <PrintButton />
        </div>
      </div>

      <article className="print-container mx-auto max-w-[52rem] rounded-lg border border-line bg-white p-7 text-neutral-900 shadow-xl sm:p-10 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none">
        <header className="border-b border-neutral-300 pb-4">
          <h1 className="font-serif text-[2.4rem] leading-none tracking-tight text-neutral-950">
            {site.name}
          </h1>
          <p className="mt-2 text-sm font-medium text-neutral-700">
            Full-Stack Engineer
          </p>
          <p className="mt-2 text-[0.78rem] leading-relaxed text-neutral-600">
            {site.location} ·{" "}
            <a href={`mailto:${site.email}`} className="underline underline-offset-2">
              {site.email}
            </a>{" "}
            ·{" "}
            <a
              href={site.links.linkedin}
              className="underline underline-offset-2"
            >
              linkedin.com/in/hritik-sharma-91336430b
            </a>{" "}
            ·{" "}
            <a href={site.links.github} className="underline underline-offset-2">
              github.com/hritikS0
            </a>
          </p>
        </header>

        <section className="mt-4">
          <SectionTitle>Summary</SectionTitle>
          <p className="mt-2 text-[0.82rem] leading-relaxed text-neutral-700">
            Full-stack engineer with professional experience across out-of-home
            advertising analytics, logistics, and digital signage. Builds typed
            REST APIs with Node.js, Express, and Prisma on PostgreSQL;
            implements JWT authentication and role-based access control; and
            ships React and Next.js interfaces. Comfortable with Linux
            deployments, PM2, Docker, and S3-backed media delivery. Recently
            integrated AI chat features through provider APIs.
          </p>
        </section>

        <section className="mt-4">
          <SectionTitle>Technical Skills</SectionTitle>
          <dl className="mt-2 space-y-1 text-[0.8rem] leading-relaxed">
            {skillCategories.map((category) => (
              <div key={category.title} className="flex gap-2">
                <dt className="w-[8.5rem] shrink-0 font-medium text-neutral-800">
                  {category.title}:
                </dt>
                <dd className="text-neutral-700">{category.skills.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-4">
          <SectionTitle>Experience</SectionTitle>
          <div className="mt-2 space-y-3">
            {experiences.map((company) => (
              <div key={company.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-[0.9rem] font-semibold text-neutral-950">
                    {company.company}
                  </h3>
                  <p className="text-[0.75rem] text-neutral-500">
                    {company.location}
                  </p>
                </div>

                <div className="mt-2 space-y-3">
                  {company.roles.map((role) => (
                    <div key={role.title} className="print-avoid-break">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <h4 className="text-[0.82rem] font-semibold text-neutral-900">
                          {role.title}
                        </h4>
                        <p className="text-[0.75rem] text-neutral-500">
                          {role.period}
                        </p>
                      </div>

                      <div className="mt-1.5 space-y-2.5">
                        {role.projects.map((project) => (
                          <div key={project.name}>
                            <p className="text-[0.78rem] font-medium text-neutral-800">
                              {project.name}
                              {project.project && ` — ${project.project}`}
                            </p>
                            <p className="text-[0.72rem] text-neutral-500">
                              {project.stack.join(" · ")}
                              {project.href && (
                                <>
                                  {" · "}
                                  <a
                                    href={project.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="underline underline-offset-2"
                                  >
                                    {project.href} ↗
                                  </a>
                                </>
                              )}
                            </p>
                            <ul className="mt-1 space-y-1">
                              {project.highlights.map((highlight) => (
                                <li
                                  key={highlight}
                                  className="relative pl-3.5 text-[0.79rem] leading-relaxed text-neutral-700 before:absolute before:top-[0.62em] before:left-0 before:size-[3px] before:rounded-full before:bg-neutral-400"
                                >
                                  {highlight}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-4">
          <SectionTitle>Selected Projects</SectionTitle>
          <div className="mt-2 space-y-3">
            {toolstack && (
              <div className="print-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-[0.82rem] font-semibold text-neutral-900">
                    {toolstack.title}
                  </h3>
                  <p className="text-[0.72rem] text-neutral-500">
                    Personal project
                  </p>
                </div>
                <p className="text-[0.72rem] text-neutral-500">
                  {toolstack.stack.slice(0, 8).join(" · ")}
                </p>
                <ul className="mt-1 space-y-1">
                  <li className="relative pl-3.5 text-[0.79rem] leading-relaxed text-neutral-700 before:absolute before:top-[0.62em] before:left-0 before:size-[3px] before:rounded-full before:bg-neutral-400">
                    Built a full-stack AI workspace with streamed LLM responses
                    over SSE, RAG document retrieval with pgvector, and an
                    isolated debugging assistant.
                  </li>
                  <li className="relative pl-3.5 text-[0.79rem] leading-relaxed text-neutral-700 before:absolute before:top-[0.62em] before:left-0 before:size-[3px] before:rounded-full before:bg-neutral-400">
                    Stored embeddings in PostgreSQL with pgvector, used Prisma
                    for data access, encrypted provider keys with AES-256-GCM,
                    and validated inputs with Zod.
                  </li>
                  <li className="relative pl-3.5 text-[0.79rem] leading-relaxed text-neutral-700 before:absolute before:top-[0.62em] before:left-0 before:size-[3px] before:rounded-full before:bg-neutral-400">
                    Reduced text-processing overhead by 40% (documented in
                    resume).
                  </li>
                </ul>
              </div>
            )}

            {homeLab && (
              <div className="print-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-[0.82rem] font-semibold text-neutral-900">
                    {homeLab.title}
                  </h3>
                  <p className="text-[0.72rem] text-neutral-500">
                    Personal project
                  </p>
                </div>
                <p className="text-[0.72rem] text-neutral-500">
                  {homeLab.stack.join(" · ")}
                </p>
                <ul className="mt-1 space-y-1">
                  <li className="relative pl-3.5 text-[0.79rem] leading-relaxed text-neutral-700 before:absolute before:top-[0.62em] before:left-0 before:size-[3px] before:rounded-full before:bg-neutral-400">
                    Built a self-hosted Linux environment on Android hardware
                    via Termux, with Tailscale for private SSH access and no
                    public inbound ports.
                  </li>
                  <li className="relative pl-3.5 text-[0.79rem] leading-relaxed text-neutral-700 before:absolute before:top-[0.62em] before:left-0 before:size-[3px] before:rounded-full before:bg-neutral-400">
                    Automated deployments with GitHub Actions and PM2;
                    code-to-production in under 45 seconds (documented in
                    resume).
                  </li>
                </ul>
              </div>
            )}
          </div>
        </section>

        <section className="mt-4">
          <SectionTitle>Education & Certifications</SectionTitle>
          <div className="mt-2 space-y-2">
            {education.map((item) => (
              <div key={item.title} className="print-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="text-[0.8rem] font-semibold text-neutral-900">
                    {item.title}
                  </h3>
                  <p className="text-[0.72rem] text-neutral-500">
                    {item.period}
                  </p>
                </div>
                <p className="text-[0.75rem] text-neutral-600">
                  {item.organization}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  )
}
