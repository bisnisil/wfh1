"use client"

import { useEffect, useState } from "react"

export function HeroSection() {
  const [displayText, setDisplayText] = useState("")
  const fullText = "Discover Your Next Crypto Fortune"
  const [textIndex, setTextIndex] = useState(0)

  useEffect(() => {
    // Small delay to ensure DOM is fully rendered
    const timer = setTimeout(() => {
      const airdropSection = document.getElementById("airdrops")
      if (airdropSection) {
        airdropSection.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }, 500)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (textIndex < fullText.length) {
      const timer = setTimeout(() => {
        setDisplayText(fullText.slice(0, textIndex + 1))
        setTextIndex(textIndex + 1)
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [textIndex])

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-10" />
      </div>

      <div className="max-w-4xl w-full relative z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
          <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            {displayText}
          </span>
          <span className="animate-pulse">_</span>
        </h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
          Explore active airdrops, join exclusive opportunities, and start earning crypto rewards today
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#airdrops"
            className="px-8 py-4 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg hover-glow-primary transition-all active:scale-95"
          >
            Explore Airdrops
          </a>
          <a
            href="/about"
            className="px-8 py-4 rounded-lg bg-card border border-primary/50 text-foreground hover:bg-primary/10 transition-all"
          >
            About Us
          </a>
        </div>
      </div>
    </section>
  )
}
