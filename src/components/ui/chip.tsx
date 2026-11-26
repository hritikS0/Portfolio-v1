import type { ReactNode } from "react"
import { cn } from "@/src/lib/utils"

type ChipProps = {
  children: ReactNode
  tone?: "default" | "accent"
  className?: string
}

export function Chip({ children, tone = "default", className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] leading-none tracking-[0.06em] uppercase",
        tone === "accent"
          ? "border-accent/30 bg-accent/10 text-accent"
          : "border-line text-muted",
        className
      )}
    >
      {children}
    </span>
  )
}
