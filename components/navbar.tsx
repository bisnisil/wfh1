"use client"

import Link from "next/link"
import { useState } from "react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const scrollToSection = (id: string) => {
    setIsOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav className="sticky top-0 z-40 bg-background/80 backdrop-blur border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary group-hover:shadow-lg group-hover:animate-pulse-glow transition-all" />
            <span className="font-bold text-lg text-foreground">Airdrop WFH</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm text-foreground/70 hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-sm text-foreground/70 hover:text-primary transition-colors">
              About
            </Link>
            <button
              onClick={() => scrollToSection("partners")}
              className="text-sm text-foreground/70 hover:text-primary transition-colors bg-none border-none cursor-pointer"
            >
              Partners
            </button>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-sm text-foreground/70 hover:text-primary transition-colors bg-none border-none cursor-pointer"
            >
              FAQ
            </button>
            <a
              href="https://openotcwfh.xyz/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/70 hover:text-primary transition-colors"
            >
              Open OTC
            </a>
          </div>

          <button className="md:hidden p-2 rounded-lg hover:bg-muted" onClick={() => setIsOpen(!isOpen)}>
            <div className="w-6 h-6 flex flex-col justify-center gap-1.5">
              <div className={`w-full h-0.5 bg-foreground transition-all ${isOpen ? "rotate-45 translate-y-2" : ""}`} />
              <div className={`w-full h-0.5 bg-foreground ${isOpen ? "opacity-0" : ""}`} />
              <div
                className={`w-full h-0.5 bg-foreground transition-all ${isOpen ? "-rotate-45 -translate-y-2" : ""}`}
              />
            </div>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="/" className="text-sm text-foreground/70 hover:text-primary transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-sm text-foreground/70 hover:text-primary transition-colors">
              About
            </Link>
            <button
              onClick={() => scrollToSection("faq")}
              className="text-left text-sm text-foreground/70 hover:text-primary transition-colors bg-none border-none cursor-pointer"
            >
              FAQ
            </button>
            <button
              onClick={() => scrollToSection("partners")}
              className="text-left text-sm text-foreground/70 hover:text-primary transition-colors bg-none border-none cursor-pointer"
            >
              Partners
            </button>
            <button
              onClick={() => scrollToSection("partnership")}
              className="text-left text-sm text-foreground/70 hover:text-primary transition-colors bg-none border-none cursor-pointer"
            >
              Partnership
            </button>
            <a
              href="https://openotcwfh.xyz/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/70 hover:text-primary transition-colors"
            >
              Open OTC
            </a>
          </div>
        )}
      </div>
    </nav>
  )
}
