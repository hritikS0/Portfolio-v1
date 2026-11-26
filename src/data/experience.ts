export interface RoleProject {
  name: string
  project?: string
  /** Where the work happened, so client projects are never read as personal work. */
  context: string
  description?: string
  highlights: string[]
  stack: string[]
  /** Verified live URL, when one exists. */
  href?: string
  screenshot?: string
}

export interface Role {
  title: string
  type: "Full-time" | "Internship"
  period: string
  summary: string
  projects: RoleProject[]
}

export interface Experience {
  company: string
  location: string
  summary: string
  roles: Role[]
}

/**
 * Source of truth: the resume plus the role/project details supplied by
 * Hritik. Do not add metrics, technologies, or responsibilities that are not
 * documented here.
 */
export const experiences: Experience[] = [
  {
    company: "TechPlek Technologies",
    location: "New Delhi, India",
    summary:
      "Product engineering across out-of-home advertising analytics, membership platforms, logistics, and digital signage.",
    roles: [
      {
        title: "Full Stack Developer",
        type: "Full-time",
        period: "2026 — Present",
        summary:
          "Contributing to client products including Mapglo, an out-of-home advertising analytics platform, and Aavya Holidays Membership, a multi-resort privilege card platform.",
        projects: [
          {
            name: "Mapglo",
            project: "Out-of-Home Advertising Analytics Platform",
            context: "Client project · TechPlek Technologies",
            description:
              "Out-of-home advertising analytics platform for listing, managing, and analysing outdoor media sites.",
            highlights: [
              "Developed the site creation UI and supporting backend API.",
              "Implemented role creation and permission assignment for vendor and agency teams.",
              "Built frontend interfaces for three role-based portals and the public landing page.",
              "Integrated the initial AI chat assistant through the platform's AI provider interface.",
            ],
            stack: ["Next.js 15", "TypeScript", "Tailwind CSS"],
            href: "https://mapglo.com/",
          },
          {
            name: "Aavya Holidays Membership",
            project: "Multi-Resort Privilege Card Platform",
            context: "Client project · TechPlek Technologies",
            description:
              "Multi-resort privilege card platform supporting member workflows and staff-side verification.",
            highlights: [
              "Developed frontend UI components and interfaces for the membership platform.",
              "Implemented multiple backend API endpoints supporting membership workflows.",
              "Built a web-based OTP verification system for resort staff.",
              "Implemented staff-side coupon redemption, allowing staff to verify member OTPs before redeeming membership coupons.",
              "Worked on member-facing and staff-facing redemption workflows.",
            ],
            stack: [
              "Next.js",
              "Node.js",
              "PostgreSQL",
              "SMS OTP",
              "DLT",
              "Payments",
            ],
            href: "https://members.aavyaholidays.com/",
          },
        ],
      },
      {
        title: "Full Stack Developer Intern",
        type: "Internship",
        period: "Dec 2025 — Jun 2026",
        summary:
          "Delivered backend and frontend work across two client projects: a logistics management platform and a digital signage network.",
        projects: [
          {
            name: "Shailshuta Logistics",
            project: "Logistics Management Platform",
            context: "Client project · TechPlek Technologies",
            description:
              "A logistics management platform for shipment tracking and customer operations.",
            highlights: [
              "Built 20+ REST API endpoints for shipment tracking and customer operations using Prisma and PostgreSQL.",
              "Implemented JWT authentication and role-based access control with route-level middleware, protecting endpoints and dashboard views according to user roles.",
              "Deployed and monitored Node.js services on Linux staging servers using PM2.",
              "Configured log rotation and error alerts to keep service failures visible and logs manageable.",
            ],
            stack: [
              "React",
              "TypeScript",
              "Node.js",
              "Express.js",
              "PostgreSQL",
              "Prisma",
            ],
          },
          {
            name: "Digital Signage Platform (PDOOH)",
            project: "Digital Signage Network",
            context: "Client project · TechPlek Technologies",
            description:
              "Media distribution and device management for a fleet of Raspberry Pi signage players.",
            highlights: [
              "Built backend services and an admin console for distributing media assets to Raspberry Pi signage players and keeping them synchronized.",
              "Integrated Amazon S3 pre-signed URLs so devices download media directly from storage instead of routing downloads through the API server.",
              "Fixed Raspberry Pi runtime failures by modifying shell boot sequences and device provisioning scripts.",
              "Improved device stability and reduced media-player memory usage through provisioning and runtime fixes.",
            ],
            stack: [
              "React",
              "Node.js",
              "PostgreSQL",
              "Amazon S3",
              "Raspberry Pi",
              "Linux",
            ],
          },
        ],
      },
    ],
  },
]

export interface EducationItem {
  title: string
  organization: string
  period: string
  detail: string
}

export const education: EducationItem[] = [
  {
    title: "Bachelor of Computer Applications (BCA)",
    organization: "GNIOT Institute of Professional Studies, Greater Noida",
    period: "2023 — 2025",
    detail:
      "Coursework across software engineering, computer systems, database management, and full-stack development.",
  },
  {
    title: "MERN Stack Development Certification",
    organization: "Ducat, Pitampura",
    period: "2025",
    detail:
      "Hands-on training in MongoDB, Express.js, React, and Node.js, with an emphasis on production patterns and full-stack integration.",
  },
  {
    title: "Codewars Practice",
    organization: "217+ katas",
    period: "Ongoing",
    detail:
      "Algorithmic practice focused on JavaScript fundamentals, data structures, and time/space complexity.",
  },
]
