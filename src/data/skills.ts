export interface SkillCategory {
  title: string
  /** Short explanation of where this category shows up in the work. */
  note: string
  skills: string[]
}

/**
 * Only technologies that appear in the projects, experience, or resume.
 * No proficiency percentages — the work is the evidence.
 */
export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    note: "Application code, data access, and scripting.",
    skills: ["JavaScript (ES6+)", "TypeScript", "Python", "SQL"],
  },
  {
    title: "Frontend",
    note: "Product interfaces and dashboard surfaces.",
    skills: [
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Material UI",
      "TanStack Query",
      "Redux Toolkit",
      "Zustand",
    ],
  },
  {
    title: "Backend",
    note: "APIs, auth boundaries, and request validation.",
    skills: ["Node.js", "Express.js", "REST APIs", "JWT & RBAC", "Zod"],
  },
  {
    title: "Databases",
    note: "Relational modelling, caching, and geospatial data.",
    skills: ["PostgreSQL", "MongoDB", "Redis", "PostGIS"],
  },
  {
    title: "ORM",
    note: "Typed data access and schema management.",
    skills: ["Prisma", "Mongoose"],
  },
  {
    title: "DevOps & Infrastructure",
    note: "Packaging, deployment, and Linux operations.",
    skills: [
      "Docker",
      "Linux",
      "Git",
      "GitHub Actions",
      "CI/CD",
      "PM2",
      "Tailscale",
      "Vercel",
      "Render",
      "AWS S3",
    ],
  },
  {
    title: "AI Engineering",
    note: "Retrieval, streaming, and model-backed product features.",
    skills: [
      "LLM APIs",
      "RAG",
      "Embeddings",
      "Vector search",
      "Semantic retrieval",
      "Tool calling",
      "Server-Sent Events",
    ],
  },
]
