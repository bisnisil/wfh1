"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { AirdropCard } from "@/components/airdrop-card"
import type { Airdrop } from "@/lib/airdrops"

interface AirdropSliderProps {
  airdrops: Airdrop[]
}

export function AirdropSlider({ airdrops }: AirdropSliderProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(1)
  const sectionRef = useRef<HTMLDivElement>(null)

  const maxIndex = Math.max(0, airdrops.length - itemsPerView)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setItemsPerView(1)
      else if (window.innerWidth < 1024) setItemsPerView(2)
      else setItemsPerView(4)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    if (airdrops.length === 0) return

    // Find the airdrop with the highest numeric ID
    const latestAirdrop = airdrops.reduce((max, current) => {
      return Number.parseInt(current.id) > Number.parseInt(max.id) ? current : max
    })

    // Find the index of the latest airdrop
    const latestIndex = airdrops.findIndex((a) => a.id === latestAirdrop.id)

    // Calculate the starting index to center the latest airdrop in view
    const targetIndex = Math.max(0, Math.min(latestIndex, maxIndex))
    setCurrentIndex(targetIndex)

    // Smooth scroll to the section after a brief delay to ensure DOM is ready
    setTimeout(() => {
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
    }, 300)
  }, [airdrops, maxIndex])

  const handlePrev = () => {
    setCurrentIndex(Math.max(0, currentIndex - 1))
  }

  const handleNext = () => {
    setCurrentIndex(Math.min(maxIndex, currentIndex + 1))
  }

  return (
    <section
      ref={sectionRef}
      id="featured-airdrops"
      className="py-16 px-4"
      role="region"
      aria-label="Featured Airdrops"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
              Featured <span className="text-primary">Airdrops</span>
            </h2>
            <p className="text-xs sm:text-sm md:text-base text-muted-foreground mt-2">
              Explore our curated selection of active airdrop opportunities
            </p>
          </div>
        </div>

        {/* Slider Controls */}
        <div className="flex gap-3 mb-6 justify-end">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-3 sm:px-4 py-2 bg-muted hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors text-sm"
            aria-label="Previous airdrop"
          >
            ←
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === maxIndex}
            className="px-3 sm:px-4 py-2 bg-muted hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors text-sm"
            aria-label="Next airdrop"
          >
            →
          </button>
        </div>

        {/* Slider Container */}
        <div className="overflow-hidden">
          <div
            className="flex gap-4 sm:gap-6 transition-transform duration-300"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {airdrops.map((airdrop) => (
              <div
                key={airdrop.id}
                id={`airdrop-${airdrop.id}`}
                className="flex-none"
                style={{ width: `${100 / itemsPerView}%` }}
              >
                <AirdropCard airdrop={airdrop} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-8 sm:mt-12">
          <Link
            href="/airdrops"
            className="px-6 sm:px-8 py-2 sm:py-3 bg-primary hover:bg-primary/90 text-primary-foreground text-sm sm:text-base rounded-lg font-semibold transition-colors"
          >
            View All Airdrops
          </Link>
        </div>
      </div>
    </section>
  )
}
