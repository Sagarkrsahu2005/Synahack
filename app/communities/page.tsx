import Header from "@/components/header"
import Footer from "@/components/footer"
import CommunitiesHero from "@/components/communities-hero"
import CommunitiesGrid from "@/components/communities-grid"

const communities = [
  {
    id: 1,
    name: "React Developers",
    description: "A vibrant community for React enthusiasts sharing best practices and building amazing UIs.",
    members: 12500,
    location: "Global",
    image: "/placeholder.svg?key=react1",
    category: "Frontend",
  },
  {
    id: 2,
    name: "Web3 Builders",
    description: "Explore blockchain technology and build decentralized applications with fellow developers.",
    members: 8300,
    location: "Global",
    image: "/placeholder.svg?key=web3b",
    category: "Blockchain",
  },
  {
    id: 3,
    name: "AI & Machine Learning",
    description: "Discuss AI trends, share ML projects, and collaborate on cutting-edge AI applications.",
    members: 15200,
    location: "Global",
    image: "/placeholder.svg?key=aiml1",
    category: "AI/ML",
  },
  {
    id: 4,
    name: "DevOps Engineers",
    description: "Share DevOps practices, cloud infrastructure tips, and automation strategies.",
    members: 6800,
    location: "Global",
    image: "/placeholder.svg?key=devops",
    category: "DevOps",
  },
  {
    id: 5,
    name: "Mobile App Developers",
    description: "Connect with iOS, Android, and cross-platform mobile developers worldwide.",
    members: 9400,
    location: "Global",
    image: "/placeholder.svg?key=mobile",
    category: "Mobile",
  },
  {
    id: 6,
    name: "Cybersecurity Professionals",
    description: "Discuss security vulnerabilities, share defense strategies, and stay updated on threats.",
    members: 7100,
    location: "Global",
    image: "/placeholder.svg?key=cyber",
    category: "Security",
  },
]

export default function CommunitiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <CommunitiesHero />

      {/* Communities Grid Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <CommunitiesGrid communities={communities} />
        </div>
      </section>

      <Footer />
    </main>
  )
}
