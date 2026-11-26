/**
 * Single source of truth for identity, contact details, and shared links.
 * Update this file first when something changes — the hero, navigation,
 * footer, contact section, metadata, and resume all read from here.
 */
export const site = {
  name: "Hritik Sharma",
  shortName: "HS",
  role: "Full-Stack Engineer",
  location: "New Delhi, India",
  email: "sharmahritik8077@gmail.com",
  url: "https://hritiksharma.vercel.app",
  availability: "Open to full-stack and backend roles",
  headline:
    "I build production systems, reliable backend architectures, and AI-powered applications.",
  description:
    "Full-Stack Developer working with TypeScript, React, Next.js, Node.js, PostgreSQL, and modern infrastructure. Interested in backend engineering, system design, and AI-powered products.",
  intro:
    "I build web applications end to end: React and Next.js interfaces, Node.js APIs, PostgreSQL schemas, and the deployment layer that keeps them running. Most of my work sits close to backend engineering and data modelling — API design, authentication, background processing, and the tradeoffs that make a system operable.",
  links: {
    github: "https://github.com/hritikS0",
    linkedin: "https://linkedin.com/in/hritik-sharma-91336430b/",
    resume: "/resume-hritik-2026.pdf",
    resumePage: "/resume",
  },
  focus: [
    "Backend engineering",
    "Database architecture",
    "System design",
    "AI applications",
  ],
  current: {
    role: "Full Stack Developer",
    company: "TechPlek Technologies",
    project: "Mapglo & Aavya Holidays",
    period: "2026 — Present",
  },
} as const
