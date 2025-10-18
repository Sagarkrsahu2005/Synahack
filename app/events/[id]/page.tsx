"use client"

import { useState } from "react"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { Calendar, Clock, MapPin, Users, Gift, Award, Share2, Heart } from "lucide-react"

const eventsData = {
  1: {
    id: 1,
    title: "Web3 Hackathon 2025",
    category: "Hackathon",
    date: "March 15-17, 2025",
    time: "All Day",
    location: "San Francisco, CA",
    venue: "Tech Hub Downtown",
    attendees: 250,
    image: "/web3-hackathon-developers-coding.jpg",
    description:
      "Web3 Hackathon 2025 is where innovation meets opportunity — a platform for developers, designers, and innovators to build impactful solutions, connect with top recruiters, and land their dream jobs.",
    aboutEvent:
      "Web3 Hackathon 2025 is where innovation meets opportunity — a platform for developers, designers, and innovators to build impactful solutions, connect with top recruiters, and land their dream jobs. This 48-hour intensive hackathon brings together the brightest minds in the web3 space to collaborate, innovate, and showcase their skills.",
    eventType: "ONLINE",
    teamSize: "1-6",
    skillLevel: "All Levels",
    registrationDeadline: "2025-03-10T00:00:00",
    registeredParticipants: 881,
    prizePool: "TBA",
    schedule: [
      { time: "09:00 AM", event: "Registration & Breakfast" },
      { time: "10:00 AM", event: "Opening Ceremony" },
      { time: "11:00 AM", event: "Hacking Begins" },
      { time: "01:00 PM", event: "Lunch Break" },
      { time: "06:00 PM", event: "Dinner" },
      { time: "09:00 PM", event: "Midnight Snacks" },
    ],
    prizes: [
      { place: "1st Place", amount: "$5,000", description: "Grand Prize" },
      { place: "2nd Place", amount: "$3,000", description: "Runner Up" },
      { place: "3rd Place", amount: "$1,000", description: "Third Place" },
    ],
    faq: [
      {
        question: "Who can participate?",
        answer: "Anyone with a passion for web3 and development can participate. No prior experience required!",
      },
      {
        question: "What should I bring?",
        answer: "Bring your laptop, chargers, and enthusiasm. We provide food, drinks, and mentorship.",
      },
      {
        question: "Can I form a team?",
        answer: "Yes! Teams can have 1-6 members. You can form a team before or during the event.",
      },
      {
        question: "Is there a registration fee?",
        answer: "No, registration is completely free!",
      },
    ],
    importantLinks: [
      { title: "Discord Community", url: "#" },
      { title: "GitHub Repository", url: "#" },
      { title: "Sponsor Information", url: "#" },
    ],
  },
  2: {
    id: 2,
    title: "AI & Machine Learning Summit",
    category: "Conference",
    date: "March 22-23, 2025",
    time: "9:00 AM - 5:00 PM",
    location: "New York, NY",
    venue: "Convention Center",
    attendees: 500,
    image: "/ai-machine-learning-conference-tech.jpg",
    description:
      "Explore cutting-edge AI technologies with industry leaders and innovators. Learn about the latest trends in machine learning, deep learning, and AI applications.",
    aboutEvent:
      "Join us for the AI & Machine Learning Summit 2025, where industry experts share insights on the latest developments in artificial intelligence. This two-day conference features keynote speeches, technical workshops, and networking opportunities.",
    eventType: "IN-PERSON",
    teamSize: "Individual",
    skillLevel: "All Levels",
    registrationDeadline: "2025-03-15T00:00:00",
    registeredParticipants: 450,
    prizePool: "N/A",
    schedule: [
      { time: "09:00 AM", event: "Registration & Coffee" },
      { time: "10:00 AM", event: "Keynote: Future of AI" },
      { time: "11:30 AM", event: "Workshop Sessions" },
      { time: "01:00 PM", event: "Lunch" },
      { time: "02:00 PM", event: "Panel Discussion" },
      { time: "04:00 PM", event: "Networking Reception" },
    ],
    prizes: [],
    faq: [
      {
        question: "Is this event for beginners?",
        answer: "Yes, we have sessions for all skill levels from beginners to advanced practitioners.",
      },
      {
        question: "Will there be recordings?",
        answer: "Yes, all sessions will be recorded and available to registered attendees.",
      },
    ],
    importantLinks: [
      { title: "Conference Schedule", url: "#" },
      { title: "Speaker Bios", url: "#" },
      { title: "Venue Information", url: "#" },
    ],
  },
  3: {
    id: 3,
    title: "React Advanced Workshop",
    category: "Workshop",
    date: "March 25, 2025",
    time: "10:00 AM - 4:00 PM",
    location: "Austin, TX",
    venue: "Tech Learning Center",
    attendees: 100,
    image: "/react-workshop-developers-coding.jpg",
    description:
      "Master advanced React patterns and performance optimization techniques. Learn from industry experts and build production-ready applications.",
    aboutEvent:
      "This intensive workshop covers advanced React concepts including hooks, context API, performance optimization, and state management. Perfect for developers looking to level up their React skills.",
    eventType: "IN-PERSON",
    teamSize: "Individual",
    skillLevel: "Intermediate to Advanced",
    registrationDeadline: "2025-03-20T00:00:00",
    registeredParticipants: 85,
    prizePool: "N/A",
    schedule: [
      { time: "10:00 AM", event: "Welcome & Setup" },
      { time: "10:30 AM", event: "Advanced Hooks" },
      { time: "12:00 PM", event: "Break" },
      { time: "12:30 PM", event: "Performance Optimization" },
      { time: "02:00 PM", event: "Lunch" },
      { time: "03:00 PM", event: "State Management Patterns" },
    ],
    prizes: [],
    faq: [
      {
        question: "What's the prerequisite?",
        answer: "You should have solid React fundamentals and JavaScript knowledge.",
      },
      {
        question: "Will I get a certificate?",
        answer: "Yes, all participants receive a completion certificate.",
      },
    ],
    importantLinks: [
      { title: "Prerequisites Checklist", url: "#" },
      { title: "Setup Guide", url: "#" },
      { title: "Instructor Bio", url: "#" },
    ],
  },
}

