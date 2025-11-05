"use client"

import Link from "next/link"
import Image from "next/image"
import type { Airdrop } from "@/lib/airdrops"

export function AirdropCard({ airdrop }: { airdrop: Airdrop }) {
  const statusColors = {
    active: "bg-green-500/20 text-green-400 border-green-500/50",
    upcoming: "bg-blue-500/20 text-blue-400 border-blue-500/50",
    ended: "bg-red-500/20 text-red-400 border-red-500/50",
  }

  return (
    <Link href={`/airdrop/${airdrop.slug}`}>
      <div className="group relative h-full rounded-xl border border-border bg-card hover:bg-card/80 hover:border-primary/50 transition-all duration-300 cursor-pointer overflow-hidden hover-glow-primary">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity" />

        <div className="relative z-10 p-4 sm:p-6 h-full flex flex-col">
          <div className="flex items-start justify-between mb-4 gap-2">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-muted overflow-hidden border border-border flex-shrink-0">
              <Image
                src={airdrop.logo || "/placeholder.svg"}
                alt={airdrop.name}
                width={56}
                height={56}
                className="w-full h-full object-cover"
              />
            </div>
            <span
              className={`text-xs font-semibold px-2 py-1 rounded border flex-shrink-0 whitespace-nowrap ${statusColors[airdrop.status]}`}
            >
              {airdrop.status.charAt(0).toUpperCase() + airdrop.status.slice(1)}
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-foreground mb-1 sm:mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {airdrop.name}
          </h3>
          <p className="text-xs text-secondary mb-2 sm:mb-3 uppercase tracking-wide">{airdrop.category}</p>

          <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-2 flex-grow">
            {airdrop.description}
          </p>

          <div className="mb-3 sm:mb-4 p-2 sm:p-3 rounded-lg bg-primary/10 border border-primary/30">
            <p className="text-xs text-muted-foreground mb-1">Reward</p>
            <p className="text-xs sm:text-sm font-bold text-primary line-clamp-1">{airdrop.reward}</p>
          </div>

          <div className="mb-3 sm:mb-4">
            <p className="text-xs text-muted-foreground mb-1 sm:mb-2">Requirements:</p>
            <ul className="text-xs space-y-0.5 sm:space-y-1">
              {airdrop.requirements.slice(0, 1).map((req, i) => (
                <li key={i} className="text-foreground/70 flex items-start gap-2">
                  <span className="text-secondary flex-shrink-0">✓</span>
                  <span className="line-clamp-1">{req}</span>
                </li>
              ))}
              {airdrop.requirements.length > 1 && (
                <li className="text-secondary text-xs">+{airdrop.requirements.length - 1} more</li>
              )}
            </ul>
          </div>

          <div className="pt-3 sm:pt-4 border-t border-border flex items-center justify-between group-hover:border-primary/50 transition-colors">
            <span className="text-xs text-muted-foreground truncate mr-2">
              Ends: {new Date(airdrop.endDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </span>
            <span className="text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform flex-shrink-0">
              View →
            </span>
          </div>
        </div>
      </div>
    </Link>
  )
}
