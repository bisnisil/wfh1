"use client"

import { useState, useEffect } from "react"

export function PartnersUpdated() {
  const partners = [
    { name: "Echo Protocol", logo: "/echo-protocol-logo.jpg", link: "https://echo.protocol" },
    { name: "Nexus Finance", logo: "/nexus-finance-logo.jpg", link: "https://nexus.finance" },
    { name: "Prism NFT", logo: "/prism-nft-logo.jpg", link: "https://prism.nft" },
    { name: "Void Gaming", logo: "/void-gaming-logo.jpg", link: "https://void.gaming" },
    { name: "Aurora L2", logo: "/aurora-layer-2-logo.jpg", link: "https://aurora.layer2" },
    { name: "Sentience AI", logo: "/sentience-ai-logo.jpg", link: "https://sentience.ai" },
    { name: "Echo Protocol", logo: "/echo-protocol-logo.jpg", link: "https://echo.protocol" },
    { name: "Nexus Finance", logo: "/nexus-finance-logo.jpg", link: "https://nexus.finance" },
    { name: "Prism NFT", logo: "/prism-nft-logo.jpg", link: "https://prism.nft" },
    { name: "Void Gaming", logo: "/void-gaming-logo.jpg", link: "https://void.gaming" },
    { name: "Aurora L2", logo: "/aurora-layer-2-logo.jpg", link: "https://aurora.layer2" },
    { name: "Sentience AI", logo: "/sentience-ai-logo.jpg", link: "https://sentience.ai" },
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(5)

  const maxIndex = Math.max(0, partners.length - itemsPerView)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setItemsPerView(1)
      else if (window.innerWidth < 768) setItemsPerView(2)
      else if (window.innerWidth < 1024) setItemsPerView(3)
      else setItemsPerView(5)
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    const autoPlayInterval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1))
    }, 5000)

    return () => clearInterval(autoPlayInterval)
  }, [maxIndex])

  const handlePrev = () => {
    setCurrentIndex(Math.max(0, currentIndex - 1))
  }

  const handleNext = () => {
    setCurrentIndex(Math.min(maxIndex, currentIndex + 1))
  }

  return (
    <section id="partners" className="py-16 px-4 border-y border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-4">
          Our <span className="text-primary">Partners</span>
        </h2>

        <div className="flex gap-2 mb-6 justify-center">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-3 py-2 bg-muted hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors text-sm"
          >
            ←
          </button>
          <button
            onClick={handleNext}
            disabled={currentIndex === maxIndex}
            className="px-3 py-2 bg-muted hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors text-sm"
          >
            →
          </button>
        </div>

        <div className="overflow-hidden mb-8">
          <div
            className="flex gap-4 transition-transform duration-500"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
            }}
          >
            {partners.map((partner) => (
              <div
                key={`${partner.name}-${Math.random()}`}
                className="flex-none"
                style={{ width: `${100 / itemsPerView}%` }}
              >
                <a
                  href={partner.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block aspect-square rounded-lg border border-border bg-card hover:border-primary hover:bg-card/80 transition-all p-4 group cursor-pointer h-full"
                >
                  <div className="w-full h-full relative overflow-hidden rounded-lg">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={partner.logo || "/placeholder.svg"}
                      alt={partner.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    />
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>

        <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
          Get in touch with us for Airdrop listings, or for promoting your cryptocurrency project on Airdrop WFH. You
          can reach us through the contacts provided below or by filling out the form.
        </p>

        <div className="flex justify-center">
          <a
            href="https://forms.google.com/yourform"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-semibold transition-colors"
          >
            Submit Partnership Form
          </a>
        </div>
      </div>
    </section>
  )
}
