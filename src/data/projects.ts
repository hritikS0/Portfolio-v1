export interface ProjectLink {
  label: string
  href: string
}

export interface ProjectLayer {
  label: string
  items: string[]
}

export interface ProjectDecision {
  title: string
  detail: string
}

export interface ProjectChallenge {
  challenge: string
  solution: string
}

export interface ProjectMedia {
  type: "video" | "image"
  src: string
  poster?: string
  alt: string
  caption: string
}

export interface Project {
  id: string
  title: string
  subtitle?: string
  /** Short category label used on the index and case-study eyebrow. */
  category: string
  /** One scannable line for the work index. */
  tagline: string
  /** Short paragraph for the case-study header. */
  summary: string
  context: string
  role: string
  timeline: string
  problem: string
  approach: string
  architecture: string
  /** A four-column system map: interface, services, data, runtime. */
  system: ProjectLayer[]
  decisions: ProjectDecision[]
  challenges: ProjectChallenge[]
  /** Only outcomes documented in the resume or otherwise verified. */
  outcomes: string[]
  features: string[]
  stack: string[]
  links: ProjectLink[]
  media?: ProjectMedia
  /** Client work: source is not public. */
  confidential?: boolean
}

export const projects: Project[] = [
  {
    id: "toolstack-ai",
    title: "ToolStackAI",
    category: "AI Engineering · Full Stack",
    tagline:
      "An AI developer workspace with streamed responses, retrieval over your own documents, and a debugging assistant.",
    summary:
      "A full-stack AI workspace that keeps chat, document retrieval, and debugging in one place. The client streams model output over SSE; the API handles retrieval, tool orchestration, and isolated diagnostic runs.",
    context: "Personal project",
    role: "Design & full-stack implementation",
    timeline: "2026",
    problem:
      "LLM chat, codebase document search, and debugging helpers usually live in separate tools. Moving context between them is manual, and the reasoning behind a result is easy to lose.",
    approach:
      "A Next.js and React client talks to an Express API. Chat responses stream over Server-Sent Events. Documents are chunked, embedded, and stored in PostgreSQL with pgvector. The debugging assistant runs diagnostics through an isolated runner instead of executing against application data.",
    architecture:
      "The API gateway routes chat, ingestion, retrieval, and debug requests to separate services. A background worker handles document chunking and embedding so uploads do not block the request path. PostgreSQL with pgvector stores documents, chunks, embeddings, and application records; Prisma is the data layer. Docker packages the services for local and deployed environments.",
    system: [
      {
        label: "Interface",
        items: ["Next.js App Router", "React 19", "SSE stream client"],
      },
      {
        label: "API",
        items: ["Express 5", "JWT auth", "Zod validation", "Tool orchestration"],
      },
      {
        label: "AI layer",
        items: ["NVIDIA NIM", "RAG pipeline", "pgvector retrieval", "Debug runner"],
      },
      {
        label: "Data & runtime",
        items: ["PostgreSQL", "Prisma", "Background worker", "Docker"],
      },
    ],
    decisions: [
      {
        title: "SSE over WebSockets for chat streams",
        detail:
          "After a prompt is sent, the data flow is server-to-client only. SSE keeps the connection lifecycle simpler than a bidirectional socket and is enough for token streaming.",
      },
      {
        title: "PostgreSQL + pgvector instead of a separate vector database",
        detail:
          "Keeping embeddings beside application data means one transactional store and one backup path. At this scale, that is a better operational tradeoff than adding another database.",
      },
      {
        title: "Move ingestion out of the request path",
        detail:
          "Chunking and embedding are slow, bursty operations. A background worker keeps uploads responsive and makes retries possible without holding an HTTP request open.",
      },
      {
        title: "Isolate diagnostic execution",
        detail:
          "The debugging assistant runs in a separate runner schema with restricted inputs, so a diagnostic run cannot read or mutate application records.",
      },
      {
        title: "Encrypt API keys at rest",
        detail:
          "Provider keys are stored with AES-256-GCM rather than plaintext, and request payloads are validated with Zod before they reach service logic.",
      },
    ],
    challenges: [
      {
        challenge: "Document ingestion made the API feel unresponsive.",
        solution:
          "Moved chunking and embedding to a worker with batched embedding calls and explicit job states.",
      },
      {
        challenge: "Serverless connection limits caused pool exhaustion.",
        solution:
          "Reused a cached Prisma client and bounded the connection pool instead of opening a client per invocation.",
      },
      {
        challenge: "Streaming failures were hard to distinguish from slow responses.",
        solution:
          "Defined explicit SSE event types for token, done, and error, then handled each state in the client.",
      },
      {
        challenge: "Debug runs needed to be useful without being dangerous.",
        solution:
          "Kept execution in an isolated runner schema with restricted inputs and no access to application tables.",
      },
    ],
    outcomes: [
      "Streaming responses render incrementally instead of waiting for the full completion.",
      "Retrieval returns relevant chunks from the user's own document corpus.",
      "Diagnostic runs are isolated from application data.",
      "API keys are encrypted at rest and request payloads are validated.",
      "Reduced text-processing overhead by 40% (documented in resume).",
    ],
    features: [
      "LLM response streaming",
      "RAG document retrieval",
      "Vector search & embeddings",
      "AI debugging assistant",
      "Tool calling & orchestration",
      "Encrypted API key storage",
    ],
    stack: [
      "React 19",
      "Next.js",
      "TypeScript",
      "Express 5",
      "Node.js",
      "PostgreSQL",
      "pgvector",
      "Prisma",
      "NVIDIA NIM",
      "Tailwind CSS",
      "JWT",
      "Zod",
      "Docker",
      "SSE",
    ],
    links: [
      { label: "Live demo", href: "https://toolstack-ai.vercel.app" },
      { label: "Source", href: "https://github.com/hritikS0/ToolstackAi" },
    ],
  },
  {
    id: "logistics-platform",
    title: "Logistics Management Platform",
    subtitle: "Shailshuta Logistics",
    category: "Enterprise Software · Backend Engineering",
    tagline:
      "Shipment tracking and customer operations, backed by typed REST APIs and role-scoped dashboards.",
    summary:
      "A logistics management platform for shipment tracking and customer operations. The work centred on the API and data layer: 20+ REST endpoints, a Prisma/PostgreSQL schema, and JWT authentication with route-level role checks.",
    context: "Client work · TechPlek Technologies",
    role: "Full Stack Developer Intern",
    timeline: "Dec 2025 — Jun 2026",
    problem:
      "Shipment tracking and customer operations needed a consistent API and a relational source of truth. Admin and customer surfaces also needed to be scoped by role rather than relying on the UI to hide actions.",
    approach:
      "Built REST endpoints in Node.js and Express.js for shipment tracking and customer operations. Prisma models the PostgreSQL schema. JWT authentication and route-level middleware enforce role-based access to endpoints and dashboard views. The services run on Linux staging under PM2 with log rotation and error alerts.",
    architecture:
      "A React and TypeScript client calls an Express REST API. Route-level middleware validates the JWT and checks the caller's role before a controller runs. Prisma handles PostgreSQL access, and the Node.js services are supervised by PM2 on Linux staging with log rotation and error alerts.",
    system: [
      {
        label: "Client",
        items: ["React", "TypeScript", "Dashboard views"],
      },
      {
        label: "API",
        items: ["Node.js", "Express.js", "REST", "JWT + RBAC middleware"],
      },
      {
        label: "Data",
        items: ["PostgreSQL", "Prisma", "Shipment records", "Customer operations"],
      },
      {
        label: "Operations",
        items: ["Linux staging", "PM2", "Log rotation", "Error alerts"],
      },
    ],
    decisions: [
      {
        title: "PostgreSQL + Prisma for shipment data",
        detail:
          "Shipment and customer records are relational. Prisma keeps the schema explicit and the query layer typed instead of spreading raw SQL across controllers.",
      },
      {
        title: "Authorization at the route level",
        detail:
          "JWT validation and role checks live in middleware, so an endpoint is protected even when it is called directly rather than through the dashboard.",
      },
      {
        title: "PM2 on Linux staging",
        detail:
          "PM2 provides process supervision and a predictable restart path for the Node.js services during staging deployments.",
      },
      {
        title: "Make failures visible",
        detail:
          "Log rotation keeps logs manageable, and error alerts surface service failures instead of relying on someone checking a terminal.",
      },
    ],
    challenges: [
      {
        challenge: "Role checks had to hold across endpoints and dashboard views.",
        solution:
          "Applied JWT and role checks in route-level middleware, then verified each surface against the role it was meant to serve.",
      },
      {
        challenge: "Shipment and customer data span multiple related records.",
        solution:
          "Modelled the relationships in Prisma and kept the API responses shaped around the operations the dashboards actually perform.",
      },
      {
        challenge: "Staging services needed to stay observable.",
        solution:
          "Ran Node.js services under PM2 with log rotation and error alerts so failures were visible without manual log checks.",
      },
      {
        challenge: "REST endpoints needed consistent behaviour.",
        solution:
          "Kept request handling and validation close to the route, with Prisma queries isolated in the data layer.",
      },
    ],
    outcomes: [
      "Built 20+ REST API endpoints for shipment tracking and customer operations.",
      "Implemented JWT authentication and role-based access control with route-level middleware.",
      "Protected endpoints and dashboard views according to user roles.",
      "Deployed and monitored Node.js services on Linux staging using PM2.",
      "Configured log rotation and error alerts for service visibility.",
    ],
    features: [
      "Shipment management",
      "Shipment tracking",
      "Customer operations",
      "JWT + RBAC",
      "REST API",
      "Linux deployment",
    ],
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
    ],
    links: [],
    confidential: true,
  },
  {
    id: "pdooh-platform",
    title: "PDOOH Platform",
    subtitle: "Digital Signage Platform",
    category: "Infrastructure · Distributed Systems",
    tagline:
      "Media distribution and device management for a fleet of remote Raspberry Pi signage players.",
    summary:
      "A digital signage platform for distributing media assets to Raspberry Pi players and keeping them synchronized. The work combined backend services, S3-backed delivery, Linux device provisioning, and runtime troubleshooting.",
    context: "Client work · TechPlek Technologies",
    role: "Full Stack Developer Intern",
    timeline: "Dec 2025 — Jun 2026",
    problem:
      "Remote signage players needed a reliable way to receive media and stay synchronized with the platform. Device setup and runtime failures also had to be handled in the field, where the players run Linux on Raspberry Pi hardware.",
    approach:
      "Built backend services and an admin console for media distribution and device synchronization. Devices download media directly from Amazon S3 using pre-signed URLs instead of routing large files through the API server. Provisioning scripts and shell boot sequences were adjusted to make device setup and recovery repeatable.",
    architecture:
      "The admin console manages media assets through Node.js backend services backed by PostgreSQL. Media lives in Amazon S3; pre-signed URLs let Raspberry Pi players download assets directly from storage. On the device, Linux boot and provisioning scripts prepare the player, and runtime fixes keep playback stable.",
    system: [
      {
        label: "Admin",
        items: ["React admin console", "Media assets", "Device synchronization"],
      },
      {
        label: "Services",
        items: ["Node.js backend", "Asset distribution", "PostgreSQL"],
      },
      {
        label: "Storage",
        items: ["Amazon S3", "Pre-signed URLs", "Direct device downloads"],
      },
      {
        label: "Devices",
        items: ["Raspberry Pi", "Linux", "Boot sequences", "Provisioning scripts"],
      },
    ],
    decisions: [
      {
        title: "Pre-signed S3 URLs for media delivery",
        detail:
          "Devices download assets directly from storage instead of streaming them through the API server. That keeps large media transfers off the application process.",
      },
      {
        title: "Provisioning scripts for repeatable device setup",
        detail:
          "A scripted setup path is easier to repeat across devices than manual configuration, and it makes recovery steps explicit.",
      },
      {
        title: "Adjust the boot sequence for field reliability",
        detail:
          "Runtime failures were traced to the shell boot sequence and provisioning path, then fixed at that layer rather than patched in the UI.",
      },
      {
        title: "Keep device synchronization explicit",
        detail:
          "The backend and admin console own the asset state, while devices fetch and apply updates through the provisioning and playback path.",
      },
    ],
    challenges: [
      {
        challenge: "Raspberry Pi players failed at runtime in the field.",
        solution:
          "Modified the shell boot sequences and device provisioning scripts to make startup and recovery more reliable.",
      },
      {
        challenge: "Large media downloads put pressure on the API server.",
        solution:
          "Issued S3 pre-signed URLs so devices could download assets directly from storage.",
      },
      {
        challenge: "Device setup had to be repeatable.",
        solution:
          "Codified provisioning steps in scripts instead of relying on manual device configuration.",
      },
      {
        challenge: "Media playback consumed device memory.",
        solution:
          "Reduced media-player memory usage through provisioning and runtime fixes, without claiming a specific percentage.",
      },
    ],
    outcomes: [
      "Built backend services and an admin console for media distribution and synchronization.",
      "Enabled Raspberry Pi players to download media directly from S3 using pre-signed URLs.",
      "Improved device stability through boot sequence and provisioning fixes.",
      "Reduced media-player memory usage through runtime and provisioning changes.",
    ],
    features: [
      "Media distribution",
      "Device synchronization",
      "Admin console",
      "S3 pre-signed URLs",
      "Raspberry Pi provisioning",
      "Linux troubleshooting",
    ],
    stack: [
      "React",
      "Node.js",
      "PostgreSQL",
      "Amazon S3",
      "Raspberry Pi",
      "Linux",
    ],
    links: [],
    confidential: true,
  },
  {
    id: "home-lab",
    title: "Personal Home Lab",
    subtitle: "Android-based Linux server",
    category: "Linux · Infrastructure",
    tagline:
      "A low-power, self-hosted Linux environment built on retired Android hardware.",
    summary:
      "A self-hosted Linux server running on an Android phone via Termux, reachable over a private Tailscale network, and deployed with GitHub Actions and PM2. It is a small system, but every layer is real: networking, process supervision, and remote administration.",
    context: "Personal project",
    role: "Infrastructure & administration",
    timeline: "2026",
    problem:
      "I wanted a persistent place to run personal Node services and deployment workflows without paying for a VPS or exposing services to the public internet.",
    approach:
      "Termux provides a Linux userland on ARM Android. Tailscale creates a private mesh for SSH and service access without opening firewall ports. GitHub Actions deploys to the device, and PM2 keeps Node processes alive across restarts.",
    architecture:
      "GitHub Actions connects over SSH through Tailscale to the Android/Termux Linux environment. PM2 supervises the Node services, and Tailscale provides private addressing for administration and service access. No public inbound ports are exposed.",
    system: [
      {
        label: "Device",
        items: ["Android hardware", "Termux", "ARM Linux"],
      },
      {
        label: "Network",
        items: ["Tailscale mesh", "SSH", "No public ports"],
      },
      {
        label: "Runtime",
        items: ["Node.js services", "PM2", "Log management"],
      },
      {
        label: "Delivery",
        items: ["GitHub Actions", "CI/CD", "Remote deploys"],
      },
    ],
    decisions: [
      {
        title: "Termux on existing hardware instead of a VPS",
        detail:
          "Reusing a retired phone removes recurring infrastructure cost. The tradeoff is lower peak CPU and the need to work within Android's power management.",
      },
      {
        title: "Tailscale instead of port forwarding",
        detail:
          "Private mesh access keeps SSH and services off the public internet without maintaining firewall rules or exposing an origin address.",
      },
      {
        title: "PM2 instead of raw Node processes",
        detail:
          "PM2 provides restart supervision and log handling, which matters on a device that may reboot or reclaim memory.",
      },
      {
        title: "GitHub Actions for repeatable deploys",
        detail:
          "A workflow file is easier to audit and repeat than a sequence of manual SSH commands.",
      },
    ],
    challenges: [
      {
        challenge: "Android throttled background processes.",
        solution:
          "Configured wake locks and battery optimization overrides so services stayed reachable under load.",
      },
      {
        challenge: "ARM hardware has limited headroom.",
        solution:
          "Kept services lightweight and bounded process counts instead of treating the phone like a full server.",
      },
      {
        challenge: "There is no public ingress.",
        solution:
          "Used Tailscale for private SSH and service access, with no inbound ports exposed.",
      },
      {
        challenge: "Deployments needed to be repeatable.",
        solution:
          "Moved the deploy steps into GitHub Actions and let PM2 handle process restarts.",
      },
    ],
    outcomes: [
      "Self-hosted Node services running on low-power ARM hardware.",
      "Private SSH and service access over Tailscale, without public ports.",
      "Deployments automated through GitHub Actions and PM2.",
      "Code-to-production deployment in under 45 seconds (documented in resume).",
    ],
    features: [
      "Linux administration",
      "Self-hosting",
      "Tailscale networking",
      "GitHub Actions deploys",
      "PM2 supervision",
      "SSH without public ports",
    ],
    stack: [
      "Linux",
      "Termux",
      "Tailscale",
      "GitHub Actions",
      "PM2",
      "Node.js",
      "SSH",
      "CI/CD",
    ],
    links: [{ label: "Source", href: "https://github.com/hritikS0/homelab-music" }],
    media: {
      type: "video",
      src: "/media/homelab-preview.mp4",
      poster: "/media/homelab-poster.jpg",
      alt: "Screen recording of telemetry from the home lab server",
      caption:
        "Live telemetry from the running node. The video is loaded on demand to keep the page light.",
    },
  },
]

export function getProject(id: string) {
  return projects.find((project) => project.id === id)
}

export function getNextProject(id: string) {
  const index = projects.findIndex((project) => project.id === id)
  return projects[(index + 1) % projects.length]
}
