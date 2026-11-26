import Link from "next/link"
import { ButtonLink } from "@/src/components/ui/button-link"
import { ArrowRight } from "@/src/components/ui/icons"

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col justify-center py-24">
      <p className="meta text-accent">404 — Not found</p>
      <h1 className="display mt-5 text-[clamp(2.75rem,8vw,5rem)]">
        This page does not exist.
      </h1>
      <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-muted">
        The link may be out of date. The selected work and experience are still
        on the home page.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <ButtonLink href="/" icon={<ArrowRight className="size-4" />}>
          Back to portfolio
        </ButtonLink>
        <Link
          href="/#work"
          className="text-sm text-muted transition-colors hover:text-foreground"
        >
          View projects
        </Link>
      </div>
    </section>
  )
}
