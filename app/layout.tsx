import type { Metadata, Viewport } from "next"
import { Instrument_Serif } from "next/font/google"
// Self-hosted from the `geist` package rather than next/font/google — the font
// files ship in node_modules, so there's no build-time network fetch and no
// third-party request at runtime.
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import "./globals.css"
import { Navbar } from "@/src/components/layout/navbar"
import { Footer } from "@/src/components/layout/footer"
import { AnimationProvider } from "@/src/components/providers/animation-provider"
import {
  ThemeProvider,
  themeScript,
} from "@/src/components/providers/theme-provider"
import { Analytics } from "@vercel/analytics/react"
import { site } from "@/src/data/site"

// One weight is all Instrument Serif ships, and all the display type needs.
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
  variable: "--font-instrument-serif",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: `${site.name} — Portfolio`,
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  authors: [{ name: site.name, url: site.links.github }],
  creator: site.name,
  keywords: [
    "Hritik Sharma",
    "full-stack engineer",
    "backend developer",
    "software engineer",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "PostgreSQL",
    "Prisma",
    "AI engineering",
    "New Delhi",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: site.description,
    type: "website",
    locale: "en_US",
    siteName: site.name,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.role}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
}

export const viewport: Viewport = {
  themeColor: "#0b0b0a",
  colorScheme: "dark light",
}

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: site.url,
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressCountry: "IN",
  },
  sameAs: [site.links.github, site.links.linkedin],
  knowsAbout: [
    "Full-stack development",
    "Backend engineering",
    "PostgreSQL",
    "Prisma",
    "Node.js",
    "React",
    "Next.js",
    "AI applications",
    "Linux infrastructure",
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      // Dark is the default identity; the inline script below can remove this
      // class before first paint when the visitor stored the light theme.
      className={`dark ${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}
      // globals.css sets `scroll-behavior: smooth`; this tells Next's router to
      // account for it instead of warning about a conflicting scroll restore.
      data-scroll-behavior="smooth"
    >
      <head>
        {/* Must run before first paint, or light-theme visitors get a dark flash. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body id="top" className="min-h-dvh">
        <ThemeProvider>
          <AnimationProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[200] focus:rounded-full focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:text-background"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <Footer />
          </AnimationProvider>
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  )
}
