import { ImageResponse } from "next/og"
import { site } from "@/src/data/site"

export const alt = `${site.name} — ${site.role}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0b0b0a",
          color: "#f1eee9",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 30,
              letterSpacing: "-0.02em",
            }}
          >
            Hritik Sharma<span style={{ color: "#e07a4f" }}>.</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 16,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#a09a92",
            }}
          >
            Full-Stack Engineer
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 920,
            }}
          >
            Production systems, reliable backends, and AI-powered applications.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              height: 2,
              width: 96,
              background: "#e07a4f",
            }}
          />
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            fontSize: 18,
            color: "#a09a92",
          }}
        >
          <div style={{ display: "flex" }}>{site.location}</div>
          <div style={{ display: "flex" }}>
            TypeScript · Node.js · PostgreSQL · React
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
