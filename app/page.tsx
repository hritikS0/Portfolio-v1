import { Hero } from "@/src/components/sections/hero"
import { Experience } from "@/src/components/sections/experience"
import { Work } from "@/src/components/sections/work"
import { Stack } from "@/src/components/sections/stack"
import { About } from "@/src/components/sections/about"
import { Contact } from "@/src/components/sections/contact"

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <Work />
      <Stack />
      <About />
      <Contact />
    </>
  )
}
