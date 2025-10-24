"use client";

import { Users, Zap, Building2, Lightbulb } from "lucide-react"
import { GlowingEffect } from "@/components/ui/glowing-effect";

export default function Stats() {
  const stats = [
    {
      icon: Users,
      number: "5000+",
      label: "Registered Developers",
      description: "Students and developers across India",
    },
    {
      icon: Zap,
      number: "50+",
      label: "Hackathons Hosted",
      description: "Technical challenges and competitions",
    },
    {
      icon: Building2,
      number: "25+",
      label: "Partner Organizations",
      description: "Companies, universities and communities",
    },
    {
      icon: Lightbulb,
      number: "1000+",
      label: "Projects Submitted",
      description: "Solutions created through challenges",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <p className="text-sm font-semibold text-primary mb-2">Platform Impact</p>
          <h2 className="text-4xl font-bold mb-4">Our growing community</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Join thousands of developers and students who are finding opportunities and building skills on Synaphack.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <div
                key={index}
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
                <div className="relative flex h-full flex-col overflow-hidden rounded-xl p-6 bg-background group transition-all duration-300 dark:shadow-[0px_0px_27px_0px_#2D2D2D]">
                  <Icon className="w-8 h-8 text-primary mb-4 group-hover:animate-float" />
                  <div className="text-3xl font-bold mb-2">{stat.number}</div>
                  <div className="font-semibold mb-2">{stat.label}</div>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
