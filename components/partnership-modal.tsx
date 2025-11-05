"use client"

import { useState, useEffect } from "react"

export function PartnershipModal() {
  const [isOpen, setIsOpen] = useState(false)
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
    const timer = setTimeout(() => {
      const seen = localStorage.getItem("partnershipModalSeen")
      if (!seen) {
        setIsOpen(true)
        localStorage.setItem("partnershipModalSeen", "true")
      }
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  if (!isClient || !isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)} />

      <div className="relative bg-card border border-primary/50 rounded-xl p-8 max-w-md w-full animate-float shadow-xl glow-primary">
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          ✕
        </button>

        <div className="space-y-6">
          {/* Header */}
          <div>
            <h2 className="text-2xl font-bold mb-2">Join Our Network</h2>
            <p className="text-muted-foreground">Are you a crypto project looking to launch an airdrop?</p>
          </div>

          {/* Content */}
          <div className="space-y-4">
            <p className="text-sm text-muted-foreground leading-relaxed">
              We help innovative projects connect with engaged crypto communities. List your airdrop with us and reach
              thousands of potential users.
            </p>

            <div className="space-y-2">
              {["Reach 100K+ community members", "Verification and safety checks", "Real-time engagement tracking"].map(
                (benefit, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <span className="text-secondary">✓</span>
                    <span>{benefit}</span>
                  </div>
                ),
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="flex flex-col gap-2">
            <a
              href="https://contact.example.com"
              className="px-4 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:shadow-lg transition-all text-center"
            >
              Partner With Us
            </a>
            <button
              onClick={() => setIsOpen(false)}
              className="px-4 py-3 rounded-lg bg-muted/50 text-foreground hover:bg-muted transition-colors"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
