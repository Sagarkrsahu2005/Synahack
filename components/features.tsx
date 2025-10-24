"use client";

import { Code2, Users2, Trophy, Zap } from "lucide-react"
import { GlowingEffect } from "@/components/ui/glowing-effect";

export default function Features() {
  const features = [
    {
      icon: Code2,
      title: "Discover Events",
      description: "Find hackathons, workshops, and tech events tailored to your interests and skill level.",
    },
    {
      icon: Users2,
      title: "Build Teams",
      description: "Connect with like-minded developers and innovators to form powerful teams.",
    },
    {
      icon: Trophy,
      title: "Win Prizes",
      description: "Compete in challenges and win exciting prizes, recognition, and opportunities.",
    },
    {
      icon: Zap,
      title: "Grow Skills",
      description: "Learn new technologies and improve your skills through hands-on experience.",
    },
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <p className="text-sm font-semibold text-primary mb-2">Features</p>
          <h2 className="text-4xl font-bold mb-4">How Synaphack Works</h2>
          <p className="text-lg text-muted-foreground text-balance">
            Everything you need to discover, participate, and succeed in the tech community.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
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
                <div className="relative flex h-full flex-col overflow-hidden rounded-xl p-6 bg-card group hover:bg-muted transition-all duration-300 dark:shadow-[0px_0px_27px_0px_#2D2D2D]">
                  <Icon className="w-10 h-10 text-primary mb-4 group-hover:animate-float" />
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
