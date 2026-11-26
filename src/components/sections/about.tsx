import { site } from "@/src/data/site"
import { Reveal } from "@/src/components/ui/reveal"

const principles = [
  {
    title: "Start with the data model",
    detail:
      "Schema and API contracts come before the interface. If the relationships are wrong, the UI only hides the problem.",
  },
  {
    title: "Make failure states visible",
    detail:
      "Auth boundaries, logs, alerts, and recovery paths are part of the feature, not an afterthought.",
  },
  {
    title: "Keep infrastructure boring",
    detail:
      "Fewer moving parts and a clear deployment path are usually better than a clever architecture.",
  },
  {
    title: "Measure before claiming",
    detail:
      "I prefer a documented change and a clear tradeoff to an impressive-sounding number without evidence.",
  },
]

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="shell border-t border-line py-20 sm:py-28 lg:py-32"
    >
      <div className="grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16">
        <Reveal>
          <p className="meta text-accent">04 — About</p>
          <h2
            id="about-title"
            className="display mt-5 text-[clamp(2rem,4vw,3rem)]"
          >
            A full-stack engineer with a backend bias.
          </h2>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="max-w-3xl">
            <p className="text-lg leading-relaxed text-foreground sm:text-xl">
              {site.intro}
            </p>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">
              I have worked across logistics, digital signage, out-of-home
              advertising analytics, and membership platforms. That has meant building
              REST APIs, modelling relational data with Prisma, implementing
              JWT authentication and role-based access, integrating S3-backed
              media delivery, and troubleshooting Linux and Raspberry Pi
              devices when the software met the field.
            </p>
            <p className="mt-5 text-[0.9375rem] leading-relaxed text-muted">
              More recently, I have been building AI features: streamed model
              responses, retrieval over documents, embeddings, vector search,
              and tool-calling workflows. I am most useful when the problem
              spans the API, the database, and the deployment layer at the same
              time.
            </p>

            <div className="mt-10 grid gap-x-8 gap-y-7 border-t border-line pt-8 sm:grid-cols-2">
              {principles.map((principle) => (
                <div key={principle.title}>
                  <h3 className="text-sm font-medium tracking-tight">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {principle.detail}
                  </p>
                </div>
              ))}
            </div>

            <dl className="mt-10 grid gap-5 border-t border-line pt-6 sm:grid-cols-3">
              <div>
                <dt className="meta text-muted">Currently</dt>
                <dd className="mt-2 text-sm">
                  {site.current.role}
                  <span className="block text-muted">
                    {site.current.company} · {site.current.period}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="meta text-muted">Focus</dt>
                <dd className="mt-2 text-sm text-muted">
                  Backend, databases, system design, AI applications.
                </dd>
              </div>
              <div>
                <dt className="meta text-muted">Based in</dt>
                <dd className="mt-2 text-sm text-muted">{site.location}</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
