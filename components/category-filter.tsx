"use client"

import { useState } from "react"

const categories = ["All", "DeFi", "NFT", "Gaming", "Layer2", "AI", "Infrastructure"]

export function CategoryFilter({
  onFilter,
}: {
  onFilter: (category: string) => void
}) {
  const [active, setActive] = useState("All")

  const handleFilter = (category: string) => {
    setActive(category)
    onFilter(category === "All" ? "" : category)
  }

  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => handleFilter(category)}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
            active === category
              ? "bg-primary text-primary-foreground glow-primary"
              : "bg-card border border-border text-foreground hover:border-primary/50"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  )
}
