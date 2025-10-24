
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Cover } from "@/components/ui/cover";
import DottedGlowBackground from "@/components/ui/dotted-glow-background";


export default function Hero() {
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden bg-black">
      {/* DottedGlowBackground as background */}
      <DottedGlowBackground
        className="pointer-events-none mask-radial-to-90% mask-radial-at-center opacity-20 dark:opacity-100"
        opacity={1}
        gap={10}
        radius={1.1}
        colorLightVar="--color-neutral-500"
        glowColorLightVar="--color-neutral-600"
        colorDarkVar="--color-neutral-500"
        glowColorDarkVar="--color-sky-800"
        backgroundOpacity={0}
        speedMin={0.3}
        speedMax={1.6}
        speedScale={1}
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance animate-fade-in-up">
          Where Innovation Meets
          <br />
          <Cover>Collaboration</Cover>
        </h1>

        <p
          className="text-lg md:text-xl text-muted-foreground mb-8 text-balance animate-fade-in-up"
          style={{ animationDelay: "0.1s" }}
        >
          Discover, join, organize hackathons and tech events on the most comprehensive platform for developers and
          innovators.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          <Link
            href="/events"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-primary text-white rounded-full hover:bg-primary/90 transition-all duration-300 font-medium hover:shadow-lg hover:shadow-primary/50 hover:scale-105 active:scale-95"
          >
            Join with 1-Click
            <ArrowRight size={20} />
          </Link>

          <Link
            href="/communities"
            className="inline-flex items-center justify-center gap-2 px-8 py-3 border-2 border-primary text-primary rounded-full hover:bg-primary/10 transition-all duration-300 font-medium hover:shadow-lg hover:shadow-primary/30 hover:scale-105 active:scale-95"
          >
            Explore Communities
          </Link>
        </div>
      </div>
    </section>
  )
}
