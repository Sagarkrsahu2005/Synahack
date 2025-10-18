"use client";

import Link from "next/link"
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react"
import { GlowingEffect } from "@/components/ui/glowing-effect";

const featuredEvents = [
  {
    id: 1,
    title: "Web3 Hackathon 2025",
    date: "March 15-17, 2025",
    location: "San Francisco, CA",
    attendees: 250,
    image: "/web3-hackathon-developers-coding.jpg",
    category: "Hackathon",
  },
  {
    id: 2,
    title: "AI & Machine Learning Summit",
    date: "March 22-23, 2025",
    location: "New York, NY",
    attendees: 500,
    image: "/ai-machine-learning-conference-tech.jpg",
    category: "Conference",
  },
  {
    id: 3,
    title: "React Advanced Workshop",
    date: "March 25, 2025",
    location: "Austin, TX",
    attendees: 100,
    image: "/react-workshop-developers-coding.jpg",
    category: "Workshop",
  },
]

export default function FeaturedEvents() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured Events</h2>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Discover the most exciting tech events happening near you. Join thousands of developers, designers, and
            innovators.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredEvents.map((event, index) => (
            <div
              key={event.id}
              className="relative h-full rounded-2xl border p-2 md:rounded-3xl md:p-3 animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <GlowingEffect
                blur={0}
                borderWidth={3}
                spread={80}
                glow={true}
                disabled={false}
                proximity={64}
                inactiveZone={0.01}
              />
              <Link
                href={`/events/${event.id}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-card hover:shadow-lg hover:shadow-primary/20 transition-all duration-300 dark:shadow-[0px_0px_27px_0px_#2D2D2D]"
              >
                <div className="relative h-48 overflow-hidden bg-muted">
                <img
                  src={event.image || "/placeholder.svg"}
                  alt={event.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3">
                  <span className="inline-block px-3 py-1 bg-primary text-white text-sm font-medium rounded-full animate-scale-in">
                    {event.category}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition line-clamp-2">
                  {event.title}
                </h3>

                <div className="space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar size={16} />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} />
                    <span>{event.attendees} attending</span>
                  </div>
                </div>

                <button className="w-full mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all duration-300 font-medium hover:shadow-lg hover:shadow-primary/50 active:scale-95 flex items-center justify-center gap-2 group/btn">
                  View Details
                  <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in-up">
          <Link
            href="/events"
            className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-all duration-300 font-medium hover:shadow-lg hover:shadow-primary/50 hover:scale-105 active:scale-95"
          >
            View All Events
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  )
}
