import Header from "@/components/header"
import Footer from "@/components/footer"
import JobsHero from "@/components/jobs-hero"
import JobsGrid from "@/components/jobs-grid"

const jobs = [
  {
    id: 1,
    title: "Senior React Developer",
    company: "TechCorp",
    location: "San Francisco, CA",
    salary: "$150k - $200k",
    type: "Full-time",
    description: "Build scalable React applications for millions of users. We're looking for experienced developers.",
    image: "/placeholder.svg?key=tech1",
  },
  {
    id: 2,
    title: "Backend Engineer (Node.js)",
    company: "CloudSystems",
    location: "New York, NY",
    salary: "$140k - $190k",
    type: "Full-time",
    description: "Design and maintain robust backend systems using Node.js and microservices architecture.",
    image: "/placeholder.svg?key=cloud1",
  },
  {
    id: 3,
    title: "DevOps Engineer",
    company: "InfraScale",
    location: "Austin, TX",
    salary: "$130k - $180k",
    type: "Full-time",
    description: "Manage cloud infrastructure, CI/CD pipelines, and deployment automation at scale.",
    image: "/placeholder.svg?key=infra1",
  },
  {
    id: 4,
    title: "Machine Learning Engineer",
    company: "AI Innovations",
    location: "Boston, MA",
    salary: "$160k - $220k",
    type: "Full-time",
    description: "Develop and deploy machine learning models for real-world applications.",
    image: "/placeholder.svg?key=ai1",
  },
  {
    id: 5,
    title: "Full Stack Developer",
    company: "StartupHub",
    location: "Remote",
    salary: "$120k - $160k",
    type: "Full-time",
    description: "Work on both frontend and backend, building complete features from design to deployment.",
    image: "/placeholder.svg?key=startup1",
  },
  {
    id: 6,
    title: "Security Engineer",
    company: "CyberDefense",
    location: "Seattle, WA",
    salary: "$145k - $195k",
    type: "Full-time",
    description: "Protect systems and data by identifying vulnerabilities and implementing security solutions.",
    image: "/placeholder.svg?key=cyber1",
  },
]

export default function JobsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <JobsHero />

      {/* Jobs Grid Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <JobsGrid jobs={jobs} />
        </div>
      </section>

      <Footer />
    </main>
  )
}
