import Header from "@/components/header"
import Hero from "@/components/hero"
import TrustedBy from "@/components/trusted-by"
import Stats from "@/components/stats"
import Features from "@/components/features"
import FeaturedEvents from "@/components/featured-events"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <TrustedBy />
      <Stats />
      <FeaturedEvents />
      <Features />
      <Footer />
    </main>
  )
}
