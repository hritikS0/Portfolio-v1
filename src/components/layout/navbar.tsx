"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { AnimatePresence, m as motion } from "motion/react"
import { cn } from "@/src/lib/utils"
import { ThemeToggle } from "@/src/components/ui/theme-toggle"
import { ButtonLink } from "@/src/components/ui/button-link"
import {
  ArrowUpRight,
  CloseIcon,
  DownloadIcon,
  GithubIcon,
  LinkedinIcon,
  MenuIcon,
} from "@/src/components/ui/icons"
import { site } from "@/src/data/site"

const navLinks = [
  { label: "Experience", id: "experience", href: "/#experience" },
  { label: "Work", id: "work", href: "/#work" },
  { label: "Stack", id: "stack", href: "/#stack" },
  { label: "About", id: "about", href: "/#about" },
  { label: "Contact", id: "contact", href: "/#contact" },
]

const sectionIds = navLinks.map((link) => link.id)

const subscribe = (callback: () => void) => {
  if (typeof window === "undefined") return () => {}
  window.addEventListener("scroll", callback, { passive: true })
  return () => window.removeEventListener("scroll", callback)
}

const getSnapshot = () =>
  typeof window !== "undefined" && window.scrollY > 24

const getServerSnapshot = () => false

function useActiveSection() {
  const [observed, setObserved] = useState<string | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    if (pathname !== "/") return

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null)

    if (elements.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]) setObserved(visible[0].target.id)
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.1, 0.25, 0.5] }
    )

    elements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])

  return pathname === "/" ? observed : null
}

export function Navbar() {
  const scrolled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)

  // Escape closes, body scroll locks, and focus moves into the panel. Focus is
  // returned to the trigger when the menu closes.
  useEffect(() => {
    if (!menuOpen) return

    const trigger = triggerRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        setMenuOpen(false)
        return
      }

      if (event.key !== "Tab" || !panelRef.current) return

      // Keep keyboard focus inside the open panel.
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      )

      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener("keydown", onKeyDown)
      trigger?.focus()
    }
  }, [menuOpen])

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-16 transition-colors duration-300",
          scrolled && "border-b border-line bg-background/85 backdrop-blur-md"
        )}
      >
        <div className="shell flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            className="display text-xl tracking-tight transition-colors hover:text-accent"
            aria-label={`${site.name} — home`}
          >
            {site.shortName}
            <span className="text-accent">.</span>
          </Link>

          <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-4">
            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => {
                const isActive = active === link.id
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative rounded-full px-3 py-2 text-[0.8125rem] transition-colors",
                      isActive
                        ? "text-foreground"
                        : "text-muted hover:text-foreground"
                    )}
                  >
                    {link.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-3 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-200",
                        isActive && "scale-x-100"
                      )}
                    />
                  </a>
                )
              })}
            </div>

            <span aria-hidden="true" className="hidden h-5 w-px bg-line md:block" />

            <ButtonLink
              href={site.links.resume}
              download
              variant="secondary"
              size="sm"
              className="hidden md:inline-flex"
              icon={<DownloadIcon className="size-3.5" />}
            >
              Resume
            </ButtonLink>

            <ThemeToggle />

            <button
              ref={triggerRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              className="grid size-9 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground md:hidden"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <MenuIcon className="size-[18px]" />
            </button>
          </nav>
        </div>
      </header>

      {/* Rendered outside the header so the fixed positioning can't be clipped. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="menu-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-[100] bg-background/80 backdrop-blur-sm md:hidden"
            aria-hidden="true"
          />
        )}
        {menuOpen && (
          <motion.div
            key="menu-panel"
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 z-[101] border-b border-line bg-background px-6 pb-8 pt-5 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="meta text-muted">Menu</span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setMenuOpen(false)}
                className="grid size-9 cursor-pointer place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
                aria-label="Close menu"
              >
                <CloseIcon className="size-[18px]" />
              </button>
            </div>

            <nav aria-label="Mobile" className="mt-8 flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active === link.id ? "location" : undefined}
                  className={cn(
                    "flex items-center justify-between border-b border-line py-3.5 text-2xl transition-colors",
                    active === link.id
                      ? "text-accent"
                      : "text-foreground hover:text-accent"
                  )}
                >
                  <span className="display">{link.label}</span>
                  <ArrowUpRight className="size-4 text-muted" />
                </a>
              ))}
            </nav>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <ButtonLink
                href={site.links.resume}
                download
                variant="primary"
                size="sm"
                icon={<DownloadIcon className="size-3.5" />}
              >
                Download resume
              </ButtonLink>
              <a
                href={site.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
                aria-label="GitHub"
              >
                <GithubIcon className="size-4" />
              </a>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent/50 hover:text-accent"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="size-4" />
              </a>
            </div>

            <p className="meta mt-6 text-muted">
              {site.location} · {site.availability}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
