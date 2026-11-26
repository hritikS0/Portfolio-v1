import Link from "next/link"
import type { ReactNode } from "react"
import { cn } from "@/src/lib/utils"

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: "primary" | "secondary" | "ghost"
  size?: "sm" | "md"
  external?: boolean
  download?: boolean
  className?: string
  icon?: ReactNode
  "aria-label"?: string
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50"

const variants = {
  primary:
    "bg-accent text-accent-fg hover:bg-accent/90 active:bg-accent/80",
  secondary:
    "border border-line-strong bg-transparent text-foreground hover:border-accent/60 hover:text-accent",
  ghost: "text-muted hover:text-foreground",
}

const sizes = {
  sm: "px-3.5 py-2 text-[0.8125rem]",
  md: "px-5 py-2.5 text-sm",
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  external = false,
  download = false,
  className,
  icon,
  "aria-label": ariaLabel,
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], className)

  if (external || download) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download: "" } : {})}
      >
        {children}
        {icon}
      </a>
    )
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {children}
      {icon}
    </Link>
  )
}
