"use client";

import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";

interface EventCardProps {
  id: number;
  title: string;
  date: string;
  location: string;
  attendees: number;
  image: string;
  description: string;
  category: string;
}

export default function EventCard({ title, date, location, attendees, image, description, category }: EventCardProps) {
  return (
    <div className="relative h-full rounded-2xl border p-2 md:rounded-3xl md:p-3">
      <GlowingEffect
        blur={0}
        borderWidth={3}
        spread={80}
        glow={true}
        disabled={false}
        proximity={64}
        inactiveZone={0.01}
      />
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl bg-card dark:shadow-[0px_0px_27px_0px_#2D2D2D]">
        {/* Event Image */}
        <div className="h-48 bg-muted overflow-hidden">
          <img src={image || "/placeholder.svg"} alt={title} className="w-full h-full object-cover" />
        </div>
        {/* Event Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{category}</span>
          </div>
          <h3 className="text-xl font-bold mb-3 text-card-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground mb-4">{description}</p>
          {/* Event Details */}
          <div className="space-y-2 mb-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-primary" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-primary" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={16} className="text-primary" />
              <span>{attendees} attendees</span>
            </div>
          </div>
          {/* CTA Button */}
          <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
            Learn More
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}