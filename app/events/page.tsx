import Header from "@/components/header"
import Footer from "@/components/footer"
import EventsHero from "@/components/events-hero"
import EventsGrid from "@/components/events-grid"

const events = [
  {
    id: 1,
    title: "Web3 Hackathon 2025",
    date: "March 15-17, 2025",
    location: "San Francisco, CA",
    attendees: 250,
    image: "/web3-hackathon-developers-coding.jpg",
    description: "Build the future of decentralized web. Join 250+ developers for an intensive 48-hour hackathon.",
    category: "Hackathon",
  },
  {
    id: 2,
    title: "AI & Machine Learning Summit",
    date: "March 22-23, 2025",
    location: "New York, NY",
    attendees: 500,
    image: "/ai-machine-learning-conference-tech.jpg",
    description: "Explore cutting-edge AI technologies with industry leaders and innovators.",
    category: "Conference",
  },
  {
    id: 3,
    title: "React Advanced Workshop",
    date: "March 25, 2025",
    location: "Austin, TX",
    attendees: 100,
    image: "/react-workshop-developers-coding.jpg",
    description: "Master advanced React patterns and performance optimization techniques.",
    category: "Workshop",
  },
  {
    id: 4,
    title: "DevOps & Cloud Native Meetup",
    date: "April 2, 2025",
    location: "Seattle, WA",
    attendees: 150,
    image: "/devops-cloud-infrastructure.jpg",
    description: "Connect with DevOps professionals and learn about cloud-native technologies.",
    category: "Meetup",
  },
  {
    id: 5,
    title: "Mobile App Development Sprint",
    date: "April 10-12, 2025",
    location: "Los Angeles, CA",
    attendees: 180,
    image: "/mobile-app-development-sprint.jpg",
    description: "Build production-ready mobile apps in 48 hours with expert mentorship.",
    category: "Hackathon",
  },
  {
    id: 6,
    title: "Cybersecurity Conference",
    date: "April 18-19, 2025",
    location: "Boston, MA",
    attendees: 400,
    image: "/cybersecurity-conference-tech.jpg",
    description: "Learn about the latest security threats and defense strategies.",
    category: "Conference",
  },
]

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <EventsHero />

      {/* Events Grid Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <EventsGrid events={events} />
        </div>
      </section>

      <Footer />
    </main>
  )
}
