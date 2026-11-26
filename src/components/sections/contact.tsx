"use client"

import { useState } from "react"
import { site } from "@/src/data/site"
import { Reveal } from "@/src/components/ui/reveal"
import { ButtonLink } from "@/src/components/ui/button-link"
import {
  ArrowUpRight,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from "@/src/components/ui/icons"

const channels = [
  {
    label: "GitHub",
    value: "github.com/hritikS0",
    href: site.links.github,
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/hritik-sharma",
    href: site.links.linkedin,
    icon: LinkedinIcon,
  },
]

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard blocked (insecure context or denied permission) — the mailto
      // link beside it still works.
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="shell border-t border-line py-20 sm:py-28 lg:py-32"
    >
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-20">
        <Reveal>
          <p className="meta text-accent">05 — Contact</p>
          <h2
            id="contact-title"
            className="display mt-5 text-[clamp(2.5rem,6vw,4.5rem)]"
          >
            Let&apos;s build something reliable.
          </h2>
          <p className="mt-5 max-w-xl text-[0.9375rem] leading-relaxed text-muted sm:text-base">
            I am open to full-stack, backend, and AI application engineering
            roles. If you are hiring for someone who can work across the
            interface, the API, and the database, email is the fastest way to
            reach me.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <ButtonLink
              href={`mailto:${site.email}`}
              variant="primary"
              icon={<MailIcon className="size-4" />}
            >
              Email me
            </ButtonLink>
            <ButtonLink
              href={site.links.resume}
              download
              variant="secondary"
              icon={<DownloadIcon className="size-4" />}
            >
              Download resume
            </ButtonLink>
          </div>

          <div className="mt-10 border-t border-line pt-6">
            <p className="meta text-muted">Email</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href={`mailto:${site.email}`}
                className="link text-base break-all sm:text-lg"
              >
                {site.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-line px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent/50 hover:text-accent"
                aria-label={copied ? "Email copied" : "Copy email address"}
              >
                {copied ? (
                  <CheckIcon className="size-3.5" />
                ) : (
                  <CopyIcon className="size-3.5" />
                )}
                {copied ? "Copied" : "Copy"}
              </button>
              <span aria-live="polite" className="sr-only">
                {copied ? "Email address copied to clipboard" : ""}
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <aside aria-label="Contact details" className="panel rounded-lg">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <p className="meta text-muted">Direct links</p>
              <span className="meta text-accent">Open</span>
            </div>

            <ul className="divide-y divide-line">
              {channels.map((channel) => {
                const Icon = channel.icon
                return (
                  <li key={channel.label}>
                    <a
                      href={channel.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 px-5 py-4 transition-colors hover:bg-surface-2"
                    >
                      <Icon className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">
                          {channel.label}
                        </span>
                        <span className="block truncate text-xs text-muted">
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRight className="size-3.5 shrink-0 text-muted transition-colors group-hover:text-accent" />
                    </a>
                  </li>
                )
              })}
              <li>
                <a
                  href={site.links.resume}
                  download
                  className="group flex items-center gap-3 px-5 py-4 transition-colors hover:bg-surface-2"
                >
                  <DownloadIcon className="size-4 shrink-0 text-muted transition-colors group-hover:text-accent" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium">Resume</span>
                    <span className="block text-xs text-muted">
                      Download the PDF
                    </span>
                  </span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-muted transition-colors group-hover:text-accent" />
                </a>
              </li>
            </ul>

            <div className="space-y-4 border-t border-line px-5 py-4">
              <div>
                <p className="meta text-muted">Location</p>
                <p className="mt-1 text-sm">{site.location}</p>
              </div>
              <div>
                <p className="meta text-muted">Availability</p>
                <p className="mt-1 flex items-center gap-2 text-sm text-muted">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent"
                  />
                  {site.availability}
                </p>
              </div>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}
