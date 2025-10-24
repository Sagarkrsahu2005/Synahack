"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, User, LogOut } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import { useSession, signOut } from "next-auth/react"

export default function Header() {
  const { data: session } = useSession();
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
        <Link href="/" className="flex items-center gap-0.5 hover:opacity-80 transition">
          <img 
            src="/synaphack-logo.png" 
            alt="Synaphack Logo" 
            className="h-10 w-10 object-contain"
          />
          <span className="font-bold text-2xl">ynaphack</span>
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
          <Link 
            href="/events/create"
            className="px-6 py-2 border border-foreground rounded-full hover:bg-foreground hover:text-background transition"
          >
            Host an Event
          </Link>
          {session ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span className="text-sm font-medium">{session.user?.name || session.user?.email}</span>
              </div>
              <button 
                onClick={() => signOut({ callbackUrl: "/" })}
                className="px-6 py-2 border border-destructive text-destructive rounded-full hover:bg-destructive hover:text-white transition flex items-center gap-2"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link 
                href="/auth/login"
                className="px-6 py-2 border border-primary text-primary rounded-full hover:bg-primary/10 transition"
              >
                Log in
              </Link>
              <Link 
                href="/auth/signup"
                className="px-6 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition"
              >
                Sign up
              </Link>
            </div>
          )}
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
            <div className="pt-4 border-t border-border space-y-2">
              <Link 
                href="/events/create"
                onClick={() => setIsOpen(false)}
                className="block text-center px-4 py-2 border border-foreground rounded-full hover:bg-foreground hover:text-background transition"
              >
                Host an Event
              </Link>
              {session ? (
                <>
                  <div className="flex items-center gap-2 px-4 py-2">
                    <User className="w-5 h-5" />
                    <span className="text-sm font-medium">{session.user?.name || session.user?.email}</span>
                  </div>
                  <button 
                    onClick={() => {
                      setIsOpen(false);
                      signOut({ callbackUrl: "/" });
                    }}
                    className="w-full px-4 py-2 border border-destructive text-destructive rounded-full hover:bg-destructive hover:text-white transition flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="flex gap-2">
                  <Link 
                    href="/auth/login"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 px-4 py-2 border border-primary text-primary rounded-full hover:bg-primary/10 transition text-center"
                  >
                    Log in
                  </Link>
                  <Link 
                    href="/auth/signup"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 px-4 py-2 bg-primary text-white rounded-full hover:bg-primary/90 transition text-center"
                  >
                    Sign up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
