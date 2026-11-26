import Link from "next/link"
import { site } from "@/src/data/site"
import { ArrowUpRight, GithubIcon, LinkedinIcon, MailIcon } from "@/src/components/ui/icons"

const navLinks = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Stack", href: "/#stack" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line">
      <div className="shell py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:gap-16">
          <div>
            <Link
              href="/"
              className="display text-2xl tracking-tight transition-colors hover:text-accent"
            >
              {site.name}
              <span className="text-accent">.</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              Full-stack engineer working across product interfaces, backend
              systems, databases, and the infrastructure underneath them.
            </p>
            <p className="meta mt-6 text-muted">
              {site.location} · {site.availability}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="meta text-muted">Sections</p>
              <ul className="mt-4 space-y-2.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="meta text-muted">Elsewhere</p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={site.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                  >
                    <GithubIcon className="size-4" />
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={site.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                  >
                    <LinkedinIcon className="size-4" />
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                  >
                    <MailIcon className="size-4" />
                    Email
                  </a>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="meta text-muted">Resume</p>
              <a
                href={site.links.resume}
                download
                className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-accent"
              >
                Download PDF
                <ArrowUpRight className="size-3.5" />
              </a>
              <a
                href={site.links.resumePage}
                className="mt-3 block text-sm text-muted transition-colors hover:text-foreground"
              >
                View online
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta text-muted">
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="#top"
              className="meta text-muted transition-colors hover:text-foreground"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
