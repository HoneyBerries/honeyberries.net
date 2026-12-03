import { HeroSection } from "@/components/site/hero-section"
import { Webring } from "@/components/site/webring"

// Metadata comes from the root layout, which describes the home page.
export default function Home() {
  return (
    <>
      <HeroSection />
      <Webring />
    </>
  )
}