export default function EventDetailsPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState("about")
  const [isLiked, setIsLiked] = useState(false)
  const event = eventsData[params.id as keyof typeof eventsData]

  if (!event) {
    return (
      <main className="min-h-screen bg-background">
        <Header />
        <div className="py-20 text-center">
          <h1 className="text-3xl font-bold">Event not found</h1>
        </div>
        <Footer />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <Header />

      {/* Hero Image Section */}
      <div className="relative h-96 md:h-[500px] overflow-hidden bg-muted">
        <img src={event.image || "/placeholder.svg"} alt={event.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2">
            {/* Event Header */}
            <div className="mb-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="inline-block px-3 py-1 bg-primary text-white text-sm font-medium rounded-full mb-3">
                    {event.category}
                  </div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">{event.title}</h1>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsLiked(!isLiked)}
                    className={`p-3 rounded-lg border transition ${
                      isLiked
                        ? "bg-primary text-white border-primary"
                        : "border-border hover:border-primary text-foreground"
                    }`}
                  >
                    <Heart size={20} fill={isLiked ? "currentColor" : "none"} />
                  </button>
                  <button className="p-3 rounded-lg border border-border hover:border-primary transition text-foreground">
                    <Share2 size={20} />
                  </button>
                </div>
              </div>

              {/* Event Info Cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Calendar size={16} />
                    <span className="text-sm">Date</span>
                  </div>
                  <p className="font-semibold">{event.date}</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Clock size={16} />
                    <span className="text-sm">Time</span>
                  </div>
                  <p className="font-semibold">{event.time}</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <MapPin size={16} />
                    <span className="text-sm">Location</span>
                  </div>
                  <p className="font-semibold">{event.location}</p>
                </div>
                <div className="bg-card border border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 text-muted-foreground mb-2">
                    <Gift size={16} />
                    <span className="text-sm">Prize Pool</span>
                  </div>
                  <p className="font-semibold">{event.prizePool}</p>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-border mb-8">
              <div className="flex gap-8">
                {["about", "schedule", "prizes", "faq"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 px-2 font-medium transition border-b-2 ${
                      activeTab === tab
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div>
              {activeTab === "about" && (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-4">About the Event</h2>
                    <p className="text-muted-foreground leading-relaxed">{event.aboutEvent}</p>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-4">Important Links</h3>
                    <div className="space-y-2">
                      {event.importantLinks.map((link, idx) => (
                        <a key={idx} href={link.url} className="flex items-center gap-2 text-primary hover:underline">
                          <span>→</span>
                          {link.title}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "schedule" && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Event Schedule</h2>
                  <div className="space-y-3">
                    {event.schedule.map((item, idx) => (
                      <div key={idx} className="flex gap-4 pb-4 border-b border-border last:border-0">
                        <div className="font-semibold text-primary min-w-fit">{item.time}</div>
                        <div className="text-foreground">{item.event}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "prizes" && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Prize Pool</h2>
                  {event.prizes.length > 0 ? (
                    <div className="space-y-4">
                      {event.prizes.map((prize, idx) => (
                        <div key={idx} className="bg-card border border-border rounded-lg p-6 flex items-center gap-4">
                          <Award size={32} className="text-primary" />
                          <div>
                            <h3 className="font-bold text-lg">{prize.place}</h3>
                            <p className="text-primary font-semibold">{prize.amount}</p>
                            <p className="text-sm text-muted-foreground">{prize.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">Prize details coming soon</p>
                  )}
                </div>
              )}

              {activeTab === "faq" && (
                <div>
                  <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {event.faq.map((item, idx) => (
                      <div key={idx} className="bg-card border border-border rounded-lg p-6">
                        <h3 className="font-semibold mb-2">{item.question}</h3>
                        <p className="text-muted-foreground">{item.answer}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            {/* Registration Card */}
            <div className="bg-card border border-border rounded-lg p-6 sticky top-24 space-y-6">
              <div>
                <h3 className="text-xl font-bold mb-4">Registration</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2">
                    <Users size={18} className="text-primary" />
                    <span className="text-muted-foreground">
                      {event.registeredParticipants} participants registered
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={18} className="text-primary" />
                    <div>
                      <p className="text-sm text-muted-foreground">Registration deadline</p>
                      <p className="font-semibold">
                        {new Date(event.registrationDeadline).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
                <button className="w-full px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold">
                  Register Now
                </button>
              </div>

              {/* Event Details */}
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-bold mb-4">Event Details</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm text-muted-foreground">Event Type</p>
                    <p className="font-semibold">{event.eventType}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Team Size</p>
                    <p className="font-semibold">{event.teamSize}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Skill Level</p>
                    <p className="font-semibold">{event.skillLevel}</p>
                  </div>
                </div>
              </div>

              {/* Need Help */}
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-bold mb-2">Need Help?</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Have questions about this event? Contact the organizers or check our FAQ section.
                </p>
                <button className="w-full px-4 py-2 border border-border rounded-lg hover:bg-secondary transition font-medium">
                  Contact Organizers
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}
