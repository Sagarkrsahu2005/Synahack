import EventCard from "./event-card"

interface Event {
  id: number
  title: string
  date: string
  location: string
  attendees: number
  image: string
  description: string
  category: string
}

interface EventsGridProps {
  events: Event[]
}

export default function EventsGrid({ events }: EventsGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map((event) => (
        <EventCard key={event.id} {...event} />
      ))}
    </div>
  )
}
