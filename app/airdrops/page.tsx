"use client"

import { useState } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AirdropCard } from "@/components/airdrop-card"
import { airdrops } from "@/lib/airdrops"

export default function AirdropsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const categories = Array.from(new Set(airdrops.map((a) => a.category)))

  const filteredAirdrops = selectedCategory ? airdrops.filter((a) => a.category === selectedCategory) : airdrops

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-background">
        <section className="py-12 px-4 bg-gradient-to-b from-card/50 to-background border-b border-border">
          <div className="max-w-7xl mx-auto">
            <Link href="/" className="inline-flex items-center gap-2 text-primary hover:gap-3 transition-all mb-8">
              ← Back to Home
            </Link>

            <h1 className="text-4xl md:text-5xl font-bold mb-4">All Airdrops</h1>
            <p className="text-lg text-muted-foreground">
              Browse all available airdrop opportunities and find the best ones for you.
            </p>
          </div>
        </section>

        <section className="py-16 px-4">
          <div className="max-w-7xl mx-auto">
            {/* Category Filter */}
            <div className="mb-12">
              <h2 className="text-lg font-semibold mb-4">Filter by Category</h2>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                    selectedCategory === null
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  }`}
                >
                  All
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      selectedCategory === category
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted hover:bg-muted/80 text-foreground"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Airdrops Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAirdrops.map((airdrop) => (
                <AirdropCard key={airdrop.id} airdrop={airdrop} />
              ))}
            </div>

            {filteredAirdrops.length === 0 && (
              <div className="text-center py-12">
                <p className="text-lg text-muted-foreground">No airdrops found for the selected category.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
