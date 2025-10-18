export default function TrustedBy() {
  const companies = [
    { name: "GitHub", logo: "🐙" },
    { name: "Microsoft", logo: "⬜" },
    { name: "Google", logo: "🔵" },
    { name: "Logitech", logo: "🎮" },
    { name: "Physics Wallah", logo: "📚" },
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <h2 className="text-2xl font-bold mb-2">Trusted by Industry Leaders</h2>
          <p className="text-muted-foreground">Partnering with the best in the industry</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center justify-items-center">
          {companies.map((company, index) => (
            <div
              key={company.name}
              className="flex flex-col items-center gap-2 animate-fade-in-up hover:scale-110 transition-transform duration-300 cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-4xl hover:animate-float">{company.logo}</div>
              <p className="text-sm text-muted-foreground">{company.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
