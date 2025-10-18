"use client";

import { Briefcase, MapPin, DollarSign, ArrowRight } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";

interface JobCardProps {
  id: number;
  title: string;
  company: string;
  location: string;
  salary: string;
  type: string;
  description: string;
  image: string;
}

export default function JobCard({ title, company, location, salary, type, description, image }: JobCardProps) {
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
        {/* Company Image */}
        <div className="h-32 bg-muted overflow-hidden">
          <img src={image || "/placeholder.svg"} alt={company} className="w-full h-full object-cover" />
        </div>
        {/* Job Content */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">{type}</span>
          </div>
          <h3 className="text-xl font-bold mb-1 text-card-foreground">{title}</h3>
          <p className="text-sm text-muted-foreground mb-4">{company}</p>
          <p className="text-sm text-muted-foreground mb-4">{description}</p>
          {/* Job Details */}
          <div className="space-y-2 mb-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-primary" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign size={16} className="text-primary" />
              <span>{salary}</span>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase size={16} className="text-primary" />
              <span>Full-time</span>
            </div>
          </div>
          {/* CTA Button */}
          <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-medium">
            Apply Now
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}