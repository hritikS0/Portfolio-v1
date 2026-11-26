import type { SVGProps } from "react"
import { cn } from "@/src/lib/utils"

type IconProps = SVGProps<SVGSVGElement>

function StrokeIcon({ className, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("size-[1em]", className)}
      {...props}
    >
      {children}
    </svg>
  )
}

export function ArrowUpRight({ className, ...props }: IconProps) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M7 17 17 7M8 7h9v9" />
    </StrokeIcon>
  )
}

export function ArrowRight({ className, ...props }: IconProps) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </StrokeIcon>
  )
}

export function ArrowDown({ className, ...props }: IconProps) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M12 4v16M6 14l6 6 6-6" />
    </StrokeIcon>
  )
}

export function DownloadIcon({ className, ...props }: IconProps) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
    </StrokeIcon>
  )
}

export function MailIcon({ className, ...props }: IconProps) {
  return (
    <StrokeIcon className={className} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </StrokeIcon>
  )
}

export function CopyIcon({ className, ...props }: IconProps) {
  return (
    <StrokeIcon className={className} {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" />
    </StrokeIcon>
  )
}

export function CheckIcon({ className, ...props }: IconProps) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="m5 12 4.5 4.5L19 7" />
    </StrokeIcon>
  )
}

export function MenuIcon({ className, ...props }: IconProps) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M4 8h16M4 16h16" />
    </StrokeIcon>
  )
}

export function CloseIcon({ className, ...props }: IconProps) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </StrokeIcon>
  )
}

export function SunIcon({ className, ...props }: IconProps) {
  return (
    <StrokeIcon className={className} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </StrokeIcon>
  )
}

export function MoonIcon({ className, ...props }: IconProps) {
  return (
    <StrokeIcon className={className} {...props}>
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </StrokeIcon>
  )
}

export function GithubIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn("size-[1em]", className)}
      {...props}
    >
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12.3c0 5.2 3.3 9.6 7.9 11.2.6.1.8-.3.8-.6v-2.2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.9 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.3-1.3-5.3-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.7 5.6-5.3 5.9.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6a11.8 11.8 0 0 0 7.9-11.2A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}

export function LinkedinIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={cn("size-[1em]", className)}
      {...props}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.59 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
    </svg>
  )
}
