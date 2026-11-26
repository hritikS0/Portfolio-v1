import { skillCategories } from "@/src/data/skills"
import { Reveal } from "@/src/components/ui/reveal"
import { SectionHeader } from "@/src/components/ui/section-header"
import { Chip } from "@/src/components/ui/chip"

export function Stack() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="shell border-t border-line py-20 sm:py-28 lg:py-32"
    >
      <SectionHeader
        id="stack-title"
        eyebrow="03 — Stack"
        title="Technical stack"
        subtitle="The tools I reach for across product interfaces, APIs, databases, infrastructure, and AI features."
      />

      <div className="mt-14 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category, index) => (
          <Reveal key={category.title} delay={Math.min(index, 3) * 0.04}>
            <div className="border-t border-line pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-sm font-medium tracking-tight">
                  {category.title}
                </h3>
                <span className="meta text-subtle">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {category.note}
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <li key={skill}>
                    <Chip>{skill}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="mt-12 border-t border-line pt-5 text-sm text-muted">
        No proficiency bars. The projects and experience above are the evidence.
      </p>
    </section>
  )
}
