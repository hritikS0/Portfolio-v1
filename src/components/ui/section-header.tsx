import { Reveal } from "@/src/components/ui/reveal"

type SectionHeaderProps = {
  /** Mono eyebrow — the section's index or category, not a sentence. */
  eyebrow: string
  title: string
  subtitle?: string
  /** Ties the section to its heading for assistive technology. */
  id?: string
  className?: string
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  id,
  className,
}: SectionHeaderProps) {
  return (
    <Reveal className={className}>
      <div className="flex items-center gap-3">
        <span className="meta text-accent">{eyebrow}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </div>
      <h2 id={id} className="display mt-5 text-[clamp(2rem,4vw,3rem)]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-muted">
          {subtitle}
        </p>
      )}
    </Reveal>
  )
}
