import type { ProjectLayer } from "@/src/data/projects"

type SystemMapProps = {
  layers: ProjectLayer[]
  /** Describes what the map shows, for screen readers and the caption. */
  label: string
}

/**
 * A responsive, text-first system map. Deliberately not an image: the labels
 * stay selectable, searchable, and legible at every viewport width.
 */
export function SystemMap({ layers, label }: SystemMapProps) {
  return (
    <figure className="mt-6">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {layers.map((layer, index) => (
          <div
            key={layer.label}
            className="relative rounded-lg border border-line bg-surface p-4"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="meta text-accent">{layer.label}</p>
              <span className="meta text-subtle">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <ul className="mt-3 space-y-1.5">
              {layer.items.map((item) => (
                <li
                  key={item}
                  className="text-[0.8125rem] leading-snug text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="meta mt-3 text-subtle">{label}</figcaption>
    </figure>
  )
}
