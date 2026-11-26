import type { MetadataRoute } from "next"
import { projects } from "@/src/data/projects"
import { site } from "@/src/data/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/resume`, priority: 0.6 },
    ...projects.map((project) => ({
      url: `${site.url}/projects/${project.id}`,
      priority: 0.8,
    })),
  ]
}
