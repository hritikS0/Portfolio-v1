# Hritik Sharma — Portfolio

A minimal, editorial portfolio for a full-stack engineer. Built with Next.js,
React, TypeScript, and Tailwind CSS. Dark by default, with a light theme
available from the header toggle.

## Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS v4
- Motion for small entrance transitions
- Geist Sans / Geist Mono + Instrument Serif
- Vercel Analytics

No component library and no UI framework — the design system lives in
`app/globals.css` and a small set of reusable components.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build and verify

```bash
npm run lint
npm run build
npm start
```

## Content

Content is data-driven so the site stays maintainable:

| File | What it controls |
| --- | --- |
| `src/data/site.ts` | Name, role, location, email, availability, social links, resume paths |
| `src/data/projects.ts` | Project case studies, system maps, decisions, challenges, outcomes, links |
| `src/data/experience.ts` | Roles, projects inside each role, education, certifications |
| `src/data/skills.ts` | Technical stack categories |

Update the data files rather than hard-coding copy in components.

### Accuracy rule

Experience and project copy is limited to documented work. Do not add
employment dates, metrics, technologies, or responsibilities that are not
verified. The resume is the source of truth for experience.

## Routes

- `/` — hero, selected work, experience, stack, about, contact
- `/projects/[slug]` — project case study with a text-based system map
- `/resume` — print-friendly resume (Print → Save as PDF)
- `/sitemap.xml`, `/robots.txt`, `/opengraph-image` — generated metadata

## Resume

The downloadable resume lives at `public/resume-hritik-2026.pdf`. The
`/resume` route renders the same content as a clean, print-ready document.
Replace the PDF when a newer version is available.

## Notes

- The home lab video is served as a compressed MP4 with a poster; it is loaded
  on demand rather than autoplayed.
- Theme preference is stored in `localStorage`; dark is the default.
- The site respects `prefers-reduced-motion`.
