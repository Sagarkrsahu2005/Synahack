"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  const navLinks = [
    { href: "/events", label: "Events" },
    { href: "/communities", label: "Communities" },
    { href: "/jobs", label: "Jobs" },
  ]

  const isActive = (href: string) => pathname === href

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-2xl hover:opacity-80 transition">
          <span className="text-primary">S</span>
          <span>ynaphack</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition ${
                isActive(link.href) ? "text-primary font-semibold" : "text-foreground hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <ThemeToggle />
          <button className="px-6 py-2 border border-foreground rounded-full hover:bg-foreground hover:text-background transition">
            Host an Event
          </button>
          <button className="px-6 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition">
            Log in
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border">
          <div className="px-4 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block transition ${
                  isActive(link.href) ? "text-primary font-semibold" : "text-foreground hover:text-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex gap-2 pt-4 border-t border-border">
              <button className="flex-1 px-4 py-2 border border-foreground rounded-full hover:bg-foreground hover:text-background transition">
                Host an Event
              </button>
              <button className="flex-1 px-4 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition">
                Log in
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
