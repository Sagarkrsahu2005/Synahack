"use client";

import { useEffect, useRef } from "react";

export default function TrustedBy() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const companies = [
    {
      name: "Microsoft Startups",
      emoji: "🐙",
      logoDark: "https://pbs.twimg.com/media/ExGYoAPXIAYKimh.jpg",
    },
    {
      name: "Microsoft Azure",
      emoji: "⬜",
      logoDark: "https://www.svgrepo.com/show/303247/microsoft-azure-2-logo.svg",
    },
    {
      name: "Collegecrave",
      emoji: "🔵",
      logoDark: "https://media.licdn.com/dms/image/v2/D560BAQGmzQ_lLYGCMQ/company-logo_400_400/company-logo_400_400/0/1722873296287?e=2147483647&v=beta&t=cQbZ4O5NztzDE0VESb42IHJLmPy7WsL6QlHYor_4HnE",
    },
    { 
      name: "AWS", 
      emoji: "🎮", 
      logoDark: "https://logos-world.net/wp-content/uploads/2021/08/Amazon-Web-Services-AWS-Logo.png" 
    },
    {
      name: "Google for Startups",
      emoji: "📚",
      logoDark: "https://storage.googleapis.com/gweb-cloudblog-publish/images/startups_gpxYjQP.max-2500x2500.jpg",
    },
    {
      name: "Dorahacks",
      emoji: "🐱",
      logoDark: "https://d2u1z1lopyfwlx.cloudfront.net/thumbnails/66bfd5c8-ede8-5fa5-8dc4-88b76ed8822d/b827cd1b-f709-51b5-812b-998f51a5b578.jpg",
    },
    {
      name: ".XYZ",
      emoji: "🍃",
      logoDark: "https://iconlogovector.com/uploads/images/2024/10/sm-6718f5df478ee-xyz-Domain-TLD.webp",
    },
  ];

  // Duplicate companies for seamless loop
  const duplicatedCompanies = [...companies, ...companies];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    let animationFrameId: number;
    let scrollPosition = 0;
    const scrollSpeed = 0.5; // Adjust speed (pixels per frame)

    const animate = () => {
      scrollPosition += scrollSpeed;
      
      // Reset scroll position when halfway through (seamless loop)
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      
      scrollContainer.scrollLeft = scrollPosition;
      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);

    // Pause on hover
    const handleMouseEnter = () => cancelAnimationFrame(animationFrameId);
    const handleMouseLeave = () => {
      animationFrameId = requestAnimationFrame(animate);
    };

    scrollContainer.addEventListener("mouseenter", handleMouseEnter);
    scrollContainer.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationFrameId);
      scrollContainer.removeEventListener("mouseenter", handleMouseEnter);
      scrollContainer.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-black border-t border-border overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-2xl font-bold mb-2">Trusted by Industry Leaders</h2>
          <p className="text-muted-foreground">Partnering with the best in the industry</p>
        </div>

        <div 
          ref={scrollRef}
          className="flex gap-12 overflow-x-hidden"
          style={{ scrollBehavior: "auto" }}
        >
          {duplicatedCompanies.map((company, index) => (
            <div
              key={`${company.name}-${index}`}
              className="flex flex-col items-center gap-3 min-w-[200px] hover:scale-110 transition-transform duration-300 cursor-pointer"
            >
              <div className="hover:animate-float h-20 w-48 flex items-center justify-center">
                {company.logoDark ? (
                  <img
                    src={company.logoDark}
                    alt={`${company.name} logo`}
                    className="h-20 w-auto max-w-[180px] object-contain filter brightness-90 hover:brightness-100 transition-all"
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget as HTMLImageElement;
                      img.style.display = "none";
                      const fallback = document.createElement("span");
                      fallback.textContent = company.emoji;
                      fallback.className = "text-6xl";
                      img.parentElement?.appendChild(fallback);
                    }}
                  />
                ) : (
                  <span className="text-6xl">{company.emoji}</span>
                )}
              </div>
              <p className="text-sm text-muted-foreground text-center whitespace-nowrap">{company.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
